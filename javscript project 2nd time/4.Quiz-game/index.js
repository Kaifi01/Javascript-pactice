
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
let currentIndex = 0; 
let score = 0;
function loadQuestion() {
  const currentQ = quizData[currentIndex];
  document.getElementById("question").innerHTML = currentQ.question;

  const optionDiv = document.getElementById("options");
  optionDiv.innerHTML = ""; 
  currentQ.options.forEach(option => {
    const btn = document.createElement("div");
    btn.classList.add("option");
    btn.innerHTML = option;
    btn.onclick = () => checkAnswer(btn, option, currentQ.answer);
    optionDiv.appendChild(btn);
  });

  document.getElementById("nextBtn").style.display = "none";
}

function checkAnswer(selectedBtn,selected, correct){
    const optionbutton=document.querySelectorAll(".option");
    optionbutton.forEach(btn=>{
        btn.onclick=null;
        if (btn.innerHTML===correct) {
           btn.classList.add("correct") 
        }
    });
    if (selected===correct) {
        score++;
        selectedBtn.classList.add("correct")
    }else {
    selectedBtn.classList.add("wrong");
  }

document.getElementById("nextBtn").style.display = "block";
}
function nextQuestion(){
    currentIndex++;
    if( currentIndex < quizData.length){
        loadQuestion();
    }else{
         document.getElementById("quiz-container").innerHTML =
      `<h2>Quiz Finished!</h2>
       <p>Your Score: ${score} / ${quizData.length}</p>`;
    }
}


loadQuestion();