const gmailInput = document.getElementById('gmail_input');
const gmailButton = document.getElementById('gmail_button');
const gmailResult = document.getElementById('gmail_result');

const gmailRegExp = /^[a-zA-Z0-9._%+-]{6,}@gmail\.com$/;

gmailButton.onclick = () => {
    if (gmailRegExp.test(gmailInput.value)) {
        gmailResult.textContent = 'OK';
        gmailResult.style.color = 'green';
    } else {
        gmailResult.textContent = 'NOT OK';
        gmailResult.style.color = 'red';
    }
};


// const childBlock = document.querySelector('.child_block');
// const parentBlock = document.querySelector('.parent_block');

// let position = 0;

// const moveBlock = () => {
//     const parentWidth = parentBlock.clientWidth;
//     const childWidth = childBlock.offsetWidth;

//     if (position < parentWidth - childWidth) {
//         childBlock.style.left = `${position}px`;
//         position++;

//         setTimeout(moveBlock, 5);
//     } else {
//         childBlock.style.left = `${parentWidth - childWidth}px`;
//     }
// };

// moveBlock();



const childBlock = document.querySelector('.child_block');
const parentBlock = document.querySelector('.parent_block');

let positionX = 0;
let positionY = 0;

let direction = 'right';

const moveBlock = () => {
    const parentWidth = parentBlock.clientWidth;
    const parentHeight = parentBlock.clientHeight;
    const childSize = childBlock.offsetWidth;

    if (direction === 'right') {
        if (positionX < parentWidth - childSize) {
            positionX++;
        } else {
            direction = 'down';
        }
    }

    else if (direction === 'down') {
        if (positionY < parentHeight - childSize) {
            positionY++;
        } else {
            direction = 'left';
        }
    }

    else if (direction === 'left') {
        if (positionX > 0) {
            positionX--;
        } else {
            direction = 'up';
        }
    }

    else if (direction === 'up') {
        if (positionY > 0) {
            positionY--;
        } else {
            direction = 'right';
        }
    }

    childBlock.style.left = `${positionX}px`;
    childBlock.style.top = `${positionY}px`;

    setTimeout(moveBlock, 5);
};

moveBlock();


//time block
const seconds = document.getElementById('seconds');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

let counter = 0;
let interval = null;

startBtn.onclick = () => {
    if (interval !== null) return;

    interval = setInterval(() => {
        counter++;
        seconds.innerText = counter;
    }, 1000);
};

stopBtn.onclick = () => {
    clearInterval(interval);
    interval = null;
};

resetBtn.onclick = () => {
    clearInterval(interval);
    interval = null;
    counter = 0;
    seconds.innerText = counter;
};








const slides = document.querySelectorAll('.slide');
const next = document.querySelector('#next');
const prev = document.querySelector('#prev');
const section = document.querySelector('.section-slide');

let index = 0;
let intrval;

const backgrounds = [
    'url(https://i.pinimg.com/1200x/f3/7a/7b/f37a7bf1c1ed7577271938bdc0e7a01f.jpg)',
    'url(https://i.pinimg.com/1200x/c6/9d/33/c69d33b7b1e86b7fc919c442ac325c34.jpg)',
    'url(https://i.pinimg.com/1200x/26/c4/94/26c494653bac9d467cddfb008442e1fe.jpg)',
    'url(https://i.pinimg.com/1200x/4a/dd/f1/4addf10ac5995190d7b081bbb2caa648.jpg)'
];

slides[index].classList.add('active_slide');
section.style.setProperty('--bg-image', backgrounds[index]);

const showSlide = (newIndex) => {
    slides.forEach(slide => {
        slide.classList.remove('active_slide', 'prev_slide');
    });

    slides[index].classList.add('prev_slide');
    slides[newIndex].classList.add('active_slide');

    section.style.setProperty('--bg-image', backgrounds[newIndex]);

    index = newIndex;
};

const startAutoSlide = () => {
    intrval = setInterval(() => {
        let newIndex = index + 1;
        if (newIndex > slides.length - 1) newIndex = 0;
        showSlide(newIndex);
    }, 5000);
};

const resetAutoSlide = () => {
    clearInterval(intrval);
    startAutoSlide();
};

next.onclick = () => {
    let newIndex = index + 1;
    if (newIndex > slides.length - 1) newIndex = 0;
    showSlide(newIndex);
    resetAutoSlide();
};

prev.onclick = () => {
    let newIndex = index - 1;
    if (newIndex < 0) newIndex = slides.length - 1;
    showSlide(newIndex);
    resetAutoSlide();
};

startAutoSlide();



const modal = document.querySelector('.modal')
const modalClose = document.querySelector('.modal_close')

const openModal = () => {
    modal.style.display = 'block'
    document.body.style.overflow = 'hidden'
}

const closeModal = () => {
    modal.style.display = 'none'
    document.body.style.overflow = ''
}

modalClose.onclick = closeModal

modal.onclick = (event) => {
    if (event.target === modal) {
        closeModal()
    }
}

window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeModal()
    }
})

const openModalByScroll = () => {
    const scrollTop = window.scrollY
    const windowHeight = window.innerHeight
    const fullHeight = document.documentElement.scrollHeight

    if (scrollTop + windowHeight >= fullHeight - 5) {
        openModal()
        window.removeEventListener('scroll', openModalByScroll)
    }
}

window.addEventListener('scroll', openModalByScroll)

setTimeout(() => {
    openModal()
}, 10000)