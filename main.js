/**
 * Main Application Entry Point
 * BULAN Study Support System v2.0 - Mobile Optimized
 */

// Detect mobile device
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Initialize application on page load
document.addEventListener('DOMContentLoaded', function() {
    // Focus on input field
    const input = document.getElementById('commandInput');
    if (input) {
        input.focus();
    }

    // Startup sequence
    console.log('%cBULAN Study System v2.0 initialized', 'color: #2dd4bf; font-size: 14px; font-weight: bold;');

    // Auto-load profile if exists
    const profile = profileModule.getProfile();
    if (profile && profile.name !== 'Guest User') {
        terminal.printLine(`Welcome back, ${profile.name}!`, 'output-success');
        terminal.printLine('');
    }

    // Mobile-specific initialization
    if (isMobile()) {
        initializeMobileFeatures();
    }

    // Initialize font size value display
    const fontSizeValue = document.getElementById('fontSizeValue');
    if (fontSizeValue && mobileUtils) {
        fontSizeValue.textContent = mobileUtils.settings.fontSize + 'px';
    }

    // Prevent pull-to-refresh on iOS
    document.body.addEventListener('touchmove', function(e) {
        if (e.touches.length > 1) return;
        const target = e.target;
        const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA';
        const isScroll = target.classList.contains('modal-scroll') || target.classList.contains('autocomplete-dropdown');

        if (!isInput && !isScroll) {
            e.preventDefault();
        }
    }, { passive: false });
});

/**
 * Initialize mobile-specific features
 */
function initializeMobileFeatures() {
    // Show quick commands by default on mobile
    const panel = document.getElementById('quickCommandsPanel');
    if (panel && mobileUtils && mobileUtils.settings.quickCommandsVisible) {
        panel.classList.add('show');
    }

    // Adjust prompt for mobile
    const prompt = document.getElementById('prompt');
    if (prompt) {
        prompt.textContent = '> ';
    }

    // Add swipe to scroll output
    const output = document.getElementById('terminalOutput');
    if (output) {
        let startX = 0;
        output.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });

        output.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            // Swipe detection can be added here if needed
        });
    }

    // Add double-tap to clear
    let lastTap = 0;
    const inputArea = document.querySelector('.terminal-input-area');
    if (inputArea) {
        inputArea.addEventListener('touchend', function(e) {
            const currentTime = new Date().getTime();
            const tapLength = currentTime - lastTap;
            if (tapLength < 300 && tapLength > 0) {
                // Double tap detected - could trigger action
            }
            lastTap = currentTime;
        });
    }

    console.log('%cMobile features initialized', 'color: #10b981');
}

// Handle window unload - save state
window.addEventListener('beforeunload', function() {
    // State is auto-saved to localStorage
    console.log('%cBULAN data auto-saved', 'color: #10b981; font-size: 12px;');
});

// Prevent default terminal behavior for some keys
document.addEventListener('keydown', function(e) {
    // Prevent Ctrl+L from clearing (we use 'clear' command instead)
    if (e.ctrlKey && e.key === 'l') {
        e.preventDefault();
    }

    // Handle Enter on mobile keyboard
    if (e.key === 'Enter') {
        // Already handled in terminalEngine.js
    }
});

// Handle visibility change to pause/resume focus timer
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // App is in background
        if (focusModule && focusModule.session.isActive) {
            focusModule.stopSession();
            if (mobileUtils) {
                mobileUtils.showToast('Focus session paused', 2000);
            }
        }
    } else {
        // App is back in foreground
    }
});

// Global utility functions
window.BULAN = {
    // Get all modules
    getModules: () => ({
        terminal,
        stateManager,
        animalModule,
        quizModule,
        adaptiveQuizEngine,
        caseModule,
        labModule,
        focusModule,
        analyticsModule,
        progressModule,
        notesModule,
        profileModule,
        studyModule,
        mobileUtils
    }),

    // Quick stats
    getStats: () => ({
        quiz: stateManager.getQuizStats(),
        cases: stateManager.getCaseStats(),
        focus: focusModule.getFocusStats()
    }),

    // Export data
    exportData: () => {
        const data = stateManager.exportState();
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bulan_export_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    },

    // Clear all data
    clearAll: () => {
        if (confirm('Are you sure you want to clear all data?')) {
            stateManager.resetAll();
            terminal.printLine('All data cleared. System reset.', 'output-warning');
        }
    },

    // Print system info
    sysInfo: () => {
        const info = {
            version: '2.0.0',
            mobile: isMobile(),
            animals: animalModule.getAllAnimals().length,
            quizQuestions: quizModule.questions.length,
            cases: caseModule.getAllCases().length,
            animals_categories: animalModule.getCategories().length,
            quiz_categories: quizModule.getCategories().length,
            status: 'All systems operational'
        };
        console.table(info);
        return info;
    },

    // Mobile utilities
    mobile: () => {
        if (mobileUtils) {
            return {
                settings: mobileUtils.settings,
                device: mobileUtils.getDeviceInfo(),
                playSound: mobileUtils.playSound.bind(mobileUtils),
                showToast: mobileUtils.showToast.bind(mobileUtils)
            };
        }
    }
};

console.log('%cBULAN System Ready! Type BULAN.sysInfo() in console.', 'color: #10b981; font-size: 12px; font-weight: bold;');
