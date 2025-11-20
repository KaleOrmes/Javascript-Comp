function changeColor(squareId){
    var square = document.getElementById(squareId);
    var randomColor = getRandomColor();
    square.style.backgroundColor = randomColor;
}

function getRandomColor(){
    var letters = "0123456789ABCDEF";
    var color = "#";
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

var interval = setInterval(changeColor1, 100);
var grid = document.getElementsByClassName("grid-item");
var stop = document.getElementById("stop");
function changeColor1(){
    for(var i = 0; i < grid.length; i++){
        var color1 = getRandomColor();
        grid[i].style.backgroundColor = color1;
    }
}
var setSpeed = document.getElementById("setSpeed");
var speed = document.getElementById("speed");
setSpeed.addEventListener("click", function(){
    var changeSpeed = speed.value;
    clearInterval(interval);
    interval = setInterval(changeColor1, changeSpeed);
});
function endLoop(){
    clearInterval(interval);
}