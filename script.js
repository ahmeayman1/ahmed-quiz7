const questions = [
  {q:"A partogram is a diagrammatic representation of labour that records events throughout the labour process.", a:true},
  {q:"One aim of the partogram is the detection of dysfunctional labour (failure to progress).", a:true},
  {q:"The partogram has no role in detecting maternal or fetal distress.", a:false},
  {q:"An advantage of the partogram is that all necessary information is on one sheet and abnormalities are recognized at a glance.", a:true},
  {q:"The partogram provides educational value for different staff grades and helps with objective records during handover.", a:true},
  {q:"The slope of the active phase on a partogram can help predict the probable time of onset of the second stage.", a:true},
  {q:"Maternal items recorded on a partogram include blood pressure, pulse, temperature, respiration, contractions, cervical dilatation, urine output, and drugs.", a:true},
  {q:"Fetal items recorded on a partogram include fetal heart rate, amniotic fluid, station, moulding, and caput.", a:true},
  {q:"The puerperium refers to the first 6–8 weeks following delivery when pregnancy changes regress.", a:true},
  {q:"A mild transient rise in maternal temperature not exceeding 38°C within 24 hours after difficult labour is physiological.", a:true},
  {q:"Maternal pulse never rises after delivery even with hemorrhage or infection.", a:false},
  {q:"Colostrum is secreted during the first three days postpartum and mature milk is established around day three.", a:true},
  {q:"Significant postpartum diuresis commonly occurs during the first three days after delivery.", a:true},
  {q:"Constipation is uncommon in the puerperium and bowel function always returns immediately.", a:false},
  {q:"Afterpains may increase with suckling due to oxytocin release.", a:true},
  {q:"Third-day blues refers to a transient postpartum depression appearing around day three.", a:true},
  {q:"Menstruation and ovulation usually resume within 1–2 weeks after delivery.", a:false},
  {q:"Uterine involution: fundus at umbilicus immediately, midway after one week, and at symphysis pubis after two weeks.", a:true},
  {q:"Lochia rubra is pale and leukocyte-rich and appears after 10–15 days.", a:false},
  {q:"Persistent red lochia may indicate subinvolution of the uterus.", a:true},
  {q:"Offensive lochia suggests possible infection.", a:true},
  {q:"Sudden suppression of lochia is a reassuring sign.", a:false},
  {q:"The cervix is expected to be closed by the end of the first postpartum week.", a:true},
  {q:"Rest and graded exercises include early bed rest and Fowler’s position to help drain lochia.", a:true},
  {q:"Perineal hygiene advises washing vulva and perineum from back to front.", a:false},
  {q:"If perineal stitches appear infected, local antibiotics may be added.", a:true},
  {q:"Postnatal diet should be rich in protein, minerals, vitamins, and fluids.", a:true},
  {q:"Mothers are discouraged from frequent voiding after delivery.", a:false},
  {q:"Nipple and areola hygiene includes washing with warm water and soap.", a:true},
  {q:"Observation in the puerperium includes monitoring mother’s vitals and lochia and baby’s cord and jaundice.", a:true},
  {q:"Postnatal care aims only at feeding technique and excludes contraception counseling.", a:false},
  {q:"Routine postnatal follow-up visits are at 14 days, 6 weeks, and 3 months.", a:true},
  {q:"Postnatal health education covers puerperal changes, breastfeeding hygiene, and contraception.", a:true},
  {q:"Detection of postnatal abnormalities relies on history and general and abdominal examination.", a:true},
  {q:"Local postnatal exam includes inspection of vulva, vaginal exam, cervical exam, uterine and adnexal assessment.", a:true},
  {q:"Fowler’s position increases uterine involution in early puerperium.", a:false},
  {q:"Lochia serosa is rich in red blood cells and occurs during the first 5 days.", a:false},
  {q:"Lochia alba appears at 10–15 days and is mainly leukocytes.", a:true},
  {q:"The partogram cannot warn of impending labour problems.", a:false},
  {q:"A clear single-sheet partogram improves information transfer during staff change.", a:true},
  {q:"Educational value of the partogram is limited to senior staff only.", a:false},
  {q:"Puerperium management includes bladder and bowel care to prevent complications.", a:true},
  {q:"Inspecting the newborn for congenital anomalies is part of puerperal observation.", a:true},
  {q:"The partogram is used to monitor urine output and medications during labour.", a:true},
  {q:"A postnatal visit at three months is unnecessary.", a:false}
];

let index=0;
let answered=false;
let results=[];

const qText=document.getElementById("questionText");
const counter=document.getElementById("counter");
const trueBtn=document.getElementById("trueBtn");
const falseBtn=document.getElementById("falseBtn");
const nextBtn=document.getElementById("nextBtn");
const retryBtn=document.getElementById("retryBtn");
const qList=document.getElementById("questionsList");

function toggleMenu(){
  const m=document.getElementById("sideMenu");
  const o=document.getElementById("overlay");
  if(m.style.right==="0px"){m.style.right="-250px";o.style.display="none";}
  else{m.style.right="0";o.style.display="block";}
}

function startQuiz(){
  shuffle();
  index=0;
  results=Array(questions.length).fill(null);
  document.getElementById("home").style.display="none";
  document.getElementById("quiz").style.display="block";
  document.querySelector(".options").style.display="flex";
  document.getElementById("questionsBtn").style.display="block";
  retryBtn.style.display="none";
  loadQuestion();
}

function loadQuestion(){
  answered=false;
  trueBtn.style.background="#3498db";
  falseBtn.style.background="#3498db";
  nextBtn.style.display="none";
  counter.innerText=`Question ${index+1} / ${questions.length}`;
  qText.innerText=questions[index].q;
}

function answer(val){
  if(answered) return;
  answered=true;
  const correct=questions[index].a;
  results[index]=(val===correct);

  if(val===correct){
    (val?trueBtn:falseBtn).style.background="#27ae60";
  }else{
    (val?trueBtn:falseBtn).style.background="#e74c3c";
    (correct?trueBtn:falseBtn).style.background="#27ae60";
  }

  if(results.every(r=>r!==null)){
    finishQuiz();
  }else{
    nextBtn.style.display="inline-block";
  }
}

function nextQuestion(){
  index = results.findIndex((r,i)=>r===null && i>index);
  if(index===-1){
    index = results.findIndex(r=>r===null);
  }
  loadQuestion();
}

function finishQuiz(){
  qText.innerText=`✅ Finished — Score: ${results.filter(r=>r).length} / ${questions.length}`;
  document.querySelector(".options").style.display="none";
  document.getElementById("questionsBtn").style.display="none";
  nextBtn.style.display="none";
  retryBtn.style.display="inline-block";
}

function retryQuiz(){
  startQuiz();
}

function toggleQuestions(){
  qList.innerHTML="";
  qList.style.display=qList.style.display==="block"?"none":"block";
  results.forEach((r,i)=>{
    const d=document.createElement("div");
    d.className="q-item "+(r===true?"correct":r===false?"wrong":"unanswered");
    d.innerText=i+1;
    d.onclick=()=>{
      index=i;
      loadQuestion();
      qList.style.display="none";
    };
    qList.appendChild(d);
  });
}

function shuffle(){
  questions.sort(()=>Math.random()-0.5);
}