function show(id){
  document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function toggleExp(card){
  card.classList.toggle("active");
}

function openResume(){
  document.getElementById("resumeModal").style.display = "block";
  document.body.style.overflow = "hidden";
}

function downloadResume(){
  const link = document.createElement("a");
  link.href = "Assets/Kushagra_Singh.pdf";
  link.download = "Kushagra_Singh.pdf";
  link.click();
}

function closeResume(){
  document.getElementById("resumeModal").style.display = "none";
  document.body.style.overflow = "auto";
}

function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("show");
}

function closeMenu(){
  document.getElementById("navMenu").classList.remove("show");
}

function toggleExp(card){
  card.classList.toggle("active");

  const details = card.querySelector(".exp-details");

  if (card.classList.contains("active")) {
    details.style.maxHeight = details.scrollHeight + "px";
  } else {
    details.style.maxHeight = "0px";
  }
}



