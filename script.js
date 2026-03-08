let red = document.getElementById('red');
let green = document.getElementById('green');
let output = document.getElementById('result');
console.log(red)
console.log(green)

red.addEventListener('click', function (){
    if (red.style.backgroundColor === 'red') {
        red.style.backgroundColor = 'gray';
        output.innerHTML = "";
        console.log('красный');
    } else {
        red.style.backgroundColor = 'red';
        green.style.backgroundColor = 'gray';
        output.innerHTML = "нельзя идти";
        console.log('красный');
    }
});

green.addEventListener('click', function (){
    if (green.style.backgroundColor === 'green') {
        green.style.backgroundColor = 'gray';
        output.innerHTML = "";
        console.log('зеленый');
    } else {
        green.style.backgroundColor = 'green';
        red.style.backgroundColor = 'gray';
        output.innerHTML = "можно идти";
        console.log('зеленый');
    }
});