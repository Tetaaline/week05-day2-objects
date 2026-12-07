# Student Records — objects in practice

Class session: Week 5, Day 2 (Tuesday): Objects & Object Methods

## What it does

`day2.js` works with JavaScript objects in three parts:

1. **Single object:** a profile object with a nested `social` object and an `introduce()` method that uses `this`. It then adds, updates and deletes properties, lists every key and value with `Object.entries`, and reads a property with a variable key.
2. **Array of objects:** a cohort of students. It works out each student's average with `Object.values`, adds the averages without changing the original array, finds the top student, groups students by city and builds an id → name lookup with `Object.fromEntries`.
3. **References:** shows how copying an object with `=` shares it, how a spread copy still shares nested objects, how `structuredClone` makes a full copy, and an `updateScore` function that returns a new student instead of changing the old one.

## How to run

You need Node.js 22 or newer.

```bash
node day2.js
```

## Author

Teta Aline
