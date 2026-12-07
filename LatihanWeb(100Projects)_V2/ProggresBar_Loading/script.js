const loadingBar = document.getElementById("LoadingBar");
const numPercent = document.getElementById("NumPercent");

let proccesPercent = 0;

let timer = setInterval(() => {
    loadingBar.style.width = proccesPercent+"%";
    numPercent.innerHTML = proccesPercent;
    proccesPercent += 1;
    if(proccesPercent > 100) {
        clearInterval(timer)
    }
}, 25);