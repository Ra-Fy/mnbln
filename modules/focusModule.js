/**
 * Focus Module
 * Pomodoro timer and focus session tracking
 * BULAN Study Support System v2.0
 */

class FocusModule {
    constructor() {
        this.session = {
            isActive: false,
            startTime: null,
            endTime: null,
            duration: 25, // minutes
            breakDuration: 5, // minutes
            sessionsCompleted: 0,
            currentSession: 0,
            isBreak: false,
            interval: null
        };
        this.history = [];
    }

    /**
     * Start focus session (Pomodoro)
     */
    startSession(durationMinutes = 25) {
        if (this.session.isActive) return false;

        this.session.isActive = true;
        this.session.startTime = Date.now();
        this.session.duration = durationMinutes;
        this.session.isBreak = false;
        this.session.currentSession += 1;

        return {
            status: 'started',
            duration: durationMinutes,
            session: this.session.currentSession
        };
    }

    /**
     * Get remaining time
     */
    getRemainingTime() {
        if (!this.session.isActive || !this.session.startTime) return null;

        const elapsed = (Date.now() - this.session.startTime) / 1000 / 60; // minutes
        const remaining = this.session.duration - elapsed;

        if (remaining <= 0) {
            return {
                remaining: 0,
                isComplete: true,
                isBreak: this.session.isBreak
            };
        }

        const minutes = Math.floor(remaining);
        const seconds = Math.floor((remaining - minutes) * 60);

        return {
            remaining: remaining,
            minutes: minutes,
            seconds: seconds,
            isComplete: false,
            isBreak: this.session.isBreak
        };
    }

    /**
     * Complete focus session
     */
    completeSession() {
        if (!this.session.isActive) return false;

        const summary = {
            sessionNumber: this.session.currentSession,
            startTime: new Date(this.session.startTime).toISOString(),
            duration: this.session.duration,
            completed: true,
            isBreak: this.session.isBreak
        };

        this.history.push(summary);
        this.session.sessionsCompleted += 1;

        // Save to state
        stateManager.updateFocusSession({
            sessionsCompleted: this.session.sessionsCompleted,
            currentSession: this.session.currentSession
        });

        return summary;
    }

    /**
     * Stop focus session
     */
    stopSession() {
        if (!this.session.isActive) return false;

        this.session.isActive = false;
        this.session.startTime = null;

        if (this.session.interval) {
            clearInterval(this.session.interval);
            this.session.interval = null;
        }

        return true;
    }

    /**
     * Start break
     */
    startBreak(durationMinutes = 5) {
        this.session.isActive = true;
        this.session.isBreak = true;
        this.session.startTime = Date.now();
        this.session.duration = durationMinutes;

        return {
            status: 'break_started',
            duration: durationMinutes
        };
    }

    /**
     * Get session history
     */
    getSessionHistory() {
        return this.history;
    }

    /**
     * Get focus statistics
     */
    getFocusStats() {
        if (this.history.length === 0) {
            return {
                totalSessions: 0,
                totalFocusTime: 0,
                averageSessionDuration: 0,
                longestStreak: 0
            };
        }

        const focusSessions = this.history.filter(h => !h.isBreak);
        const totalTime = focusSessions.reduce((sum, s) => sum + (s.duration || 0), 0);
        const avgDuration = totalTime / focusSessions.length;

        return {
            totalSessions: focusSessions.length,
            totalFocusTime: totalTime,
            averageSessionDuration: Math.round(avgDuration),
            longestStreak: focusSessions.length // Simplified streak
        };
    }

    /**
     * Reset focus session
     */
    resetSession() {
        this.session = {
            isActive: false,
            startTime: null,
            endTime: null,
            duration: 25,
            breakDuration: 5,
            sessionsCompleted: 0,
            currentSession: 0,
            isBreak: false,
            interval: null
        };
        this.history = [];
    }

    /**
     * Get current focus status
     */
    getStatus() {
        return {
            isActive: this.session.isActive,
            currentSession: this.session.currentSession,
            sessionsCompleted: this.session.sessionsCompleted,
            isBreak: this.session.isBreak,
            remaining: this.getRemainingTime()
        };
    }
}

// Initialize focus module
const focusModule = new FocusModule();

// Set up global focus interval for updates
let focusTimerInterval = null;

function updateFocusTimer() {
    if (focusModule.session.isActive) {
        const remaining = focusModule.getRemainingTime();
        if (remaining && remaining.isComplete) {
            focusModule.completeSession();
        }
    }
}

// Run only if focus is active
if (focusModule.session.isActive) {
    focusTimerInterval = setInterval(updateFocusTimer, 1000);
}
