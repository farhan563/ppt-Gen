let selectedMode = "formal";

function selectMode(mode){

  selectedMode = mode;

  document
    .querySelectorAll(".mode")
    .forEach(el => el.classList.remove("active"));

  document
    .getElementById(`mode-${mode}`)
    .classList.add("active");
}

async function generate(){

  const prompt = document
    .getElementById("prompt")
    .value
    .trim();

  if(!prompt){
    alert("Enter topic");
    return;
  }

  const progress = document.getElementById("progress");

  progress.classList.remove("hidden");

  animateSteps();

  try{

    const response = await fetch("/api/generate",{

      method:"POST",

      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({
        prompt,
        mode:selectedMode
      })

    });

    if(!response.ok){
      throw new Error("Generation failed");
    }

    const blob = await response.blob();

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "presentation.pptx";

    a.click();

  }catch(err){

    alert(err.message);

  }

}

function animateSteps(){

  const ids = [
    "step1",
    "step2",
    "step3",
    "step4"
  ];

  let current = 0;

  setInterval(()=>{

    ids.forEach(id=>{

      document
        .getElementById(id)
        .classList.remove("active");

    });

    document
      .getElementById(ids[current])
      .classList.add("active");

    current++;

    if(current >= ids.length){
      current = 0;
    }

  },2000);

}