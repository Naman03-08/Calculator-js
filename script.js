let clear = document.querySelector('#clear-button');
let Delete = document.querySelector('#delete-button');
let percent = document.querySelector('#percent-button');
let one = document.querySelector('#one-button');
let two = document.querySelector('#two-button');
let three = document.querySelector('#three-button');
let four = document.querySelector('#four-button');
let five = document.querySelector('#five-button');
let six = document.querySelector('#six-button');
let seven = document.querySelector('#seven-button');
let eight = document.querySelector('#eight-button');
let nine = document.querySelector('#nine-button');
let zero = document.querySelector('#zero-button');
let parentheses = document.querySelector('#parentheses-button');
let divide = document.querySelector('#divide-button');
let multiply = document.querySelector('#multiply-button');
let subtract = document.querySelector('#subtract-button');
let add = document.querySelector('#add-button');
let equal = document.querySelector('#equal-button');
let decimal = document.querySelector('#decimal-button');
let display = document.querySelector('#display');       
one.addEventListener('click', () => {
    display.value += '1';
});
two.addEventListener('click', () => {
    display.value += '2';
});
three.addEventListener('click', () => {
    display.value += '3';
});
four.addEventListener('click', () => {
    display.value += '4';
});
five.addEventListener('click', () => {
    display.value += '5';
});
six.addEventListener('click', () => {
    display.value += '6';
});
seven.addEventListener('click', () => {
    display.value += '7';
});
eight.addEventListener('click', () => {
    display.value += '8';
});
nine.addEventListener('click', () => {
    display.value += '9';
});
zero.addEventListener('click', () => {
    display.value += '0';
});
Delete.addEventListener('click',() => {
    display.value =display.value.slice(0, -1);
});
clear.addEventListener('click',() => {
    display.value = '';
});
percent.addEventListener('click', () => {
    display.value += '%';
});         
parentheses.addEventListener('click', () => {
    display.value += '-()';
});
divide.addEventListener('click', () => {
    display.value += '/';
});
multiply.addEventListener('click', () => {
    display.value += '*';
});
subtract.addEventListener('click', () => {
    display.value += '-';
});
add.addEventListener('click', () => {
    display.value += '+';
});
decimal.addEventListener('click', () => {
    display.value += '.';
});
equal.addEventListener('click', () => {
  display.value = eval(display.value);
});