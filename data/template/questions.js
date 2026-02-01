questions.push(
  {
    id: 1,
    topic: "template-demo",
    question: "This is a **Single Choice** question. Which option is correct?",
    options: [
      { label: "a", text: "Incorrect Option", explanation: "This is not the right answer." },
      { label: "b", text: "Correct Option", explanation: "This is the correct answer." },
      { label: "c", text: "Another Incorrect Option", explanation: "Try again." },
      { label: "d", text: "Yet Another Incorrect Option", explanation: "Keep looking." }
    ],
    answer: "b",
    explanation: "This is the global explanation for the question."
  },
  {
    id: 2,
    topic: "template-demo",
    question: "This is a **Multiple Choice** question. Select all correct statements.",
    multipleAnswers: true,
    options: [
      { label: "a", text: "Sky is blue", isCorrect: true, explanation: "Usually true during the day." },
      { label: "b", text: "Water is wet", isCorrect: true, explanation: "A common descriptor for liquids." },
      { label: "c", text: "Grass is purple", isCorrect: false, explanation: "Grass is typically green." },
      { label: "d", text: "Sun is cold", isCorrect: false, explanation: "The sun is very hot." }
    ],
    explanation: "Select all truthful statements about nature."
  },
  {
    id: 3,
    topic: "template-demo",
    question: "What does this C code print?",
    code: "#include <stdio.h>\n\nint main() {\n    int a = 5;\n    printf(\"%d\", a * 2);\n    return 0;\n}",
    options: [
      { label: "a", text: "5", explanation: "Multiplication happens before printing." },
      { label: "b", text: "10", explanation: "5 * 2 = 10." },
      { label: "c", text: "25", explanation: "5 squared is not the operation here." },
      { label: "d", text: "Compilation Error", explanation: "This code is valid C." }
    ],
    answer: "b"
  },
  {
    id: 4,
    topic: "template-demo",
    question: "This question uses **LaTeX** for math: Solve for $x$ in $$x^2 - 4 = 0$$",
    options: [
      { label: "a", text: "$x = 2$", explanation: "Only one root found." },
      { label: "b", text: "$x = \\pm 2$", explanation: "Correct. Both 2 and -2 satisfy the equation." },
      { label: "c", text: "$x = 4$", explanation: "This would require x^2 = 16." },
      { label: "d", text: "No solution", explanation: "Real roots exist." }
    ],
    answer: "b"
  },
  {
    id: 5,
    topic: "template-demo",
    type: "arraySteps",
    question: "Sort the array $$3; 1; 2$$ using **Bubble Sort** (Ascending). Show the first pass.",
    steps: [
      { label: "Step 1", answer: ["1", "3", "2"] },
      { label: "Step 2", answer: ["1", "2", "3"] }
    ]
  },
  {
    id: 6,
    topic: "template-demo",
    question: "True or False: recursive functions must have a base case.",
    options: [
      { label: "a", text: "True", explanation: "Without a base case, infinite recursion occurs." },
      { label: "b", text: "False", explanation: "Base cases are essential." }
    ],
    answer: "a"
  }
);
