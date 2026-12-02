
window.onload = function() {
    alert("Welcome, Ayo!");
};



const age = 25;
console.log(`I am ${age} years old`);



const isEven = (n) => n % 2 === 0;

console.log(isEven(8));
console.log(isEven(7));



const changeBtn = document.querySelector('#change-btn');

changeBtn.onclick = () => {
    document.body.style.backgroundColor = 'blue';
};



const input = document.querySelector('input');
const greetBtn = document.querySelector('#greet-btn');

greetBtn.onclick = () => {
    alert(`Hello, ${input.value}!`);
};



const darkBtn = document.querySelector('#dark-btn');

darkBtn.onclick = () => {
    document.body.classList.toggle('dark-mode');
};
