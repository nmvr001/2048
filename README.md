<<<<<<< HEAD
<!-- Correct Structure for a Pure Frontend 2048 Game

game-2048
│
├── index.html
├── css
│   └── styles.css
│
├── js
│   └── game.js
│
└── README.md

This is enough because the browser runs everything. -->

### SERIES OF ACTIONS:

---

### ▶️ Start / Restart Button Press
```
click on actionButton
  → gameState = defaultState()        // fresh state
  → reset UI (score, moves, tile)
  → gameState.isGameStarted = true
  → playStartGameSound()
  → renderBoard()                      // render empty board
  → addRandomTile()                    // add tile 1
  → addRandomTile()                    // add tile 2
  → renderBoard()                      // render with 2 tiles
  → actionBtnElement.text = "Restart"
```

---

### ⌨️ Key Press (Arrow Keys)
```
keydown event fires
  → handleKey(e)
    → if gameEnded → return ❌
    → if !isGameStarted → return ❌
    → e.preventDefault()               // stop page scroll
    → previousBoard = [...board]       // snapshot board
    → lastMergedRows = []              // reset merged indices
    → moveLeft/Right/Top/Bottom()      // move tiles + merge
    → handlePostMove(previousBoard)
```

---

### 👆 Swipe (Mobile)
```
touchstart
  → record touchStartX, touchStartY

touchmove
  → e.preventDefault()               // block scroll

touchend
  → calculate dx, dy
  → if dx,dy < 20 → ignore (tap) ❌
  → else → handleSwipe(dx, dy)
    → if gameEnded → return ❌
    → if !isGameStarted → return ❌
    → previousBoard = [...board]
    → lastMergedRows = []
    → if |dx| > |dy| → horizontal swipe
        dx > 0 → moveRight()
        dx < 0 → moveLeft()
    → else → vertical swipe
        dy > 0 → moveBottom()
        dy < 0 → moveTop()
    → handlePostMove(previousBoard)
```

---

### 🔀 Any Move (Left/Right/Top/Bottom)
```
moveLeft()
  → slice each row
  → filter zeros
  → merge equal tiles
  → update currentScore
  → push to lastMergedRows
  → update bestScore + localStorage
  → pad zeros back

moveRight()
  → reverseRows()
  → moveLeft()
  → reverseRows()
  → map(reverseIndex) on lastMergedRows

moveTop()
  → transpose()
  → moveLeft()
  → transpose()
  → map(transposeIndex) on lastMergedRows

moveBottom()
  → transpose()
  → reverseRows()
  → moveLeft()
  → reverseRows()
  → transpose()
  → map(reverseIndex) on lastMergedRows
  → map(transposeIndex) on lastMergedRows
```

---

### 📋 handlePostMove()
```
handlePostMove(previousBoard)
  → boardChanged = board.some(value changed?)

  if boardChanged ✅
    → update highestTile
    → update moves++
    → playMergeSound()
    → renderBoard()                   // show merged tiles
    → await sleep(150ms)              // wait for animation
    → addRandomTile()                 // spawn new tile
    → renderBoard()                   // show new tile

  if !boardChanged ❌
    → shake board animation

  if board.includes(2048) && !hasWon
    → hasWon = true
    → gameEnded = true
    → playGameWonSound()
    → showGameStatus("gameWon")

  if !canMove() && !gameEnded
    → gameEnded = true
    → playGameOverSound()
    → showGameStatus("gameOver")

  if gameEnded
    → isGameStarted = false
    → actionBtn.text = "Play Again"
    → show final score/moves/tile
```

---

### 🏁 Game Over / Win Popup
```
showGameStatus("gameWon"/"gameOver")
  → overlay.classList.remove("hidden")  // show popup
  → message.innerText = "You Win!" / "Game Over!"

closePopUp()
  → overlay.classList.add("hidden")     // hide popup
```
---

<!-- Audio file run error: GET http://127.0.0.1:5500/2048_usingFrontend/mixkit-tile-merge.wav

This means the browser is trying to load the file from: /2048_usingFrontend/mixkit-tile-merge.wav

HTML loads the JS, the path is resolved relative to index.html, not game.js :

So you must write : const audio = new Audio("./js/mixkit-tile-merge.wav"); -->


<!-- 1. GLOBAL STATE
2. DOM REFERENCES
3. INITIAL UI SETUP
4. renderBoard()

5. addRandomTile()
6. canMove()

7. reverseRows()
8. transpose()

9. moveLeft()
10. moveRight()
11. moveTop()
12. moveBottom()

13. handleKey()
14. sleep()

15. click events

16. audio functions -->

<!-- ---

---

---

# styles.css File


# Viewport Height Reference

### vh vs dvh & height vs min-height in .body

- `height` clips overflow · `min-height` stretches with content → **always use `min-height`**
- `vh` = largest viewport (ignores mobile browser chrome) → causes hidden content on mobile
- `dvh` = dynamic, real-time viewport → adjusts as mobile chrome shows/hides → **always fits**
- `min-height: 100vh` → fallback for old browsers · `min-height: 100dvh` → overrides in modern ones
- **Desktop:** `vh` = `dvh` (no chrome) · **Mobile:** use `dvh` to avoid scroll/overflow bugs
- vh (viewport height) is calculated based on the largest possible viewport (as if the browser chrome is hidden). So 100vh on mobile = the full screen height. But when the page first loads and the browser chrome is visible, 100vh is actually taller than the visible area, causing content to be hidden behind the chrome or causing an unwanted scrollbar.
- dvh (dynamic viewport height) recalculates in real time based on whatever the actual visible area is at any moment. When chrome is visible → shrinks. When chrome hides → expands. It always matches exactly what the user sees.
- There are also two related units: svh (small viewport height — always assumes chrome is visible) and lvh (large viewport height — always assumes chrome is hidden, same as vh).

### max-width & width in .main

- `width: 100%` — takes **full width of parent container** (stretches to fill available space)
- `max-width: 800px` — **caps it at 800px**; won't grow beyond that even if parent is wider
- Together: element is fluid/responsive up to 800px, then **stops growing** → prevents too-wide layouts on large screens
- On screens **narrower than 800px** → `width: 100%` wins, fills the screen edge to edge
- On screens **wider than 800px** → `max-width: 800px` wins, element stays centered at 800px (with `margin: auto` to center, else it left-aligns)

### Width auto & display block in  .logo img 

**`width: auto`**
- When you set `height: 60px`, width auto **maintains aspect ratio** → image won't stretch/squish
- Without it, browser may default to the image's natural width → **breaks proportions**
- Remove `width: auto` → mostly fine *if* only height is set, browsers usually auto-calc width anyway — but **explicit is safer**

**`display: block`**
- Images are `inline` by default → inline elements have a **tiny bottom gap** (baseline spacing) causing unwanted space below the image
- `display: block` **removes that gap** → cleaner layout inside `.logo`

### Transform vs Translate

**`transform`**
- Used to **visually change** an element — scale, rotate, skew, move — without affecting layout
- Does **not** trigger reflow (other elements don't shift) → GPU accelerated → **smooth & performant**

**`transition`**
- Controls **how** a property changes over time.
- Without it, `transform` snaps **instantly** — no animation

**When to use each**
- `transform: scale()` → hover effects, button press feedback, zoom
- `transform: translate()` → moving elements (tooltips, modals sliding in, micro-movements)
- `transform: rotate()` → icons, loaders, toggle arrows
- `transition` → **always pair with transform** to animate the change smoothly

**`transform` vs `margin/top/left` for movement**
- `transform: translate(10px)` → GPU, no reflow, **preferred**
- `margin-left: 10px` → triggers reflow, shifts surrounding elements, **avoid for animation**

> ✅ Rule of thumb — for any animation/hover effect, always use `transform` + `transition` together, never animate `margin`, `width`, or `position` directly.

### box shadow syntax in .gameBoard

**`box-shadow` syntax** → `x-offset y-offset blur spread color`
---
**Outer shadow** `0 8px 20px rgba(0,0,0,0.15)`
- `0` → no horizontal shift
- `8px` → shadow pushed **downward** (light source from top)
- `20px` → heavily blurred → soft, diffused shadow
- `rgba(0,0,0,0.15)` → black at **15% opacity** → very subtle depth
---
**Inner highlight** `inset 0 2px 5px rgba(255,255,255,0.2)`
- `inset` → shadow goes **inside** the element instead of outside
- `0 2px` → pushed slightly **downward inside** → simulates light hitting the top edge
- `rgba(255,255,255,0.2)` → white at 20% → creates a **glass/glossy feel**
---
**Together**
- Outer shadow → element **lifts off** the page (depth)
- Inner highlight → element surface feels **lit from above** (dimension)
- Combined effect → realistic **3D card or button** appearance without any images

> ✅ This is a classic technique — outer shadow for elevation, inset white for surface sheen. Common in glassmorphism and neumorphism UI styles.

### In .tile-img

**`width: 100%` + `height: 100%`**
- Image fills the **entire tile container** — both dimensions stretch to parent size. Parent controls the size, image just **fills it completely**
---
**`object-fit: fill`**
- Default browser behavior → image **stretches to fit** exactly, ignoring aspect ratio
- Can cause **distortion** if image and container proportions don't match
- Other options worth knowing:
  - `cover` → fills container, **crops** excess, no distortion → most commonly used
  - `contain` → fits whole image inside, may leave **empty space** on sides
  - `fill` → stretches to fill, **distorts** if needed

### position: in .overlay

position: fixed  - Locks element to the viewport — doesn't scroll with page

### in .overlay-content

**`position: relative`**
- Allows any `position: absolute` child (like a close ✕ button) to position itself **relative to this box**
- Without it, absolute children escape to the nearest positioned ancestor
---
**`/* text-align: center */` commented out**
- Was likely used before flex was added → `align-items: center` now handles centering
- ✅ Correct to remove — **redundant** once flex centering is in place

### in .closePopUp-Button

**`position: absolute` + `top:10px right:10px`**
- Pulls button **out of normal flow** → sits on top of modal content
- Positions itself relative to `.overlay-content` (which has `position: relative`) → lands at **top-right corner** of modal

### .shake in @keyframes

**`@keyframes shake`**
- Defines a **reusable animation sequence** — 0% to 100% are keyframe stops
- `translateX` moves element **left/right** only (no layout shift, GPU accelerated)
- `0 → -5px → 5px → -5px → 0` → rapid left-right-left motion = **shake effect**
---
**`ease` vs other timing functions here**
- `ease` → starts fast, slows at end → feels slightly **unnatural for a shake**
- `linear` is better for shake → consistent speed throughout feels more like a **real vibration**

### /* Responsive web design */ - section

**How `@media (max-width)` works**
- Applies styles **only when screen width is at or below** the breakpoint value
- Multiple breakpoints stack — smaller screens get **both** their own rules + larger breakpoint rules
---
**Bug — breakpoint order is wrong**
-  If `480px` is written **before** `768px` → CSS cascade means `768px` rules override `480px` rules on small phones
- ✅ Fix: write **largest first, smallest last** or use `min-width` approach

```css
@media (max-width: 768px) { ... }  /* first */
@media (max-width: 480px) { ... }  /* second — overrides above on small phones */
```
---
**Breakpoint meanings here**
- `480px` → small phones (iPhone SE etc.)
- `768px` → large phones + tablets
- `1024px` → small laptops (empty, no styles added yet)
---
**Mobile-first alternative approach**
- Current code is **desktop-first** (`max-width`) → starts with desktop, scales down
- Mobile-first uses `min-width` → starts with mobile, scales up → generally **recommended** for better performance on mobile

---

---

--- -->

<!-- # game.js File

### const defaultState
{
  - Below structure is same as the arrow function used.

  const defaultState = function defaultState () {
    return {
      board: [
        0,0,0,0,
        0,0,0,0,
        0,0,0,0,
        0,0,0,0
      ],
      hasWon: false,
      gameEnded: false,
      isGameStarted: false,
      currentScore: 0,
      highestTile: 0,
      moves: 0,
      lastMergedRows: []
    }
  }
}

### Const 
{
  - **Can we update the variables initialized by const ?**

  **Primitive values (number, string, boolean) — ❌ Cannot update**
  ```javascript
  const x = 5;
  x = 10; // ❌ TypeError: Assignment to constant variable
  ```
  **Objects and Arrays — ✅ Can update contents, but not reassign**
  ```javascript
  const obj = { name: "Alice" };
  obj.name = "Bob";     // ✅ Works — mutating the object
  obj = { name: "Bob" } // ❌ TypeError — reassigning the variable

  You can also **add new properties**:
  ```javascript
  const obj = { x: 5 };
  obj.y = 20;  // ✅ Adding a new property
  console.log(obj); // { x: 5, y: 20 }
  ```
  And **delete properties**:
  ```javascript
  const obj = { x: 5, y: 20 };
  delete obj.y;  // ✅ Works
  console.log(obj); // { x: 5 }

  const arr = [1, 2, 3];
  arr.push(4);   // ✅ Works — mutating the array
  arr = [1, 2];  // ❌ TypeError — reassigning the variable```

  So the rule is:

  - `const` **prevents reassignment** of the variable itself
  - But it **does NOT prevent mutation** of the object/array it points to

  Think of `const` as locking the **reference** (the pointer), not the **contents** of what it points to.
  So in short — `const` only protects the **variable binding**, everything inside the object is freely modifiable.
}

### bestScore
{
  Yes! Both `getItem` and `setItem` work with **strings only**.

  **`getItem` always returns a string (or null):**

  **So you need to convert it back:**
  ```javascript
  const score = Number(localStorage.getItem("bestScore"));
  // or
  const score = parseInt(localStorage.getItem("bestScore"));
  ```

  **For objects/arrays, you need `JSON.stringify` and `JSON.parse`:**
  ```javascript
  // Saving
  const obj = { score: 100, name: "Alice" };
  localStorage.setItem("data", JSON.stringify(obj)); // converts to string

  // Retrieving
  const data = JSON.parse(localStorage.getItem("data")); // converts back to object
  ```

  **`getItem` returns `null` if key doesn't exist,  So a safe way to read a number from localStorage:**

  ```javascript
  const best = Number(localStorage.getItem("bestScore")) || 0;
  // if null or invalid, defaults to 0
  ```
}

### getElementById("actionButton") vs document.querySelector(".board-grid") vs querySelectorAll("#board-grid")
{
  **`querySelector()`** — Gets the **first** matching element
  ```javascript
  document.querySelector("#myDiv");     // by ID
  document.querySelector(".myClass");   // by class
  document.querySelector("div");        // by tag
  document.querySelector("div.myClass"); // by tag + class
  ```
  - Returns **one element** (the first match) or `null`
  - Works with **any CSS selector**
  - More flexible than `getElementById`

  **`querySelectorAll()`** — Gets **all** matching elements
  ```javascript
  document.querySelectorAll(".myClass"); // all elements with class
  document.querySelectorAll("div");      // all divs
  ```
  - Returns a **NodeList** (like an array, but not exactly)
  - Works with **any CSS selector**

  Here are all the `getElementsBy` methods:

  **`getElementById()`** — Gets a single element by ID
  ```javascript
  document.getElementById("myDiv"); // no # needed
  ```
  - Returns **one element** or `null`
  - Only works with **IDs**
  - Fastest of the three (queryselector and queryselector all)

  **`getElementsByClassName()`** — By class name
  ```javascript
  document.getElementsByClassName("myClass");
  // returns HTMLCollection of all matching elements
  ```

  **`getElementsByTagName()`** — By HTML tag
  ```javascript
  document.getElementsByTagName("div");   // all divs
  document.getElementsByTagName("p");     // all paragraphs
  document.getElementsByTagName("*");     // all elements
  ```

  **`getElementsByName()`** — By `name` attribute
  ```javascript
  // <input name="username" />
  document.getElementsByName("username");
  // commonly used with form inputs
  ```

  **Quick comparison of all:**

  | Method                   | Returns | Searches By |
  |--------------------------|---|---|
  | `getElementById`         | Single element | ID |
  | `getElementsByClassName` | HTMLCollection | Class name |
  | `getElementsByTagName`   | HTMLCollection | Tag name |
  | `getElementsByName`      | NodeList | name attribute |
  | `querySelector`          | Single element | Any CSS selector |
  | `querySelectorAll`       | NodeList | Any CSS selector |

  **Important — HTMLCollection vs NodeList:**
  ```javascript
  // HTMLCollection (getElementsByClassName, getElementsByTagName)
  // - NOT a real array
  // - need to convert to use forEach
  const items = document.getElementsByClassName("item");
  Array.from(items).forEach(item => console.log(item)); // ✅

  // NodeList (querySelectorAll, getElementsByName)
  // - has forEach built in
  const items = document.querySelectorAll(".item");
  items.forEach(item => console.log(item)); // ✅
  ```

  In modern code, most developers just use `querySelector` / `querySelectorAll` since they cover everything.
}

### css Selectors
{
  "Any CSS selector" means you can use **the same selectors you use in CSS** — inside `querySelector`!

  **ID selector**
  ```javascript
  querySelector("#myId")        // same as CSS:  #myId { }
  ```

  **Class selector**
  ```javascript
  querySelector(".myClass")     // same as CSS:  .myClass { }
  ```

  **Tag selector**
  ```javascript
  querySelector("div")          // same as CSS:  div { }
  querySelector("p")            // same as CSS:  p { }
  ```

  **Combination selectors**
  ```javascript
  querySelector("div.myClass")      // div with that class
  querySelector("div#myId")         // div with that ID
  querySelector("div p")            // p inside a div
  querySelector("div > p")          // direct child p of div
  querySelector("input[type='text']") // input with attribute
  ```

  **Pseudo selectors**
  ```javascript
  querySelector("li:first-child")   // first li
  querySelector("li:last-child")    // last li
  querySelector("li:nth-child(2)")  // second li
  ```

  So basically — if it works in your CSS file:
  ```css
  div.container > p.text { }
  ```
  It works in querySelector too:
  ```javascript
  querySelector("div.container > p.text")
  ```
}

### innerHTML vs innerText vs textContent 

{
  **`innerHTML`** — Gets/sets **HTML content**
  ```javascript
  div.innerHTML = "<b>Hello</b>";  // renders as bold
  console.log(div.innerHTML);      // "<b>Hello</b>"
  ```

  **`innerText`** — Gets/sets **visible text only**
  ```javascript
  div.innerText = "<b>Hello</b>";  // renders as plain text, no bold
  console.log(div.innerText);      // "Hello" (ignores hidden elements)
  ```

  **`textContent`** — Gets/sets **all text including hidden(Tags)**
  ```javascript
  div.textContent = "<b>Hello</b>"; // renders as plain text
  console.log(div.textContent);     // returns ALL text, even hidden elements
  ```

  | | HTML tags | Hidden elements | Performance |
  |---|---|---|---|
  | `innerHTML` | ✅ Renders | ✅ Includes | Slowest |
  | `innerText` | ❌ Plain text | ❌ Ignores | Medium |
  | `textContent` | ❌ Plain text | ✅ Includes | Fastest |
}

### `classList.add ,`classList.remove, addEventListener
{
  ```javascript
  tile.classList.add("tile-merge"); // adds a class to the HTML element
  tile.classList.remove("tile-merge"); // removes a class to the HTML element

  document.addEventListener("keydown", handleKey)

  tile.addEventListener("animationend", () => {
    // runs once animation finishes
  }, { once: true });

  tile.addEventListener("animationend", () => {
      // runs once animation finishes
  }, { once: true });
  ```
  - `animationend` — event that fires when the **CSS animation completes**
  - `{ once: true }` — automatically **removes the listener** after it fires once, so it doesn't keep listening forever

  This is a clean pattern to **play an animation once** without it stacking or repeating.
}

### array.reverse(), Math.floor, Math.random, array.length, array.forEach
{
  ## `array.reverse()`:
  - **Mutates** the original array (changes it directly)

  ## `Math.floor()`:
  ```javascript
  Math.floor(4.9);  // 4  — rounds DOWN
  Math.floor(4.1);  // 4  — rounds DOWN
  Math.floor(-4.1); // -5 — rounds DOWN
  ```
  - Always rounds **down** to nearest integer

  ## `Math.random()`
  ```javascript
  Math.random(); // 0.0 to 0.9999... (never exactly 1)
  ```
  - Returns a random number **between 0 and 1**

  ## `array.length`: Returns the **number of elements** in the array

  ## `array.forEach()`
  ```javascript
  array.forEach((value, index) => {
   // code here
  });
  ```
  - Loops through **every element**
  - Callback receives `(value, index)` for each element
  - Does **not return** anything (unlike `map`)

  ## `array.includes()`: Returns **true/false** if value exists in array

  ## `e.preventDefault()`:

  - if (["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)) {
    e.preventDefault();
    // Code here
  }

  - `e` is the **event object** — automatically passed when an event fires, containing info about what happened.
  - `preventDefault()` Stops the **browser's default behavior** for that event
 
  ## For arrow keys specifically:
  ```javascript
  if (["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)) {
    e.preventDefault(); // stops page from scrolling!
  }
  ```
  By default, arrow keys **scroll the page** up/down/left/right

  ## Other common examples:
  ```javascript
  // Stops form from submitting/refreshing page
  form.addEventListener("submit", (e) => {
    e.preventDefault();
  });

  // Stops link from navigating
  link.addEventListener("click", (e) => {
    e.preventDefault();
  });

  // Stops right click menu
  div.addEventListener("contextmenu", (e) => {
    e.preventDefault();
  });
  ```
  ## `e` object also contains useful info:
  ```javascript
  document.addEventListener("keydown", (e) => {
    console.log(e.key);      // "ArrowLeft", "a", "Enter" etc
    console.log(e.target);   // element that triggered event
  });
  ```
  So in short — `e.preventDefault()` says **"don't do what you'd normally do browser, I'll handle it myself!"**
}

### slice(start, end)` and `filter()
{
  ## `array.slice(start, end)`
  - Extracts elements from `start` to `end` (**end not included**)
  - Does **not mutate** original array
  - Returns a **new array**

  ## `array.filter()`
  - let newRow = array.filter(value => value !== 0);
  - Returns a **new array** with only elements that pass the condition
  - Does **not mutate** original array
}

###  gameState.lastMergedRows = gameState.lastMergedRows.map(reverseIndex)
{
  **The Problem:**
  When you do `moveRight()`, you:
  1. Reverse the board
  2. Run `moveLeft()` — which records merged tile indices **in reversed space**
  3. Reverse the board back
  But `lastMergedRows` still has indices from the **reversed board**, not the real board!

  **Example:**
  - Real board:     [0, 0, 2, 2]   // indices 0,1,2,3
  - Reversed board: [2, 2, 0, 0]   // indices 0,1,2,3

  After `moveLeft()` on reversed board → tiles at index `0` and `1` merged.
  But in the **real board**, those tiles were at index `3` and `2`!

  **So `map(reverseIndex)` translates them back:**

  **`map()` applies this to every index:**
  ```javascript
  // lastMergedRows after moveLeft (reversed space)
  gameState.lastMergedRows = [0, 1];

  // After map(reverseIndex)
  gameState.lastMergedRows = [3, 2]; // correct real board indices
  ```
  `.map(reverseIndex)` **converts every merged tile index from reversed space back to real board space**, so animations/highlights appear on the **correct tiles**.

  - **Same for transposeIndex fn**
}

### gameState.lastMergedRows.map(reverseIndex) - Referencing the fn
### vs
### gameState.lastMergedRows.map(reverseIndex()) - Calling the fn
{
  ```javascript
  // Giving reference — ✅ clean way
  gameState.lastMergedRows.map(reverseIndex);

  // Actually calling it — ❌ wrong
  gameState.lastMergedRows.map(reverseIndex());  
  // reverseIndex() runs immediately, returns a value, map receives that value, not the function
  ```

  `map()` expects a **function** so it can call it for each element internally:
  ```javascript
  // What map does internally:
  [0, 1].map(reverseIndex);
  // is same as:
  [0, 1].map((index) => reverseIndex(index));
  ```
  Another example to make it clear:
  ```javascript
  const numbers = [1, 2, 3];

  // Reference — ✅ map calls double for each element
  numbers.map(double);

  // Arrow function — ✅ also works, same thing
  numbers.map((n) => double(n));

  // Calling immediately — ❌ wrong
  numbers.map(double());  // double() runs once, returns undefined
  ```

  So the rule is:
  - **With `()`** → runs the function **immediately** and passes its **return value**
  - **Without `()`** → passes the **function itself** so `map` can call it later for each element
}

### array.some()
{
  - array.some()Returns true if at least one element passes the condition, otherwise false.
  ```javascript
  let boardChanged = array.some((value, index) => value !== previousBoard[index]);
  ```
} 

### `async`, `Promise`, and `sleep`
{
  ## `async function`
  Marks a function as asynchronous — meaning it can **wait** for things to finish before moving on:
  ```javascript
  async function handlePostMove() {
    await sleep(300); // wait 300ms before continuing
    doSomething();    // runs AFTER 300ms
  }
  ```
  Without `async/await`:
  ```javascript
  sleep(300);
  doSomething(); // runs IMMEDIATELY, doesn't wait!
  ```

  ## `Promise`
  Represents a value that will be available **in the future**:
  ```javascript
  new Promise((resolve, reject) => {
    // resolve = "I'm done, here's the result"
    // reject  = "something went wrong"
  });
  ```
  Three states:
  ```
  pending  → still waiting
  resolved → completed successfully
  rejected → failed
  ```

  ## `sleep()` function:
  ```javascript
  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  ```
  Breaking it down:
  ```javascript
  setTimeout(resolve, ms)
  // after ms milliseconds → calls resolve()
  // resolve() → tells the Promise "I'm done!"

  return new Promise(...)
  // returns that promise so await can wait on it
  ```

  ## Full flow:
  ```javascript
  async function handlePostMove() {
    await sleep(300);  
    // 1. sleep(300) creates a Promise
    // 2. await pauses here until Promise resolves
    // 3. setTimeout fires after 300ms
    // 4. resolve() is called → Promise done
    // 5. code continues!
  }
  ```

  Visually:
  ```
  handlePostMove() called
    → await sleep(300)
    → ⏳ waiting 300ms...
    → ✅ 300ms done
    → continues to next line
  ```
  ## Why used in 2048:
  ```javascript
  async function handlePostMove(previousBoard) {
    await sleep(300); // wait for merge animation to finish
    addNewTile();     // then add new tile
    renderBoard();    // then render
  }
  ```
  Without sleep, new tile would appear **before** merge animation finishes
}

### Spread operator and Math.max()
{
  `Math.max()` normally takes **individual numbers**: Math.max(2, 4, 8, 16); // 16

  **spread operator `...`** : to unpack array:
  ```javascript
  const board = [2, 4, 8, 16];
  Math.max(...board);
  // same as:
  Math.max(2, 4, 8, 16); // 16
  ```
}

### `e.target` vs `this`
{
  When you click **anywhere on the overlay** (including child elements inside it), the event bubbles up to the overlay listener.

  ```html
  <div id="overlay">        <!-- listener is here -->
    <div id="modal">        <!-- clicking here also triggers overlay's listener! -->
      <button>Play</button>
    </div>
  </div>
  ```

  ## `e.target` — the element that was **actually clicked**:
  ```javascript
  overlay.addEventListener("click", function(e) {
    console.log(e.target);  // exact element user clicked
    console.log(this);      // always the overlay (where listener is)
  });
  ```

  ## So the check:
  ```javascript
  if (e.target.id === "overlay") {
    this.classList.add("hidden"); // only hide if overlay itself was clicked
  }
  ```
  ```
  User clicks overlay background → e.target.id = "overlay" ✅ → hide
  User clicks modal/button       → e.target.id = "modal"   ❌ → don't hide
  ```

  So in short — it prevents the overlay from closing when you click **inside** the modal, only closes when you click the **background** itself.
}

### new Audio or AUDIO API
## `Audio` API

---

## `new Audio()`
{
  - Creates an audio object — like an invisible audio player in JS:
  ```javascript
  const mergeSound = new Audio("./audio_files/mixkit-tile-merge.wav");
  // loads the audio file from the path
  ```
  ## `preload = "auto"`
  - Tells the browser to **load the audio file early**, before it's played:
  ```javascript
  mergeSound.preload = "auto";
  ```
  - Without it — first play has a **delay** while it loads.
  - With it — audio is **ready instantly** when needed.

  ## `currentTime = 0`
  - Resets the audio back to the **beginning**:
  ```javascript
  mergeSound.currentTime = 0;
  ```
  - If tiles merge rapidly:
  ```
  merge happens → sound starts playing (at 0.2s)
  merge happens again → without reset, sound continues from 0.2s
                      → with reset, sound starts from 0s again ✅
  ```

  ## `play()`
  Simply **plays** the audio:
  ```javascript
  mergeSound.play();
  ```

  ## Full flow:
  ```javascript
  function playMergeSound() {
    mergeSound.currentTime = 0; // rewind to start
    mergeSound.play();          // play from beginning
  }
  ```

  Every time tiles merge → `playMergeSound()` → sound **restarts and plays fresh**, even if it was already playing!
}

### Mobile Swipe Interactione
### math.abs()
### e.touches[0].clientX,  e.changedTouches[0].clientX
{
  ## Three Touch Events:
  ```javascript
  "touchstart"  // finger touches screen
  "touchmove"   // finger moves on screen
  "touchend"    // finger lifts off screen
  ```

  ## `e.touches[0]` vs `e.changedTouches[0]`
  ```javascript
  // touchstart — finger is ON screen
  e.touches[0].clientX  // current finger position

  // touchend — finger LIFTED, no longer on screen
  // touches[0] is empty! use changedTouches instead
  e.changedTouches[0].clientX // last known finger position
  ```

  ## `{ passive: false }`
  ```javascript
  document.addEventListener("touchmove", (e) => {
    e.preventDefault(); // blocks scroll
  }, { passive: false }); // ← required to allow preventDefault
  ```
  By default touch events are **passive: true** (for performance) which means:
  - `preventDefault()` is **ignored** ❌
  - Setting `passive: false` allows `preventDefault()` to work ✅

  ## `Math.abs()` — ignore negatives:
  ```javascript
  Math.abs(150);  //  150
  Math.abs(-150); //  150 — always positive!
  ```
} -->

### git hub to create repo and host website

CLick new button

Configure the content(Create a new repository):
{
Repository name : 2048
Description     : 2048 tile game - Vanilla JS
Visibility      : Public ✅ (so you can share it!)
Add README      : ON ✅
.gitignore      : No .gitignore
License         : No license
}

Click create repository

get to your project repo

=======
# 2048
A 2048 tile game built with vanilla HTML, CSS and JavaScript
>>>>>>> 86d00a8352e3b56aa6144c70175a0a51f99a9d9f
