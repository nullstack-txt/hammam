let score = localStorage.getItem('clickerScore') ? parseInt(localStorage.getItem('clickerScore')) : 0;

const scoreText = document.getElementById('score-text');
const clickButton = document.getElementById('click-button');

scoreText.textContent = `Очки: ${score}`;

document.addEventListener('contextmenu', event => event.preventDefault());

clickButton.addEventListener('click', () => {
    score++; 
    scoreText.textContent = `Очки: ${score}`; 
    
    localStorage.setItem('clickerScore', score);
    
    clickButton.blur(); 
});