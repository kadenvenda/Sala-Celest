let passages = Array.from(document.querySelectorAll('.passage'));
let currentIndex = 0;

function showPage(index) {
  passages.forEach(p => p.classList.add('hidden'));
  passages[index].classList.remove('hidden');
  
  // Atualiza setas
  document.getElementById('prev').classList.toggle('hidden', index === 0);
  document.getElementById('next').classList.toggle('hidden', index === passages.length - 1);
}

function nextPage() {
  if (currentIndex < passages.length - 1) {
    currentIndex++;
    showPage(currentIndex);
  }
}

function prevPage() {
  if (currentIndex > 0) {
    currentIndex--;
    showPage(currentIndex);
  }
}


function goTo(id) {
  const index = passages.findIndex(p => p.id === id);
  if (index !== -1) {
    currentIndex = index;
    showPage(currentIndex);
  }
}

// Inicializa
showPage(currentIndex);
