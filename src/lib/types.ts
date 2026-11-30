export type LanguageCode = 'en-IN' | 'kn-IN';

export type CallState =
    | 'idle'
    | 'consent'
    | 'language'
    | 'verification'
    | 'instruction'
    | 'request'
    | 'clarification'
    | 'confirmation'
    | 'completed'
    | 'human_help'
    | 'cancelled';

export type TaskStatus = 'open' | 'acknowledged' | 'completed';

export interface PatientRecord {
    id: string;
    name: string;
    pin: string;
    preferredLanguage: LanguageCode;
    instructionEn: string;
    instructionKn: string;
}

export interface TimelineEvent {
    timestamp: string;
    action: string;
}

export interface CallbackTask {
    id: string;
    patientId: string;
    preferredLanguage: LanguageCode;
    callbackDay: string;
    callbackTime: string;
    status: TaskStatus;
    createdAt: string;
    timeline: TimelineEvent[];
}

export interface ContactAttempt {
    id: string;
    patientId: string;
    reason: 'failed_verification' | 'recognition_failure' | 'declined_or_cancelled' | 'human_help_requested';
    needsStaffCallback: boolean;
    createdAt: string;
}
