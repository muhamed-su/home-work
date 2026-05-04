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

