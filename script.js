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



