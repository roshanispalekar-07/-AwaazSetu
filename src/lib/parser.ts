export function detectIntent(input: string): 'yes' | 'no' | 'repeat' | 'cancel' | 'help' | 'unknown' {
    const text = input.toLowerCase().trim();
    if (/(cancel|stop|hang up|end call|ನಿಲ್ಲಿಸಿ|ರದ್ದು)/.test(text)) return 'cancel';
    if (/(human|staff|agent|operator|person|ಸಹಾಯ|ಸಿಬ್ಬಂದಿ)/.test(text)) return 'help';
    if (/(repeat|again|pardon|what|ಮತ್ತೆ|ಹೇಳಿ)/.test(text)) return 'repeat';
    if (/\b(yes|yeah|yep|sure|ok|okay|correct|right|confirm|ಹೌದು|ಸರಿ)\b/.test(text)) return 'yes';
    if (/\b(no|nope|nah|incorrect|wrong|don't|dont|ಇಲ್ಲ|ಬೇಡ)\b/.test(text)) return 'no';
    return 'unknown';
}

export function extractPin(input: string): string | null {
    const wordDigits: Record<string, string> = {
        zero: '0', oh: '0', one: '1', two: '2', three: '3', four: '4',
        five: '5', six: '6', seven: '7', eight: '8', nine: '9',
        ಸೊನ್ನೆ: '0', ಒಂದು: '1', ಎರಡು: '2', ಮೂರು: '3', ನಾಲ್ಕು: '4',
        ಐದು: '5', ಆರು: '6', ಏಳು: '7', ಎಂಟು: '8', ಒಂಬತ್ತು: '9',
    };
    let normalized = input.toLowerCase();
    Object.entries(wordDigits).forEach(([word, digit]) => {
        normalized = normalized.replace(new RegExp(`\\b${word}\\b`, 'g'), digit);
    });
    const digitsOnly = normalized.replace(/\D/g, '');
    return digitsOnly.length === 4 ? digitsOnly : null;
}

const DAYS: Array<{ pattern: RegExp; label: string }> = [
    { pattern: /\b(monday|ಸೋಮವಾರ)\b/i, label: 'Monday' },
    { pattern: /\b(tuesday|ಮಂಗಳವಾರ)\b/i, label: 'Tuesday' },
    { pattern: /\b(wednesday|ಬುಧವಾರ)\b/i, label: 'Wednesday' },
    { pattern: /\b(thursday|ಗುರುವಾರ)\b/i, label: 'Thursday' },
    { pattern: /\b(friday|ಶುಕ್ರವಾರ)\b/i, label: 'Friday' },
    { pattern: /\b(saturday|ಶನಿವಾರ)\b/i, label: 'Saturday' },
    { pattern: /\b(sunday|ಭಾನುವಾರ)\b/i, label: 'Sunday' },
    { pattern: /\b(tomorrow|ನಾಳೆ)\b/i, label: 'Tomorrow' },
    { pattern: /\b(today|ಇಂದು)\b/i, label: 'Today' },
];

const TIMES: Array<{ pattern: RegExp; label: string }> = [
    { pattern: /\b(after\s*5|after\s*five|5\s*pm|5:00\s*pm|ಐದು\s*ಗಂಟೆ)\b/i, label: 'after 5 PM' },
    { pattern: /\b(morning|ಬೆಳಿಗ್ಗೆ)\b/i, label: 'in the morning (9 AM – 12 PM)' },
    { pattern: /\b(afternoon|ಮಧ್ಯಾಹ್ನ)\b/i, label: 'in the afternoon (12 PM – 4 PM)' },
    { pattern: /\b(evening|ಸಂಜೆ)\b/i, label: 'in the evening (5 PM – 8 PM)' },
    { pattern: /\b([1-9]|1[0-2])(:[0-5][0-9])?\s*(am|pm)\b/i, label: '' },
];

export function parseDayAndTime(input: string): { day: string | null; time: string | null } {
    // Handle negation like "can't come Tuesday" or "not Tuesday"
    const cleaned = input.replace(/(can't|cannot|not|don't|no)\s+(come\s+|do\s+|on\s+)?(monday|tuesday|wednesday|thursday|friday|saturday|sunday|today|tomorrow)/gi, '');

    let foundDay: string | null = null;
    for (const d of DAYS) {
        if (d.pattern.test(cleaned)) {
            foundDay = d.label;
            break;
        }
    }

    let foundTime: string | null = null;
    for (const t of TIMES) {
        const match = cleaned.match(t.pattern);
        if (match) {
            foundTime = t.label || `around ${match[0].toUpperCase()}`;
            break;
        }
    }

    return { day: foundDay, time: foundTime };
}
