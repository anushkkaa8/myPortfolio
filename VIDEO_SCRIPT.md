# S&AI Open-Source Project: 20-Minute Video Presentation Script

**Presenter:** Anushka Jaiswal  
**Enrollment Number (URN):** `E26B07F0688`  
**GitHub Profile:** [`anushkkaa8`](https://github.com/anushkkaa8)  
**Organization:** [`S-AI-Projects`](https://github.com/S-AI-Projects)  
**Target Repository:** [`S-AI-Projects/30-Days-Of-JavaScript`](https://github.com/S-AI-Projects/30-Days-Of-JavaScript)  
**Target Duration:** ~20 minutes (approx. 2,750 spoken words at a natural, conversational pace of ~135 words/minute)  

---

## Recording Guidelines & Presenter Directions

- **Face on Camera Requirement:**
  - **Start of video (0:00 – 1:30):** You **must** appear full-screen on your webcam. Introduce yourself, state your enrollment number, batch, and explain the goal of the presentation.
  - **Middle section (Tasks 1 to 10):** Share your screen while keeping your face visible in a corner webcam bubble (Picture-in-Picture).
  - **Conclusion (18:30 – 20:00):** Switch back to full-screen camera to deliver your wrap-up and final reflections.
- **Tone & Style:**
  - Speak in your own voice, using simple, clear, conversational first-person English.
  - Avoid stiff corporate jargon—sound like an enthusiastic first-year computer science student walking through the real code, bugs, and tests you worked on.
- **Pacing:**
  - Allocate about 1.5 to 2 minutes per task.
  - Don't rush! Pause naturally when switching tabs, showing code in VS Code, or letting terminal tests finish on screen.
- **Visual Cues:**
  - Every time you see `[SHOW ON SCREEN: ...]`, switch to that window, tab, or file.

---

## Video Script

---

### [0:00 – 1:30] Introduction (Face on Camera Full-Screen)

**[SHOW ON SCREEN: Camera full-screen on your face with clear lighting and good audio]**

> "Hi everyone! My name is Anushka Jaiswal, Enrollment Number **E26B07F0688**, from the Turing batch and Enigma lab batch.
>
> Today, I'm really excited to walk you through my final video presentation for our System and AI Open-Source Project. For this assignment, each of us was assigned ten distinct technical tasks under the `S-AI-Projects` GitHub organization, working on the repository **30-Days-Of-JavaScript**.
>
> This repository is a very popular open-source guide for learning JavaScript, but many of the original lessons and exercise challenges had subtle architectural issues, edge-case bugs, missing state validation, or unhandled errors. My job across these ten tasks was to investigate what was broken or missing, understand why that mattered from a software engineering perspective, implement resilient production-grade solutions, verify everything with automated tests, and submit ten separate Pull Requests following our mandatory course PR template.
>
> In this video, I'll walk through all ten tasks in the exact numerical order they were assigned to me—from Task 1 all the way to Task 10. For every single task, I'll give you the Task ID, explain what the problem was, why it mattered, show you the code changes I made, and run the automated tests live so you can see them passing.
>
> Let's share my screen and jump straight into Task 1!"

---

### [1:30 – 3:15] Task 1: Day 28 — Local Chart Dashboard (`R54-T031`)

**[SHOW ON SCREEN: GitHub Issue #31 in browser, then switch to PR #65 on branch `student/e26b07f0688/R54-T031` showing the PR template and linked issue]**

> "Alright! Starting off with **Task 1**, which was assigned under **Task ID: R54-T031**, addressing **Issue #31**, and submitted in **Pull Request #65** on branch `student/e26b07f0688/R54-T031`.
>
> **What the task was about:**  
> Day 28 is a mini-project about building dynamic leaderboards and local chart dashboards using vanilla JavaScript DOM manipulation. The requirement was to build an interactive dashboard where a user can switch between different datasets—like Series A and Series B—without duplicating DOM nodes. It required that switching from Series A to Series B and back to Series A restores original values, and if an empty series is selected, it must clearly display a 'no data' message.
>
> **What was wrong in the original code:**  
> When beginners build dynamic charts or lists in JavaScript, they almost always do it by completely wiping the parent element using `container.innerHTML = ''` and then creating all the DOM elements again from scratch. In other naive implementations, event listeners simply keep appending new `.chart-row` elements without removing the old ones. And whenever an empty dataset was selected, the app just showed a blank, empty white box with no explanation at all.
>
> **Why that issue mattered:**  
> Wiping out and recreating DOM elements is a huge problem. First, it destroys active input focus and text selections—so if a user was typing in a search box or navigating with a keyboard, their cursor vanishes. Second, it breaks accessibility screen readers because the accessibility tree gets completely thrown out and rebuilt. And third, recreating elements on every data change causes browser layout thrashing and memory garbage collection freezes. Plus, showing a blank white box on empty data makes users think the web page crashed.

**[SHOW ON SCREEN: Open `28_Day_Mini_project_leaderboard/applied-labs/r54-t031/example.js` in VS Code, highlighting the DOM reconciliation logic and the `#no-data-message` container]**

> **What changes I made:**  
> Instead of blowing away the container with `innerHTML = ''`, I built an in-place DOM reconciliation algorithm in `example.js`. When the user switches datasets, the code reuses existing `.chart-row` elements by updating their text content and styling attributes in place. When switching $A \rightarrow B \rightarrow A$, the node count stays strictly stable and original values are restored. If an empty dataset is chosen, the list is hidden and an accessible `#no-data-message` element appears with helpful text.

**[SHOW ON SCREEN: Open terminal in VS Code and run `node 28_Day_Mini_project_leaderboard/applied-labs/r54-t031/check.mjs` — show 5/5 Playwright tests passing]**

> **How I verified it:**  
> To verify this, I ran the automated Playwright test suite in `check.mjs`. It spins up a local web server, verifies DOM node count stability across dataset switches, confirms that switching back to Series A restores exact values, asserts that the empty state message appears, and confirms zero console errors. As you can see right here in my terminal, all 5 automated checks passed with 100% success!"

---

### [3:15 – 5:00] Task 2: Day 19 — Closure Isolation (`R54-T032`)

**[SHOW ON SCREEN: Switch browser to GitHub Issue #32 and Pull Request #63 on branch `student/e26b07f0688/R54-T032`]**

> "Moving on smoothly to **Task 2**, which has **Task ID: R54-T032**, addressing **Issue #32**, and submitted in **Pull Request #63** on branch `student/e26b07f0688/R54-T032`.
>
> **What the task was about:**  
> Day 19 focuses on one of JavaScript's most fundamental concepts: lexical closures. The goal of this task was to create two independent counter instances using a closure factory function called `createCounter`. Each instance exposes an `increment` method and a `read` method. The requirement was that incrementing Counter A twice must bring Counter A to 2, while Counter B must remain strictly at 0. It also required strict boundary input validation on invalid steps.
>
> **What was wrong in the original code:**  
> In typical beginner code and early tutorial drafts, counter variables were accidentally declared in outer module scope or global scope instead of being enclosed privately inside the function. That meant every counter instance actually manipulated the exact same shared variable behind the scenes! On top of that, there was zero input validation: if a user passed an empty string, null, a negative step, or a decimal, the counter silently mutated the count into `NaN` or decremented when it shouldn't.
>
> **Why that issue mattered:**  
> In modern software development, like React components or backend API handlers, state leakage across instances causes critical bugs. Imagine if one user adding an item to their shopping cart mutated another user's cart because the counter state was shared! Furthermore, allowing `NaN` to slip into numeric state silently poisons data pipelines without throwing clear error messages, making bugs impossible to trace.

**[SHOW ON SCREEN: Open `19_Day_Closures/applied-labs/r54-t032/example.js` showing `createCounter`, private `let count`, and input validation throwing `TypeError`/`RangeError`]**

> **What changes I made:**  
> In `example.js`, I enclosed `let count` strictly inside the lexical scope of `createCounter`. Each time `createCounter()` is called, a brand new, private closure environment is created that cannot be reached or modified from outside. I then added strict boundary checks: if the step input is empty, non-numeric, a float, or negative, the function throws an explicit `TypeError` or `RangeError`. Our UI catches this, shows a clear error message, and guarantees the counter value remains untouched.

**[SHOW ON SCREEN: Run terminal command: `node 19_Day_Closures/applied-labs/r54-t032/check.mjs` — show 6/6 Playwright tests passing]**

> **How I verified it:**  
> I tested this using our automated Playwright suite in `check.mjs`. It clicks Counter A twice, verifies that Counter A is 2 while Counter B is still 0, tries submitting invalid inputs like `-5` or empty strings to assert that error messages trigger, and then submits a valid step to confirm the error message clears immediately. All 6 tests pass cleanly with zero console warnings!"

---

### [5:00 – 6:45] Task 3: Day 29 — Search & Sort Composition (`R54-T033`)

**[SHOW ON SCREEN: Switch browser to GitHub Issue #33 and Pull Request #64 on branch `student/e26b07f0688/R54-T033`]**

> "Next up is **Task 3**, assigned under **Task ID: R54-T033**, addressing **Issue #33**, and submitted in **Pull Request #64** on branch `student/e26b07f0688/R54-T033`.
>
> **What the task was about:**  
> Day 29 is a mini-project dealing with animations, search filtering, and list sorting. The task required composing search query filtering with numeric sorting on a collection of items. Crucially, the sorting had to guarantee that numeric 2 strictly comes before numeric 10, and the filtered, sorted output had to be validated against an independent reference oracle.
>
> **What was wrong in the original code:**  
> In JavaScript, the default `Array.prototype.sort()` method converts all elements into strings before sorting them alphabetically! That means the number `10` gets placed before the number `2`, because the character `'1'` comes before `'2'` in the ASCII character table. On top of that, the search filtering logic was case-sensitive and destructively modified the original array in place.
>
> **Why that issue mattered:**  
> Lexicographical number sorting is a classic beginner bug that completely breaks user trust. Imagine you're browsing an online store and sort prices from low to high, and an item costing \$10 shows up before an item costing \$2! That looks completely broken. Also, mutating the original array means that as soon as a user types a search query and then deletes a letter, the filtered-out items are gone forever because the original data was destroyed.

**[SHOW ON SCREEN: Open `29_Day_Mini_project_animatons/applied-labs/r54-t033/example.js` showing case-insensitive search, `(a.score - b.score)` comparator, and `referenceFilterAndSort`]**

> **What changes I made:**  
> In `example.js`, I built `applyFilterAndSort` to first clone the array non-destructively. Then, I applied case-insensitive filtering using `.toLowerCase().includes()`. For sorting, I provided an explicit numeric comparator: `(a, b) => a.score - b.score` for ascending order, and `b.score - a.score` for descending order. I also wrote an independent test oracle function called `referenceFilterAndSort` to verify our results against an alternate reference implementation.

**[SHOW ON SCREEN: Run terminal command: `node 29_Day_Mini_project_animatons/applied-labs/r54-t033/check.mjs` — show 5/5 Playwright tests passing]**

> **How I verified it:**  
> Running `check.mjs` with Playwright verified the whole UI in headless Chromium. It checked that typing search queries filters items correctly regardless of casing, confirmed that 2 strictly appears before 10 on the screen, tested both ascending and descending toggles, and matched the rendered UI against our reference oracle across all 5 automated assertions."

---

### [6:45 – 8:30] Task 4: Day 14 — Exception Boundary (`R54-T034`)

**[SHOW ON SCREEN: Switch browser to GitHub Issue #34 and Pull Request #61 on branch `student/e26b07f0688/R54-T034`]**

> "Now let's examine **Task 4**, which was assigned under **Task ID: R54-T034**, addressing **Issue #34**, and submitted in **Pull Request #61** on branch `student/e26b07f0688/R54-T034`.
>
> **What the task was about:**  
> Day 14 is dedicated to error handling and defensive programming. This task required parsing incoming JSON payloads in a stateful pipeline, selectively catching genuine JSON syntax errors, ensuring programmer bugs are never swallowed, and maintaining a strict state invariant where failed operations never corrupt existing state.
>
> **What was wrong in the original code:**  
> A very common mistake in JavaScript is using catch-all `try...catch` blocks that catch any error and simply return null or log a generic message. When you do `catch (e) { return null; }`, you don't just catch malformed JSON; you also accidentally catch programmer mistakes—like `TypeError: Cannot read properties of undefined` or misspelled variable names. The code silently swallows real developer bugs, pretending bad data arrived.
>
> **Why that issue mattered:**  
> Catching and hiding programmer errors is dangerous. In production, it hides severe logic defects from monitoring tools. Even worse, if an error happens in the middle of updating a database or multi-step batch process, aborting without rolling back leaves your application in a half-mutated, corrupted state where records are inconsistent.

**[SHOW ON SCREEN: Open `14_Day_Error_handling/applied-labs/r54-t034/example.js` showing selective `if (err instanceof SyntaxError)` check and rollback invariant logic]**

> **What changes I made:**  
> In `example.js`, I built `JsonCounterPipeline`. Inside the `catch` block, I added a selective exception boundary: `if (err instanceof SyntaxError)`. Only genuine JSON parsing syntax errors are captured and converted into structured error objects like `{ ok: false, error: 'JSON parse error' }`. Any other error—such as a `TypeError`—is immediately re-thrown so developers can detect it. I also implemented an atomic state rollback guarantee: if processing fails at any stage, the counter state is immediately restored to its exact previous snapshot.

**[SHOW ON SCREEN: Run terminal command: `node --test 14_Day_Error_handling/applied-labs/r54-t034/example.test.mjs` — show 8/8 assertions passing]**

> **How I verified it:**  
> I wrote a complete unit test suite in `example.test.mjs` using Node.js's native test runner (`node:test`). It tests that valid JSON payloads succeed, asserts that malformed JSON triggers structured error reports, proves that TypeErrors are properly re-thrown rather than swallowed, and verifies that the counter's state invariant holds across sequential failures. All 8 test assertions passed with flying colors!"

---

### [8:30 – 10:15] Task 5: Day 23 — Event Lifecycle (`R54-T035`)

**[SHOW ON SCREEN: Switch browser to GitHub Issue #35 and Pull Request #66 on branch `student/e26b07f0688/R54-T035`]**

> "Moving on to **Task 5**, assigned under **Task ID: R54-T035**, addressing **Issue #35**, and submitted in **Pull Request #66** on branch `student/e26b07f0688/R54-T035`.
>
> **What the task was about:**  
> Day 23 covers DOM event listeners. The goal here was to attach button and keyboard event handlers properly, provide explicit lifecycle cleanup when unmounting, prove that remounting does not duplicate listeners, and inject repeatable simulated time and events into test fixtures to ensure two isolated runs agree on final state.
>
> **What was wrong in the original code:**  
> When writing event listeners in vanilla JavaScript, developers frequently attach anonymous arrow functions inside setup or render routines. Because anonymous functions don't have named references, you cannot call `.removeEventListener()` on them. Every time a component is remounted or re-rendered, a new duplicate listener gets attached. After navigating back and forth a few times, clicking a button once triggers the callback three, four, or ten times!
>
> **Why that issue mattered:**  
> Duplicate event listeners cause severe production bugs. For example, if a checkout payment button has duplicate click handlers, a user clicking 'Pay' once might accidentally submit two or three charges. Furthermore, unremoved event listeners keep references to detached DOM elements in memory, causing serious browser memory leaks that slow down user devices over time.

**[SHOW ON SCREEN: Open `23_Day_Event_listeners/applied-labs/r54-t035/example.js` showing `mount()`, `cleanup()`, named event handlers, and deterministic lifecycle hooks]**

> **What changes I made:**  
> In `example.js`, I structured the component with explicit `mount()` and `cleanup()` lifecycle methods. I used named handler functions so that during `cleanup()`, `removeEventListener` cleanly unbinds every click and keydown listener. I also added single-registration idempotency guards so calling `mount()` repeatedly never duplicates listeners. Finally, I built a deterministic fixture runner to simulate clock ticks and user interactions repeatably.

**[SHOW ON SCREEN: Run terminal command: `node 23_Day_Event_listeners/applied-labs/r54-t035/check.mjs` — show 6/6 Playwright tests passing]**

> **How I verified it:**  
> In `check.mjs`, Playwright verified that single clicks increment the count by 1, keyboard `Enter` activates the button, remounting does not cause duplicate increments, calling `cleanup()` completely halts updates, and two independent simulated runs produce identical state agreement (`AGREE`). All 6 automated browser checks passed cleanly!"

---

### [10:15 – 12:00] Task 6: Day 7 — Function Defaults (`R54-T036`)

**[SHOW ON SCREEN: Switch browser to GitHub Issue #36 and Pull Request #60 on branch `student/e26b07f0688/R54-T036`]**

> "Next, let's look at **Task 6**, which has **Task ID: R54-T036**, addressing **Issue #36**, and submitted in **Pull Request #60** on branch `student/e26b07f0688/R54-T036`.
>
> **What the task was about:**  
> Day 7 is all about functions, parameters, and clean code refactoring. The requirement was to implement a greeting function with default language fallback to English (`'en'`), reject empty or whitespace-only names, and refactor a working initial baseline into single-responsibility functions while preserving 100% contract parity.
>
> **What was wrong in the original code:**  
> In beginner JavaScript functions, people often cram validation, default parameters, string trimming, language localization, and message formatting into one giant monolithic function. When checking if a name was provided, the original code used simple truthiness like `if (!name)`. But that meant if a user passed whitespace like `'   '`, the check passed, producing awkward greetings like `'Hello,    !'`. On top of that, monolithic functions make testing individual responsibilities very difficult.
>
> **Why that issue mattered:**  
> Writing monolithic functions violates the Single Responsibility Principle. If your validation logic and language formatting are tangled together, adding a new language or updating validation rules can easily introduce unintended regressions. Also, allowing whitespace-only names results in unpolished user experiences in applications.

**[SHOW ON SCREEN: Open `07_Day_Functions/applied-labs/r54-t036/example.js` showing `validateName`, `resolveSalutation`, and the refactored `greet` function]**

> **What changes I made:**  
> In `example.js`, I started with `greetInitial` as a verified baseline. Then I performed a clean single-responsibility refactoring: I extracted `validateName` to handle name trimming and empty string validation, and extracted `resolveSalutation` to handle language dictionary lookups and default fallback to English. The main `greet` function simply orchestrates these two clean helpers.

**[SHOW ON SCREEN: Run terminal command: `node --test 07_Day_Functions/applied-labs/r54-t036/example.test.mjs` — show 13/13 assertions passing]**

> **How I verified it:**  
> Using Node's native test runner in `example.test.mjs`, I verified default language fallback, tested multilingual salutations in Spanish, French, and German, ensured empty strings and whitespace-only inputs throw clear errors, and confirmed exact parity between `greetInitial` and `greet` across all 13 automated assertions."

---

### [12:00 – 13:45] Task 7: Day 6 — Iteration Summary & Run-Length Grouping (`R54-T037`)

**[SHOW ON SCREEN: Switch browser to GitHub Issue #37 and Pull Request #59 on branch `student/e26b07f0688/R54-T037`]**

> "Moving on to **Task 7**, assigned under **Task ID: R54-T037**, addressing **Issue #37**, and submitted in **Pull Request #59** on branch `student/e26b07f0688/R54-T037`.
>
> **What the task was about:**  
> Day 6 covers loops and iteration algorithms. The goal was to write an algorithm that counts consecutive occurrences of symbols in strings using an explicit loop—converting an input like `"aaabbc"` into `[{ symbol: 'a', count: 3 }, { symbol: 'b', count: 2 }, { symbol: 'c', count: 1 }]`, and returning an empty array for an empty string. It also required a worked explanation tracing state transitions from start to finish.
>
> **What was wrong in the original code:**  
> Many students confuse consecutive grouping with overall character counting—like using an object map that counts all 'a's anywhere in the string. More importantly, when developers try to group consecutive items in a loop, they frequently introduce off-by-one errors where the loop terminates before flushing the final character group, losing the last symbol completely!
>
> **Why that issue mattered:**  
> Consecutive grouping is the fundamental algorithm behind Run-Length Encoding (RLE) in data compression, image processing, and lexical tokenizers in compilers. If an algorithm drops the final group due to an off-by-one boundary bug, files get corrupted and data is permanently lost during compression.

**[SHOW ON SCREEN: Open `06_Day_Loops/applied-labs/r54-t037/example.js` showing `countConsecutiveSymbols` with final flush and `traceConsecutiveSymbols`]**

> **What changes I made:**  
> In `example.js`, I implemented `countConsecutiveSymbols` using an explicit indexed loop with strict boundary guards and a guaranteed final group flush after the loop ends. I also implemented `traceConsecutiveSymbols`, which creates a detailed execution trace recording the current symbol, running count, transition action (`initialize`, `increment`, or `flush_and_reset`), and the emitted output at each step.

**[SHOW ON SCREEN: Run terminal command: `node --test 06_Day_Loops/applied-labs/r54-t037/example.test.mjs` — show 5/5 assertions passing]**

> **How I verified it:**  
> In `example.test.mjs`, all tests passed across empty strings, single characters, repeated sequences, and alternating patterns. The test also verified that the trace output matches the expected step-by-step state transitions across all 5 test assertions."

---

### [13:45 – 15:30] Task 8: Day 4 — Score Classification & Boundary Logic (`R54-T038`)

**[SHOW ON SCREEN: Switch browser to GitHub Issue #38 and Pull Request #58 on branch `student/e26b07f0688/R54-T038`]**

> "Now let's examine **Task 8**, assigned under **Task ID: R54-T038**, addressing **Issue #38**, and submitted in **Pull Request #58** on branch `student/e26b07f0688/R54-T038`.
>
> **What the task was about:**  
> Day 4 focuses on conditionals and control flow. The requirement was to classify numerical scores: returning `'fail'` for scores below 40, `'pass'` for 40 to 74, and `'distinction'` for 75 to 100, while rejecting scores outside 0 to 100. Crucially, the task demanded demonstrating that the session records an error state on invalid input and immediately recovers on the very next valid input without needing a restart.
>
> **What was wrong in the original code:**  
> Naive conditional code often has off-by-one boundary errors—using `<` instead of `<=`—which causes exact boundary scores like 40 or 75 to fall into the wrong grade bucket! Furthermore, many implementations forgot to validate out-of-range numbers, allowing `-10` or `150` to pass, and when an error occurred, the application crashed instead of gracefully recovering.
>
> **Why that issue mattered:**  
> In real-world software—like academic grading platforms, loan approval systems, or medical diagnostic scoring—a boundary comparison error can fail a student who passed or assign the wrong medical triage level. And if a system crashes whenever invalid input is submitted, a simple user typo can cause a service outage.

**[SHOW ON SCREEN: Open `04_Day_Conditionals/applied-labs/r54-t038/example.js` showing mutually exclusive threshold intervals and `ScoreClassifierSession` recovery]**

> **What changes I made:**  
> In `example.js`, I built `classifyScore` using mutually exclusive, strictly ordered threshold intervals with upfront domain validation for inputs between 0 and 100. Then, I implemented `ScoreClassifierSession`. When invalid input (like `-5` or `120`) is provided, the session updates its `lastError` property while keeping the session alive. When the next valid input arrives (like `85`), the session clears the error immediately and outputs `'distinction'`.

**[SHOW ON SCREEN: Run terminal command: `node --test 04_Day_Conditionals/applied-labs/r54-t038/example.test.mjs` — show 15/15 assertions passing]**

> **How I verified it:**  
> I tested this with 15 automated test assertions in `example.test.mjs`. It tests every single boundary point—`0`, `39`, `40`, `74`, `75`, and `100`—asserts rejection of out-of-range and non-numeric inputs, and verifies that the session recovers seamlessly without restarting."

---

### [15:30 – 17:15] Task 9: Day 30 — Capstone State Restoration (`R54-T039`)

**[SHOW ON SCREEN: Switch browser to GitHub Issue #39 and Pull Request #67 on branch `student/e26b07f0688/R54-T039`]**

> "We now arrive at **Task 9**, which is **Task ID: R54-T039**, addressing **Issue #39**, and submitted in **Pull Request #67** on branch `student/e26b07f0688/R54-T039`.
>
> **What the task was about:**  
> Day 30 is the final capstone project. The goal was to build a full task board with task creation, completion toggles, and filtering, backed by persistent `localStorage`. The task required proving that user state restores across page reloads, that corrupted local storage data is handled gracefully without crashing the web page, and running a bounded scale experiment ($N = 5, 20, 50$) that verifies correctness while reporting operation counts.
>
> **What was wrong in the original code:**  
> Most student projects simply run `JSON.parse(localStorage.getItem('tasks'))` when the page loads. If the data stored in the browser was malformed or corrupted, `JSON.parse` throws an unhandled `SyntaxError`, completely crashing the page with a white screen and locking the user out forever until they manually clear their browser cache! Furthermore, performance tests in beginner projects often assert arbitrary execution time thresholds like 'runs under 20ms', which causes flaky CI test failures on slower computers.
>
> **Why that issue mattered:**  
> In real web applications, local storage gets corrupted all the time due to interrupted writes, browser extensions, or schema changes. If your app cannot handle bad storage gracefully, users will experience a broken website. Also, verifying algorithms by counting actual operations rather than wall-clock time ensures tests are deterministic and reliable everywhere.

**[SHOW ON SCREEN: Open `30_Day_Mini_project_final/applied-labs/r54-t039/example.js` showing versioned storage schema, safe JSON parsing, and bounded scale runner]**

> **What changes I made:**  
> In `example.js`, I designed a versioned storage schema `{ version: 1, tasks: [...] }`. When loading, the app safely wraps storage access in a try-catch block: if data is missing or corrupted, it falls back to safe default state and displays a non-blocking warning banner. I also created a bounded scaling test runner that evaluates workloads of 5, 20, and 50 tasks, checking algorithmic correctness and logging DOM render counts deterministically.

**[SHOW ON SCREEN: Run terminal command: `node 30_Day_Mini_project_final/applied-labs/r54-t039/check.mjs` — show 4/4 Playwright tests passing]**

> **How I verified it:**  
> Running `check.mjs` with Playwright verified task creation, simulated browser page reloads to prove tasks remain preserved, deliberately injected corrupted JSON into `localStorage` to verify graceful recovery, and executed the bounded scaling suite with 100% test success."

---

### [17:15 – 19:00] Task 10: Day 13 — Diagnostic Separation & Mutation Testing (`R54-T040`)

**[SHOW ON SCREEN: Switch browser to GitHub Issue #40 and Pull Request #62 on branch `student/e26b07f0688/R54-T040`]**

> "Finally, we reach **Task 10**, assigned under **Task ID: R54-T040**, addressing **Issue #40**, and submitted in **Pull Request #62** on branch `student/e26b07f0688/R54-T040`.
>
> **What the task was about:**  
> Day 13 covers console methods and diagnostics. The goal of this task was to decouple diagnostic reporting from domain computation by injecting a logger spy, proving that disabling or removing the logger produces the exact same calculation result. The task also required creating a deliberate one-line mutant of the decisive boundary condition and demonstrating a focused test that passes on correct code but fails on the mutant.
>
> **What was wrong in the original code:**  
> Beginners routinely hardcode `console.log()` statements directly inside computation algorithms. This tightly couples logging to business logic, spams production terminals, slows down execution, and makes it impossible to unit test whether diagnostics were emitted correctly. Also, traditional tests often suffer from weak assertions that fail to catch subtle off-by-one errors in decisive boundary conditions.
>
> **Why that issue mattered:**  
> In professional software engineering, diagnostic telemetry must be decoupled from business logic so it can be enabled, redirected, or silenced without touching core calculations. Mutation testing is crucial because having 100% code coverage doesn't mean your tests are good—if a test suite still passes when you change `>=` to `>`, your tests are giving you false confidence!

**[SHOW ON SCREEN: Open `13_Day_Console_object_methods/applied-labs/r54-t040/example.js` showing `calculateOrderTotal`, `LoggerSpy`, `calculateOrderTotalMutant`, and boundary tests]**

> **What changes I made:**  
> In `example.js`, I created `calculateOrderTotal`, which accepts an optional `LoggerSpy`. The decisive condition applies a 10% discount when `subtotal >= 100`. When the logger is passed, it receives structured diagnostic events; when the logger is omitted, the calculation returns the exact same result. I then created `calculateOrderTotalMutant` with the deliberate boundary mutant `subtotal > 100`. In our test suite, we prove that an order of exactly 100 passes on the correct code but fails on the mutant.

**[SHOW ON SCREEN: Run terminal command: `node --test 13_Day_Console_object_methods/applied-labs/r54-t040/example.test.mjs` — show 5/5 assertions passing]**

> **How I verified it:**  
> Running `example.test.mjs` with `node:test` verified that logger injection records events properly, confirmed calculation neutrality when the logger is disabled, and proved that the mutation test catches the mutant defect cleanly across all 5 assertions!"

---

### [19:00 – 20:00] Conclusion & Portfolio Showcase (Face on Camera Full-Screen)

**[SHOW ON SCREEN: Show live portfolio website at `https://portfolio-mocha-alpha-i8krrgyd25.vercel.app/` scrolling through the S&AI Projects section and contact details, then switch camera to full-screen on your face]**

> "To bring everything together, all ten assigned tasks under the `S-AI-Projects` organization have been completely implemented, verified, and submitted:
> 1. Ten dedicated branches were created following the exact naming pattern: `student/e26b07f0688/<Task ID>`.
> 2. Ten individual Pull Requests—from PR #58 through PR #67—were opened against the organization repository following the mandatory Section 4 template.
> 3. Every Pull Request has been linked as a verified comment on its corresponding GitHub issue.
> 4. Over 60 automated test assertions across Playwright and Node.js passed with a 100% success rate.
> 5. And finally, as you can see on my screen, my public portfolio website at `portfolio-mocha-alpha-i8krrgyd25.vercel.app` has been updated with a dedicated S&AI project section featuring all ten tasks, direct GitHub PR links, my email `awwnushkaa@gmail.com`, and the full six-section evaluation dossier.
>
> Working on these ten tasks gave me real-world experience in open-source collaboration, Git workflows, defensive coding, and automated browser testing.
>
> Thank you so much for watching, and I look forward to your review and feedback!"

---
