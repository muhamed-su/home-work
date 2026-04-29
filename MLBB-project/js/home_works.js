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


const childBlock = document.querySelector('.child_block');
const parentBlock = document.querySelector('.parent_block');

let position = 0;

const moveBlock = () => {
    const parentWidth = parentBlock.clientWidth;
    const childWidth = childBlock.offsetWidth;

    if (position < parentWidth - childWidth) {
        childBlock.style.left = `${position}px`;
        position++;

        setTimeout(moveBlock, 5);
    } else {
        childBlock.style.left = `${parentWidth - childWidth}px`;
    }
};

moveBlock();

