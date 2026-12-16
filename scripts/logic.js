let uname = prompt("What is your Name ??")
alert("Welcome " + uname)

const button = document.createElement('button');
button.innerHTML = "Show Time....";
button.style.position = "fixed";
button.style.backgroundColor="cyan";
button.style.padding="5px";
button.style.bottom = "100px";
button.style.right = "100px";
button.style.zIndex = "9999";

document.body.appendChild(button);
let i=0;
let min;
let hr;
let sec;
function timer(){
    i++;
    hr=Math.floor(i/3600);
    min=Math.floor((i % 3600)/60);
    sec=i%60;
    button.innerHTML=hr + ':' + min + ':'+ sec;
    
}
setInterval(timer,1000);
