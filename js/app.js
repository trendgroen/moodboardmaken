
const state = { step: 0, selected: {} };
const hero = document.getElementById("hero");
const workspace = document.getElementById("workspace");
const resultPage = document.getElementById("resultPage");
const cardsEl = document.getElementById("cards");
const miniMood = document.getElementById("miniMood");

function imagePath(step, opt){
  return `images/${step.dir}/${opt.dir}/cover.jpg`;
}
function fallback(el){
  el.style.backgroundImage = "linear-gradient(135deg,#eef3e8,#9fa790)";
}
function testBg(el, url){
  el.style.backgroundImage = `url("${url}")`;
  const img = new Image();
  img.onerror = () => fallback(el);
  img.src = url;
}
function selectedItems(){
  return Object.entries(state.selected).map(([dir,opt]) => {
    const step = MOODBOARD_STEPS.find(s => s.dir === dir);
    return {step, opt};
  });
}
function renderStep(){
  const step = MOODBOARD_STEPS[state.step];
  document.getElementById("stepCount").textContent = `Stap ${state.step+1} van ${MOODBOARD_STEPS.length}`;
  document.getElementById("stepTitle").textContent = step.title;
  document.getElementById("stepPrompt").textContent = step.prompt;
  document.getElementById("progressBar").style.width = `${((state.step+1)/MOODBOARD_STEPS.length)*100}%`;
  document.getElementById("prevBtn").disabled = state.step === 0;
  document.getElementById("nextBtn").textContent = state.step === MOODBOARD_STEPS.length-1 ? "Bekijk moodboard" : "Volgende";
  cardsEl.innerHTML = "";
  step.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "cardChoice" + (state.selected[step.dir]?.dir === opt.dir ? " selected" : "");
    btn.innerHTML = `<div class="thumb"></div><div class="cardText"><b>${opt.label}</b><small>${opt.desc}</small></div>`;
    testBg(btn.querySelector(".thumb"), imagePath(step,opt));
    btn.addEventListener("click", () => {
      state.selected[step.dir] = opt;
      renderStep();
      renderMiniMood();
    });
    cardsEl.appendChild(btn);
  });
}
function renderMiniMood(){
  const items = selectedItems();
  miniMood.innerHTML = "";
  if(!items.length){
    miniMood.innerHTML = `<p class="note">Maak links je eerste keuze. Hier groeit jouw moodboard direct mee.</p>`;
    return;
  }
  items.slice(-8).forEach(({step,opt}) => {
    const tile = document.createElement("div");
    tile.className = "miniTile";
    tile.innerHTML = `<span>${opt.label}</span>`;
    testBg(tile, imagePath(step,opt));
    miniMood.appendChild(tile);
  });
}
function renderResult(){
  workspace.hidden = true;
  resultPage.hidden = false;
  const items = selectedItems();
  const resultMood = document.getElementById("resultMood");
  resultMood.innerHTML = "";
  items.forEach(({step,opt}, index) => {
    const tile = document.createElement("div");
    tile.className = "resultTile" + (index === 0 ? " big" : "");
    tile.innerHTML = `<span>${opt.label}</span>`;
    testBg(tile, imagePath(step,opt));
    resultMood.appendChild(tile);
  });
  document.getElementById("selectionBox").innerHTML = `<h2>Geselecteerde voorkeuren</h2><div class="selectionList">${items.map(({step,opt})=>`<span>${step.title}: ${opt.label}</span>`).join("")}</div>`;
  window.scrollTo({top:0, behavior:"smooth"});
}
document.getElementById("startBtn").addEventListener("click", () => {
  hero.style.display = "none";
  workspace.hidden = false;
  renderStep();
  renderMiniMood();
});
document.getElementById("prevBtn").addEventListener("click", () => {
  if(state.step > 0){ state.step--; renderStep(); }
});
document.getElementById("nextBtn").addEventListener("click", () => {
  if(state.step < MOODBOARD_STEPS.length - 1){
    state.step++;
    renderStep();
    window.scrollTo({top:0, behavior:"smooth"});
  } else {
    renderResult();
  }
});
document.getElementById("restartBtn").addEventListener("click", () => {
  state.step = 0;
  state.selected = {};
  resultPage.hidden = true;
  hero.style.display = "flex";
  window.scrollTo({top:0, behavior:"smooth"});
});
document.getElementById("leadForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Aanvraag voorbereid. In de volgende stap koppelen we dit formulier aan e-mailverzending.");
});
