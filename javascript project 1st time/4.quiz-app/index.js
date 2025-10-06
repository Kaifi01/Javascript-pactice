const quizData = [
  {
    question: "Which is the largest planet in the Solar System?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Jupiter"
  },
  {
    question: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "Home Tool Markup Language",
      "HighText Machine Language",
      "Hyperlink and Text Markup Language"
    ],
    answer: "HyperText Markup Language"
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Google", "Microsoft", "Netscape", "IBM"],
    answer: "Netscape"
  }
];

let currentIndex = 0; // কোন প্রশ্নে আছি
let score = 0;        // কতগুলো সঠিক উত্তর দিলাম
function loadQuestion() {
  const currentQ = quizData[currentIndex]; // এখনকার প্রশ্ন

  document.getElementById("question").innerText = currentQ.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = ""; // পুরোনো option মুছে ফেল

  // প্রতিটি option কে আলাদা div বানিয়ে append করো
  currentQ.options.forEach(option => {
    const btn = document.createElement("div");
    btn.classList.add("option");
    btn.innerText = option;

    btn.onclick = () => checkAnswer(btn, option, currentQ.answer); // ক্লিক করলে উত্তর চেক হবে
    optionsDiv.appendChild(btn);
  });

  document.getElementById("nextBtn").style.display = "none"; // শুরুতে next লুকানো
}
function checkAnswer(selectedBtn, selected, correct) {
  const optionButtons = document.querySelectorAll(".option");

  // সব অপশন লুপ করে -> সঠিকটাকে সবুজ দেখাবে
  optionButtons.forEach(btn => {
    btn.onclick = null; // disable করে দিলাম
    if (btn.innerText === correct) {
      btn.classList.add("correct");
    }
  });

  // যদি উত্তর সঠিক হয়
  if (selected === correct) {
    score++;
    selectedBtn.classList.add("correct"); // সবুজ
  } else {
    selectedBtn.classList.add("wrong"); // ভুল হলে লাল
  }

  // এবার next বাটন দেখানো হবে
  document.getElementById("nextBtn").style.display = "block";
}

function nextQuestion() {
  currentIndex++; // পরের প্রশ্নে যাওয়া
  if (currentIndex < quizData.length) {
    loadQuestion();
  } else {
    document.getElementById("quiz-container").innerHTML =
      `<h2>Quiz Finished!</h2>
       <p>Your Score: ${score} / ${quizData.length}</p>`;
  }
}
loadQuestion();
