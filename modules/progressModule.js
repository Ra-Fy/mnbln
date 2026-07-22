/**
 * Progress Module
 * Track student progress and achievements
 * BULAN Study Support System v2.0
 */

class ProgressModule {
    constructor() {
        this.milestones = [
            { level: 'Beginner', minXP: 0, maxXP: 100 },
            { level: 'Student', minXP: 100, maxXP: 300 },
            { level: 'Intermediate', minXP: 300, maxXP: 600 },
            { level: 'Advanced', minXP: 600, maxXP: 1000 },
            { level: 'Expert', minXP: 1000, maxXP: Infinity }
        ];
    }

    /**
     * Add XP for completing activities
     */
    addXP(activity, points) {
        const currentXP = stateManager.state.progress.xp || 0;
        const newXP = currentXP + points;

        stateManager.saveProgress({
            xp: newXP,
            lastActivityAt: new Date().toISOString()
        });

        return {
            previousXP: currentXP,
            newXP: newXP,
            pointsAdded: points
        };
    }

    /**
     * Record subject study
     */
    recordSubjectStudy(subject, timeMinutes) {
        const progress = stateManager.state.progress;
        if (!progress.subjectsStudied) {
            progress.subjectsStudied = {};
        }

        if (!progress.subjectsStudied[subject]) {
            progress.subjectsStudied[subject] = {
                timeSpent: 0,
                topicsCompleted: 0,
                lastStudiedAt: null
            };
        }

        progress.subjectsStudied[subject].timeSpent += timeMinutes;
        progress.subjectsStudied[subject].lastStudiedAt = new Date().toISOString();

        stateManager.saveProgress(progress);

        // Add XP: 1 XP per minute studied
        this.addXP('study', Math.floor(timeMinutes));

        return progress.subjectsStudied[subject];
    }

    /**
     * Get current level
     */
    getCurrentLevel() {
        const xp = stateManager.state.progress.xp || 0;
        return this.milestones.find(m => xp >= m.minXP && xp < m.maxXP);
    }

    /**
     * Get progress to next level
     */
    getProgressToNextLevel() {
        const xp = stateManager.state.progress.xp || 0;
        const currentLevel = this.getCurrentLevel();

        if (!currentLevel) return null;

        const nextLevel = this.milestones.find(m => m.minXP > currentLevel.minXP);
        if (!nextLevel) return { level: 'Max', xpNeeded: 0, percentComplete: 100 };

        const xpNeeded = nextLevel.minXP - xp;
        const xpInCurrentLevel = currentLevel.maxXP - currentLevel.minXP;
        const xpEarned = xp - currentLevel.minXP;
        const percentComplete = Math.round((xpEarned / xpInCurrentLevel) * 100);

        return {
            currentLevel: currentLevel.level,
            nextLevel: nextLevel.level,
            xpEarned: xpEarned,
            xpNeeded: xpNeeded,
            percentComplete: percentComplete
        };
    }

    /**
     * Get subject progress
     */
    getSubjectProgress() {
        const subjects = stateManager.state.progress.subjectsStudied || {};
        return Object.entries(subjects).map(([subject, data]) => ({
            subject,
            ...data
        }));
    }

    /**
     * Calculate completion percentage
     */
    getCompletionPercentage() {
        const history = stateManager.state.quizHistory || [];
        const cases = stateManager.state.caseHistory || [];
        const focus = focusModule.getFocusStats();

        const totalActivities = history.length + cases.length + focus.totalSessions;
        if (totalActivities === 0) return 0;

        // Base completion on variety of activities
        const hasQuizzed = history.length > 0 ? 1 : 0;
        const hasCases = cases.length > 0 ? 1 : 0;
        const hasFocus = focus.totalSessions > 0 ? 1 : 0;

        const diversity = (hasQuizzed + hasCases + hasFocus) / 3;
        return Math.round(diversity * 100);
    }
}

/**
 * Notes Module
 * Student notes management
 */

class NotesModule {
    constructor() {}

    /**
     * Create new note
     */
    createNote(content, subject = 'General') {
        return stateManager.addNote({ content, subject });
    }

    /**
     * Get all notes
     */
    getAllNotes() {
        return stateManager.getNotes();
    }

    /**
     * Get notes by subject
     */
    getNotesBySubject(subject) {
        return stateManager.getNotes().filter(n => n.subject === subject);
    }

    /**
     * Delete note
     */
    deleteNote(noteId) {
        stateManager.removeNote(noteId);
        return true;
    }

    /**
     * Export notes as text
     */
    exportNotesAsText() {
        const notes = stateManager.getNotes();
        let text = 'BULAN Study System - Notes Export\n';
        text += '=' .repeat(50) + '\n\n';
        text += `Exported at: ${new Date().toLocaleString()}\n\n`;

        const groupedBySubject = {};
        notes.forEach(note => {
            if (!groupedBySubject[note.subject]) {
                groupedBySubject[note.subject] = [];
            }
            groupedBySubject[note.subject].push(note);
        });

        Object.entries(groupedBySubject).forEach(([subject, subjectNotes]) => {
            text += `\n### ${subject}\n`;
            text += '-'.repeat(30) + '\n';
            subjectNotes.forEach(note => {
                text += `\n[${new Date(note.createdAt).toLocaleDateString()}]\n`;
                text += note.content + '\n';
            });
        });

        return text;
    }

    /**
     * Get note stats
     */
    getNotesStats() {
        const notes = stateManager.getNotes();
        const subjects = [...new Set(notes.map(n => n.subject))];

        return {
            totalNotes: notes.length,
            totalSubjects: subjects.length,
            subjects: subjects,
            averageNotesPerSubject: notes.length / Math.max(subjects.length, 1)
        };
    }
}

/**
 * Profile Module
 * User profile management
 */

class ProfileModule {
    constructor() {}

    /**
     * Create user profile
     */
    createProfile(name, semester = 1) {
        const profile = {
            name: name,
            createdAt: new Date().toISOString(),
            semester: semester,
            language: 'id',
            totalFocusSessions: 0,
            totalCasesSolved: 0,
            averageQuizScore: 0
        };

        stateManager.saveProfile(profile);
        return profile;
    }

    /**
     * Get current profile
     */
    getProfile() {
        return stateManager.state.profile;
    }

    /**
     * Update profile
     */
    updateProfile(updates) {
        stateManager.saveProfile(updates);
        return stateManager.state.profile;
    }

    /**
     * Set semester
     */
    setSemester(semester) {
        if (semester < 1 || semester > 8) {
            return { error: 'Semester must be between 1-8' };
        }

        return this.updateProfile({ semester });
    }

    /**
     * Set language
     */
    setLanguage(lang) {
        if (!['id', 'en'].includes(lang)) {
            return { error: 'Language must be "id" or "en"' };
        }

        return this.updateProfile({ language: lang });
    }

    /**
     * Toggle language
     */
    toggleLanguage() {
        const newLang = stateManager.toggleLanguage();
        return this.updateProfile({ language: newLang });
    }

    /**
     * Get profile summary
     */
    getProfileSummary() {
        const profile = this.getProfile();
        const quizStats = stateManager.getQuizStats();
        const caseStats = stateManager.getCaseStats();
        const focusStats = focusModule.getFocusStats();

        return {
            name: profile.name,
            semester: profile.semester,
            createdAt: profile.createdAt,
            daysActive: Math.floor((Date.now() - new Date(profile.createdAt)) / (1000 * 60 * 60 * 24)),
            quizAttempts: quizStats.attempts,
            averageQuizScore: quizStats.averageScore,
            caseAttempts: caseStats.attempts,
            caseSuccessRate: caseStats.successRate,
            focusSessions: focusStats.totalSessions,
            totalFocusHours: Math.round(focusStats.totalFocusTime / 60 * 10) / 10
        };
    }

    /**
     * Reset profile
     */
    resetProfile() {
        stateManager.resetAll();
        return this.createProfile('Guest User', 1);
    }
}

// Initialize modules
const progressModule = new ProgressModule();
const notesModule = new NotesModule();
const profileModule = new ProfileModule();
