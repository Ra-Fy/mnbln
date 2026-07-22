/**
 * State Manager Module
 * Handles application state and localStorage persistence
 * BULAN Study Support System v2.0
 */

class StateManager {
    constructor() {
        this.state = {
            profile: this.loadProfile(),
            progress: this.loadProgress(),
            notes: this.loadNotes(),
            quizHistory: this.loadQuizHistory(),
            caseHistory: this.loadCaseHistory(),
            focusSession: this.loadFocusSession(),
            preferences: this.loadPreferences()
        };
    }

    /**
     * Load or create user profile
     */
    loadProfile() {
        const saved = localStorage.getItem('bulan_profile');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            name: 'Guest User',
            createdAt: new Date().toISOString(),
            semester: 1,
            language: 'id',
            totalFocusSessions: 0,
            totalCasesSolved: 0,
            averageQuizScore: 0
        };
    }

    /**
     * Load or create progress data
     */
    loadProgress() {
        const saved = localStorage.getItem('bulan_progress');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            subjectsStudied: {},
            studyTime: 0,
            lastStudyDate: null,
            milestone: 'beginner',
            xp: 0
        };
    }

    /**
     * Load notes
     */
    loadNotes() {
        const saved = localStorage.getItem('bulan_notes');
        if (saved) {
            return JSON.parse(saved);
        }
        return [];
    }

    /**
     * Load quiz history
     */
    loadQuizHistory() {
        const saved = localStorage.getItem('bulan_quiz_history');
        if (saved) {
            return JSON.parse(saved);
        }
        return [];
    }

    /**
     * Load case history
     */
    loadCaseHistory() {
        const saved = localStorage.getItem('bulan_case_history');
        if (saved) {
            return JSON.parse(saved);
        }
        return [];
    }

    /**
     * Load focus session
     */
    loadFocusSession() {
        const saved = localStorage.getItem('bulan_focus_session');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            isActive: false,
            startTime: null,
            duration: 25,
            breakDuration: 5,
            sessionsCompleted: 0
        };
    }

    /**
     * Load preferences
     */
    loadPreferences() {
        const saved = localStorage.getItem('bulan_preferences');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            language: 'id',
            theme: 'dark',
            autoSave: true,
            soundEnabled: false
        };
    }

    /**
     * Update state and persist
     */
    updateState(key, value) {
        this.state[key] = value;
        this.persist(key, value);
    }

    /**
     * Persist state to localStorage
     */
    persist(key, value) {
        const storageKey = `bulan_${key}`;
        localStorage.setItem(storageKey, JSON.stringify(value));
    }

    /**
     * Save profile
     */
    saveProfile(profile) {
        this.state.profile = { ...this.state.profile, ...profile };
        this.persist('profile', this.state.profile);
    }

    /**
     * Save progress
     */
    saveProgress(progress) {
        this.state.progress = { ...this.state.progress, ...progress };
        this.persist('progress', this.state.progress);
    }

    /**
     * Add note
     */
    addNote(note) {
        const newNote = {
            id: Date.now(),
            content: note,
            createdAt: new Date().toISOString(),
            subject: 'General'
        };
        this.state.notes.push(newNote);
        this.persist('notes', this.state.notes);
        return newNote;
    }

    /**
     * Remove note by ID
     */
    removeNote(noteId) {
        this.state.notes = this.state.notes.filter(n => n.id !== noteId);
        this.persist('notes', this.state.notes);
    }

    /**
     * Get all notes
     */
    getNotes() {
        return this.state.notes;
    }

    /**
     * Add quiz attempt
     */
    addQuizAttempt(attempt) {
        this.state.quizHistory.push({
            ...attempt,
            timestamp: new Date().toISOString()
        });
        this.persist('quiz_history', this.state.quizHistory);
    }

    /**
     * Get quiz statistics
     */
    getQuizStats() {
        if (this.state.quizHistory.length === 0) {
            return {
                attempts: 0,
                averageScore: 0,
                bestScore: 0,
                totalQuestions: 0
            };
        }

        const scores = this.state.quizHistory.map(q => q.score || 0);
        const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
        const bestScore = Math.max(...scores);
        const totalQuestions = this.state.quizHistory.reduce((sum, q) => sum + (q.totalQuestions || 0), 0);

        return {
            attempts: this.state.quizHistory.length,
            averageScore: parseFloat(avgScore.toFixed(2)),
            bestScore: bestScore,
            totalQuestions: totalQuestions
        };
    }

    /**
     * Add case attempt
     */
    addCaseAttempt(attempt) {
        this.state.caseHistory.push({
            ...attempt,
            timestamp: new Date().toISOString()
        });
        this.persist('case_history', this.state.caseHistory);
    }

    /**
     * Get case statistics
     */
    getCaseStats() {
        if (this.state.caseHistory.length === 0) {
            return {
                attempts: 0,
                successRate: 0,
                bestScore: 0
            };
        }

        const successful = this.state.caseHistory.filter(c => c.passed).length;
        const successRate = (successful / this.state.caseHistory.length) * 100;
        const bestScore = Math.max(...this.state.caseHistory.map(c => c.score || 0));

        return {
            attempts: this.state.caseHistory.length,
            successRate: parseFloat(successRate.toFixed(2)),
            bestScore: bestScore,
            casesSolved: successful
        };
    }

    /**
     * Update focus session
     */
    updateFocusSession(sessionData) {
        this.state.focusSession = { ...this.state.focusSession, ...sessionData };
        this.persist('focus_session', this.state.focusSession);
    }

    /**
     * Get focus session
     */
    getFocusSession() {
        return this.state.focusSession;
    }

    /**
     * Reset all data
     */
    resetAll() {
        localStorage.clear();
        this.state = {
            profile: this.loadProfile(),
            progress: this.loadProgress(),
            notes: this.loadNotes(),
            quizHistory: this.loadQuizHistory(),
            caseHistory: this.loadCaseHistory(),
            focusSession: this.loadFocusSession(),
            preferences: this.loadPreferences()
        };
    }

    /**
     * Export state as JSON
     */
    exportState() {
        return JSON.stringify(this.state, null, 2);
    }

    /**
     * Get language
     */
    getLanguage() {
        return this.state.preferences.language;
    }

    /**
     * Set language
     */
    setLanguage(lang) {
        this.state.preferences.language = lang;
        this.persist('preferences', this.state.preferences);
    }

    /**
     * Toggle language (ID <-> EN)
     */
    toggleLanguage() {
        const newLang = this.state.preferences.language === 'id' ? 'en' : 'id';
        this.setLanguage(newLang);
        return newLang;
    }
}

// Initialize global state manager
const stateManager = new StateManager();
