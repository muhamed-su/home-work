const usdInput = document.querySelector('#usd');
const somInput = document.querySelector('#som');
const eurInput = document.querySelector('#eur');

const convertor = (element) => {
    element.oninput = function () {
        const xhr = new XMLHttpRequest();

        xhr.open('GET', '../data/convertor.json');
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.send();

        xhr.onload = () => {
            if (xhr.status === 200) {
                const data = JSON.parse(xhr.responseText);

                if (element.value === '') {
                    somInput.value = '';
                    usdInput.value = '';
                    eurInput.value = '';
                    return;
                }

                if (element === somInput) {
                    usdInput.value = (somInput.value / data.usd).toFixed(2);
                    eurInput.value = (somInput.value / data.eur).toFixed(2);
                }

                if (element === usdInput) {
                    somInput.value = (usdInput.value * data.usd).toFixed(2);
                    eurInput.value = ((usdInput.value * data.usd) / data.eur).toFixed(2);
                }

                if (element === eurInput) {
                    somInput.value = (eurInput.value * data.eur).toFixed(2);
                    usdInput.value = ((eurInput.value * data.eur) / data.usd).toFixed(2);
                }
            } else {
                console.log('Ошибка загрузки convertor.json');
            }
        };

        xhr.onerror = () => {
            console.log('Ошибка запроса');
        };
    };
};

convertor(somInput);
convertor(usdInput);
convertor(eurInput);