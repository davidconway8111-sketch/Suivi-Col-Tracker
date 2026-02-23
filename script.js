const trackBtn = document.getElementById('trackBtn');
const trackInput = document.getElementById('trackInput');
const progressSection = document.getElementById('progressSection');
const progressRing = document.querySelector('.ring-bar');
const progressValue = document.getElementById('progressValue');
const statusText = document.getElementById('statusText');
const speedControl = document.getElementById('speedControl');

const radius = 55;
const circumference = 2 * Math.PI * radius;
progressRing.style.strokeDasharray = circumference;

trackBtn.addEventListener('click', () => {
    const code = trackInput.value.trim();
    if (!code) {
        alert('Veuillez entrer un numéro de suivi.');
        return;
    }

    progressSection.classList.remove('hidden');
    statusText.textContent = 'Recherche du suivi...';
    simulateProgress();
});

function simulateProgress() {
    let progress = 0;
    const speed = parseInt(speedControl.value, 10);

    const interval = setInterval(() => {
        progress += 1;
        const offset = circumference - (progress / 100) * circumference;
        progressRing.style.strokeDashoffset = offset;
        progressValue.textContent = `${progress}%`;

        if (progress >= 100) {
            clearInterval(interval);
            statusText.textContent = 'Statut : Colis localisé 📦';
        }
    }, 60 / speed);
}