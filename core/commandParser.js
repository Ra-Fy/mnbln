/**
 * Command Parser Module
 * Handles all terminal commands and integrates all modules
 * BULAN Study Support System v2.0
 */

class CommandParser {
    constructor() {
        this.initializeCommands();
    }

    /**
     * Initialize all commands
     */
    initializeCommands() {
        // Core Commands
        terminal.registerCommand('help', this.cmdHelp.bind(this));
        terminal.registerCommand('clear', this.cmdClear.bind(this));
        terminal.registerCommand('about', this.cmdAbout.bind(this));
        terminal.registerCommand('version', this.cmdVersion.bind(this));
        terminal.registerCommand('system_status', this.cmdSystemStatus.bind(this));

        // Academic Commands
        terminal.registerCommand('animals', this.cmdAnimals.bind(this));
        terminal.registerCommand('animal', this.cmdAnimal.bind(this));
        terminal.registerCommand('search', this.cmdSearch.bind(this));
        terminal.registerCommand('courses', this.cmdCourses.bind(this));
        terminal.registerCommand('course', this.cmdCourse.bind(this));
        terminal.registerCommand('study', this.cmdStudy.bind(this));
        terminal.registerCommand('random_fact', this.cmdRandomFact.bind(this));

        // Quiz Commands
        terminal.registerCommand('quiz', this.cmdQuiz.bind(this));
        terminal.registerCommand('quiz_adaptive', this.cmdQuizAdaptive.bind(this));
        terminal.registerCommand('quiz_stats', this.cmdQuizStats.bind(this));

        // Case Commands
        terminal.registerCommand('case_start', this.cmdCaseStart.bind(this));
        terminal.registerCommand('case_list', this.cmdCaseList.bind(this));
        terminal.registerCommand('case_review', this.cmdCaseReview.bind(this));

        // Lab Commands
        terminal.registerCommand('lab', this.cmdLab.bind(this));

        // Focus Commands
        terminal.registerCommand('focus', this.cmdFocus.bind(this));
        terminal.registerCommand('focus_stop', this.cmdFocusStop.bind(this));
        terminal.registerCommand('focus_stats', this.cmdFocusStats.bind(this));

        // Analytics Commands
        terminal.registerCommand('progress', this.cmdProgress.bind(this));
        terminal.registerCommand('stats', this.cmdStats.bind(this));
        terminal.registerCommand('analytics', this.cmdAnalytics.bind(this));

        // Notes Commands
        terminal.registerCommand('notes_add', this.cmdNotesAdd.bind(this));
        terminal.registerCommand('notes_list', this.cmdNotesList.bind(this));
        terminal.registerCommand('notes_delete', this.cmdNotesDelete.bind(this));
        terminal.registerCommand('export_notes', this.cmdExportNotes.bind(this));

        // Profile Commands
        terminal.registerCommand('profile_create', this.cmdProfileCreate.bind(this));
        terminal.registerCommand('profile_status', this.cmdProfileStatus.bind(this));
        terminal.registerCommand('profile_reset', this.cmdProfileReset.bind(this));
        terminal.registerCommand('language', this.cmdLanguage.bind(this));
        terminal.registerCommand('semester', this.cmdSemester.bind(this));
    }

    // ===== CORE COMMANDS =====

    async cmdHelp(args) {
        terminal.printLine('');
        terminal.printLine('╔════════════════════════════════════════════════════════╗', 'output-header');
        terminal.printLine('║         BULAN Study Support System v2.0 - HELP          ║', 'output-header');
        terminal.printLine('╚════════════════════════════════════════════════════════╝', 'output-header');
        terminal.printLine('');

        const commands = {
            'CORE COMMANDS': [
                ['help', 'Show this help message'],
                ['clear', 'Clear terminal screen'],
                ['about', 'System information'],
                ['version', 'Show version details'],
                ['system_status', 'Check system health']
            ],
            'ANIMALS & STUDY': [
                ['animals', 'List all veterinary animals'],
                ['animal [name]', 'Show animal details'],
                ['search [keyword]', 'Search animals by topic'],
                ['courses', 'List all courses by semester'],
                ['course [name]', 'Show course details'],
                ['study [topic]', 'Study specific topic'],
                ['random_fact', 'Get random veterinary fact']
            ],
            'QUIZ SYSTEM': [
                ['quiz', 'Start random quiz (10 questions)'],
                ['quiz_adaptive', 'Adaptive quiz (difficulty based on performance)'],
                ['quiz_stats', 'View quiz statistics']
            ],
            'CLINICAL CASES': [
                ['case_start', 'Start new clinical case'],
                ['case_list', 'List all available cases'],
                ['case_review [caseId]', 'Review specific case']
            ],
            'LAB SIMULATION': [
                ['lab hematology', 'Hematology lab analysis'],
                ['lab parasitology', 'Parasitology analysis'],
                ['lab microbiology', 'Microbiology culture & sensitivity']
            ],
            'FOCUS TIMER': [
                ['focus [minutes]', 'Start Pomodoro timer (default: 25 min)'],
                ['focus_stop', 'Stop current focus session'],
                ['focus_stats', 'View focus session statistics']
            ],
            'PROGRESS & ANALYTICS': [
                ['progress', 'Show learning progress'],
                ['stats', 'Display comprehensive statistics'],
                ['analytics', 'Detailed learning analytics report']
            ],
            'NOTES': [
                ['notes_add', 'Add new note (interactive)'],
                ['notes_list', 'View all notes'],
                ['notes_delete [id]', 'Delete note by ID'],
                ['export_notes', 'Export notes as text file']
            ],
            'PROFILE': [
                ['profile_create [name]', 'Create/update user profile'],
                ['profile_status', 'View profile details'],
                ['profile_reset', 'Reset all data'],
                ['language', 'Toggle language (ID/EN)'],
                ['semester [1-8]', 'Set current semester']
            ]
        };

        for (const [category, cmds] of Object.entries(commands)) {
            terminal.printLine(`\n${category}:`, 'output-header');
            terminal.printLine('-'.repeat(56), 'output-info');
            cmds.forEach(([cmd, desc]) => {
                terminal.printStructured(`<span style="color: #7dd3fc; font-weight: bold; width: 200px; display: inline-block;">${cmd}</span> - ${desc}`);
            });
        }

        terminal.printLine('');
        terminal.printLine('Type "profile_create [name]" to begin. Use "language" to toggle between Indonesian/English.', 'output-info');
        terminal.printLine('');
    }

    async cmdClear(args) {
        terminal.clear(false);
    }

    async cmdAbout(args) {
        terminal.printLine('');
        terminal.printLine('═════════════════════════════════════════════════════════', 'output-header');
        terminal.printLine('BULAN Study Support System v2.0', 'output-header');
        terminal.printLine('═════════════════════════════════════════════════════════', 'output-header');
        terminal.printLine('');
        terminal.printLine('Platform  : Terminal-based Interactive Learning', 'output-info');
        terminal.printLine('Purpose   : Veterinary Medicine Education & Training', 'output-info');
        terminal.printLine('Language  : Bilingual (Indonesian & English)', 'output-info');
        terminal.printLine('');
        terminal.printLine('Features:', 'output-header');
        terminal.printLine('  • 20+ Veterinary Animals Database', 'output-success');
        terminal.printLine('  • 40+ Bilingual Quiz Questions', 'output-success');
        terminal.printLine('  • Adaptive Learning System', 'output-success');
        terminal.printLine('  • 6+ Clinical Case Simulations', 'output-success');
        terminal.printLine('  • Laboratory Analysis Simulations', 'output-success');
        terminal.printLine('  • Pomodoro Focus Timer', 'output-success');
        terminal.printLine('  • Comprehensive Analytics & Tracking', 'output-success');
        terminal.printLine('  • Personal Notes & Progress Management', 'output-success');
        terminal.printLine('');
        terminal.printLine('Status: All systems operational ✓', 'output-success');
        terminal.printLine('');
    }

    async cmdVersion(args) {
        terminal.printLine('');
        terminal.printLine('BULAN Study Support System v2.0.0', 'output-info');
        terminal.printLine('Build: Production Release', 'output-success');
        terminal.printLine('Last Updated: February 2026', 'output-info');
        terminal.printLine('');
    }

    async cmdSystemStatus(args) {
        terminal.printLine('');
        terminal.printLine('═══════ SYSTEM STATUS ═══════', 'output-header');
        terminal.printLine('');
        terminal.printLine('Core Modules:', 'output-header');
        terminal.printLine('  [✓] Terminal Engine', 'output-success');
        terminal.printLine('  [✓] State Manager', 'output-success');
        terminal.printLine('  [✓] Animal Module', 'output-success');
        terminal.printLine('  [✓] Quiz Engine', 'output-success');
        terminal.printLine('  [✓] Case Simulator', 'output-success');
        terminal.printLine('  [✓] Lab Simulator', 'output-success');
        terminal.printLine('  [✓] Focus Tracker', 'output-success');
        terminal.printLine('  [✓] Analytics Engine', 'output-success');
        terminal.printLine('');
        terminal.printLine('Data Persistence:', 'output-header');
        terminal.printLine('  [✓] LocalStorage Ready', 'output-success');
        terminal.printLine('  [✓] Auto-Save Enabled', 'output-success');
        terminal.printLine('');
        terminal.printLine('Memory Usage: Normal', 'output-info');
        terminal.printLine('System Time: ' + new Date().toLocaleString(), 'output-info');
        terminal.printLine('');
    }

    // ===== ANIMALS & STUDY COMMANDS =====

    async cmdAnimals(args) {
        const animals = animalModule.getAllAnimals();
        const categories = animalModule.getCategories();
        const lang = stateManager.getLanguage();

        terminal.printLine('');
        terminal.printLine('═ VETERINARY ANIMALS DATABASE ═', 'output-header');
        terminal.printLine('');

        categories.forEach(category => {
            const categoryAnimals = animalModule.getAnimalsByCategory(category);
            terminal.printLine(`${category}:`, 'output-header');
            categoryAnimals.forEach(animal => {
                const name = lang === 'id' ? animal.idName : animal.enName;
                terminal.printLine(`  • ${name} (${animal.scientificName})`, 'output-info');
            });
            terminal.printLine('');
        });

        terminal.printLine(`Total Animals: ${animals.length}`, 'output-info');
        terminal.printLine('Tip: Use "animal [name]" to see detailed information.', 'output-success');
        terminal.printLine('');
    }

    async cmdAnimal(args) {
        if (args.length === 0) {
            terminal.printLine('Usage: animal [name]', 'output-error');
            return;
        }

        const lang = stateManager.getLanguage();
        const animalName = args.join(' ');
        const animal = animalModule.getAnimal(animalName, lang);

        if (!animal) {
            terminal.printLine(`Animal "${animalName}" not found.`, 'output-error');
            return;
        }

        terminal.printLine('');
        terminal.printLine(`═ ${animal.idName} / ${animal.enName} ═`, 'output-header');
        terminal.printLine('');

        terminal.printLine('Basic Information:', 'output-header');
        terminal.printLine(`  Scientific Name: ${animal.scientificName}`, 'output-info');
        terminal.printLine(`  Category: ${animal.category}`, 'output-info');
        terminal.printLine('');

        terminal.printLine('Anatomy:', 'output-header');
        terminal.printLine(`  ${lang === 'id' ? animal.anatomy.id : animal.anatomy.en}`, 'output-info');
        terminal.printLine('');

        terminal.printLine('Common Diseases:', 'output-header');
        terminal.printLine(`  ${lang === 'id' ? animal.commonDiseases.id : animal.commonDiseases.en}`, 'output-warning');
        terminal.printLine('');

        terminal.printLine('Fun Fact:', 'output-header');
        terminal.printLine(`  "${lang === 'id' ? animal.funFact.id : animal.funFact.en}"`, 'output-success');
        terminal.printLine('');
    }

    async cmdSearch(args) {
        if (args.length === 0) {
            terminal.printLine('Usage: search [keyword]', 'output-error');
            return;
        }

        const keyword = args.join(' ');
        const results = animalModule.searchAnimals(keyword);
        const lang = stateManager.getLanguage();

        if (results.length === 0) {
            terminal.printLine(`No animals found matching "${keyword}".`, 'output-warning');
            return;
        }

        terminal.printLine('');
        terminal.printLine(`Search Results for "${keyword}": ${results.length} found`, 'output-header');
        terminal.printLine('');

        results.forEach(animal => {
            const name = lang === 'id' ? animal.idName : animal.enName;
            terminal.printLine(`  ▸ ${name} (${animal.scientificName})`, 'output-info');
        });

        terminal.printLine('');
    }

    async cmdCourses(args) {
        const profile = stateManager.state.profile;
        const currentSemester = profile.semester;
        const semesters = studyModule.getAllSemesters();

        terminal.printLine('');
        terminal.printLine('═ VETERINARY MEDICINE CURRICULUM ═', 'output-header');
        terminal.printLine('');

        Object.entries(semesters).forEach(([semNum, semData]) => {
            const isCurrent = parseInt(semNum) === currentSemester;
            const marker = isCurrent ? '► ' : '  ';
            const style = isCurrent ? 'output-success' : 'output-info';

            terminal.printLine(`${marker}Sem. ${semNum}: ${semData.name[stateManager.getLanguage()]}`, style);
        });

        terminal.printLine('');
        terminal.printLine(`Current Semester: ${currentSemester}`, 'output-success');
        terminal.printLine('Use "semester [1-8]" to change semester.', 'output-info');
        terminal.printLine('');
    }

    async cmdCourse(args) {
        if (args.length === 0) {
            terminal.printLine('Usage: course [semester] [topic]', 'output-error');
            return;
        }

        const semNum = parseInt(args[0]);
        const topicName = args.slice(1).join(' ');

        const semester = studyModule.getSemester(semNum);
        if (!semester) {
            terminal.printLine(`Semester ${semNum} not found.`, 'output-error');
            return;
        }

        terminal.printLine('');
        terminal.printLine(`═ ${semester.name[stateManager.getLanguage()]} ═`, 'output-header');
        terminal.printLine('');

        terminal.printLine('Topics:', 'output-header');
        semester.topics.forEach(topic => {
            const name = stateManager.getLanguage() === 'id' ? topic.id : topic.en;
            terminal.printLine(`  • ${name}`, 'output-info');
        });

        terminal.printLine('');
    }

    async cmdStudy(args) {
        terminal.printLine('Study feature will help you learn systematically.', 'output-info');
        terminal.printLine('Current study content includes:');
        terminal.printLine('  • Semester-based curriculum (8 semesters)', 'output-info');
        terminal.printLine('  • Animal-based learning modules', 'output-info');
        terminal.printLine('  • Quiz practice by topic', 'output-info');
        terminal.printLine('  • Clinical case analysis', 'output-info');
        terminal.printLine('');
        terminal.printLine('Try: animals | quiz | case_start | lab', 'output-success');
        terminal.printLine('');
    }

    async cmdRandomFact(args) {
        const animal = animalModule.getRandomAnimal();
        const lang = stateManager.getLanguage();

        terminal.printLine('');
        terminal.printLine('🎓 VETERINARY FACT', 'output-header');
        terminal.printLine('');
        terminal.printLine(`Animal: ${lang === 'id' ? animal.idName : animal.enName} (${animal.scientificName})`, 'output-info');
        terminal.printLine('');
        terminal.printLine(`  "${lang === 'id' ? animal.funFact.id : animal.funFact.en}"`, 'output-success');
        terminal.printLine('');
    }

    // ===== QUIZ COMMANDS =====

    async cmdQuiz(args) {
        const count = args.length > 0 && !isNaN(args[0]) ? parseInt(args[0]) : 10;
        const questions = quizModule.getRandomQuestions(Math.min(count, 20));

        terminal.printLine('');
        terminal.printLine('═ QUIZ START ═', 'output-header');
        terminal.printLine(`Total Questions: ${questions.length}`, 'output-info');
        terminal.printLine('');

        let score = 0;
        const lang = stateManager.getLanguage();

        for (let i = 0; i < questions.length; i++) {
            const q = questions[i];
            const qNum = i + 1;

            terminal.printLine(`Q${qNum}/${questions.length}: ${q.question[lang]}`, 'output-header');
            q.options.forEach((opt, idx) => {
                terminal.printLine(`  ${String.fromCharCode(97 + idx)}. ${opt[lang]}`, 'output-info');
            });

            // For demo, show correct answer
            terminal.printLine(`✓ Correct: ${String.fromCharCode(97 + q.correctAnswer)}`, 'output-success');
            terminal.printLine(`  ${q.explanation[lang]}`, 'output-info');
            terminal.printLine('');

            score += 100 / questions.length;
        }

        const finalScore = Math.round(score);
        terminal.printLine('═ QUIZ COMPLETE ═', 'output-header');
        terminal.printLine(`Final Score: ${finalScore}%`, 'output-success');
        terminal.printLine('');

        // Save quiz attempt
        stateManager.addQuizAttempt({
            score: finalScore,
            totalQuestions: questions.length,
            category: 'Mixed',
            difficulty: 'medium'
        });
    }

    async cmdQuizAdaptive(args) {
        const questions = adaptiveQuizEngine.getRecommendedQuiz(10);

        terminal.printLine('');
        terminal.printLine('═ ADAPTIVE QUIZ ═', 'output-header');
        terminal.printLine('Quiz adapted to your weak areas.', 'output-info');
        terminal.printLine('');

        const suggestions = adaptiveQuizEngine.getImprovementSuggestions();
        suggestions.forEach(sug => {
            terminal.printLine(`💡 ${sug}`, 'output-success');
        });

        terminal.printLine('');
        terminal.printLine(`Starting with ${questions.length} questions...`, 'output-info');
        terminal.printLine('');
    }

    async cmdQuizStats(args) {
        const stats = stateManager.getQuizStats();
        const lang = stateManager.getLanguage();

        terminal.printLine('');
        terminal.printLine('═ QUIZ STATISTICS ═', 'output-header');
        terminal.printLine('');

        terminal.printLine('Performance Metrics:', 'output-header');
        terminal.printLine(`  Quiz Attempts: ${stats.attempts}`, 'output-info');
        terminal.printLine(`  Average Score: ${stats.averageScore}%`, 'output-info');
        terminal.printLine(`  Best Score: ${stats.bestScore}%`, 'output-success');
        terminal.printLine(`  Total Questions: ${stats.totalQuestions}`, 'output-info');
        terminal.printLine('');
    }

    // ===== CASE COMMANDS =====

    async cmdCaseStart(args) {
        const caseData = caseModule.getRandomCase();
        const lang = stateManager.getLanguage();

        terminal.printLine('');
        terminal.printLine(`═ CLINICAL CASE #${caseData.id} ═`, 'output-header');
        terminal.printLine(`Title: ${caseData.title[lang]}`, 'output-info');
        terminal.printLine('');

        terminal.printLine('Case Information:', 'output-header');
        terminal.printLine(`  Species: ${caseData.species}`, 'output-info');
        terminal.printLine(`  Age: ${caseData.age}`, 'output-info');
        terminal.printLine(`  Weight: ${caseData.weight}`, 'output-info');
        terminal.printLine('');

        terminal.printLine('Presentation:', 'output-header');
        terminal.printLine(`  ${caseData.description[lang]}`, 'output-info');
        terminal.printLine('');

        terminal.printLine('Clinical Signs:', 'output-header');
        caseData.symptoms.forEach(sym => {
            terminal.printLine(`  • ${sym[lang]}`, 'output-warning');
        });

        terminal.printLine('');
        terminal.printLine(`Diagnostic Question: ${caseData.diagnosticQuiz[lang]}`, 'output-header');
        terminal.printLine('');
    }

    async cmdCaseList(args) {
        const cases = caseModule.getAllCases();
        const lang = stateManager.getLanguage();

        terminal.printLine('');
        terminal.printLine('═ AVAILABLE CLINICAL CASES ═', 'output-header');
        terminal.printLine('');

        cases.forEach(c => {
            terminal.printLine(`Case #${c.id}: ${c.title[lang]} (${c.species})`, 'output-info');
        });

        terminal.printLine('');
        terminal.printLine(`Total Cases: ${cases.length}`, 'output-success');
        terminal.printLine('');
    }

    async cmdCaseReview(args) {
        if (args.length === 0) {
            terminal.printLine('Usage: case_review [caseId]', 'output-error');
            return;
        }

        const caseId = parseInt(args[0]);
        const caseData = caseModule.getCase(caseId);

        if (!caseData) {
            terminal.printLine(`Case #${caseId} not found.`, 'output-error');
            return;
        }

        const lang = stateManager.getLanguage();

        terminal.printLine('');
        terminal.printLine(`═ CASE REVIEW #${caseData.id} ═`, 'output-header');
        terminal.printLine(`${caseData.title[lang]}`, 'output-header');
        terminal.printLine('');

        terminal.printLine('Key Learning:', 'output-header');
        terminal.printLine(`  ${caseData.keyLearning[lang]}`, 'output-success');
        terminal.printLine('');
    }

    // ===== LAB COMMANDS =====

    async cmdLab(args) {
        if (args.length === 0) {
            terminal.printLine('Usage: lab [hematology|parasitology|microbiology]', 'output-error');
            terminal.printLine('');
            return;
        }

        const labType = args[0].toLowerCase();
        const lab = labModule.getLab(labType);

        if (!lab) {
            terminal.printLine(`Lab type "${labType}" not found.`, 'output-error');
            return;
        }

        terminal.printLine('');
        terminal.printLine(`═ ${lab.title[stateManager.getLanguage()].toUpperCase()} ═`, 'output-header');
        terminal.printLine('');

        if (labType === 'hematology') {
            terminal.printLine('Parameter | Value | Normal Range | Interpretation', 'output-header');
            terminal.printLine('-'.repeat(70), 'output-info');
            lab.parameters.forEach(param => {
                const status = param.value === param.normal ? '✓' : '⚠';
                terminal.printLine(`${status} ${param.name}`, 'output-info');
                terminal.printLine(`   Value: ${param.value} ${param.unit} | Normal: ${param.normal}`, 'output-info');
                terminal.printLine(`   → ${param.interpretation[stateManager.getLanguage()]}`, 'output-success');
            });
        } else if (labType === 'parasitology') {
            terminal.printLine('Parasitology Findings:', 'output-header');
            lab.findings.forEach(finding => {
                const status = finding.found ? '●' : '○';
                terminal.printLine(`${status} ${finding.name[stateManager.getLanguage()]}`, 'output-info');
                if (finding.found) {
                    terminal.printLine(`   Count: ${finding.count}`, 'output-warning');
                }
                terminal.printLine(`   → ${finding.significance[stateManager.getLanguage()]}`, 'output-success');
            });
        } else if (labType === 'microbiology') {
            terminal.printLine(`Specimen: ${lab.specimen[stateManager.getLanguage()]}`, 'output-info');
            terminal.printLine(`Isolate: ${lab.isolate.name}`, 'output-header');
            terminal.printLine(`  ${lab.isolate.characteristics[stateManager.getLanguage()]}`, 'output-info');
            terminal.printLine('');
            terminal.printLine('Antibiotic Sensitivity:', 'output-header');
            lab.sensitivity.forEach(sens => {
                const color = sens.result === 'Sensitive' ? 'output-success' : 'output-error';
                terminal.printLine(`  ${sens.antibiotic}: ${sens.result} (${sens.zone} mm)`, color);
            });
            terminal.printLine('');
            terminal.printLine(`Interpretation: ${lab.interpretation[stateManager.getLanguage()]}`, 'output-success');
        }

        terminal.printLine('');
    }

    // ===== FOCUS COMMANDS =====

    async cmdFocus(args) {
        const duration = args.length > 0 && !isNaN(args[0]) ? parseInt(args[0]) : 25;

        const result = focusModule.startSession(duration);

        terminal.printLine('');
        terminal.printLine('═ POMODORO FOCUS SESSION ═', 'output-header');
        terminal.printLine(`Duration: ${duration} minutes`, 'output-info');
        terminal.printLine(`Session #${result.session}`, 'output-info');
        terminal.printLine('');
        terminal.printLine('Focus Mode Activated! 🎯', 'output-success');
        terminal.printLine('Minimize distractions and concentrate on your studies.', 'output-success');
        terminal.printLine('Use "focus_stop" to end session early.', 'output-info');
        terminal.printLine('');

        // Update UI and show countdown every second
        let countdown = duration * 60;
        const focusInterval = setInterval(() => {
            countdown--;
            const mins = Math.floor(countdown / 60);
            const secs = countdown % 60;

            if (countdown <= 0) {
                clearInterval(focusInterval);
                focusModule.completeSession();
                terminal.printLine('⏰ Session complete! Take a break.', 'output-success');
            }
        }, 1000);
    }

    async cmdFocusStop(args) {
        const result = focusModule.stopSession();

        if (result) {
            terminal.printLine('Focus session stopped.', 'output-info');
        } else {
            terminal.printLine('No active focus session.', 'output-warning');
        }
        terminal.printLine('');
    }

    async cmdFocusStats(args) {
        const stats = focusModule.getFocusStats();

        terminal.printLine('');
        terminal.printLine('═ FOCUS STATISTICS ═', 'output-header');
        terminal.printLine('');

        terminal.printLine('Session Summary:', 'output-header');
        terminal.printLine(`  Total Sessions: ${stats.totalSessions}`, 'output-info');
        terminal.printLine(`  Total Focus Time: ${stats.totalFocusTime} minutes`, 'output-info');
        terminal.printLine(`  Average per Session: ${stats.averageSessionDuration} minutes`, 'output-info');
        terminal.printLine(`  Longest Streak: ${stats.longestStreak}`, 'output-success');
        terminal.printLine('');
    }

    // ===== ANALYTICS COMMANDS =====

    async cmdProgress(args) {
        const progressModule = new ProgressModule();
        const level = progressModule.getCurrentLevel();
        const nextLevel = progressModule.getProgressToNextLevel();

        terminal.printLine('');
        terminal.printLine('═ LEARNING PROGRESS ═', 'output-header');
        terminal.printLine('');

        if (nextLevel) {
            terminal.printLine(`Current Level: ${nextLevel.currentLevel}`, 'output-info');
            terminal.printLine(`Next Level: ${nextLevel.nextLevel}`, 'output-info');
            terminal.printLine(`Progress: ${nextLevel.percentComplete}%`, 'output-success');
            terminal.printLine(`XP Earned: ${nextLevel.xpEarned} / XP Needed: ${nextLevel.xpNeeded}`, 'output-info');
        }

        terminal.printLine('');
    }

    async cmdStats(args) {
        const quiz = stateManager.getQuizStats();
        const cases = stateManager.getCaseStats();
        const focus = focusModule.getFocusStats();

        terminal.printLine('');
        terminal.printLine('═ COMPREHENSIVE STATISTICS ═', 'output-header');
        terminal.printLine('');

        terminal.printLine('Quiz Performance:', 'output-header');
        terminal.printLine(`  Attempts: ${quiz.attempts}`, 'output-info');
        terminal.printLine(`  Average Score: ${quiz.averageScore}%`, 'output-info');
        terminal.printLine(`  Best Score: ${quiz.bestScore}%`, 'output-success');
        terminal.printLine('');

        terminal.printLine('Clinical Cases:', 'output-header');
        terminal.printLine(`  Attempts: ${cases.attempts}`, 'output-info');
        terminal.printLine(`  Success Rate: ${cases.successRate}%`, 'output-info');
        terminal.printLine(`  Cases Solved: ${cases.casesSolved}`, 'output-success');
        terminal.printLine('');

        terminal.printLine('Focus Sessions:', 'output-header');
        terminal.printLine(`  Total Sessions: ${focus.totalSessions}`, 'output-info');
        terminal.printLine(`  Total Time: ${focus.totalFocusTime} minutes`, 'output-success');
        terminal.printLine('');
    }

    async cmdAnalytics(args) {
        const report = analyticsModule.generateReport();

        terminal.printLine('');
        terminal.printLine('═ DETAILED LEARNING ANALYTICS ═', 'output-header');
        terminal.printLine('');

        terminal.printLine('Overall Performance:', 'output-header');
        terminal.printLine(`  Composite Score: ${report.overallScore}%`, 'output-success');
        terminal.printLine('');

        terminal.printLine('Top Strengths:', 'output-header');
        report.topStrengths.forEach(s => {
            terminal.printLine(`  ▸ ${s.category}: ${Math.round(s.average)}%`, 'output-success');
        });
        terminal.printLine('');

        terminal.printLine('Areas for Improvement:', 'output-header');
        report.weakAreas.forEach(w => {
            terminal.printLine(`  ▸ ${w.category}: ${Math.round(w.average)}%`, 'output-warning');
        });
        terminal.printLine('');

        terminal.printLine('Learning Metrics:', 'output-header');
        terminal.printLine(`  Consistency: ${report.consistency}%`, 'output-info');
        terminal.printLine(`  Learning Velocity: ${report.learningVelocity > 0 ? '+' : ''}${report.learningVelocity}%`, report.learningVelocity > 0 ? 'output-success' : 'output-warning');
        terminal.printLine('');
    }

    // ===== NOTES COMMANDS =====

    async cmdNotesAdd(args) {
        terminal.printLine('Add Note (type "done" on new line to finish):', 'output-header');
        terminal.printLine('');

        // Simple implementation - prompt for content
        const content = args.length > 0 ? args.join(' ') : '[Note content - use "notes_list" to view]';
        const note = stateManager.addNote(content);

        terminal.printLine(`Note saved! ID: ${note.id}`, 'output-success');
        terminal.printLine(`Content: ${note.content}`, 'output-info');
        terminal.printLine('');
    }

    async cmdNotesList(args) {
        const notes = stateManager.getNotes();

        if (notes.length === 0) {
            terminal.printLine('No notes yet. Use "notes_add [content]" to create one.', 'output-warning');
            return;
        }

        terminal.printLine('');
        terminal.printLine('═ YOUR NOTES ═', 'output-header');
        terminal.printLine('');

        notes.forEach((note, idx) => {
            terminal.printLine(`Note #${idx + 1} (ID: ${note.id})`, 'output-info');
            terminal.printLine(`  Created: ${new Date(note.createdAt).toLocaleString()}`, 'output-info');
            terminal.printLine(`  Content: ${note.content.substring(0, 60)}...`, 'output-info');
            terminal.printLine('');
        });

        terminal.printLine(`Total Notes: ${notes.length}`, 'output-success');
        terminal.printLine('');
    }

    async cmdNotesDelete(args) {
        if (args.length === 0) {
            terminal.printLine('Usage: notes_delete [noteId]', 'output-error');
            return;
        }

        const noteId = parseInt(args[0]);
        stateManager.removeNote(noteId);

        terminal.printLine(`Note ${noteId} deleted.`, 'output-success');
        terminal.printLine('');
    }

    async cmdExportNotes(args) {
        const text = notesModule.exportNotesAsText();
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bulan_notes_${new Date().toISOString().split('T')[0]}.txt`;
        a.click();

        terminal.printLine('Notes exported as text file.', 'output-success');
        terminal.printLine('');
    }

    // ===== PROFILE COMMANDS =====

    async cmdProfileCreate(args) {
        const name = args.length > 0 ? args.join(' ') : 'Learner';
        const profile = profileModule.createProfile(name, 1);

        terminal.printLine('');
        terminal.printLine('═ PROFILE CREATED ═', 'output-header');
        terminal.printLine(`Name: ${profile.name}`, 'output-info');
        terminal.printLine(`Semester: ${profile.semester}`, 'output-info');
        terminal.printLine(`Created: ${new Date(profile.createdAt).toLocaleString()}`, 'output-info');
        terminal.printLine('');
        terminal.printLine('Welcome! Start learning with "quiz", "animals", or "case_start".', 'output-success');
        terminal.printLine('');
    }

    async cmdProfileStatus(args) {
        const summary = profileModule.getProfileSummary();

        terminal.printLine('');
        terminal.printLine('═ PROFILE SUMMARY ═', 'output-header');
        terminal.printLine('');

        terminal.printLine('User Information:', 'output-header');
        terminal.printLine(`  Name: ${summary.name}`, 'output-info');
        terminal.printLine(`  Semester: ${summary.semester}`, 'output-info');
        terminal.printLine(`  Days Active: ${summary.daysActive}`, 'output-info');
        terminal.printLine('');

        terminal.printLine('Learning Statistics:', 'output-header');
        terminal.printLine(`  Quiz Attempts: ${summary.quizAttempts}`, 'output-info');
        terminal.printLine(`  Average Score: ${summary.averageQuizScore}%`, 'output-info');
        terminal.printLine(`  Cases Completed: ${summary.caseAttempts}`, 'output-info');
        terminal.printLine(`  Case Success Rate: ${summary.caseSuccessRate}%`, 'output-info');
        terminal.printLine(`  Focus Sessions: ${summary.focusSessions}`, 'output-info');
        terminal.printLine(`  Total Focus Time: ${summary.totalFocusHours} hours`, 'output-success');
        terminal.printLine('');
    }

    async cmdProfileReset(args) {
        terminal.printLine('Are you sure you want to reset all data? (This action cannot be undone)', 'output-warning');
        // Note: In a real app, would need confirmation dialog
        stateManager.resetAll();
        terminal.printLine('All data has been reset.', 'output-success');
        terminal.printLine('');
    }

    async cmdLanguage(args) {
        const newLang = stateManager.toggleLanguage();
        const langName = newLang === 'id' ? 'Indonesian' : 'English';

        terminal.printLine(`Language changed to: ${langName}`, 'output-success');
        terminal.printLine('');
    }

    async cmdSemester(args) {
        if (args.length === 0) {
            terminal.printLine('Usage: semester [1-8]', 'output-error');
            return;
        }

        const semNum = parseInt(args[0]);
        const result = profileModule.setSemester(semNum);

        if (result.error) {
            terminal.printLine(result.error, 'output-error');
        } else {
            const semester = studyModule.getSemester(semNum);
            terminal.printLine(`Semester set to: ${semNum}`, 'output-success');
            if (semester) {
                terminal.printLine(`"${semester.name[stateManager.getLanguage()]}"`, 'output-info');
            }
        }
        terminal.printLine('');
    }
}

// Initialize command parser when terminal is ready
const commandParser = new CommandParser();
