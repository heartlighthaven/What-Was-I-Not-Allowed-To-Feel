const slides = document.querySelectorAll(".slide");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const printBtn = document.getElementById("printBtn");
const downloadBtn = document.getElementById("downloadBtn");

let step = 0;

// Get input value safely
function get(id){
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
}

// Update slider UI
function update(){
  slides.forEach((s,i)=>s.style.display = i===step ? "block" : "none");

  const percent = ((step+1)/slides.length)*100;
  progressFill.style.width = percent + "%";
  progressText.textContent = `Step ${step+1} of ${slides.length}`;

  // Button text logic
  if(step === slides.length - 1){
    nextBtn.textContent = "Start again";
    buildSummary();
  } else if(step === slides.length - 2){
    nextBtn.textContent = "Create reflection";
  } else {
    nextBtn.textContent = "Next";
  }
}

// Navigation
nextBtn.onclick = ()=>{
  if(step < slides.length - 1){
    step++;
  } else {
    step = 0;
  }
  update();
};

prevBtn.onclick = ()=>{
  if(step > 0){
    step--;
    update();
  }
};

// Build safe, gentle summary
function buildSummary(){

  const emotion = get("emotionInput");
  const response = get("responseInput");
  const adapt = get("adaptInput");
  const present = get("presentInput");
  const reconnect = get("reconnectInput");

  document.getElementById("summary1").textContent =
    emotion
      ? `You may have learned that feeling ${emotion} wasn’t always safe or welcomed.`
      : "";

  document.getElementById("summary2").textContent =
    response
      ? `When those feelings were expressed, it seems like you may have experienced ${response}.`
      : "";

  document.getElementById("summary3").textContent =
    adapt
      ? `In response, you may have learned to protect yourself by ${adapt}.`
      : "";

  document.getElementById("summary4").textContent =
    present
      ? `It makes sense that this could still show up now in ${present}.`
      : "";

  document.getElementById("summary5").textContent =
    reconnect
      ? `A part of you may be ready to gently reconnect with ${reconnect}, at your own pace.`
      : "";
}

// Print functionality
if(printBtn){
  printBtn.addEventListener("click", ()=>{
    window.print();
  });
}

// Download functionality
function downloadReflection(){
  const ids = ["summary1","summary2","summary3","summary4","summary5"];

  const text = ids
    .map(id => document.getElementById(id).textContent)
    .filter(Boolean)
    .join("\n\n");

  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "inner-child-reflection.txt";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

if(downloadBtn){
  downloadBtn.addEventListener("click", downloadReflection);
}

// Initialize
update();