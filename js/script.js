// Botón que lleva a la sección de contacto con velocidad personalizada
function scrollToSection(id, duration) {
  const target = document.getElementById(id);
  const startPosition = window.pageYOffset;
  const targetPosition = target.getBoundingClientRect().top;
  const startTime = performance.now();

  function animateScroll(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startPosition + targetPosition * easeInOutQuad(progress));
    if (elapsed < duration) requestAnimationFrame(animateScroll);
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }

  requestAnimationFrame(animateScroll);
}

// --- Botón principal --- //
document.getElementById("btn-contacto").addEventListener("click", () => {
  scrollToSection("contacto", 1000);
});

// --- Enlaces del menú --- //
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault(); // Evita el salto instantáneo
    const sectionID = link.getAttribute("href").substring(1); // quita el #
    scrollToSection(sectionID, 1000); // duración del scroll
  });
});

