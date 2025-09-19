
const startDate = new Date('2021-08-21');

const now = new Date();

const diffTime = Math.abs(now - startDate);

const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

const years = Math.floor(diffDays / 365);
const days = diffDays % 365;

const durationText = `Sinds ${years} jaar en ${days} dagen`;
document.getElementById('duration-text').textContent = durationText;
