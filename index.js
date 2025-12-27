const button__plus = document.querySelector('#plus');
const button__minus = document.querySelector('#minus');
const button__delete = document.querySelector('#delete');
const counter = document.querySelector('#counter')

// Тест
// counter.textContent = 'Тест'

let i = 0;

button__plus.addEventListener('click', () => {
    i++;
    counter.textContent = i;
})

button__minus.addEventListener('click', () => {
    i--;
    counter.textContent = i;
})

button__delete.addEventListener('click', () => {
    i = i - i;
    counter.textContent = i;
})