
let isTransitioning = false;

function createHearts() {
    const heartsContainer = document.getElementById('hearts');

    const createSingleHeart = () => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '❤️';
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDelay = `${Math.random() * 5}s`;

        heartsContainer.appendChild(heart);

        heart.addEventListener('animationend', () => {
            heart.remove();
        });
    };

    for (let i = 0; i < 10; i++) {
        createSingleHeart();
    }

    setInterval(createSingleHeart, 2000);
}

/* Hiển thị nội dung lần lượt từng ký tự */
function applyWordTypingAnimation() {
    const paragraphs = document.querySelectorAll(
        '.letter p:not(.signature)'
    );

    const signature = document.getElementById('signature');
    const nextButton = document.getElementById('nextButton');

    const speed = 60;
    const startDelay = 2000;

    let characterIndex = 0;

    paragraphs.forEach((p) => {
        const text = p.textContent;

        const characters = typeof Intl.Segmenter === 'function'
            ? Array.from(
                new Intl.Segmenter('vi', {
                    granularity: 'grapheme'
                }).segment(text),
                item => item.segment
            )
            : Array.from(text);

        const fragment = document.createDocumentFragment();

        characters.forEach((character) => {
            const span = document.createElement('span');

            span.className = 'letter-char';
            span.textContent = character;
            span.style.opacity = '0';

            fragment.appendChild(span);

            const currentIndex = characterIndex;

            setTimeout(() => {
                span.style.opacity = '1';
            }, startDelay + currentIndex * speed);

            characterIndex++;
        });

        p.replaceChildren(fragment);
    });

    const finishDelay = startDelay + characterIndex * speed + 800;

    setTimeout(() => {
        signature.classList.add('show');
        nextButton.classList.add('show');
    }, finishDelay);
}

const envelope = document.getElementById('envelope');

envelope.addEventListener('click', function (event) {
    if (isTransitioning) return;

    isTransitioning = true;

    envelope.classList.toggle('closed');

    setTimeout(() => {
        isTransitioning = false;
    }, 1000);

    event.stopPropagation();
});

document.getElementById('nextButton').addEventListener('click', function () {
    window.location.href = 'banh.html';
});

window.onload = function () {
    createHearts();
    applyWordTypingAnimation();

    setTimeout(() => {
        envelope.classList.remove('closed');
    }, 1000);
};
