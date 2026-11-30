'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import {
    Mic, MicOff, PhoneCall, PhoneOff, Volume2, ArrowLeft,
    HelpCircle, Send, AlertTriangle, CheckCircle2, RotateCcw
} from 'lucide-react';
import { CallState, LanguageCode, PatientRecord } from '../../lib/types';
import { getPatients, logContactAttempt, saveCallbackTask } from '../../lib/storage';
import { detectIntent, extractPin, parseDayAndTime } from '../../lib/parser';


interface Message {
    sender: 'assistant' | 'patient' | 'system';
    text: string;
}

export default function PatientDemoPage() {
    const [patients, setPatients] = useState<PatientRecord[]>([]);
    const [selectedPatientId, setSelectedPatientId] = useState<string>('P-101');
    const [language, setLanguage] = useState<LanguageCode>('en-IN');

    const [callState, setCallState] = useState<CallState>('idle');
    const [messages, setMessages] = useState<Message[]>([]);
    const [textInput, setTextInput] = useState('');
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isListening, setIsListening] = useState(false);

    const [speechSupported, setSpeechSupported] = useState(true);
    const [knVoiceAvailable, setKnVoiceAvailable] = useState(false);
    const [micError, setMicError] = useState<string | null>(null);

    const [pinAttempts, setPinAttempts] = useState(0);
    const [recFailures, setRecFailures] = useState(0);
    const [callbackDay, setCallbackDay] = useState<string | null>(null);
    const [callbackTime, setCallbackTime] = useState<string | null>(null);
    const [taskCreated, setTaskCreated] = useState(false);

    const recognitionRef = useRef<any>(null);
    const lastPromptRef = useRef<string>('');
    const stateRef = useRef<CallState>('idle');
    stateRef.current = callState;

    const selectedPatient = patients.find((p) => p.id === selectedPatientId) || patients[0];

    useEffect(() => {
        const loaded = getPatients();
        setPatients(loaded);
        if (typeof window !== 'undefined') {
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            if (!SpeechRecognition) setSpeechSupported(false);

            const checkVoices = () => {
                const voices = window.speechSynthesis?.getVoices() || [];
                setKnVoiceAvailable(voices.some((v) => v.lang.toLowerCase().includes('kn')));
            };
            checkVoices();
            window.speechSynthesis?.addEventListener?.('voiceschanged', checkVoices);
        }
        return () => {
            window.speechSynthesis?.cancel();
            recognitionRef.current?.abort();
        };
    }, []);

    const stopAudio = useCallback(() => {
        if (typeof window !== 'undefined') {
            window.speechSynthesis?.cancel();
        }
        try {
            recognitionRef.current?.abort();
        } catch { }
        setIsSpeaking(false);
        setIsListening(false);
    }, []);

    const startListening = useCallback((langOverride?: LanguageCode) => {
        if (typeof window === 'undefined') return;
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognition) {
            setSpeechSupported(false);
            return;
        }

        // Stop speech synthesis before starting recognition
        window.speechSynthesis?.cancel();
        setIsSpeaking(false);

        try {
            const recognition = new SpeechRecognition();
            recognitionRef.current = recognition;
            recognition.lang = langOverride || language;
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;

            recognition.onstart = () => {
                setIsListening(true);
                setMicError(null);
            };

            recognition.onresult = (event: any) => {
                setIsListening(false);
                const transcript = event.results[0][0].transcript;
                handleUserResponse(transcript);
            };

            recognition.onerror = (event: any) => {
                setIsListening(false);
                if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
                    setMicError('Microphone access denied. Please use the text or keypad controls below.');
                } else if (event.error === 'no-speech') {
                    handleRecognitionFailure('No speech detected.');
                } else if (event.error !== 'aborted') {
                    handleRecognitionFailure(`Voice input issue (${event.error}).`);
                }
            };

            recognition.onend = () => {
                setIsListening(false);
            };

            recognition.start();
        } catch {
            setIsListening(false);
            setMicError('Could not start microphone. Use text/keypad controls below.');
        }
    }, [language]);

    const speakAndListen = useCallback((text: string, nextLang?: LanguageCode, listenAfter = true) => {
        lastPromptRef.current = text;
        setMessages((prev) => [...prev, { sender: 'assistant', text }]);

        if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
            if (listenAfter) startListening(nextLang);
            return;
        }

        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        const activeLang = nextLang || language;
        utterance.lang = activeLang;

        const voices = window.speechSynthesis.getVoices();
        const match = voices.find((v) => v.lang.toLowerCase().startsWith(activeLang.split('-')[0].toLowerCase()));
        if (match) utterance.voice = match;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => {
            setIsSpeaking(false);
            if (listenAfter && !['idle', 'completed', 'human_help', 'cancelled'].includes(stateRef.current)) {
                startListening(activeLang);
            }
        };
        utterance.onerror = () => {
            setIsSpeaking(false);
            if (listenAfter) startListening(activeLang);
        };

        window.speechSynthesis.speak(utterance);
    }, [language, startListening]);

    const handleRecognitionFailure = (reason: string) => {
        setRecFailures((prev) => {
            const next = prev + 1;
            if (next >= 2) {
                setCallState('human_help');
                if (selectedPatient) {
                    logContactAttempt({
                        patientId: selectedPatient.id,
                        reason: 'recognition_failure',
                        needsStaffCallback: true,
                    });
                }
                speakAndListen(
                    'I am having trouble hearing clearly. I have noted that a clinic staff member should call you directly.',
                    language,
                    false
                );
            } else {
                setMessages((m) => [...m, { sender: 'system', text: `${reason} Try again or type below.` }]);
                speakAndListen(`Sorry, I didn't catch that. ${lastPromptRef.current}`, language, true);
            }
            return next;
        });
    };

    const transitionToHumanHelp = (reason: 'failed_verification' | 'human_help_requested', prompt: string) => {
        setCallState('human_help');
        if (selectedPatient) {
            logContactAttempt({
                patientId: selectedPatient.id,
                reason,
                needsStaffCallback: true,
            });
        }
        speakAndListen(prompt, language, false);
    };

    const handleUserResponse = (rawInput: string) => {
        const input = rawInput.trim();
        if (!input || !selectedPatient) return;

        stopAudio();
        setRecFailures(0);
        setMessages((prev) => [...prev, { sender: 'patient', text: input }]);

        const intent = detectIntent(input);
        const current = stateRef.current;

        if (intent === 'cancel') {
            setCallState('cancelled');
            logContactAttempt({
                patientId: selectedPatient.id,
                reason: 'declined_or_cancelled',
                needsStaffCallback: false,
            });
            speakAndListen('Understood. I have cancelled this call and no callback was scheduled. Goodbye.', language, false);
            return;
        }

        if (intent === 'help') {
            transitionToHumanHelp(
                'human_help_requested',
                'Okay, I will ask a clinic staff member to call you directly. No automated request was submitted.'
            );
            return;
        }

        if (intent === 'repeat' && lastPromptRef.current) {
            speakAndListen(lastPromptRef.current, language, true);
            return;
        }

        switch (current) {
            case 'consent': {
                if (intent === 'yes') {
                    setCallState('language');
                    speakAndListen('Would you prefer to continue in English or Kannada?', language, true);
                } else if (intent === 'no') {
                    setCallState('cancelled');
                    logContactAttempt({
                        patientId: selectedPatient.id,
                        reason: 'declined_or_cancelled',
                        needsStaffCallback: false,
                    });
                    speakAndListen('No problem. We can try another time. Goodbye.', language, false);
                } else {
                    speakAndListen('Please say yes if now is a good time, or no to end the call.', language, true);
                }
                break;
            }

            case 'language': {
                let chosenLang: LanguageCode = language;
                if (/kannada|ಕನ್ನಡ/i.test(input)) {
                    chosenLang = 'kn-IN';
                } else if (/english|ಇಂಗ್ಲಿಷ್/i.test(input)) {
                    chosenLang = 'en-IN';
                }
                setLanguage(chosenLang);
                setCallState('verification');
                const prompt =
                    chosenLang === 'kn-IN'
                        ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ 4-ಅಂಕಿಯ ಡೆಮೊ ಪಿನ್ ಹೇಳಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.'
                        : 'Please say or enter your four-digit demo PIN to continue.';
                speakAndListen(prompt, chosenLang, true);
                break;
            }

            case 'verification': {
                const pin = extractPin(input);
                if (pin === selectedPatient.pin) {
                    setCallState('instruction');
                    const inst = language === 'kn-IN' ? selectedPatient.instructionKn : selectedPatient.instructionEn;
                    speakAndListen(inst, language, true);
                } else {
                    const nextAttempts = pinAttempts + 1;
                    setPinAttempts(nextAttempts);
                    if (nextAttempts >= 2) {
                        // Strictly reveal NO instruction
                        transitionToHumanHelp(
                            'failed_verification',
                            'Verification failed after three attempts.'
                        );
                    }
                }
            }
        }
    }
}

