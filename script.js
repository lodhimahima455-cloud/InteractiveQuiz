const quizData = [

{
question:"What does HTML stand for?",

options:[
"Hyper Text Markup Language",
"Home Tool Language",
"High Text Machine Language",
"Hyperlink Text Language"
],

answer:"Hyper Text Markup Language"

},


{

question:"Which language is used for styling?",

options:[
"HTML",
"CSS",
"Java",
"Python"
],

answer:"CSS"

},



{

question:"Which keyword creates constant?",

options:[
"var",
"let",
"const",
"define"
],

answer:"const"

},



{

question:"Which method selects ID?",

options:[
"querySelector",
"getElementById",
"getClass",
"select"
],

answer:"getElementById"

},



{

question:"Which is JavaScript datatype?",

options:[
"number",
"float",
"decimal",
"real"
],

answer:"number"

}

];





const startBtn =
document.getElementById("start-btn");


const startScreen =
document.getElementById("start-screen");


const quizScreen =
document.getElementById("quiz-screen");



const questionEl =
document.getElementById("question");


const options =
document.querySelectorAll(".option-btn");


const nextBtn =
document.getElementById("next-btn");


const progress =
document.getElementById("progress");


const timer =
document.getElementById("timer");






let currentQuestion = 0;

let score = 0;

let selectedAnswer = "";

let time = 30;

let timerInterval;



// store user answers

let userAnswers = [];








startBtn.addEventListener("click",()=>{


startScreen.style.display="none";


quizScreen.style.display="block";


loadQuestion();


});









function startTimer(){


clearInterval(timerInterval);


time = 30;


timer.innerText=time;




timerInterval=setInterval(()=>{


time--;


timer.innerText=time;




if(time===0){


clearInterval(timerInterval);


nextQuestion();


}


},1000);



}









function loadQuestion(){



let current =
quizData[currentQuestion];



questionEl.innerText =
current.question;



progress.innerText =
`Question ${currentQuestion+1} of ${quizData.length}`;






options.forEach((button,index)=>{


button.innerText =
current.options[index];


button.classList.remove("selected");


});



selectedAnswer="";



startTimer();



}









options.forEach(button=>{


button.addEventListener("click",()=>{



options.forEach(btn=>{


btn.classList.remove("selected");


});



button.classList.add("selected");



selectedAnswer =
button.innerText;



});


});








nextBtn.addEventListener("click",()=>{


nextQuestion();


});








function nextQuestion(){


clearInterval(timerInterval);



// save answer

userAnswers.push(selectedAnswer);





if(selectedAnswer === quizData[currentQuestion].answer){


score++;


}





currentQuestion++;





if(currentQuestion < quizData.length){


loadQuestion();


}

else{


showResult();


}



}









function showResult(){



let reviewHTML="";




quizData.forEach((question,index)=>{



let userAnswer =
userAnswers[index];



let correctAnswer =
question.answer;





if(userAnswer === correctAnswer){



reviewHTML += `


<div class="review correct">


<h3>

${index+1}. ${question.question}

</h3>


<p>

Your Answer: ${userAnswer}

</p>


<p>

✅ Correct

</p>


</div>



`;



}

else{


reviewHTML += `



<div class="review wrong">


<h3>

${index+1}. ${question.question}

</h3>


<p>

Your Answer: ${userAnswer || "Not Answered"}

</p>


<p>

Correct Answer: ${correctAnswer}

</p>



❌ Wrong



</div>



`;



}



});







document.getElementById("quiz").innerHTML = `



<div class="result">


<h2>
🎉 Quiz Completed
</h2>



<h2>

Score : ${score}/${quizData.length}

</h2>




${reviewHTML}




<button class="restart" onclick="location.reload()">

Restart Quiz

</button>



</div>



`;



}