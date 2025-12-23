import { generateAIQuestions } from "./ai.js";
import { db, collection, addDoc } from "./firebase.js";

let questions = [];
let time = 600, timer;

window.startExam = async function () {
  questions = await generateAIQuestions(bloom.value);
  questions.sort(()=>Math.random()-0.5);

  render();
  timer = setInterval(()=>{
    time--;
    timerEl.innerText = `Time: ${Math.floor(time/60)}:${time%60}`;
    if (time <= 0) submitExam();
  },1000);
};

function render(){
  questionsDiv.innerHTML="";
  questions.forEach((q,i)=>{
    questionsDiv.innerHTML+=`
    <div class="question">
      <p>${i+1}. ${q.question}</p>
      ${q.options.map(o=>`
        <label>
          <input type="radio" name="q${i}" value="${o}">
          ${o}
        </label><br>`).join("")}
    </div>`;
  });
}

window.submitExam = async function () {
  clearInterval(timer);
  let score=0;

  questions.forEach((q,i)=>{
    const sel=document.querySelector(`input[name="q${i}"]:checked`);
    if(sel && sel.value===q.answer) score++;
  });

  const user=localStorage.getItem("currentUser");

  await addDoc(collection(db,"scores"),{
    user, score, total:questions.length,
    date:new Date().toISOString()
  });

  generateCertificate(user,score,questions.length);
  alert(`Score: ${score}/${questions.length}`);
};
