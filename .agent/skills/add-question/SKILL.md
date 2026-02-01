---
name: add-question
description: Adds a new question to the quiz template. Use this when the user wants to add a new question to the database.
---

# Add Question Skill

This skill guides you through adding a new question to the `data/template/questions.js` file.

## When to use this skill

- When the user asks to "create a new question".
- When adding a new example question to the template.

## How to use it

1.  **Read the file**: Read `data/template/questions.js` to understand the current max ID and formatting.
2.  **Determine Question Type**:
    - **Single Choice**: Standard `options` array with one `answer` label.
    - **Multiple Choice**: `multipleAnswers: true` and `isCorrect` boolean in options.
    - **Code**: Include a `code` field.
    - **Array Steps**: Use `type: "arraySteps"` and `steps` array. **NO** explanation field needed.
    - **Explanations**: **MANDATORY** for Single/Multiple choice options. Every option must have an `explanation` field.
3.  **Construct JSON**: Create the new question object.
    - `id`: Increment the highest existing ID.
    - `topic`: Use "template-demo" or a new topic if requested.
    - `question`: Use Markdown/LaTeX if needed.
4.  **Append**: Add the object to the `questions.push(...)` call in `data/template/questions.js`.

## Format Reference

### Single Choice
```javascript
{
  id: 101,
  topic: "math",
  question: "What is $2+2$?",
  options: [
    { label: "a", text: "3" },
    { label: "b", text: "4" }
  ],
  answer: "b",
  explanation: "Simple addition."
}
```

### Multiple Choice
```javascript
{
  id: 102,
  topic: "logic",
  question: "Select true statements.",
  multipleAnswers: true,
  options: [
    { label: "a", text: "True", isCorrect: true },
    { label: "b", text: "False", isCorrect: false }
  ]
}
```
