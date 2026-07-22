/**
 * Analytics Module
 * Comprehensive learning analytics and insights
 * BULAN Study Support System v2.0
 */

class AnalyticsModule {
    constructor() {
        this.analytics = {};
        this.updateAnalytics();
    }

    /**
     * Update analytics from state
     */
    updateAnalytics() {
        const quizStats = stateManager.getQuizStats();
        const caseStats = stateManager.getCaseStats();
        const focusStats = focusModule.getFocusStats();

        this.analytics = {
            quiz: quizStats,
            cases: caseStats,
            focus: focusStats,
            profile: stateManager.state.profile,
            progress: stateManager.state.progress
        };
    }

    /**
     * Get top strengths
     */
    getTopStrengths() {
        const history = stateManager.state.quizHistory;
        if (!history || history.length === 0) return [];

        const categoryScores = {};
        history.forEach(attempt => {
            if (attempt.category) {
                if (!categoryScores[attempt.category]) {
                    categoryScores[attempt.category] = [];
                }
                categoryScores[attempt.category].push(attempt.score || 0);
            }
        });

        const avgsByCategory = Object.entries(categoryScores)
            .map(([category, scores]) => ({
                category,
                average: scores.reduce((a, b) => a + b, 0) / scores.length
            }))
            .sort((a, b) => b.average - a.average)
            .slice(0, 3);

        return avgsByCategory;
    }

    /**
     * Get weakest areas
     */
    getWeakestAreas() {
        const history = stateManager.state.quizHistory;
        if (!history || history.length === 0) return [];

        const categoryScores = {};
        history.forEach(attempt => {
            if (attempt.category) {
                if (!categoryScores[attempt.category]) {
                    categoryScores[attempt.category] = [];
                }
                categoryScores[attempt.category].push(attempt.score || 0);
            }
        });

        const avgsByCategory = Object.entries(categoryScores)
            .map(([category, scores]) => ({
                category,
                average: scores.reduce((a, b) => a + b, 0) / scores.length
            }))
            .sort((a, b) => a.average - b.average)
            .slice(0, 3);

        return avgsByCategory;
    }

    /**
     * Get consistency metric
     */
    getConsistency() {
        const history = stateManager.state.quizHistory;
        if (history.length < 2) return 0;

        const scores = history.map(h => h.score || 0);
        const mean = scores.reduce((a, b) => a + b, 0) / scores.length;
        const variance = scores.reduce((sum, score) => sum + Math.pow(score - mean, 2), 0) / scores.length;
        const stdDev = Math.sqrt(variance);

        // Consistency score: higher is more consistent (lower std dev)
        return Math.max(0, 100 - stdDev);
    }

    /**
     * Get learning velocity
     */
    getLearningVelocity() {
        const history = stateManager.state.quizHistory.slice(-5);
        if (history.length < 2) return 0;

        const scores = history.map(h => h.score || 0);
        const oldScore = scores[0];
        const newScore = scores[scores.length - 1];

        return newScore - oldScore;
    }

    /**
     * Get study time summary
     */
    getStudyTimeSummary() {
        const focusStats = focusModule.getFocusStats();
        return {
            totalMinutes: focusStats.totalFocusTime,
            totalHours: Math.round(focusStats.totalFocusTime / 60 * 10) / 10,
            totalSessions: focusStats.totalSessions,
            averagePerSession: focusStats.averageSessionDuration
        };
    }

    /**
     * Get overall progress score
     */
    getOverallScore() {
        const quizAvg = this.analytics.quiz.averageScore || 0;
        const caseSuccess = this.analytics.cases.successRate || 0;

        return Math.round((quizAvg * 0.6 + caseSuccess * 0.4));
    }

    /**
     * Generate report
     */
    generateReport(lang = 'id') {
        this.updateAnalytics();

        const strengths = this.getTopStrengths();
        const weaknesses = this.getWeakestAreas();
        const consistency = this.getConsistency();
        const velocity = this.getLearningVelocity();
        const overall = this.getOverallScore();

        return {
            overallScore: overall,
            quizPerformance: this.analytics.quiz,
            casePerformance: this.analytics.cases,
            focusStats: this.analytics.focus,
            topStrengths: strengths,
            weakAreas: weaknesses,
            consistency: Math.round(consistency),
            learningVelocity: Math.round(velocity),
            generatedAt: new Date().toISOString()
        };
    }
}

// Initialize analytics module
const analyticsModule = new AnalyticsModule();
