Verdensmålene
Et React-projekt om FN's Verdensmål for bæredygtig udvikling. Projektet er bygget med Vite, React, TypeScript og styled-components og indeholder blandt andet sider med information om verdensmålene samt mulighed for at skifte mellem Light Mode og Dark Mode.
Teknologier
- React – opbygning af brugergrænsefladen med komponenter.
- TypeScript – typer og bedre kontrol over koden.
- Vite – udviklingsserver og build-værktøj.
- styled-components – styling af komponenter med CSS-in-JS.
- React Router – navigation mellem projektets sider.
- React Hook Form og Zod – formularhåndtering og validering.
Kom godt i gang
1. Installer Node.js
Sørg for, at Node.js og npm er installeret på din computer.
2. Åbn projektmappen
Åbn projektmappen i VS Code, og åbn terminalen i projektets rodmappe – den mappe, hvor package.json ligger.
3. Installer afhængigheder
Kør følgende kommando:
npm install
4. Start udviklingsserveren
Kør:
npm run dev
Vite viser en lokal adresse i terminalen. Åbn adressen i din browser for at se hjemmesiden. Den er normalt http://localhost:5173.
Funktioner og sider
Projektet indeholder følgende sider og funktioner:
- Verdensmålene – oversigt over verdensmålene.
- Måldetaljer – en side med yderligere information om et valgt verdensmål.
- Temaer – mulighed for at udforske verdensmål grupperet efter tema.
- Undervisning – undervisningsrelateret indhold.
- Byg dit eget mål – en side til at arbejde med et selvvalgt mål.
- FAQ – ofte stillede spørgsmål.
- Kontakt os – kontaktside med formular.
- Login – login-side.
- Light Mode og Dark Mode – mulighed for at skifte sidens farvetema.
Light Mode og Dark Mode
Tema-skiftet er implementeret med React Context og styled-components.
- ThemeContext.ts definerer de værdier, der deles mellem komponenterne: isDarkMode og toggleTheme.
- ThemeContextProvider.tsx bruger useState til at holde styr på det aktive tema.
- useThemeContext.ts er et custom hook, som giver komponenter adgang til tema-contexten.
- ThemeToggle er knappen, som brugeren anvender til at skifte tema.
- theme.ts indeholder farveværdierne for både Light Mode og Dark Mode.
- ThemeProvider fra styled-components deler det aktive tema med styled-components.
Når brugeren skifter tema, vælger provideren enten lightTheme eller darkTheme. Styled-components kan derefter bruge farverne fra det aktive tema.

Bemærk: Temaet starter i Light Mode, når applikationen indlæses. Valget gemmes ikke mellem genindlæsninger.
Projektstruktur
src/
├── assets/        # Billeder, logoer og SVG-filer
├── components/    # Genanvendelige UI-komponenter
│   ├── atoms/     # Mindre komponenter, fx knapper og links
│   ├── molecules/ # Sammensatte komponenter
│   ├── organisms/ # Større komponenter, fx header og footer
│   └── templates/ # Layout og sidestruktur
├── context/       # React Context, herunder tema-context
├── hooks/         # Custom hooks
├── pages/         # Projektets sider
├── router/        # Opsætning af React Router
├── styles/        # Theme, global styling og typedefinitioner
└── utils/         # Hjælpefunktioner
Tilgængelige kommandoer
Kommando	Beskrivelse
npm run dev	Starter udviklingsserveren.
npm run build	Kontrollerer TypeScript og bygger projektet til produktion.
npm run preview	Starter en lokal forhåndsvisning af produktionsbuildet.
npm run lint	Kontrollerer koden med ESLint.
npm run format	Formaterer projektets filer med Prettier.
npm run format:check	Kontrollerer formateringen uden at ændre filer.


Byg til produktion
Når projektet skal bygges til produktion, køres:
npm run build
De færdige produktionsfiler placeres i mappen dist/.
Udvikling
Komponenter, sider, hooks, context og styling er opdelt i separate mapper for at gøre projektet lettere at vedligeholde og videreudvikle.
