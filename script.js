const screens = document.querySelectorAll('.screen');
const nav = document.getElementById('scene-nav');
const navBoxes = document.querySelectorAll('.nav-box');

function showScreen(id) {
    screens.forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');

    if (['p1', 'p2', 'p3', 'p4'].includes(id)) {
        nav.classList.add('visible');
        navBoxes.forEach(b => b.classList.remove('active'));
        const activeBox = document.querySelector(`.nav-box[data-target="${id}"]`);
        if (activeBox) activeBox.classList.add('active');
    } else {
        nav.classList.remove('visible');
    }

    if (id === 'p2') spawnStars();
}

document.getElementById('start-btn').addEventListener('click', () => showScreen('p1'));
document.getElementById('hub-exit').addEventListener('click', () => showScreen('landing'));

document.querySelectorAll('.nav-box, .home-btn').forEach(el => {
    el.addEventListener('click', (e) => {
        const target = e.currentTarget.getAttribute('data-target');
        if (target) showScreen(target);
    });
});



// p2
function spawnStars() {
    const p2 = document.getElementById('p2');
    if (p2.querySelector('.p2-star')) return;

    for (let i = 0; i < 55; i++) {
        const star = document.createElement('div');
        star.className = 'p2-star';

        const sz = Math.random() < 0.6 ? Math.random() * 3 + 1 : Math.random() * 5 + 4;
        const duration = (Math.random() * 4 + 3).toFixed(1);
        const delay = (Math.random() * 4).toFixed(2);
        const opacity = (Math.random() * 0.5 + 0.3).toFixed(2);

        star.style.cssText = `
            width:${sz}px; height:${sz}px;
            top:${(Math.random() * 92).toFixed(1)}%;
            left:${(Math.random() * 96).toFixed(1)}%;
            opacity:${opacity};
            animation-duration:${duration}s;
            animation-delay:-${delay}s;
            filter:drop-shadow(0 0 ${(sz * 0.6).toFixed(1)}px rgba(180,210,255,0.6));
        `;

        star.addEventListener('click', () => {
            star.classList.add('sparkle');
            setTimeout(() => star.classList.remove('sparkle'), 500);
        });

        p2.appendChild(star);
    }
}

// audio
const audio = document.getElementById('bg-audio');

// start playing when user clicks Start 
document.getElementById('start-btn').addEventListener('click', () => {
    audio.volume = 0.9; // 0.0 to 1.0
    audio.play();
});

// stop when returning to landing
document.getElementById('hub-exit').addEventListener('click', () => {
    audio.pause();
    audio.currentTime = 0;
});