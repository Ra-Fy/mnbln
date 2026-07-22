/**
 * Mobile Utilities Module
 * Handles mobile-specific features: settings, themes, touch events
 * BULAN Study Support System v2.0
 */

class MobileUtilities {
    constructor() {
        this.settings = this.loadSettings();
        this.initializeMobileUI();
    }

    /**
     * Load settings from localStorage
     */
    loadSettings() {
        const saved = localStorage.getItem('bulan_mobile_settings');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            fontSize: 14,
            theme: 'dark',
            soundEnabled: false,
            quickCommandsVisible: true
        };
    }

    /**
     * Save settings
     */
    saveSettings() {
        localStorage.setItem('bulan_mobile_settings', JSON.stringify(this.settings));
    }

    /**
     * Initialize mobile UI
     */
    initializeMobileUI() {
        this.setupHeaderButtons();
        this.setupQuickCommands();
        this.setupSettingsModal();
        this.setupHelpModal();
        this.applySettings();
        this.preventIOSZoom();
        this.handleOrientation();
    }

    /**
     * Setup header button events
     */
    setupHeaderButtons() {
        const fontSizeBtn = document.getElementById('fontSizeBtn');
        const helpBtn = document.getElementById('helpBtn');
        const settingsBtn = document.getElementById('settingsBtn');

        if (fontSizeBtn) {
            fontSizeBtn.addEventListener('click', () => {
                this.showFontSizeOptions();
            });
        }

        if (helpBtn) {
            helpBtn.addEventListener('click', () => {
                const modal = document.getElementById('helpModal');
                if (modal) {
                    modal.classList.add('show');
                }
            });
        }

        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => {
                const modal = document.getElementById('settingsModal');
                if (modal) {
                    modal.classList.add('show');
                }
            });
        }
    }

    /**
     * Show font size options
     */
    showFontSizeOptions() {
        const modal = document.getElementById('settingsModal');
        if (modal) {
            modal.classList.add('show');
            // Scroll to font size control
            setTimeout(() => {
                const slider = document.getElementById('fontSizeSlider');
                if (slider && modal.querySelector('.modal-body')) {
                    modal.querySelector('.modal-body').scrollTop = 0;
                }
            }, 100);
        }
    }

    /**
     * Setup quick commands panel
     */
    setupQuickCommands() {
        const quickCmds = document.querySelectorAll('.quick-cmd');
        quickCmds.forEach(btn => {
            btn.addEventListener('click', () => {
                const cmd = btn.getAttribute('data-cmd');
                if (cmd && terminal && terminal.input) {
                    terminal.input.value = cmd;
                    terminal.input.focus();

                    // Visual feedback
                    btn.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        btn.style.transform = 'scale(1)';
                    }, 100);
                }
            });

            // Touch feedback
            btn.addEventListener('touchstart', function() {
                this.style.opacity = '0.7';
            });
            btn.addEventListener('touchend', function() {
                this.style.opacity = '1';
            });
        });

        // Show/hide based on setting
        this.updateQuickCommandsVisibility();
    }

    /**
     * Update quick commands visibility
     */
    updateQuickCommandsVisibility() {
        const panel = document.getElementById('quickCommandsPanel');
        if (panel) {
            if (this.settings.quickCommandsVisible) {
                panel.classList.add('show');
            } else {
                panel.classList.remove('show');
            }
        }
    }

    /**
     * Setup settings modal
     */
    setupSettingsModal() {
        const fontSizeSlider = document.getElementById('fontSizeSlider');
        const themeSelect = document.getElementById('themeSelect');
        const soundToggle = document.getElementById('soundToggle');
        const quickCmdToggle = document.getElementById('quickCmdToggle');

        if (fontSizeSlider) {
            fontSizeSlider.value = this.settings.fontSize;
            fontSizeSlider.addEventListener('input', (e) => {
                this.settings.fontSize = parseInt(e.target.value);
                this.applyFontSize();
                this.saveSettings();
                document.getElementById('fontSizeValue').textContent = this.settings.fontSize + 'px';
            });
        }

        if (themeSelect) {
            themeSelect.value = this.settings.theme;
            themeSelect.addEventListener('change', (e) => {
                this.settings.theme = e.target.value;
                this.applyTheme();
                this.saveSettings();
            });
        }

        if (soundToggle) {
            soundToggle.checked = this.settings.soundEnabled;
            soundToggle.addEventListener('change', (e) => {
                this.settings.soundEnabled = e.target.checked;
                this.saveSettings();
            });
        }

        if (quickCmdToggle) {
            quickCmdToggle.checked = this.settings.quickCommandsVisible;
            quickCmdToggle.addEventListener('change', (e) => {
                this.settings.quickCommandsVisible = e.target.checked;
                this.updateQuickCommandsVisibility();
                this.saveSettings();
            });
        }

        // Modal backdrop click
        const modal = document.getElementById('settingsModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('show');
                }
            });
        }
    }

    /**
     * Setup help modal
     */
    setupHelpModal() {
        const modal = document.getElementById('helpModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('show');
                }
            });
        }
    }

    /**
     * Apply saved settings
     */
    applySettings() {
        this.applyFontSize();
        this.applyTheme();
    }

    /**
     * Apply font size setting
     */
    applyFontSize() {
        const size = this.settings.fontSize;
        document.documentElement.style.setProperty('--font-size', size + 'px');

        // Update body class
        document.body.classList.remove('font-small', 'font-medium', 'font-large', 'font-xlarge');
        if (size <= 11) {
            document.body.classList.add('font-small');
        } else if (size <= 14) {
            document.body.classList.add('font-medium');
        } else if (size <= 16) {
            document.body.classList.add('font-large');
        } else {
            document.body.classList.add('font-xlarge');
        }
    }

    /**
     * Apply theme setting
     */
    applyTheme() {
        document.body.classList.remove('theme-dark', 'theme-green', 'theme-blue');
        document.body.classList.add('theme-' + this.settings.theme);
    }

    /**
     * Prevent iOS zoom on input focus
     */
    preventIOSZoom() {
        const inputs = document.querySelectorAll('input[type="text"], textarea, select');
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                // Prevent zoom
                document.body.style.zoom = '100%';
            });
        });
    }

    /**
     * Handle device orientation changes
     */
    handleOrientation() {
        window.addEventListener('orientationchange', () => {
            setTimeout(() => {
                if (terminal && terminal.input) {
                    terminal.input.blur();
                }
            }, 200);
        });

        // Handle resize
        window.addEventListener('resize', () => {
            // Adjust terminal if needed
        });

        // Lock zoom
        const viewport = document.querySelector('meta[name=viewport]');
        if (viewport) {
            viewport.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes');
        }
    }

    /**
     * Play sound notification
     */
    playSound(type = 'beep') {
        if (!this.settings.soundEnabled) return;

        try {
            // Create audio context and play beep
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            if (type === 'beep') {
                oscillator.frequency.value = 800;
                oscillator.type = 'sine';
            } else if (type === 'success') {
                oscillator.frequency.value = 1200;
                oscillator.type = 'sine';
            } else if (type === 'error') {
                oscillator.frequency.value = 400;
                oscillator.type = 'sine';
            }

            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        } catch (e) {
            // Audio context not supported
        }
    }

    /**
     * Get device info
     */
    getDeviceInfo() {
        const ua = navigator.userAgent;
        const isIOS = /iPad|iPhone|iPod/.test(ua);
        const isAndroid = /Android/.test(ua);
        const isMobile = isIOS || isAndroid;

        return {
            isIOS,
            isAndroid,
            isMobile,
            isLandscape: window.innerWidth > window.innerHeight,
            screenWidth: window.innerWidth,
            screenHeight: window.innerHeight,
            devicePixelRatio: window.devicePixelRatio
        };
    }

    /**
     * Show toast notification
     */
    showToast(message, duration = 2000) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 20px;
            right: 20px;
            background: rgba(45, 212, 191, 0.9);
            color: #0a0e27;
            padding: 12px 16px;
            border-radius: 4px;
            z-index: 9999;
            font-size: 12px;
            animation: slideUp 0.3s ease;
        `;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }

    /**
     * Initialize watermark interactive features
     * Watermark signature: made with love by Raffy
     */
    initializeWatermark() {
        const watermark = document.getElementById('watermark');
        if (!watermark) return;

        // Add subtle interaction to watermark
        const watermarkText = watermark.querySelector('.watermark-text');

        // Track interactions
        let hoverCount = 0;
        let clickCount = 0;

        // Hover effect for desktop
        watermark.addEventListener('mouseenter', () => {
            hoverCount++;
            // Easter egg: show message after hovering multiple times
            if (hoverCount === 6) {
                this.showToast('✨ Made with ❤️ by Raffy', 2000);
            }
        });

        // Click effect for mobile/all devices
        watermark.addEventListener('click', (e) => {
            e.preventDefault();
            clickCount++;

            // Create subtle ripple effect
            this.createWatermarkRipple();

            // Easter egg: multiple clicks reveal message
            if (clickCount === 3) {
                this.showToast('🎉 Thank you for using BULAN!', 2500);
                clickCount = 0;
            }
        });

        // Prevent text selection
        watermark.style.cursor = 'default';
    }

    /**
     * Create ripple effect on watermark click
     * Watermark signature interaction
     */
    createWatermarkRipple() {
        const watermark = document.getElementById('watermark');
        if (!watermark) return;

        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: fixed;
            bottom: 10px;
            right: 12px;
            width: 40px;
            height: 40px;
            border: 1px solid rgba(45, 212, 191, 0.5);
            border-radius: 50%;
            pointer-events: none;
            animation: watermarkRipple 0.6s ease-out forwards;
            z-index: 998;
        `;

        // Add keyframes if not already present
        if (!document.getElementById('watermark-ripple-style')) {
            const style = document.createElement('style');
            style.id = 'watermark-ripple-style';
            style.textContent = `
                @keyframes watermarkRipple {
                    from {
                        width: 40px;
                        height: 40px;
                        opacity: 0.8;
                        transform: translate(-50%, -50%);
                    }
                    to {
                        width: 100px;
                        height: 100px;
                        opacity: 0;
                        transform: translate(-50%, -50%);
                    }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(ripple);

        // Remove ripple after animation
        setTimeout(() => ripple.remove(), 600);
    }
}

// Initialize mobile utilities when document is ready
const mobileUtils = new MobileUtilities();

// Initialize watermark interactive features
document.addEventListener('DOMContentLoaded', function() {
    if (mobileUtils && typeof mobileUtils.initializeWatermark === 'function') {
        mobileUtils.initializeWatermark();
    }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MobileUtilities;
}
