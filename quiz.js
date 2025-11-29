// Quiz questions stored in an array
const quizQuestions = [
  { question: "What is the capital of India?", answer: "Delhi" },
  { question: "How many planets are there in our solar system?", answer: "8" },
  { question: "What is 3+2?", answer: "5" },
  { question: "Which language is used to style web pages?", answer: "css" },
  { question: "What is the national animal of India?", answer: "Tiger" }
];

// Function to run the quiz
function runQuiz() {
  
  let score = 0; // start score at 0

  for (let i = 0; i < quizQuestions.length; i++) {

    // Ask the question
    let userAnswer = prompt(quizQuestions[i].question);

    // If user clicks cancel
    if (userAnswer === null) {
      alert("Quiz cancelled!");
      return;
    }

    

    // Check answer
    if ( userAnswer && userAnswer.toLowerCase().trim() === quizQuestions[i].answer.toLocaleLowerCase().trim()){
       
      alert("Correct! ");
      score++;
    } else {
      alert("Incorrect \nCorrect answer: " + quizQuestions[i].answer);
    }
  }

  // Final score
  alert("Quiz finished!\nYour score: " + score + " / " + quizQuestions.length);
}

// Start the quiz
runQuiz();

