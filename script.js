// these are my first javascript code :D

const pi = 3.14159;
let radius;
let circumference;


document.getElementById(`subBtn`).onclick = function(){
    radius = document.getElementById(`Text`).value;
    radius = Number(radius);
    circumference = 2 * pi * radius;
    document.getElementById(`Head3`).textContent = circumference + ` cm`;

}


const decreaseBtn = document.getElementById(`decreaseBtn`);
const resetBtn = document.getElementById(`resetBtn`);
const increaseBtn = document.getElementById(`increaseBtn`);
const countLabel = document.getElementById(`countLabel`);

let count = 0;

increaseBtn.onclick = function(){
    count++;
    countLabel.textContent = count;
}

decreaseBtn.onclick = function(){
    count--;
    countLabel.textContent = count;
}

resetBtn.onclick = function(){
    count = 0;
    countLabel.textContent = count;
}

const myButton = document.getElementById(`myButton`);
const label1 = document.getElementById(`label1`);
const min = 1
const max = 8000

let randomNum;

myButton.onclick = function(){
    randomNum = Math.floor(Math.random() * max) + min;
    label1.textContent = randomNum; 
}
