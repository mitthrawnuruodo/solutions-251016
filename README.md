# Lesson Task: JSON

## Part A — JSON Syntax & Structure (basics)

### Task A1: Identify valid JSON

<small style="font-size: 1.3rem">

For each snippet, say Valid or Invalid, and fix the invalid ones.

1. `{ "name": "Lasse", "age": 55 }`
1. `{ name: "Lasse", "age": 55 }`
1. `{ "skills": ["HTML", "CSS", "JS"], "active": true }`
1. `{ "title": 'Intro to JSON' }`
1. `{ "middleName": null, "children": [], "meta": {} }`
1. `{ "user": { "name": "Ana", "age": 21, }, "ok": true }`
1. `[ { "id": 1 }, { "id": 2 } ]`
1. `{ "price": 19.99, "hex": 0xFF }`

**Focus points**: double quotes, no trailing comma, no comments, no undefined, numbers without quotes, null allowed.

</small>

### Task A2: Build a small JSON document
Model a **course** with:
* title (string), durationHours (number), online (boolean),
* instructor (object with name, email),
* tags (array of strings),
* notes (null to start with).

Write it as valid JSON (not JS), then validate it in [a JSON validator](https://tools.learningcontainer.com/json-validator/) 
(or `JSON.parse` in the console).

### Task A3: Mixed arrays
Write a valid JSON array named `data` that includes:
* a number, 
* a string, 
* a boolean, 
* `null`, 
* an object with `{ "ok": true }`, and 
* an empty array.

Explain why this is valid JSON.

## Part B — Using JSON.stringify() & JSON.parse() (JS)

### Task B1: Object → JSON string
Given:
```js
const user = {
  name: "Lina",
  age: 23,
  isStudent: true,
  nick: null,
  skills: ["HTML", "CSS"]
};
```
1. Convert to a JSON string and log it.
2. Pretty-print it with 2 spaces.
3. Where might pretty-printing be useful?

### Task B2: JSON string → Object
Given:
```js
const jsonText = '{"title":"Intro","chapters":3,"published":true,"authors":["A","B"],"extra":null}';
```
1. Parse it and log the `title` and number of `authors`.
2. What happens if you try to parse `'{"bad": trailing,}'`? Try/catch and show a friendly error.

### Task B3: Replacer & Space (stretch)
Use:
```js
const book = { title: "JS 101", price: 199, secret: "hidden" };
console.log (JSON.stringify(book, ["title","price"], 2));
```
1. What’s the output?
2. Why? Hint: Read the [JSON.stringify()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify) documentation.

### Task B4: localStorage round-trip
Save an object 
```js
{ theme: "dark", size: 18, notes: null }
```
to `localStorage` under the key `settings`.

1. Read it back, parse it, and log theme.
2. Handle the case where the key doesn’t exist (avoid parsing null!).

### Task B5: Safe display helper
Given a small function:
```js
const safeText = (value) =>
  (value === null || value === undefined || value === "" ? "—" : value);
```
Use it to render values from a parsed object that may contain `null` or `""`.

## Part C — Mini Fetch Task (Amiibo API)
**Goal**: Fetch all Amiibos from https://www.amiiboapi.com and list their names in an unordered list on a simple page. No CSS needed.

**Requirements:**
Create an `index.html` with some code in the `body`:
```html
<h1>Amiibos</h1>
<ul id="list"></ul>
```
And link to a script in the `head`:
```html
<script src="app.js" defer></script>
```

In `app.js`, write an async function that:
1. Fetches from `https://www.amiiboapi.com/api/amiibo/`
2. Awaits `response.json()`
3. Extracts the array (hint: the root object has an `amiibo` array)
4. Appends each name as an `<li>` inside `#list`
5. Add minimal error handling with `try/catch` and show "Failed to load" in the document if something goes wrong.

**Acceptance criteria:**
* On success, the page shows a list of **lots of Amiibo names**.
* On error (e.g., offline), a clear message appears (no crashes).
* Uses async/await (not `.then()` chains).
* Doesn’t assume extra properties; only needs `name`.
