// creating data set
const { log } = require("console");
const readlineSync = require("readline-sync");
const kuler = require("kuler")
let score=0;
let useName=readlineSync.question("Enter your name: ");
console.log(kuler(`Welcome ${useName} to the quizify\n`,"#f6701f"));

const db={
  
    data:[
       {
      question: "What is the capital of France?",
      options:{
        a: "Paris",
        b: "London",
        c: "Berlin",
        d: "Madrid"
      },
      correctAnswer: "a"
    },
    {
      question:"What is the largest planet in our solar system?",
      options:{
        a: "Earth",
        b: "Mars",
        c: "Jupiter",
        d: "Saturn"
      },
      correctAnswer: "c"
    },
    {
      question: "Who wrote the novel 'To Kill a Mockingbird'?",
      options:{
        a: "Harper Lee",
        b: "J.K. Rowling",
        c: "Ernest Hemingway",
        d: "Mark Twain"
      },
      correctAnswer: "a"
    },
      {
        question: "What is the chemical symbol for gold?",
        options:{
          a: "Au",
          b: "Ag",
          c: "Fe",
          d: "Pt"
        },
        correctAnswer: "a"
      },
      {
        question: "Who painted the Mona Lisa?",
        options:{
          a: "Vincent van Gogh",
          b: "Leonardo da Vinci",
          c: "Pablo Picasso",
          d: "Michelangelo"
        },
        correctAnswer: "b"
      }
  ]
};

const leaderboard= {
  data:[
    {
     name: "John",
      score: 5
    },
    {
      name: "Jane",
      score: 4
    },
    {
      name: "Jack",
      score: 3
    },
    {
      name: "Jill",
      score: 2
    }  
  ]
}

function showQuestionAndOptions(db){
  for(i=0;i<db.data.length;i++){
    console.log(`\n ${i+1}. ${db.data[i].question}\n`);
    
    for(let key in db.data[i].options){
      console.log(`${key}. ${db.data[i].options[key]}\n`);
    }
      let result;
      result=readlineSync.question("Enter your answer: ").toLowerCase();
     playQuiz(result,db.data[i].correctAnswer);
  }
}

function playQuiz(userAnswer, correctAnswer){
  if(userAnswer===correctAnswer){
    console.log(kuler("Correct Answer\n","#26f632"));
    score++;
    console.log(`Your score is ${score}\n`);
  }else{
    console.log(kuler("Wrong Answer\n","#fa5e5c"));
    console.log(`correct answer is ${correctAnswer}\n`);
}
}

function showLeaderboard(leaderboard){
  leaderboard.data.push({name: useName, score: score});
  let sortedLeaderboard = leaderboard.data.sort((a, b) => b.score - a.score);
  console.log(kuler("Leaderboard:\n","#f6701f"))
  
  for(let i of sortedLeaderboard){
    console.log(`${i.name} : ${i.score}`);
  }
}

showQuestionAndOptions(db);
console.log(kuler(`\nYour final score is ${score}\n`,"#61f5fa"));
showLeaderboard(leaderboard);