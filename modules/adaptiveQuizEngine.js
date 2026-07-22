/**
 * Adaptive Quiz Engine Module
 * Dynamically adjusts quiz difficulty based on user performance
 * BULAN Study Support System v2.0
 */

class AdaptiveQuizEngine {
    constructor() {
        this.userProfile = {
            strongSubjects: {},
            weakSubjects: {},
            averageScore: 0,
            totalAttempts: 0
        };
        this.loadUserProfile();
    }

    /**
     * Load user profile from state manager
     */
    loadUserProfile() {
        const stats = stateManager.getQuizStats();
        this.userProfile.totalAttempts = stats.attempts;
        this.userProfile.averageScore = stats.averageScore;

        const history = stateManager.state.quizHistory;
        if (history && history.length > 0) {
            history.forEach(attempt => {
                if (attempt.category) {
                    if (!this.userProfile.strongSubjects[attempt.category]) {
                        this.userProfile.strongSubjects[attempt.category] = [];
                    }
                    this.userProfile.strongSubjects[attempt.category].push(attempt.score || 0);
                }
            });
        }
    }

    /**
     * Get recommended quiz based on weak subjects
     */
    getRecommendedQuiz(count = 10) {
        const categories = quizModule.getCategories();
        const categoryScores = {};

        categories.forEach(cat => {
            const questions = quizModule.getQuestionsByCategory(cat);
            const history = stateManager.state.quizHistory.filter(h => h.category === cat);

            if (history.length > 0) {
                const avgScore = history.reduce((a, b) => a + (b.score || 0), 0) / history.length;
                categoryScores[cat] = avgScore;
            } else {
                categoryScores[cat] = 50; // Neutral if no history
            }
        });

        // Sort by lowest score (weakest categories)
        const sortedCategories = Object.entries(categoryScores)
            .sort((a, b) => a[1] - b[1])
            .map(entry => entry[0]);

        // Get questions from weakest categories
        const recommendedQuestions = [];
        for (const cat of sortedCategories) {
            const catQuestions = quizModule.getQuestionsByCategory(cat);
            recommendedQuestions.push(...catQuestions);
        }

        return recommendedQuestions.sort(() => 0.5 - Math.random()).slice(0, count);
    }

    /**
     * Get difficulty-adjusted quiz
     */
    getDifficultyAdjustedQuiz(count = 10) {
        const avgScore = this.userProfile.averageScore;
        let selectedQuestions = [];

        if (avgScore < 50) {
            // Struggling: give easy questions
            selectedQuestions = quizModule.getQuestionsByDifficulty('easy').slice(0, count);
        } else if (avgScore < 75) {
            // Average: mix of easy and medium
            const easy = quizModule.getQuestionsByDifficulty('easy');
            const medium = quizModule.getQuestionsByDifficulty('medium');
            selectedQuestions = [...easy.slice(0, count/2), ...medium.slice(0, count/2)];
        } else {
            // Advanced: medium and hard questions
            const medium = quizModule.getQuestionsByDifficulty('medium');
            const hard = quizModule.getQuestionsByDifficulty('hard');
            selectedQuestions = [...medium.slice(0, count/2), ...hard.slice(0, count/2)];
        }

        return selectedQuestions.sort(() => 0.5 - Math.random());
    }

    /**
     * Analyze performance and track weak areas
     */
    analyzePerformance(quizAttempt) {
        const category = quizAttempt.category;
        const score = quizAttempt.score || 0;

        if (!this.userProfile.strongSubjects[category]) {
            this.userProfile.strongSubjects[category] = [];
        }

        this.userProfile.strongSubjects[category].push(score);

        // Update weak subjects tracking
        if (score < 60) {
            if (!this.userProfile.weakSubjects[category]) {
                this.userProfile.weakSubjects[category] = 0;
            }
            this.userProfile.weakSubjects[category]++;
        }

        // Update average
        const allScores = Object.values(this.userProfile.strongSubjects)
            .flat()
            .filter(s => typeof s === 'number');
        this.userProfile.averageScore = allScores.reduce((a, b) => a + b, 0) / allScores.length;
    }

    /**
     * Get improvement suggestions
     */
    getImprovementSuggestions() {
        const suggestions = [];
        const weakCategories = Object.entries(this.userProfile.weakSubjects)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(entry => entry[0]);

        if (weakCategories.length > 0) {
            suggestions.push(`Focus on areas: ${weakCategories.join(', ')}`);
        }

        if (this.userProfile.averageScore < 60) {
            suggestions.push('Start with easier questions to build confidence');
        } else if (this.userProfile.averageScore < 75) {
            suggestions.push('Try medium difficulty questions to challenge yourself');
        } else {
            suggestions.push('You are ready for advanced questions!');
        }

        return suggestions;
    }
}

// Initialize adaptive quiz engine
const adaptiveQuizEngine = new AdaptiveQuizEngine();
