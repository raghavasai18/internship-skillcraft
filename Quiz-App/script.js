const quiz = [

{
question:"Which language is used for web page structure?",
answers:["Python","HTML","Java","C++"],
correct:1
},

{
question:"Which CSS property changes text color?",
answers:["font-size","background","color","margin"],
correct:2
},

{
question:"JavaScript is mainly used for?",
answers:["Database","Styling","Interactivity","Operating System"],
correct:2
},

{
question:"Which tag creates a hyperlink?",
answers:["<img>","<a>","<table>","<div>"],
correct:1
}

];

let currentQuestion=0;
let score=0;

const question=document.getElementById("question");
const answers=document.getElementById("answers");
const nextBtn=document.getElementById("nextBtn");

function loadQuestion(){

answers.innerHTML="";

const q=quiz[currentQuestion];

question.innerHTML=q.question;

q.answers.forEach((answer,index)=>{

const label=document.createElement("label");

label.classList.add("answer");

label.innerHTML=`
<input type="radio" name="answer" value="${index}">
${answer}
`;

answers.appendChild(label);

});

}

loadQuestion();

nextBtn.onclick=function(){

const selected=document.querySelector('input[name="answer"]:checked');

if(!selected){

alert("Please select an answer.");

return;

}

if(Number(selected.value)===quiz[currentQuestion].correct){

score++;

}

currentQuestion++;

if(currentQuestion<quiz.length){

loadQuestion();

}

else{

document.getElementById("quiz").classList.add("hide");

document.getElementById("result").classList.remove("hide");

document.getElementById("score").innerHTML=

`You scored ${score} out of ${quiz.length}`;

}

};