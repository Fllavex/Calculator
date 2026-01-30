
let input = document.querySelector('.calculator-screen');
// console.dir(input);
// let btn = document.querySelectorAll('.calculator-keys button');
let operator = document.querySelectorAll(".operator")
let btn = document.querySelectorAll(".calculator-keys, button")
let number = document.querySelectorAll(".number");
let allclear = document.querySelector(".all-clear");
let resultBtn = document.querySelector(".equal-sign");
let action = "";
let first = 0;
let second = 0;
let isActionClicked = false;
input.value = 0;


function sum(a, b) {
    return a + b;
}

function remove(a, b) {
    return a - b;
}

function divide(a, b) {
    return a / b;
}

function multiply(a, b) {
    return a * b;
}


number.forEach(btn => {
    btn.onclick = function() {
        if (isActionClicked) {
            // first = +input.value;
            input.value = btn.value;
            isActionClicked = false;
            // action = "";
        } else {
            if (input.value == 0) {
                 input.value = btn.value;
            } else {
                input.value += btn.value;
            }
            // input.value += btn.value;
            
        }
    }
});


allclear.onclick = function (){
    input.value = "0";
    action = "";
    first = 0;
    second = 0;
    isActionClicked = false;
}


operator.forEach( op => {
    op.onclick = function (e) {
        isActionClicked = true;
        action = e.target.value;
        first = +input.value;
    }
});
    

function findResult() {
    // if (!first) {
    //     return;
    // };

    second = +input.value;

    if (action == "+"){
        input.value = sum(first, second); 
    } else if (action =="-"){
        input.value = remove(first, second);
    } else if (action == "*"){
        input.value = multiply(first, second);
    } else if (action == "/"){
        input.value = divide(first, second);
    }

    action = "";
}

resultBtn.onclick = findResult;


const body = document.querySelector('body');
const calculator = document.querySelector('.calculator');
function switchTheme() {
    body.classList.toggle('dark-theme');
    calculator.classList.toggle('dark-calculator');
}

const changeThemeButton = document.querySelector('.switch-theme-button');
changeThemeButton.onclick = switchTheme;


