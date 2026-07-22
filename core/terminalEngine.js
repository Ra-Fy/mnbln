/**
 * Terminal Engine Core Module
 * Handles terminal display, input processing, and command execution
 * BULAN Study Support System v2.0
 */

class TerminalEngine {
    constructor() {
        this.output = document.getElementById('terminalOutput');
        this.input = document.getElementById('commandInput');
        this.dropdown = document.getElementById('autocompleteDropdown');
        this.history = this.loadHistory();
        this.historyIndex = -1;
        this.isProcessing = false;
        this.commandCallbacks = new Map();
        this.systemReady = false;

        this.initialize();
    }

    /**
     * Initialize terminal and setup event listeners
     */
    initialize() {
        this.setupEventListeners();
        this.boot();
    }

    /**
     * Setup all event listeners for input and terminal
     */
    setupEventListeners() {
        // Command input events
        this.input.addEventListener('keydown', (e) => this.handleKeydown(e));
        this.input.addEventListener('input', (e) => this.handleInput(e));
        this.input.addEventListener('focus', () => {
            this.output.parentElement.style.borderColor = '#7dd3fc';
        });
        this.input.addEventListener('blur', () => {
            this.output.parentElement.style.borderColor = '#2dd4bf';
            this.dropdown.style.display = 'none';
        });

        // Click outside dropdown
        document.addEventListener('click', (e) => {
            if (e.target !== this.input) {
                this.dropdown.style.display = 'none';
            }
        });
    }

    /**
     * Boot screen display
     */
    boot() {
        this.clear(false);
        this.printLine('');
        this.printLine('╔════════════════════════════════════════════════════════╗', 'output-info');
        this.printLine('║   BULAN STUDY SUPPORT SYSTEM v2.0                      ║', 'output-info');
        this.printLine('║   Veterinary Medicine Learning Platform                ║', 'output-info');
        this.printLine('╚════════════════════════════════════════════════════════╝', 'output-info');
        this.printLine('');
        this.printLine('[*] Initializing system modules...', 'output-info');
        this.printLine('[✓] Veterinary knowledge base module loaded', 'output-success');
        this.printLine('[✓] Adaptive quiz engine initialized', 'output-success');
        this.printLine('[✓] Clinical case simulation module ready', 'output-success');
        this.printLine('[✓] Laboratory simulation framework loaded', 'output-success');
        this.printLine('[✓] Focus tracking system activated', 'output-success');
        this.printLine('[✓] Analytics engine ready', 'output-success');
        this.printLine('[✓] Bilingual mode (ID/EN) active', 'output-success');
        this.printLine('');
        this.printLine('System ready. Type "help" for command list.', 'output-info');
        this.printLine('');

        this.systemReady = true;
        this.input.focus();
    }

    /**
     * Handle keyboard input
     */
    handleKeydown(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            this.executeCommand();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            this.navigateHistory(-1);
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            this.navigateHistory(1);
        } else if (e.key === 'Tab') {
            e.preventDefault();
            this.autocomplete();
        }
    }

    /**
     * Handle text input for autocomplete
     */
    handleInput(e) {
        const value = this.input.value.trim();
        if (value.length > 0) {
            this.showAutocomplete(value);
        } else {
            this.dropdown.style.display = 'none';
        }
    }

    /**
     * Show autocomplete suggestions
     */
    showAutocomplete(input) {
        const commands = Array.from(this.commandCallbacks.keys());
        const suggestions = commands.filter(cmd => cmd.startsWith(input));

        if (suggestions.length > 0) {
            this.dropdown.innerHTML = '';
            suggestions.slice(0, 10).forEach((cmd, idx) => {
                const item = document.createElement('div');
                item.className = 'autocomplete-item';
                item.textContent = cmd;
                item.onclick = () => {
                    this.input.value = cmd + ' ';
                    this.input.focus();
                    this.dropdown.style.display = 'none';
                };
                this.dropdown.appendChild(item);
            });
            this.dropdown.style.display = 'block';
        } else {
            this.dropdown.style.display = 'none';
        }
    }

    /**
     * Autocomplete current input
     */
    autocomplete() {
        const input = this.input.value.trim();
        const commands = Array.from(this.commandCallbacks.keys());
        const match = commands.find(cmd => cmd.startsWith(input));
        if (match) {
            this.input.value = match + ' ';
            this.dropdown.style.display = 'none';
        }
    }

    /**
     * Handle command history navigation
     */
    navigateHistory(direction) {
        if (this.history.length === 0) return;

        this.historyIndex += direction;
        if (this.historyIndex < 0) {
            this.historyIndex = 0;
        } else if (this.historyIndex >= this.history.length) {
            this.historyIndex = this.history.length - 1;
            this.input.value = '';
            return;
        }

        this.input.value = this.history[this.historyIndex];
    }

    /**
     * Execute command from input
     */
    async executeCommand() {
        if (this.isProcessing) return;

        const command = this.input.value.trim();
        if (!command) return;

        // Display command in terminal
        this.printLine(`bulan@system:~$ ${command}`, 'output-info');
        this.input.value = '';
        this.historyIndex = -1;

        // Add to history
        this.addToHistory(command);

        this.isProcessing = true;

        try {
            await this.processCommand(command);
        } catch (error) {
            this.printLine(`Error: ${error.message}`, 'output-error');
        }

        this.isProcessing = false;
        this.input.focus();
    }

    /**
     * Process command and execute callback
     */
    async processCommand(command) {
        const parts = command.split(/\s+/);
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);

        if (this.commandCallbacks.has(cmd)) {
            const callback = this.commandCallbacks.get(cmd);
            await callback(args);
        } else {
            this.printLine(`${cmd}: command not found. Type "help" for available commands.`, 'output-error');
        }
    }

    /**
     * Register a command callback
     */
    registerCommand(command, callback) {
        this.commandCallbacks.set(command.toLowerCase(), callback);
    }

    /**
     * Print single line to terminal
     */
    printLine(text = '', className = 'output-info') {
        const line = document.createElement('div');
        line.className = `output-line ${className}`;
        line.textContent = text;
        this.output.appendChild(line);
        this.scrollToBottom();
    }

    /**
     * Print formatted output structure
     */
    printStructured(content) {
        const div = document.createElement('div');
        div.className = 'output-line';
        div.innerHTML = content;
        this.output.appendChild(div);
        this.scrollToBottom();
    }

    /**
     * Clear terminal
     */
    clear(printMessage = true) {
        this.output.innerHTML = '';
        if (printMessage) {
            this.printLine('Screen cleared.', 'output-success');
        }
    }

    /**
     * Scroll terminal to bottom
     */
    scrollToBottom() {
        this.output.scrollTop = this.output.scrollHeight;
    }

    /**
     * Add command to history
     */
    addToHistory(command) {
        if (command && (!this.history.length || this.history[0] !== command)) {
            this.history.unshift(command);
            if (this.history.length > 100) {
                this.history.pop();
            }
            this.saveHistory();
        }
    }

    /**
     * Save history to localStorage
     */
    saveHistory() {
        localStorage.setItem('bulan_command_history', JSON.stringify(this.history));
    }

    /**
     * Load history from localStorage
     */
    loadHistory() {
        const saved = localStorage.getItem('bulan_command_history');
        return saved ? JSON.parse(saved) : [];
    }

    /**
     * Get command list
     */
    getRegisteredCommands() {
        return Array.from(this.commandCallbacks.keys()).sort();
    }
}

// Initialize global terminal instance
const terminal = new TerminalEngine();
