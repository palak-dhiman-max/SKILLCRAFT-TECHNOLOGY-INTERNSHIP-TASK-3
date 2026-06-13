const form = document.querySelector("form");
const result = document.getElementById("result");
const questions = document.querySelectorAll(".question");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const restartBtn = document.getElementById("restartBtn");

const answers = {
  q1: "Sachin Tendulkar",
  q2: "West Indies",
  q3: "Sachin Tendulkar",
  q4: "264",
  q5: "Muttiah Muralitharan"
};

let currentQuestion = 0;

function showQuestion(index) {
  questions.forEach((question, i) => {
    question.classList.toggle("active", i === index);
  });

  prevBtn.style.display = index === 0 ? "none" : "block";
  nextBtn.style.display = index === questions.length - 1 ? "none" : "block";
  submitBtn.style.display = index === questions.length - 1 ? "block" : "none";

  result.style.display = "none";
  result.textContent = "";
  result.className = "";
}

function isCurrentQuestionAnswered() {
  const inputs = questions[currentQuestion].querySelectorAll("input[type='radio']");
  return Array.from(inputs).some((input) => input.checked);
}

function showWarning(message) {
  result.textContent = message;
  result.className = "warning";
  result.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  if (!isCurrentQuestionAnswered()) {
    showWarning("Please select an answer first.");
    return;
  }

  currentQuestion++;
  showQuestion(currentQuestion);
});

prevBtn.addEventListener("click", () => {
  currentQuestion--;
  showQuestion(currentQuestion);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!isCurrentQuestionAnswered()) {
    showWarning("Please select an answer first.");
    return;
  }

  const data = new FormData(form);
  let score = 0;

  for (let [name, value] of data.entries()) {
    if (answers[name] === value) {
      score++;
    }
  }

  questions.forEach((question) => {
    question.classList.remove("active");
  });

  prevBtn.style.display = "none";
  nextBtn.style.display = "none";
  submitBtn.style.display = "none";
  restartBtn.style.display = "block";

  if (score <= 2) {
    result.className = "low-score";
  } else if (score <= 4) {
    result.className = "mid-score";
  } else {
    result.className = "high-score";
  }

  result.textContent = `Your Score is: ${score} out of 5`;
  result.style.display = "block";
});

restartBtn.addEventListener("click", () => {
  form.reset();
  currentQuestion = 0;
  restartBtn.style.display = "none";
  showQuestion(currentQuestion);
});

showQuestion(currentQuestion);