questions.push(
    {
        id: "alert-demo-1",
        topic: "alerts",
        question: "How do alerts look in the new theme?\n\n{% alert(note=true) %}This is a note alert. It uses the blue color.{% end %}\n\n{% alert(tip=true) %}This is a tip alert. It uses the green color.{% end %}\n\n{% alert(important=true) %}This is an important alert. It uses the purple color.{% end %}\n\n{% alert(warning=true) %}This is a warning alert. It uses the yellow color.{% end %}\n\n{% alert(caution=true) %}This is a caution alert. It uses the red color.{% end %}",
        options: [
            { label: "a", text: "They look great!", isCorrect: true, explanation: "Correct Choice" },
            { label: "b", text: "They look amazing!", isCorrect: true, explanation: "Correct Choice" }
        ],
        multipleAnswers: true,
        explanation: "Alerts are now natively supported in the minimalist theme."
    }
);
