import { CallbackTask, ContactAttempt, PatientRecord, TaskStatus } from './types';

const SEED_PATIENTS: PatientRecord[] = [];

const KEYS = {
    PATIENTS: 'awaazsetu_patients_v1',
    TASKS: 'awaazsetu_tasks_v1',
    ATTEMPTS: 'awaazsetu_attempts_v1',
};

function emitSync() {
    if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('awaazsetu-storage'));
    }
}

export function initStorage() {
    if (typeof window === 'undefined') return;
    if (!localStorage.getItem(KEYS.PATIENTS)) {
        localStorage.setItem(KEYS.PATIENTS, JSON.stringify(SEED_PATIENTS));
    }
    if (!localStorage.getItem(KEYS.TASKS)) {
        localStorage.setItem(KEYS.TASKS, JSON.stringify([]));
    }
    if (!localStorage.getItem(KEYS.ATTEMPTS)) {
        localStorage.setItem(KEYS.ATTEMPTS, JSON.stringify([]));
    }
}

export function getPatients(): PatientRecord[] {
    if (typeof window === 'undefined') return SEED_PATIENTS;
    initStorage();
    try {
        return JSON.parse(localStorage.getItem(KEYS.PATIENTS) || '[]');
    } catch {
        return SEED_PATIENTS;
    }
}

export function getTasks(): CallbackTask[] {
    if (typeof window === 'undefined') return [];
    initStorage();
    try {
        return JSON.parse(localStorage.getItem(KEYS.TASKS) || '[]');
    } catch {
        return [];
    }
}

export function getAttempts(): ContactAttempt[] {
    if (typeof window === 'undefined') return [];
    initStorage();
    try {
        return JSON.parse(localStorage.getItem(KEYS.ATTEMPTS) || '[]');
    } catch {
        return [];
    }
}

export function saveCallbackTask(task: Omit<CallbackTask, 'id' | 'status' | 'createdAt' | 'timeline'>): CallbackTask {
    const tasks = getTasks();
    const now = new Date().toISOString();
    const newTask: CallbackTask = {
        ...task,
        id: `TASK-${Date.now().toString().slice(-5)}`,
        status: 'open',
        createdAt: now,
        timeline: [{ timestamp: now, action: 'Confirmed by patient via AwaazSetu' }],
    };
    localStorage.setItem(KEYS.TASKS, JSON.stringify([newTask, ...tasks]));
    emitSync();
    return newTask;
}

export function updateTaskStatus(taskId: string, status: TaskStatus) {
    const tasks = getTasks();
    const now = new Date().toISOString();
    const label = status === 'acknowledged' ? 'Acknowledged by clinic staff' : 'Marked completed by clinic staff';
    const updated = tasks.map((t) =>
        t.id === taskId
            ? {
                ...t,
                status,
                timeline: [...t.timeline, { timestamp: now, action: label }],
            }
            : t
    );
    localStorage.setItem(KEYS.TASKS, JSON.stringify(updated));
    emitSync();
}

export function logContactAttempt(attempt: Omit<ContactAttempt, 'id' | 'createdAt'>) {
    const attempts = getAttempts();
    const newAttempt: ContactAttempt = {
        ...attempt,
        id: `ATT-${Date.now().toString().slice(-5)}`,
        createdAt: new Date().toISOString(),
    };
    localStorage.setItem(KEYS.ATTEMPTS, JSON.stringify([newAttempt, ...attempts]));
    emitSync();
}

export function resetDemoData() {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.PATIENTS, JSON.stringify(SEED_PATIENTS));
    localStorage.setItem(KEYS.TASKS, JSON.stringify([]));
    localStorage.setItem(KEYS.ATTEMPTS, JSON.stringify([]));
    emitSync();
}
