/* ===========================
   FORMULÄR – VALIDATION & FEEDBACK
   Funktion: Validerar formuläret och visar feedback
   Finns på: job.html
=========================== */

// Hitta alla formulär på sidan
const forms = document.querySelectorAll('form');

forms.forEach(form => {
  form.addEventListener('submit', function (event) {
    event.preventDefault(); // Stoppar sidladdning

    // Hämta värden från formulärets input-fält
    const nameInput = form.querySelector('input[type="text"], input[name="name"]');
    const emailInput = form.querySelector('input[type="email"], input[name="email"]');
    const messageInput = form.querySelector('textarea');

    // Kontrollera om detta är intresseanmälan-formuläret (har experience-fält)
    const experienceInput = form.querySelector('select[name="experience"]');
    
    if (nameInput && emailInput && messageInput) {
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      // Validering för intresseanmälan
      if (experienceInput) {
        const experience = experienceInput.value.trim();
        if (!name || !email || !experience || !message) {
          alert('Fyll i alla fält innan du skickar.');
          return;
        }
        alert(`Tack ${name}! Din intresseanmälan är mottagen.`);
      } else {
        // Validering för vanligt kontaktformulär
        if (!name || !email || !message) {
          alert('Fyll i alla fält innan du skickar.');
          return;
        }
        alert(`Tack ${name}! Ditt meddelande är mottaget.`);
      }

      form.reset();
    }
  });
});


/* ===========================
   TEAM – MODAL POPUP
   Funktion: Visar detaljerad info när man klickar på ett team-kort
   Finns på: team.html
=========================== */

const cards = document.querySelectorAll('.team-card');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalName = document.getElementById('modalName');
const modalRole = document.getElementById('modalRole');
const modalDesc = document.getElementById('modalDesc');
const closeModal = document.getElementById('closeModal');

// Kontrollera att modal-elementen finns på sidan
if (cards.length > 0 && modal) {
  cards.forEach(card => {
    card.addEventListener('click', () => {
      if (modalImg && card.dataset.img) modalImg.src = card.dataset.img;
      if (modalName && card.dataset.name) modalName.textContent = card.dataset.name;
      if (modalRole && card.dataset.role) modalRole.textContent = card.dataset.role;
      if (modalDesc && card.dataset.desc) modalDesc.textContent = card.dataset.desc;
      
      modal.classList.add('show');
    });
  });

  // Stäng modal när man klickar på X
  if (closeModal) {
    closeModal.addEventListener('click', () => {
      modal.classList.remove('show');
    });
  }

  // Stäng modal när man klickar utanför
  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('show');
    }
  });
}


/* ===========================
   OM OSS – HOVER-FÖRHANDSVISNING
   Funktion: Visar förhandsvisning när man hovrar över "Om oss" i menyn
   Finns på: index.html (kräver att #aboutPreview-elementet finns)
   OBS: Denna funktion är inaktiverad eftersom elementet inte finns i HTML:en
=========================== */

// Koden nedan är avaktiverad eftersom #aboutPreview inte finns i någon HTML-fil
// Om du vill använda denna funktion, lägg till <div id="aboutPreview">...</div> i index.html

/*
const aboutLink = document.querySelector('.navbar a[href="#about"]');
const aboutPreview = document.getElementById('aboutPreview');

if (aboutLink && aboutPreview) {
  aboutLink.addEventListener('mouseenter', () => {
    aboutPreview.style.display = 'block';
  });

  aboutLink.addEventListener('mouseleave', () => {
    setTimeout(() => {
      aboutPreview.style.display = 'none';
    }, 300);
  });
}
*/