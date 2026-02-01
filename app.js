// QUIZ APPLICATION LOGIC
// ============================================================================

let currentTopic = "all";
let questionElements = [];
let multipleAnswerSelections = {};

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

const defaultSettings = {
  shuffle: true,
  limitSelections: false,
  fontSize: 16,
  primaryColor: "#ea580c",
  successColor: "#16a34a",
  errorColor: "#dc2626",
  theme: localStorage.getItem("theme") || "light",
  fontFamily: "system-ui, -apple-system, sans-serif",
};
let settings = JSON.parse(localStorage.getItem("quizSettings")) || defaultSettings;

// Initialize state
let currentQuestionIndex = 0;

function applySettings() {
  document.documentElement.style.fontSize = `${settings.fontSize}px`;
  document.documentElement.style.setProperty('--primary', settings.primaryColor);
  document.documentElement.style.setProperty('--green', settings.successColor || "#16a34a");
  document.documentElement.style.setProperty('--red', settings.errorColor || "#dc2626");
  document.documentElement.style.setProperty('--font-family', settings.fontFamily);

  // Ensure theme is applied to documentElement
  if (settings.theme) {
    document.documentElement.setAttribute("data-theme", settings.theme);
  }

  if (window.updateThemeIcons) {
    window.updateThemeIcons(settings.theme);
  }

  // Update UI values if modal is open/opening
  const fsVal = document.getElementById("font-size-val");
  if (fsVal) fsVal.textContent = settings.fontSize;
}

function filterQuestions() {
  const filtered =
    currentTopic === "all"
      ? questions
      : questions.filter((q) => q.topic === currentTopic);

  if (settings.shuffle) {
    return shuffleArray(filtered);
  }
  return filtered;
}

function renderMath(element) {
  if (typeof renderMathInElement !== "undefined") {
    try {
      renderMathInElement(element, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true },
        ],
        throwOnError: false,
      });
    } catch (e) {
      console.error("KaTeX rendering error:", e);
    }
  }
}

function highlightSyntax(code) {
  const keywords = [
    "int",
    "char",
    "float",
    "double",
    "struct",
    "typedef",
    "void",
    "sizeof",
    "printf",
    "scanf",
    "malloc",
    "free",
    "NULL",
    "SELECT",
    "FROM",
    "WHERE",
    "AND",
    "OR",
    "NOT",
    "IN",
    "EXISTS",
    "ALL",
    "ANY",
    "SOME",
    "UNION",
    "INTERSECT",
    "EXCEPT",
    "JOIN",
    "INNER",
    "LEFT",
    "RIGHT",
    "FULL",
    "OUTER",
    "ON",
    "GROUP",
    "BY",
    "HAVING",
    "ORDER",
    "ASC",
    "DESC",
    "DISTINCT",
    "AS",
    "NULL",
    "IS",
    "LIKE",
    "BETWEEN",
    "INSERT",
    "INTO",
    "VALUES",
    "UPDATE",
    "SET",
    "DELETE",
    "CREATE",
    "TABLE",
    "DROP",
    "ALTER",
    "INDEX",
    "PRIMARY",
    "KEY",
    "FOREIGN",
    "REFERENCES",
    "CASCADE",
    "COUNT",
    "SUM",
    "AVG",
    "MAX",
    "MIN",
    "for",
    "while",
    "if",
    "else",
    "return",
    "const",
    "let",
    "var",
    "function",
  ];
  const keywordRegex = new RegExp(`\\b(${keywords.join("|")})\\b`, "gi");

  return code
    .split("\n")
    .map((line) => {
      let highlighted = escapeHtml(line);
      highlighted = highlighted.replace(
        /('([^']*)')/g,
        '<span class="code-string">$1</span>',
      );
      highlighted = highlighted.replace(
        keywordRegex,
        '<span class="code-keyword">$1</span>',
      );
      highlighted = highlighted.replace(
        /\b(\d+)\b/g,
        '<span class="code-number">$1</span>',
      );
      return `<div style="min-height: 24px;">${highlighted || "&nbsp;"}</div>`;
    })
    .join("");
}

function renderQuestions() {
  const container = document.getElementById("quiz-container");
  const filtered = filterQuestions();

  container.innerHTML = "";
  container.style.counterReset = "question";

  questionElements = filtered.map((q, index) => {
    const questionDiv = document.createElement("div");
    questionDiv.className = "question";
    questionDiv.dataset.questionId = q.id;

    let html = `<div class="question-text">${formatMarkdown(q.question)}</div>`;

    if (q.code) {
      html += `<pre class="code-block"><code>${highlightSyntax(q.code)}</code></pre>`;
    }

    if (q.options) {
      const shuffledOptions = shuffleArray(q.options);
      html += '<ul class="options">';

      if (q.multipleAnswers) {
        shuffledOptions.forEach((opt, idx) => {
          const displayLabel = String.fromCharCode(97 + idx);
          html += `
            <li class="option multi-answer-option" data-original-label="${opt.label}" data-correct="${opt.isCorrect}">
              <span class="option-label">${displayLabel})</span>
              <span class="option-text">${formatMarkdown(opt.text)}</span>
              <div class="option-feedback ${opt.isCorrect ? "correct-feedback" : "incorrect-feedback"}">
                <div class="feedback-explanation">${formatMarkdown(opt.explanation || q.explanation || "")}</div>
              </div>
            </li>
          `;
        });
      } else {
        shuffledOptions.forEach((opt, idx) => {
          const isCorrect = opt.label === q.answer;
          const displayLabel = String.fromCharCode(97 + idx);
          html += `
            <li class="option" data-original-label="${opt.label}" data-correct="${isCorrect}">
              <span class="option-label">${displayLabel})</span>
              <span class="option-text">${formatMarkdown(opt.text)}</span>
              <div class="option-feedback ${isCorrect ? "correct-feedback" : "incorrect-feedback"}">
                <div class="feedback-explanation">${formatMarkdown(opt.explanation || q.explanation || "")}</div>
              </div>
            </li>
          `;
        });
      }
      html += "</ul>";
    } else if (q.type === "arraySteps") {
      html += '<div class="array-steps-container">';
      q.steps.forEach((step, stepIdx) => {
        html += `
          <div class="step-row" data-step-index="${stepIdx}">
            <div class="step-label">${step.label}</div>
            <div class="array-inputs">
              ${step.answer
            .map(
              (val, valIdx) => `
                <input type="text"
                       class="array-input"
                       data-correct-value="${val}"
                       data-step-idx="${stepIdx}"
                       data-val-idx="${valIdx}"
                       maxlength="5"
                       autocomplete="off">
              `,
            )
            .join("")}
            </div>
          </div>
        `;
      });
      html += "</div>";
      if (q.explanation) {
        html += `
          <div class="option-feedback visible correct-feedback" style="display: block; margin-top: 1rem;">
            <div class="feedback-explanation">${formatMarkdown(q.explanation)}</div>
          </div>
        `;
      }
    } else {
      html += `
        <ul class="options">
          <li class="option" data-label="true" data-correct="${q.answer === "True"}">
            <span class="option-label">True</span>
            <div class="option-feedback ${q.answer === "True" ? "correct-feedback" : "incorrect-feedback"}">
              <div class="feedback-explanation">${formatMarkdown(q.trueExplanation || q.explanation || "")}</div>
            </div>
          </li>
          <li class="option" data-label="false" data-correct="${q.answer === "False"}">
            <span class="option-label">False</span>
            <div class="option-feedback ${q.answer === "False" ? "correct-feedback" : "incorrect-feedback"}">
              <div class="feedback-explanation">${formatMarkdown(q.falseExplanation || q.explanation || "")}</div>
            </div>
          </li>
        </ul>
      `;
    }

    questionDiv.innerHTML = html;
    container.appendChild(questionDiv);

    const isMultipleAnswer = q.multipleAnswers || false;
    questionDiv.dataset.multipleAnswers = isMultipleAnswer;

    questionDiv.querySelectorAll(".option").forEach((opt) => {
      opt.addEventListener("click", () =>
        handleOptionClick(opt, questionDiv, isMultipleAnswer, q),
      );
    });

    questionDiv.querySelectorAll(".array-input").forEach((input) => {
      input.addEventListener("input", (e) => handleArrayInput(e.target));
      input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          const inputs = Array.from(
            questionDiv.querySelectorAll(".array-input"),
          );
          const idx = inputs.indexOf(e.target);
          if (idx < inputs.length - 1) inputs[idx + 1].focus();
        }
      });
    });

    questionDiv.dataset.answered = "false";
    renderMath(questionDiv);

    return questionDiv;
  });

  updatePageIndicator();
}

function handleOptionClick(
  optionEl,
  questionDiv,
  isMultipleAnswer,
  q,
) {
  if (isMultipleAnswer) {
    const isCurrentlySelected = optionEl.classList.contains("selected");

    if (isCurrentlySelected) {
      optionEl.classList.remove("selected", "correct", "incorrect", "answered");
      optionEl.querySelector(".option-feedback").classList.remove("visible");
    } else {
      // Check limit if enabled
      if (settings.limitSelections) {
        const correctCount = q.options.filter(o => o.isCorrect).length;
        const currentSelectedCount = questionDiv.querySelectorAll(".option.selected").length;
        if (currentSelectedCount >= correctCount) {
          // Find the first selected element and remove it to "rotate" selection or just return
          // User said "strict selection", usually means you can't select MORE than count.
          // Let's just return to be strict.
          return;
        }
      }

      const isCorrect = optionEl.dataset.correct === "true";
      optionEl.classList.add(
        "selected",
        "answered",
        isCorrect ? "correct" : "incorrect",
      );
      optionEl.querySelector(".option-feedback").classList.add("visible");
    }
  } else {
    questionDiv.querySelectorAll(".option").forEach((opt) => {
      opt.classList.remove("selected", "correct", "incorrect", "answered");
      opt.querySelector(".option-feedback").classList.remove("visible");
    });

    const isCorrect = optionEl.dataset.correct === "true";
    optionEl.classList.add(
      "selected",
      "answered",
      isCorrect ? "correct" : "incorrect",
    );
    optionEl.querySelector(".option-feedback").classList.add("visible");
  }
}

function handleArrayInput(input) {
  const userVal = input.value.trim();
  const correctVal = input.dataset.correctValue;

  if (userVal === "") {
    input.classList.remove("correct", "incorrect");
    return;
  }

  if (userVal === correctVal) {
    input.classList.add("correct");
    input.classList.remove("incorrect");
  } else {
    input.classList.remove("correct");
    input.classList.add("incorrect");
  }
}

function formatMarkdown(text) {
  if (!text) return "";
  let html = text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/__(.*?)__/g, "<strong>$1</strong>")
    .replace(/_(.*?)_/g, "<em>$1</em>")
    .replace(/~~(.*?)~~/g, "<del>$1</del>")
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="external">$1</a>');

  // Alerts: {% alert(type=true) %} ... {% end %}
  const alertIcons = {
    note: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor"><path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>',
    tip: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.5c-2.363 0-4 1.69-4 3.75 0 .984.424 1.625.984 2.304l.214.253c.223.264.47.556.673.848.284.411.537.896.621 1.49a.75.75 0 0 1-1.484.211c-.04-.282-.163-.547-.37-.847-.209-.301-.455-.592-.669-.851l-.215-.254C2.276 7.127 1.5 6.096 1.5 4.25 1.5 2 3.8 0 8 0s6.5 2 6.5 4.25c0 1.846-.776 2.877-1.254 3.454a9.927 9.927 0 0 0-.883 1.105c-.207.3-.33.565-.37.847a.75.75 0 0 1-1.484-.211c.084-.594.337-1.079.621-1.489.203-.292.45-.584.673-.848.075-.088.147-.173.213-.253.561-.679.985-1.32.985-2.304 0-2.06-1.637-3.75-4-3.75ZM5.75 12h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1 0-1.5ZM6 15.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Z"/></svg>',
    important: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor"><path d="M4.47.22A.75.75 0 0 1 5 0h6a.75.75 0 0 1 .53.22l4.25 4.25c.141.14.22.331.22.53v6a.75.75 0 0 1-.22.53l-4.25 4.25A.75.75 0 0 1 11 16H5a.75.75 0 0 1-.53-.22L.22 11.53A.75.75 0 0 1 0 11V5a.75.75 0 0 1 .22-.53L4.47.22Zm.84 1.28L1.5 5.31v5.38l3.81 3.81h5.38l3.81-3.81V5.31L10.69 1.5H5.31ZM8 4a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>',
    warning: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor"><path d="M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"/></svg>',
    caution: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14ZM8 4a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clip-rule="evenodd"/></svg>'
  };

  html = html.replace(/{% alert\((.*?)=true\) %}([\s\S]*?){% end %}/g, (match, type, content) => {
    const icon = alertIcons[type] || alertIcons.note;
    return `<blockquote class="markdown-alert markdown-alert-${type}" data-label="${type.toUpperCase()}">
              <div class="alert-icon">${icon}</div>
              <div class="alert-content">${content.trim()}</div>
            </blockquote>`;
  });

  return html;
}

function updatePageIndicator() {
  const filtered = filterQuestions();
  document.getElementById("page-info").textContent =
    `${filtered.length} Question${filtered.length !== 1 ? "s" : ""}`;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function populateTopics() {
  const select = document.getElementById("topic-select");
  const topics = new Set();
  questions.forEach((q) => {
    if (q.topic) topics.add(q.topic);
  });

  // Preserve "all" option
  select.innerHTML = '<option value="all">All Questions</option>';

  Array.from(topics)
    .sort()
    .forEach((topic) => {
      const option = document.createElement("option");
      option.value = topic;
      option.textContent = topic
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      select.appendChild(option);
    });
}

document.getElementById("topic-select").addEventListener("change", (e) => {
  currentTopic = e.target.value;
  renderQuestions();
});

document.addEventListener("DOMContentLoaded", function () {
  populateTopics();
  validateQuestions();
  setTimeout(renderQuestions, 100);
});

// Validation exempts arraySteps as they are interactive
function validateQuestions() {
  const errors = [];
  questions.forEach((q) => {
    // Skip checking arraySteps for option explanations
    if (q.type === "arraySteps") return;

    if (q.options) {
      q.options.forEach((opt) => {
        if (!opt.explanation || opt.explanation.trim() === "") {
          errors.push(
            `Question ${q.id} ("${q.question.substring(0, 30)}...") matches option "${opt.label}" without explanation.`,
          );
        }
      });
    }
  });

  if (errors.length > 0) {
    const errorContainer = document.createElement("div");
    errorContainer.style.background = "#ffcccc";
    errorContainer.style.color = "#cc0000";
    errorContainer.style.padding = "1rem";
    errorContainer.style.margin = "1rem";
    errorContainer.style.border = "1px solid #cc0000";
    errorContainer.style.borderRadius = "4px";
    errorContainer.innerHTML = `
      <h3>⚠️ Content Validation Errors</h3>
      <p>The following issues were found in the quiz data:</p>
      <ul>${errors.map((e) => `<li>${e}</li>`).join("")}</ul>
    `;
    document.body.prepend(errorContainer);
    console.error("Content Validation Errors:", errors);
  }
}



// Settings Modal Logic
const modal = document.getElementById("settings-modal");
const btn = document.getElementById("settings-toggle");
const span = document.getElementsByClassName("close-modal")[0];
const saveBtn = document.getElementById("save-settings");

// applySettings defined above

// Apply on load
applySettings();

if (btn) {
  btn.onclick = function () {
    modal.style.display = "block";
    document.body.classList.add("modal-open");
    document.getElementById("shuffle-check").checked = settings.shuffle;
    document.getElementById("limit-select-check").checked = settings.limitSelections;
    document.getElementById("font-size-range").value = settings.fontSize;
    document.getElementById("primary-color-picker").value = settings.primaryColor;
    document.getElementById("success-color-picker").value = settings.successColor || "#16a34a";
    document.getElementById("error-color-picker").value = settings.errorColor || "#dc2626";
    document.getElementById("font-select").value = settings.fontFamily;
  }
}

if (span) {
  span.onclick = function () {
    modal.style.display = "none";
    document.body.classList.remove("modal-open");
  }
}

window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
    document.body.classList.remove("modal-open");
  }
}

function updateColor(color) {
  document.getElementById("primary-color-picker").value = color;
  settings.primaryColor = color;
  applySettings();
}

if (saveBtn) {
  saveBtn.onclick = function () {
    settings.shuffle = document.getElementById("shuffle-check").checked;
    settings.limitSelections = document.getElementById("limit-select-check").checked;
    settings.fontSize = parseInt(document.getElementById("font-size-range").value);
    settings.primaryColor = document.getElementById("primary-color-picker").value;
    settings.successColor = document.getElementById("success-color-picker").value;
    settings.errorColor = document.getElementById("error-color-picker").value;
    settings.fontFamily = document.getElementById("font-select").value;

    localStorage.setItem("quizSettings", JSON.stringify(settings));
    applySettings();
    modal.style.display = "none";
    document.body.classList.remove("modal-open");
    renderQuestions(); // Re-render to apply shuffle
  }
}

// Live preview for font size
document.getElementById("font-size-range").addEventListener("input", (e) => {
  document.documentElement.style.fontSize = `${e.target.value}px`;
  document.getElementById("font-size-val").textContent = e.target.value;
});

// Live preview for primary color
document.getElementById("primary-color-picker").addEventListener("input", (e) => {
  document.documentElement.style.setProperty('--primary', e.target.value);
});

// Live preview for success color
document.getElementById("success-color-picker").addEventListener("input", (e) => {
  document.documentElement.style.setProperty('--green', e.target.value);
});

// Live preview for error color
document.getElementById("error-color-picker").addEventListener("input", (e) => {
  document.documentElement.style.setProperty('--red', e.target.value);
});
