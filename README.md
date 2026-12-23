# 🦸🧩🕹 Super Dooltocht (Super Maze Adventure)

An educational math, clock, language and general knowledge game for elementary school children, built with React and Tailwind CSS.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-8-CA4245?logo=reactrouter&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-5-6E9F18?logo=vitest&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33?logo=playwright&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38B2AC?logo=tailwindcss&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-9-880000?logo=mongoose&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 About This Project

**Super Dooltocht** is a hobby project born out of frustration with the current state of educational games used in Dutch elementary schools. Many of these apps and websites are riddled with advertisements, dark patterns, and tracking – even those recommended by teachers!

This game aims to be:

- 🚫 **Ad-free** – No advertisements, ever
- 🔒 **Privacy-respecting** – No tracking, no data collection
- 🎮 **Fun** – Engaging gameplay that keeps kids motivated
- 📚 **Educational** – Real math, clock reading, and language practice with configurable difficulty
- 🆓 **Free** – Open source and available to everyone

## ✨ Features

### Math Operations

- **Addition (Plussommen)** – Configurable ranges with modes:
  - Within tens (within tiental)
  - Beyond tens: units, tens, or hundreds
- **Subtraction (Minsommen)** – Same configurable ranges and modes
- **Multiplication (Keersommen)** – Multiple difficulty levels:
  - Easy: Tables 1, 2, 5, 10
  - Medium: Tables 3, 4, 6, 7, 8, 9
  - Hard: Tables 11, 12
  - Expert: Tables 13-20
  - All Tables (1-20)
- **Division (Deelsommen)** – Shares the same table selection as multiplication:
  - Reverses multiplication: product ÷ table = answer
  - Always produces whole-number answers (1-10)
  - Same difficulty levels as Keersommen
- **Context problems (Contextsommen)** – Optional story-based form for addition, subtraction, multiplication and division:
  - Uses the selected operation, range and difficulty settings
  - Short everyday stories with familiar quantities and locations
  - Challenge types: multiple choice or fill in the answer
- **Place Value (Getallen begrijpen)** – Understanding tens, hundreds, thousands
- **Number Sequences (Getallenrij & patronen)** – Find the missing number in a sequence:
  - Easy: small linear steps (+2, +3, +4, +5, +10)
  - Medium: larger steps or doubling patterns (×2)
  - Hard: triple, halving, and alternating patterns
- **Loving Hearts (Verliefde Harten)** – Number pairs that sum to 10
- **Money (Rekenen met Geld)** – Multiple money-based challenges:
  - Count Money (Geld Tellen)
  - Make Amount (Bedrag Maken)
  - Smart Pay (Slim Betalen)
  - Change (Wisselgeld)
- **Fractions (Breuken)** – Visual fraction exercises:
  - Identify: "Which fraction is shaded?"
  - Compare: "Which fraction is larger?"
  - Simplify & equivalent fractions at higher levels
  - Fraction Memory – Match visual fractions with their notation
- **Challenge types** (round-robin: each type is played before any repeats):
  - Multiple Choice – Pick the correct answer from 4 options
  - Memory Game – Match math problems with their answers
  - Math Puzzle (Sommenblad) – Fill in answers for multiple problems
  - Darts Game – Throw darts to add up to the target number

### Puzzles (Puzzels)

- **Sudoku** – Classic number puzzles in 4×4 (easy), 6×6 (medium), and 9×9 (hard) grids
- **Tectonic** – Fill regions with numbers where no adjacent cells share the same value
- **Binary (Binair)** – Fill a grid with 0s and 1s following row/column balance and no-triple rules
- **Chess (Schaken)** – Tactical puzzles sourced from the [Lichess open puzzle database](https://database.lichess.org/#puzzles) (CC0), served via MongoDB API:
  - Schaakmat in 1/2/3/4 – Find the checkmate sequence
  - Dubbele aanval (fork) – Attack two pieces at once
  - Pen (pin) – Pin a piece against the king
  - Stuk pakken (hanging piece) – Capture an undefended piece
  - Spies (skewer) – Attack through a more valuable piece
  - Gedekte aanval (discovered attack) – Reveal a hidden attack
  - Offer (sacrifice) – Give up material for advantage
  - Promotie (promotion) – Promote a pawn
  - Opgesloten stuk (trapped piece) – Trap a piece
  - Rokade (castling) – Castling tactics (hard+ only)
  - En passant – En passant tactics (hard+ only)
  - 4 difficulty levels: easy, medium, hard, wizard (by puzzle rating)
  - Puzzles are deduplicated per adventure (no repeats)
- **Difficulty levels** per puzzle type (easy/medium/hard), configurable in settings
- **Friend encounters** – When rescuing friends, a random puzzle (sudoku, tectonic, or binary) must be solved at easy difficulty

### Clock Reading (Klokkijken)

- **Difficulty levels:** Whole hours → half hours → quarters → 5 minutes → 1 minute
- **Words mode** – Practice reading/writing times in Dutch words ("kwart over drie", "half vijf")
- **24-hour notation** – Practice converting between 12h and 24h (AM/PM understanding)
- **Challenge types:**
  - Hoe laat is het? – See analog clock, choose the correct time
  - Klok Memory – Match analog clocks with digital/word representations
  - Typ de tijd – See analog clock, type the digital time (HH:MM)
  - Welke klok? – Read a time, pick the correct analog clock
  - Schrijf de tijd – Type the time in Dutch words
  - 24-uursklok – Convert between 12h and 24h notation

### Time Awareness (Tijdsbesef)

- **Topics:** Days of the week, months of the year, seasons (with characteristics)
- **Challenge types:**
  - Kalenderquiz – Multiple choice questions about calendar facts
  - Volgorde – Drag items into the correct order
  - Seizoenen verbinden – Connect characteristics to the right season
  - Kalender Memory – Match related calendar pairs

### Time Calculation (Rekenen met Tijd)

- **Difficulty levels:** Whole hours → half hours → quarters → minutes → days & weeks
- **24-hour notation** – Show times in 24h format (e.g. 15:00 instead of 03:00)
- **Challenge types:**
  - Klok vooruit – "It's 03:00, what time is it in 2 hours?"
  - Klok rekenen – See an analog clock, calculate time forward/backward
  - Hoe lang duurt het? – Calculate duration between two times
  - Omreken Memory – Match time unit conversions (e.g. "1 uur" ↔ "60 min")
  - Rekenen met tijd – Fill in the missing number in time calculations

### Language (Taal)

- **Spelling** – New players choose topics within six groups: listening to sounds, short and long vowels, remembered spellings, word parts, changing words, and combining words or using capitals. Topics start unselected and can also be selected or cleared per group.
  - Challenge types: identify or connect selected categories, choose a spelling in context, write a word from a spoken sentence with an optional visual alternative, transform plurals or diminutives, identify infinitives, choose past-tense verb forms, and optionally practice punctuation.
  - Category matching and connecting use non-overlapping selected topics; if no compatible pair is selected, other applicable spelling exercises remain available.
  - Every word topic has contextual dictation and spelling-choice examples, including plurals and diminutives; verb and punctuation topics use their own exercises.
  - Apostrophe plurals and expressions such as *'s ochtends* are practiced under the apostrophe topic rather than the plural topic.
  - Existing spelling selections remain unchanged; newly added topics can be enabled individually.
- **Rijmen (Rhyming)** – Practice recognizing rhyming words:
  - Challenge types: match rhyming pairs, rijm memory
- **Woordsoorten (Parts of Speech)** – Learn to recognize zelfstandig naamwoord, werkwoord, bijvoeglijk naamwoord:
  - Challenge types: pick the word type, sort words by type, woordsoort memory
- **Vocabulary (Woordenschat)** – Words with definitions and example sentences:
  - General vocabulary + optional theme-specific words
  - Challenge types: pick the definition, memory matching, fill in the blank
- **Reading Comprehension (Begrijpend Lezen)** – Short and long passages with questions:
  - Optional theme-specific reading passages
  - Challenge types: multiple choice, true or false
- **English** – Basic English vocabulary practice:
  - Challenge types: multiple choice, memory, connect pairs, fill in the blank, type the word

### Geometry (Meetkunde)

- **Vormen (Shapes)** – 2D and 3D shape recognition:
  - Challenge types: quiz (identify shapes by properties), memory (match shapes with names)
- **Symmetrie (Symmetry)** – Recognize lines of symmetry in shapes:
  - Challenge types: quiz
- **Eenheden (Unit Conversion)** – Convert length, weight, and volume:
  - Challenge types: quiz, memory (match equivalent units)
- **Omtrek & Oppervlakte (Perimeter & Area)** – Calculate perimeter and area:
  - Challenge types: quiz
- **Coördinaten (Coordinates)** – Read and reason on coordinate grids:
  - Challenge types: quiz, memory, route

### Digital Literacy (Digitale Geletterdheid)

- **Computerkennis (Computer Terms)** – 30+ technology terms (browser, URL, wifi, wachtwoord, email, cloud, etc.):
  - Challenge types: quiz, memory, connect (match terms with definitions)
- **Veiligheid (Online Safety)** – Recognize safe vs. unsafe online behavior:
  - Challenge types: scenario-based quiz
- **Mediawijsheid (Media Literacy)** – Media awareness and critical thinking:
  - Challenge types: scenario-based quiz

### Geography (Topografie)

- **Windrichtingen (Compass Directions)** – Interactive compass rose game:
  - Easy: 4 main directions (N, O, Z, W) + sun questions, all labels visible
  - Medium: 8 directions (also NO, NW, ZO, ZW), only N label shown
  - Hard: No labels, rotation/turn questions ("kwartslag naar rechts") with start direction arrow
- **Nederland (Netherlands)** – Cities, rivers, provinces, landmarks:
  - Easy: well-known places, Medium: provinces & capitals
  - Challenge types: quiz, memory, interactive map
- **Europa (Europe)** – European countries, capitals, landmarks:
  - Easy: Western & Southern Europe, Medium: all countries
  - Challenge types: quiz, memory, interactive map
- **De Wereld (The World)** – Continents, oceans, capitals, mountain ranges:
  - Easy: continents & famous countries, Medium: capitals & neighbors
  - Challenge types: quiz, memory, interactive map

### Traffic Safety (Verkeer)

- **Verkeersborden (Traffic Signs)** – 20+ common signs (stop, voorrang, snelheid, parkeren, etc.):
  - Challenge types: quiz, memory
- **Verkeersregels (Traffic Rules)** – 20+ traffic situations and rules:
  - Challenge types: quiz, memory
- **Voorrangssituaties (Priority Situations)** – Focused right-of-way training:
  - Easy: rechts-voor-links basics
  - Medium: shark teeth (haaientanden)
  - Hard: priority roads and roundabouts

### Adventure Settings

- **Short** – 2 friends to rescue + 4 challenges
- **Medium** – 4 friends to rescue + 7 challenges
- **Long** – 6 friends to rescue + 10 challenges
- **XL** 🏰 – 10 friends to rescue + 16 challenges across **2 floors**
  - Ground floor (Beneden) and upper floor (Boven) connected by bidirectional staircases (🪜)
  - Challenges and friends are spread across both floors
  - The exit is always on the ground floor
  - Minimap shows floor tabs to inspect both levels
- **Boss Battle** 🐉 – Final challenge before the exit: solve 3 rapid-fire minigames in a row to escape the maze

### Customization & Accessibility

- 🌍 **12 Themed Worlds** – Each with unique visual style and story:
  - Space, Underwater, Forest, Desert, City, Mountains, Jungle, Arctic, Beach, Volcano, Medieval, and more
- 🎭 **Emoji Character Selection** – Choose your own avatar
- 💾 **Auto-save** – Game progress automatically saved
- ⚙️ **Flexible Settings** – Configure math operations and difficulty per child
- 📂 **Exercise Categories** – Switch between Rekenen (math), Klokkijken (clock reading), Tijdsbesef (time awareness), Rekenen met Tijd (time calculation), Taal (language), Meetkunde (geometry), Digitaal (digital literacy), Topografie (geography), and Verkeer (traffic safety)
- 📱 **Touch Controls** – D-pad overlay for touchscreen devices
- 🔊 **Read-Aloud (Voorlezen)** – Text-to-speech button on language minigames (Spelling, Vocabulary, Reading, English) using the browser's SpeechSynthesis API. Uses Dutch (`nl-NL`) or English (`en-GB`) voices depending on the context. Works independently of the sound/music toggle.
- 🎵 **Sound & Music** _(feature-toggled, currently off)_ – Background music per theme with Howler.js, SFX for game events (correct/wrong answer, friend found, victory, etc.). Controlled by a single `AUDIO_FEATURE_ENABLED` constant in `AudioProvider.jsx`.
- ⌨️ **Keyboard Shortcuts**:
  - Arrow keys: Move through maze
  - **K**: Toggle minimap
  - **S**: Toggle player settings
  - **H**: Toggle help
  - **B**: Toggle touch controls
  - **ESC**: Close windows

### Developer Tools

- 🎮 **Minigame Preview Page** – Test all ~76 minigames in isolation at `/#/preview-minigames` (bypasses player code authentication). Each category has configurable settings (difficulty, ranges, spelling categories, etc.) so you can test different configurations without starting an adventure.
- 🔄 **Lazy Import Retry** – Dynamic imports wrapped with `lazyRetry()` to gracefully handle stale chunk references after deployments (auto-reloads once per session on import failure).

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/super-dooltocht.git
cd super-dooltocht

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 🛠️ Tech Stack

| Technology   | Version | Purpose                       |
| ------------ | ------- | ----------------------------- |
| React        | 19      | UI Framework                  |
| Vite         | 8       | Build tool & dev server       |
| Tailwind CSS | 4       | Styling                       |
| React Router | 8       | Navigation                    |
| Express      | 5       | Backend API server            |
| Mongoose     | 9       | MongoDB ODM                   |
| Howler.js    | 2       | Audio playback (music & SFX)  |
| chess.js     | 1       | Chess move validation & rules |
| Vitest       | 5       | Unit testing                  |
| Playwright   | 1.58    | E2E testing                   |

## 📁 Project Structure

```
src/
├── components/
│   ├── maze/           # Core maze game components
│   │   ├── MazeGame.jsx    # Main game controller
│   │   ├── MazeView.jsx    # Maze rendering & player movement
│   │   ├── DPad.jsx        # Touch controls overlay
│   │   ├── Minimap.jsx     # Overview minimap
│   │   └── modals/         # In-game modals (boss battle, win, help, settings, ...)
│   ├── home/           # Settings panel components
│   │   ├── RekenPanel.jsx, TaalPanel.jsx, TijdPanel.jsx, PuzzelPanel.jsx
│   │   ├── MeetkundePanel.jsx, DigitaalPanel.jsx, TopografiePanel.jsx, VerkeerPanel.jsx
│   │   ├── ThemeSelector.jsx, EmojiPicker.jsx, AdventureLengthPicker.jsx
│   │   └── ContinueModal.jsx
│   ├── minigames/      # Educational challenges (~76 components)
│   │   ├── ChallengeModal.jsx    # Modal wrapper & game type router
│   │   ├── MathPuzzle.jsx        # Fill-in-the-blank worksheet
│   │   ├── MultipleChoice.jsx    # Multiple choice questions
│   │   ├── MemoryGame.jsx        # Math memory matching
│   │   ├── DartsGame.jsx         # Darts-style addition
│   │   ├── StoryProblem*.jsx     # Context problems with selectable operations
│   │   ├── AnalogClock.jsx       # Reusable SVG analog clock
│   │   ├── MoneyDisplay.jsx      # Reusable coin/bill display
│   │   ├── SpellingReferenceCard.jsx # Reusable spelling rule card
│   │   ├── Clock*.jsx            # Clock reading minigames
│   │   ├── Kalender*.jsx         # Time awareness minigames
│   │   ├── Klok*.jsx / Tijd*.jsx # Time calculation minigames
│   │   ├── OmrekenMemory.jsx     # Time unit conversion memory
│   │   ├── Spelling*.jsx         # Spelling minigames
│   │   ├── Vocabulary*.jsx       # Vocabulary minigames
│   │   ├── English*.jsx          # English language minigames
│   │   ├── Reading*.jsx          # Reading comprehension minigames
│   │   ├── *Money*.jsx / *Pay*.jsx / *Change*.jsx  # Money minigames
│   │   ├── Rijm*.jsx             # Rhyming minigames
│   │   ├── Woordsoort*.jsx       # Parts of speech minigames
│   │   ├── Fraction*.jsx         # Fraction minigames│   │   ├── Vormen*.jsx / Symmetrie*.jsx / Eenheden*.jsx / OmtrekOppervlakte*.jsx  # Geometry minigames
│   │   ├── Digitaal*.jsx / Veiligheid*.jsx / MediaWijsheid*.jsx  # Digital literacy minigames
│   │   ├── Topo*.jsx / WindrichtingenKompas.jsx  # Geography minigames
│   │   ├── Verkeer*.jsx           # Traffic safety minigames│   │   ├── ChessGame.jsx         # Checkmate puzzles (Lichess DB)
│   │   ├── PuzzleRulesCard.jsx   # Shared puzzle rules overlay
│   │   └── PlaceValueGame.jsx, LovingHeartsGame.jsx, ...
│   ├── chess-pieces/        # SVG chess piece images (cburnett, CC BY-SA)
│   ├── CodeFlowManager.jsx  # Player code auth flow
│   ├── CodeInputModal.jsx   # Emoji code entry modal
│   ├── CodeDisplayModal.jsx # New code display modal
│   ├── MinigamePreview.jsx  # Dev preview page for all minigames
│   ├── Home.jsx             # Home screen with settings tabs
│   └── Confetti.jsx         # Victory celebration animation
├── context/
│   └── AudioProvider.jsx    # Music & SFX context (feature-toggled)
├── hooks/
│   ├── useSyncToServer.js   # Server sync hook
│   └── useSpeech.js         # SpeechSynthesis TTS hook
├── utils/
│   ├── difficultyAdapter.js     # Math problem generation
│   ├── storyProblemGenerator.js # Context problem generation
│   ├── languageAdapter.js       # Language problem generation
│   ├── localStorage.js          # Game state persistence (safeGet/safeSet/safeRemove)
│   ├── mazeGenerator.js         # Procedural maze generation
│   ├── serverSync.js            # Server sync utilities
│   ├── emojiCode.js             # Emoji ↔ slug conversion
│   ├── gameSelection.js         # Minigame type selection (round-robin)
│   ├── chessApi.js              # Server API client for chess puzzles
│   ├── chessGenerator.js        # Chess game logic (wraps chess.js)
│   ├── clockAdapter.js          # Clock time generation & formatting
│   ├── sudokuGenerator.js       # Sudoku puzzle generation & validation
│   ├── tectonicGenerator.js     # Tectonic puzzle generation & validation
│   ├── binaryGenerator.js       # Binary puzzle generation & validation
│   ├── lazyRetry.js             # Resilient dynamic import wrapper
│   ├── themes.js                # Theme registry & exports
│   ├── languageData.js          # Language data registry
│   ├── timeAwarenessData.js     # Calendar/season quiz generation
│   ├── timeCalculationData.js   # Time calculation problem generation
│   ├── meetkundeData.js         # Geometry shapes, symmetry, units, area data
│   ├── digitaalData.js          # Computer terms, safety & media literacy data
│   ├── topografieData.js        # Geography quiz data (NL, EU, world, compass)
│   ├── verkeerData.js           # Traffic signs & rules data
│   ├── themes/                  # Individual theme files
│   │   ├── space.js, ocean.js, jungle.js, castle.js, ...
│   │   └── (12 themes total)
│   ├── languageData/            # Language data files
│   │   ├── spellingData.js      # Dutch spelling rules & words
│   │   ├── vocabularyData.js    # Vocabulary words & definitions
│   │   ├── readingData.js       # Reading comprehension passages
│   │   ├── englishData.js       # English vocabulary data
│   │   ├── rijmenData.js        # Rhyming word pairs
│   │   └── woordsoortenData.js  # Parts of speech data
│   └── __tests__/               # Unit tests (Vitest)
└── assets/             # Static assets
e2e/
├── helpers.js            # Shared test utilities & fixtures
├── settings.spec.js      # Home screen & settings tests
├── play-adventure.spec.js # Adventure start & minigame tests
├── gameplay.spec.js      # In-game mechanics & modal tests
├── preview.spec.js       # Minigame preview page tests
└── error-scenarios.spec.js # Error handling & edge cases
server/
├── index.js            # Express API server
├── cleanup.js          # Stale player cleanup script
├── models/
│   └── ChessPuzzle.js  # Mongoose model for chess puzzles
├── scripts/
│   ├── importChessPuzzles.js  # Import Lichess CSV into MongoDB
│   └── generate-sounds.js     # jsfxr SFX generator
├── public/sounds/      # Audio files (SFX + music)
└── package.json
```

## 🖥️ Server

The game uses a lightweight Express/MongoDB backend for player code management and progress sync.

### Running the server

```bash
cd server
npm install
node --env-file=.env --watch index.js
```

Requires a `MONGODB_URI` and `PORT` in `server/.env`.

### Player cleanup

Remove players that haven't been active in the last 3 months:

```bash
cd server

# Dry-run (shows what would be deleted)
node --env-file=.env cleanup.js

# Actually delete
node --env-file=.env cleanup.js --confirm
```

## � Testing

The project has two layers of testing:

### Unit Tests (Vitest)

~609 unit tests covering math problem generation, maze generation (including multi-floor), language adapters, clock adapters, time awareness/calculation data, puzzle generators (sudoku, tectonic, binary, chess), geometry/digital literacy/geography/traffic data, game selection (round-robin), and edge cases.

```bash
# Run all unit tests
npm run test:run

# Run in watch mode
npm test

# Run with UI
npm run test:ui
```

### E2E Tests (Playwright)

~122 end-to-end tests covering settings, adventure flow, gameplay mechanics (including multi-floor XL mode), minigame preview, and error scenarios. Tests inject deterministic game state via localStorage for reliable, repeatable results.

```bash
# Run all E2E tests (headless)
npm run test:e2e

# Run with interactive UI
npm run test:e2e:ui

# Run with slow motion (500ms) for debugging
npm run test:e2e:ui:slow
```

E2E test output is written to `e2e/test-results/` and `e2e/playwright-report/`.

## �🤝 Contributing

Contributions are welcome! Feel free to:

- 🐛 Report bugs
- 💡 Suggest new features
- 🔧 Submit pull requests

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with love for Dutch elementary school children
- Inspired by the need for quality, ad-free educational content
- Chess puzzles from the [Lichess open database](https://database.lichess.org/#puzzles), licensed under [Creative Commons CC0](https://creativecommons.org/publicdomain/zero/1.0/)
- Chess piece SVGs from the [cburnett set](https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces) (CC BY-SA 3.0)
- Thanks to all the parents and teachers who share this frustration!

---

**Note:** The game UI is in Dutch 🇳🇱 as it's designed for Dutch children. The code and documentation are in English.
