const countEl = document.getElementById('count');
const msgEl = document.getElementById('msg');
const floatingImages = document.querySelectorAll('.float-img');
const finalMsg = document.getElementById('final-message');
const joyeuxMsg = document.getElementById('joyeux-msg');

const messages = [
  "🎉 Joyeux anniversaire Afandjo ! Que cette année soit remplie de joie et de succès !",
  "🥳 Que chaque instant de cette journée soit magique et inoubliable !",
  "🎂 Bon anniversaire ! Santé, bonheur et réussite pour toi !",
  "✨ Que tes rêves les plus fous deviennent réalité aujourd'hui et toujours !",
  "🎁 Une année de plus, une année de bonheur et d'aventures !",
  "💛 Que cette journée soit lumineuse et pleine de sourires !",
  "🎊 Joyeux anniversaire ! Profite de chaque moment et amuse-toi !",
  "🌟 Une pluie de bonheur, d'amour et de surprises pour ton anniversaire !"
];

// Décompte 3 → 0
function startCountdown() {
  let n = 3;
  countEl.textContent = n;

  const timer = setInterval(() => {
    n--;
    countEl.textContent = n;

    if (n <= 0) {
      clearInterval(timer);
      showMessage();
    }
  }, 1000);
}

// Affichage message principal
function showMessage() {
  countEl.style.display = 'none';
  msgEl.style.display = 'block';

  const title = document.getElementById('title');
  const name1 = document.getElementById('name1');
  const name2 = document.getElementById('name2');
  const cake = document.getElementById('cake');
  const date = document.getElementById('date');

  // Animations
  title.style.opacity = 1;
  title.style.animation = 'slideDown 1s forwards';

  name1.style.opacity = 1;
  name1.style.animation = 'slideLeft 1s forwards';
  name1.style.animationDelay = '1s';

  name2.style.opacity = 1;
  name2.style.animation = 'slideRight 1s forwards';
  name2.style.animationDelay = '2s';

  cake.style.opacity = 1;
  cake.style.animation = 'slideUp 1s forwards';
  cake.style.animationDelay = '3s';

  date.style.opacity = 1;
  date.style.transition = 'opacity 1s ease';
  date.style.transform = 'translateY(0)';

  // Faire disparaître le message principal après 5 secondes
  setTimeout(() => {
    msgEl.style.display = 'none';
  }, 5000);

  // Lancer les images flottantes après 5 secondes
  setTimeout(startFloatingImages, 5000);

  // Afficher image finale + messages après 7 secondes
  setTimeout(showFinalMessage, 7000);
}

// Animation images flottantes
function startFloatingImages() {
  floatingImages.forEach(img => {
    img.style.opacity = 1;
    moveRandom(img);
    setInterval(() => moveRandom(img), 3000);
  });
}

// Déplacement aléatoire limité pour mobile
function moveRandom(img) {
  const maxX = window.innerWidth - img.width;
  const maxY = window.innerHeight - img.height;
  const x = Math.random() * maxX;
  const y = Math.random() * maxY;
  img.style.transform = `translate(${x}px, ${y}px)`;
}

// Affichage image finale + messages
function showFinalMessage() {
  finalMsg.style.display = 'block';
  let i = 0;
  const interval = setInterval(() => {
    joyeuxMsg.textContent = messages[i];
    i++;
    if (i >= messages.length) clearInterval(interval);
  }, 2000);
}

// Lancement automatique
window.addEventListener('DOMContentLoaded', startCountdown);

const finalImages = [
  "ac.jpeg",
  "afandjo.jpeg",
  "atorite.jpeg",
  "colonel.jpeg",
  "roland.jpeg",
  "teko.jpeg",
  "ac.jpeg",      // répété pour atteindre 8
  "afandjo.jpeg"  // répété pour atteindre 8
];

function showFinalMessage() {
  finalMsg.style.display = 'block';
  const atrImg = document.getElementById('atr-img');
  let i = 0;
  
  const interval = setInterval(() => {
    joyeuxMsg.textContent = messages[i];  // changer le message
    atrImg.src = finalImages[i];          // changer l'image
    i++;
    if (i >= messages.length) clearInterval(interval);
  }, 2000);
}
