# BULAN Study Support System v2.0

## 📱 NOW FULLY OPTIMIZED FOR MOBILE!

**Works perfectly on smartphones, tablets, and desktop computers!**

This is a comprehensive terminal-based CLI learning platform designed specifically for **Veterinary Medicine students**. It provides an interactive, modular, and engaging learning experience with features for knowledge assessment, clinical simulation, and progress tracking.

Built with **vanilla HTML, CSS, and JavaScript** - no external dependencies required. Perfect for learning anywhere with just a web browser.

### 🎯 Mobile Features
- ✅ **Fully Responsive** - Adapts to any screen size (320px - 2560px)
- ✅ **Touch Optimized** - Large buttons (44px+), smooth interactions
- ✅ **Quick Command Buttons** - 8 frequently-used commands always in reach
- ✅ **Adjustable Fonts** - Slider control (10px-20px)
- ✅ **Multiple Themes** - Dark, Green Terminal, Blue Terminal
- ✅ **Smart Orientation** - Perfect in portrait and landscape
- ✅ **Offline Ready** - Works without internet once loaded
- ✅ **PWA Compatible** - Install as app on home screen

**[📖 Read Mobile Guide →](MOBILE_GUIDE.md)** | **[🔧 Technical Details →](MOBILE_UPGRADE.md)**

---

---

## Key Features

### 1. **Veterinary Knowledge Base**
- 20+ meticulously documented veterinary animals
- Bilingual content (Indonesian + English)
- Animal anatomy, common diseases, and fun facts
- Full-text search capability

### 2. **Adaptive Quiz System**
- 40+ bilingual veterinary questions
- Multiple choice format with instant feedback
- Difficulty levels: Easy, Medium, Hard
- Adaptive algorithm adjusts difficulty based on performance
- Category-based quiz organization
- Comprehensive performance analytics

### 3. **Clinical Case Simulations**
- 6+ detailed clinical case scenarios
- Multi-step decision-making process
- Real-world veterinary scenarios across species
- Key learning points and explanations

### 4. **Laboratory Simulations**
- Hematology (Complete Blood Count)
- Parasitology (Fecal analysis)
- Microbiology (Culture & Sensitivity testing)

### 5. **Focus Management**
- Pomodoro timer (customizable duration)
- Session tracking and statistics
- Focus history and consistency metrics

### 6. **Comprehensive Analytics**
- Learning progress visualization
- Subject strength/weakness analysis
- Consistency metrics
- Learning velocity tracking
- Personalized improvement suggestions

### 7. **Notes Management**
- Create and organize study notes
- Notes export as text files
- Subject categorization
- Searchable notes

### 8. **User Profiles**
- Personalized learning profiles
- Semester-based curriculum tracking
- Language preferences
- Complete learning statistics

---

## Project Structure

```
bulan/
├── index.html                 # Main HTML file
├── style.css                  # Terminal styling
├── main.js                    # Application entry point
│
├── core/
│   ├── terminalEngine.js      # Terminal I/O handler
│   ├── commandParser.js       # Command processing (25+ commands)
│   └── stateManager.js        # State & localStorage management
│
├── modules/
│   ├── animalModule.js        # Veterinary animals database (20+)
│   ├── studyModule.js         # Curriculum & study materials
│   ├── quizModule.js          # Quiz system (40+ questions)
│   ├── adaptiveQuizEngine.js  # Adaptive learning algorithm
│   ├── caseModule.js          # Clinical case scenarios (6+)
│   ├── labModule.js           # Lab simulations
│   ├── focusModule.js         # Pomodoro timer & focus tracking
│   ├── analyticsModule.js     # Learning analytics
│   ├── progressModule.js      # Progress tracking
│   ├── notesModule.js         # Notes management
│   └── profileModule.js       # User profiles
│
└── README.md                  # This file
```

**Total Code: 3000+ lines**

---

## Supported Commands

### Core Commands
```
help              Show help message with all commands
clear             Clear terminal screen
about             System information
version           Show version details
system_status     Check system health
```

### Animals & Study
```
animals           List all veterinary animals
animal [name]    Show detailed animal information
search [keyword] Search animals by topic
courses          List all courses by semester
course [sem][topic] Show course topics
study [topic]    Access learning materials
random_fact     Get random veterinary fact
```

### Quiz System
```
quiz [n]         Start random quiz (n questions, default 10)
quiz_adaptive    Adaptive quiz based on weak areas
quiz_stats       View quiz performance statistics
```

### Clinical Cases
```
case_start       Start new clinical case scenario
case_list        List all available case scenarios
case_review [id] Review specific case with solutions
```

### Lab Simulations
```
lab hematology       Hematology analysis (CBC)
lab parasitology    Parasitology analysis
lab microbiology    Microbiology culture & sensitivity
```

### Focus & Productivity
```
focus [minutes]  Start Pomodoro timer (default: 25 min)
focus_stop       Stop current focus session
focus_stats      View focus session statistics
```

### Analytics & Progress
```
progress         Show learning progress and level
stats           Comprehensive learning statistics
analytics       Detailed analytics report
```

### Notes
```
notes_add [text]  Add new note
notes_list        View all notes
notes_delete [id] Delete note by ID
export_notes      Export notes as .txt file
```

### Profile Management
```
profile_create [name]  Create/update user profile
profile_status         Show profile and statistics
profile_reset          Reset all data
language              Toggle language (ID ↔ EN)
semester [1-8]        Set current semester
```

---

## Veterinary Animals Database

### Animals Included (20+)

**Ruminants:**
- Sapi (Cattle)
- Kambing (Goat)
- Domba (Sheep)
- Kerbau (Buffalo)

**Equidae:**
- Kuda (Horse)

**Carnivores:**
- Anjing (Dog)
- Kucing (Cat)

**Rodents:**
- Kelinci (Rabbit)
- Hamster

**Avian:**
- Ayam (Chicken)
- Bebek (Duck)
- Burung (Bird)
- Kalkun (Turkey)
- Merpati (Pigeon)

**Aquatic:**
- Ikan (Fish)
- Ikan Koi (Koi)
- Ikan Lele (Catfish)

**Reptiles:**
- Reptil (Reptile)
- Iguana

Each animal includes:
- Indonesian & English names
- Scientific name
- Category classification
- Detailed anatomy (bilingual)
- Common diseases
- Interesting facts

---

## Quiz System Details

### 40+ Veterinary Questions
Covering:
- Anatomy (10+ questions)
- Diseases & Pathology (12+ questions)
- Pharmacology (5+ questions)
- Physiology (8+ questions)
- Clinical Diagnosis (5+)
- Surgery & Procedures
- Nutrition & Diet
- Parasitology & Immunology

### Difficulty Levels
- **Easy**: Basic concepts and definitions
- **Medium**: Applied knowledge and relationships
- **Hard**: Complex clinical scenarios and calculations

### Adaptive Features
- Recommends weak areas for revision
- Adjusts difficulty based on performance
- Tracks subject-specific progress
- Provides learning velocity metrics

---

## Clinical Case Simulations

### 6+ Cases Covered

1. **Sapi dengan Mastitis Akut** (Acute Mastitis in Cattle)
2. **Anjing dengan Parvovirus** (Canine Parvovirus)
3. **Kuda dengan Kolik Akut** (Equine Colic)
4. **Kucing dengan Urinary Obstruction** (Feline Urinary Obstruction)
5. **Ayam dengan Newcastle Disease** (Newcastle Disease in Chicken)
6. **Ikan Lele dengan Hemorrhagic Septicemia** (Catfish Hemorrhagic Septicemia)

### Case Structure
Each case includes:
- Patient demographics (species, age, weight)
- Clinical presentation
- Diagnostic questions
- Treatment options
- Follow-up considerations
- Key learning outcomes

---

## Curriculum Structure

### 8 Semesters

**Semester 1:** Dasar Kedokteran Hewan (Anatomy, Histology, Physiology)
**Semester 2:** Sistem Tubuh (Body Systems)
**Semester 3:** Patologi & Mikrobiologi (Pathology, Microbiology, Parasitology)
**Semester 4:** Klinis Dasar (Clinical Diagnosis, Radiology, Lab)
**Semester 5:** Bedah Dasar (Surgery, Anesthesia)
**Semester 6:** Klinis Spesialistik (Small/Large Animal, Poultry, Aquatic)
**Semester 7:** Reproduksi & Obstetri (Reproduction, Obstetrics)
**Semester 8:** Topik Lanjut (Epidemiology, Public Health, Management)

---

## Technical Specifications

### Technology Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Storage:** Browser LocalStorage API
- **No Dependencies:** Zero external libraries
- **Cross-Platform:** Works in all modern browsers
- **Responsive:** Mobile and desktop compatible

### Code Statistics
- **Total Lines:** 3000+
- **Core Modules:** 13
- **Commands:** 35+
- **Quiz Questions:** 41
- **Case Scenarios:** 6+
- **Animals:** 20+
- **Comments:** Extensive documentation

### Browser Compatibility
- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## How to Use

### 1. Installation
```bash
# No installation needed!
# Just clone or download the files
git clone <repository-url> bulan
cd bulan

# Or download as ZIP and extract
```

### 2. Running Locally
```bash
# Option 1: Simple HTTP Server (Python 3)
python -m http.server 8000

# Option 2: Using Node.js http-server
npx http-server

# Option 3: Open directly in browser
# Open index.html in any modern web browser
# (Note: Some features require HTTP server due to localStorage)
```

### 3. First Run
```
1. Type: help
2. Type: profile_create <yourname>
3. Type: animals
4. Type: quiz
5. Type: focus 25
6. Explore other commands!
```

### 4. Deploy to GitHub Pages
```bash
# Create gh-pages branch
git checkout -b gh-pages

# Push files to gh-pages branch
git push origin gh-pages

# Access at: https://username.github.io/bulan
```

---

## Data Persistence

All user data is automatically saved to browser's **LocalStorage**:
- Profile information
- Quiz history & scores
- Case completion records
- Focus sessions & timing
- Notes & annotations
- Progress metrics

Data persists across browser sessions and is never sent to external servers.

### Export Data
```javascript
// In browser console
BULAN.exportData()  // Downloads JSON file

// Or use notes export
notes_export        # Exports notes as .txt
```

---

## Bilingual Support

### Languages
- **Indonesian (ID)** - Default
- **English (EN)**

### Switching Language
```bash
language     # Toggles between languages

# Or set directly with profile command
profile_create username  # Uses current language setting
```

All content is fully translated:
- Commands work in English
- Help text is bilingual
- Animal data has both languages
- Quiz questions bilingual
- Case scenarios bilingual
- Analytics reports bilingual

---

## Analytics & Progress Tracking

### Metrics Tracked
- **Quiz Performance:** Attempts, average score, best score, category progress
- **Case Success Rate:** Attempts, success percentage, learning outcomes
- **Focus Sessions:** Total time, number of sessions, longest streak, average duration
- **Progress Level:** XP system with 5 levels (Beginner → Expert)
- **Learning Velocity:** Performance improvement over time
- **Subject Consistency:** Variation in scores (lower std dev = more consistent)

### Reports Available
```bash
progress      # Current level and XP progress
stats         # Overall statistics summary
analytics     # Detailed learning insights report
```

---

## Development Notes

### Code Organization
- **Module Pattern:** Each feature is encapsulated in its own module
- **Separation of Concerns:** Terminal I/O, Commands, State, and Modules are separate
- **Scalability:** Easy to add new animals, questions, or cases
- **Maintainability:** Clear function names and extensive comments

### Adding New Content

#### Add New Animal
Edit `modules/animalModule.js`:
```javascript
{
    id: 21,
    idName: 'Baru',
    enName: 'NewAnimal',
    scientificName: 'Genus species',
    category: 'Category',
    anatomy: { id: '...', en: '...' },
    commonDiseases: { id: '...', en: '...' },
    funFact: { id: '...', en: '...' }
}
```

#### Add New Quiz Question
Edit `modules/quizModule.js`:
```javascript
{
    id: 42,
    category: 'Category',
    difficulty: 'medium',
    question: { id: '...', en: '...' },
    options: [...],
    correctAnswer: 0,
    explanation: { id: '...', en: '...' }
}
```

#### Add New Command
Edit `core/commandParser.js`:
```javascript
terminal.registerCommand('cmd_name', this.cmdName.bind(this));

async cmdName(args) {
    // Implementation
}
```

---

## Troubleshooting

### LocalStorage Not Working
**Problem:** Data not being saved
**Solution:**
- Make sure you're running on HTTP(S), not `file://`
- Clear browser cookies and cache
- Check if private/incognito mode is blocking storage

### Command Not Found
**Problem:** `command not found` error
**Solution:**
- Type `help` to see all available commands
- Check spelling (case-insensitive but exact spelling required)
- Commands use underscores, not spaces (e.g., `quiz_stats`)

### Slow Performance
**Problem:** System feels slow
**Solution:**
- Close other tabs to free memory
- Clear localStorage with `profile_reset` if it has too much history
- Refresh the page

### Quiz Questions Not Showing
**Problem:** Quiz starts but no questions appear
**Solution:**
- Check browser console for errors
- Verify quizModule.js is loaded
- Try different difficulty level

---

## Features Roadmap

### Potential Enhancements
- [ ] Account system with cloud sync
- [ ] Multiplayer quiz competitions
- [ ] Video tutorials for clinical procedures
- [ ] 3D animal anatomy models
- [ ] Chatbot mentor for Q&A
- [ ] Spaced repetition algorithm
- [ ] Veterinary prescription generator
- [ ] Real animal disease database
- [ ] Mobile native app
- [ ] Voice interface

---

## Performance Metrics

### System Performance
- **Initial Load:** < 2 seconds
- **Command Response:** < 100ms
- **Quiz Question:** Instant
- **Data Save:** Async (non-blocking)
- **Memory Usage:** < 20MB
- **Disk Usage:** ~500KB (all data included)

---

## License & Attribution

**BULAN Study Support System v2.0**
Educational Platform for Veterinary Medicine Students

This system includes:
- Veterinary knowledge based on standard curricula
- Clinical scenarios from veterinary textbooks
- Drug information from veterinary pharmacology references
- Disease information from veterinary pathology sources

---

## Support & Contact

For issues, suggestions, or questions:
1. Check the README thoroughly
2. Review the help section (`help` command)
3. Check browser console for error messages
4. Review the code comments in relevant modules

---

## Version History

### v2.0.0 - Current Release
- Complete rewrite with modular architecture
- 40+ quiz questions
- 6+ clinical cases
- Full bilingual support
- Comprehensive analytics

### v1.0.0 - Initial Release
- Basic terminal interface
- Animal database
- Simple quiz system

---

## Conclusion

**BULAN** is a comprehensive, self-contained learning platform that requires no installation or external dependencies. It's designed by veterinary educators for veterinary students, providing a structured yet flexible learning experience.

Start learning now: Open `index.html` in your browser and type `help` to begin!

---

**Happy Learning! 🎓**

*"Knowledge is the best tool for any veterinarian."*

Made With Love By Raffy
