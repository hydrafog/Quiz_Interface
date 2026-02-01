# Quiz Interface

A lightweight, customizable quiz interface suitable for various assessments. This project supports different question types including single/multiple choice, code snippets (with syntax highlighting), array sorting steps, and MathJax/LaTeX formulas.

## Features

- **Topic Selection**: Filter questions by topic.
- **Diverse Question Types**:
  - Single Choice
  - Multiple Choice (Select all that apply)
  - Code Analysis (C/C++ highlighting)
  - Array Sorting Steps (Interactive step-by-step input)
  - Math/Logic (LaTeX support)
- **Interactive UI**:
  - Immediate feedback (Correct/Incorrect indicators).
  - Detailed explanations for answers.
  - Light/Dark mode toggle.
  - **Settings Menu**: Shuffle questions and limit multiple-choice selections.
  - **Theme Customization**: Adjust font size and primary color.
- **No Build Step Required**: Pure HTML/JS/CSS.
- **Reproducible Environment**: Powered by Nix.

## Usage Guide

### Interface Modes

The interface supports both Light and Dark modes. Toggle using the sun/moon icon in the top right.

![Light Mode](screenshots/screenshot_light_mode.png)
![Dark Mode](screenshots/screenshot_dark_mode.png)

### Settings

Customize your quiz experience through the settings menu. Adjust font size, toggle question shuffling, and personalize the theme color.

![Settings](screenshots/screenshot_settings.png)

### Answering Questions

- **Single Choice**: Click an option to lock in your answer.
- **Multiple Choice**: Click to toggle multiple options.
- **Array Steps**: Enter values in the input boxes for sorting algorithms. Left-to-right processing.

![Array Steps](screenshots/screenshot_array_sorting.png)

## Customization

To add your own questions, edit `data/template/questions.js`.

### Question Format

```javascript
{
  id: 1,
  topic: "your-topic",
  question: "Question text here (supports **Markdown** and $$LaTeX$$)",
  
  code: "int main() { return 0; }", 
  
  options: [
    { label: "a", text: "Answer A", explanation: "Why this is correct" },
    { label: "b", text: "Answer B", explanation: "Why this is incorrect" }
  ],
  answer: "a" 
}
```

## License

[MIT License](LICENSE)
