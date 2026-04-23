document.getElementById("bio").innerHTML = bio;
document.getElementById("works").innerHTML = works;
document.getElementById("life").innerHTML = life;
document.getElementById("extra").innerHTML = extra;
document.getElementById("poem").innerHTML = poem;

/* =====================
   SCROLL REVEAL SYSTEM
===================== */

const cards = document.querySelectorAll(".card");

function reveal(){
  const trigger = window.innerHeight * 0.85;

  cards.forEach(card=>{
    const top = card.getBoundingClientRect().top;

    if(top < trigger){
      card.classList.add("show");
    }
  });
}

window.addEventListener("scroll", reveal);
reveal();

/* =====================
   QUIZ SYSTEM
===================== */

let qIndex = 0;
let teamIndex = 0;

function renderTeams(){
  const el = document.getElementById("teams");
  el.innerHTML = "";

  teams.forEach((t,i)=>{
    el.innerHTML += `
      <div class="team ${i===teamIndex?'active':''}">
        ${t.name} | ${t.score}
      </div>
    `;
  });
}

function showQ(){
  let q = questions[qIndex];

  document.getElementById("question").innerText =
    `${qIndex+1}. ${q.q}`;

  const ans = document.getElementById("answers");
  ans.innerHTML = "";

  q.options.forEach((o,i)=>{
    let b = document.createElement("button");
    b.innerText = o;

    b.onclick = ()=>{
      if(i === q.answer){
        teams[teamIndex].score += 10;
      }

      teamIndex = (teamIndex+1)%teams.length;
      qIndex++;

      if(qIndex >= questions.length){
        finish();
        return;
      }

      renderTeams();
      showQ();
    };

    ans.appendChild(b);
  });
}

function finish(){
  let win = [...teams].sort((a,b)=>b.score-a.score)[0];

  document.getElementById("result").innerHTML =
    `🏆 G‘olib: <b>${win.name}</b>`;
}

function restart(){
  teams.forEach(t=>t.score=0);
  qIndex=0;
  teamIndex=0;

  document.getElementById("result").innerText="";

  renderTeams();
  showQ();
}

/* INIT */
renderTeams();
showQ();