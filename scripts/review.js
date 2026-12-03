const COUNT_KEY = 'reviewCount';

let reviewCount = Number(localStorage.getItem(COUNT_KEY)) || 0;
reviewCount += 1;
localStorage.setItem(COUNT_KEY, reviewCount);

document.getElementById('review-count').textContent = reviewCount;
