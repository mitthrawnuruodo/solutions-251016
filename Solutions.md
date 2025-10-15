# Solutions — Lesson Task: JSON
## Part A — JSON Syntax & Structure (basics)
### Solution A1: Identify valid JSON

1. `{ "name": "Lasse", "age": 55 }` → Valid
1. `{ name: "Lasse", "age": 55 }` → Invalid (keys need double quotes)
    Fix: `{ "name": "Lasse", "age": 55 }`
1. `{ "skills": ["HTML", "CSS", "JS"], "active": true }` → Valid
1. `{ "title": 'Intro to JSON' } `→ Invalid (strings must use double quotes)
    Fix: `{ "title": "Intro to JSON" }`
1. `{ "middleName": null, "children": [], "meta": {} }` → Valid
1. `{ "user": { "name": "Ana", "age": 21, }, "ok": true }` → Invalid (trailing comma)
    Fix: `{ "user": { "name": "Ana", "age": 21 }, "ok": true }`
1. `[ { "id": 1 }, { "id": 2 } ]` → Valid
1. `{ "price": 19.99, "hex": 0xFF }` → Invalid (0x hex not allowed in JSON)
    Fix: either use a number or a string, e.g. `{ "price": 19.99, "hex": 255 }` or `{ "price": 19.99, "hex": "0xFF" }`

Focus points recap: double quotes for keys/strings, no trailing commas, no comments/undefined, numbers are plain (no hex/binary), null allowed.

### Solution A2: Build a small JSON document
Valid JSON (not JS):
```json
{
  "title": "Intro to JavaScript",
  "durationHours": 24,
  "online": true,
  "instructor": {
    "name": "Lasse Hægland",
    "email": "lasse@example.com"
  },
  "tags": ["javascript", "basics", "frontend"],
  "notes": null
}
```

(Validate with a JSON validator or JSON.parse('...') in the console.)

### Solution A3: Mixed arrays
If you need a JSON array named data, wrap it in an object (JSON alone doesn’t have variables):
```json
{
  "data": [42, "hello", false, null, { "ok": true }, []]
}
```

Why valid: JSON arrays can contain any valid JSON value: numbers, strings, booleans, `null`, objects, and arrays.

## Part B — Using JSON.stringify() & JSON.parse() (JS)

### Solution B1: Object → JSON string
```js
const user = {
  name: "Lina",
  age: 23,
  isStudent: true,
  nick: null,
  skills: ["HTML", "CSS"]
};

const compact = JSON.stringify(user);
console.log(compact);
// -> {"name":"Lina","age":23,"isStudent":true,"nick":null,"skills":["HTML","CSS"]}

const pretty = JSON.stringify(user, null, 2);
console.log(pretty);
/*
{
  "name": "Lina",
  "age": 23,
  "isStudent": true,
  "nick": null,
  "skills": [
    "HTML",
    "CSS"
  ]
}
*/
```

Pretty-printing is useful in logs, saved files, PR reviews, or human-readable configs.

### Solution B2: JSON string → Object
```js
const jsonText = '{"title":"Intro","chapters":3,"published":true,"authors":["A","B"],"extra":null}';

const obj = JSON.parse(jsonText);
console.log(obj.title);           // "Intro"
console.log(obj.authors.length);  // 2

// Bad JSON with try/catch
try {
  const bad = JSON.parse('{"bad": trailing,}');
  console.log(bad);
} catch (err) {
  console.log("Invalid JSON:", err.message);
}
```

### Solution B3: Replacer & Space (stretch)
```js
const book = { title: "JS 101", price: 199, secret: "hidden" };
console.log(JSON.stringify(book, ["title", "price"], 2));
```
Output:
```
{
  "title": "JS 101",
  "price": 199
}
```
Why: The **replacer array** keeps only `"title"` and `"price"`. The final `2` pretty-prints with 2-space indentation.

### Solution B4 – localStorage round-trip
```js
const settings = { theme: "dark", size: 18, notes: null };

// Save to localStorage
localStorage.setItem("settings", JSON.stringify(settings));

// Read back safely
const stored = localStorage.getItem("settings");

if (stored) {
  const parsed = JSON.parse(stored);
  console.log(parsed.theme); // dark
} else {
  console.log("No settings found");
}
```
#### Explanation:
`localStorage` only stores strings → use `JSON.stringify()` before saving.
Always check if a key exists before `JSON.parse()` — parsing null would throw an error.

### Solution B5 – Safe display helper
```js
const safeText = (value) =>
  (value === null || value === undefined || value === "" ? "—" : value);

// Example use:
const user = { name: "Lasse", nickname: null, city: "" };

console.log(safeText(user.name));      // Lasse
console.log(safeText(user.nickname));  // —
console.log(safeText(user.city));      // —
```

#### Explanation:
Replaces null, undefined, or empty strings with a dash so the UI never shows “null” or blanks.

## Solution for Part C

See `index.html` and `app.js`, and run it through Live Server.

**Explanation:**
* Uses `async / await` for clarity.
* Waits for `response.json()` to convert JSON → JS object.
* Loops through `data.amiibo` and appends each name as an `<li>`.
* `try / catch` ensures network or JSON errors show a friendly message instead of crashing.