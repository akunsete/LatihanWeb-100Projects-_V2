const scorePlayer = document.getElementById("Score");
const scoreComputer = document.getElementById("ComputerScore");
const outputs = document.getElementById("Outputs");
let winOutput = document.createElement("h2");
let rock;
let paper;
let scissors;

let scorePlayers = 0
let scoreComputers = 0
scorePlayer.textContent = scorePlayers
scoreComputer.textContent = scoreComputers

let botChoose ;
let bot = {"Rock": 0,"Paper": 1,"Scissors" : 2};
let lengthBot = Object.keys(bot).length;

function randomNumber() {
    return Math.floor(Math.random() * 3);
};

document.getElementById("Rock").addEventListener('click', ()=> {
    outputs.innerHTML = ""
    botChoose = randomNumber();
    rock = 0;
    for(let i=0;i<lengthBot;i++) {
        if(rock === botChoose) {            
            winOutput.textContent = "You got tie from bot, oh no..😟"
            winOutput.style.marginBottom = '15px'
            outputs.appendChild(winOutput)            
            botChoose = null;
            return;
        } else if(rock < botChoose && botChoose === 1) {
            winOutput.textContent = "You win from loser bot😆"
            winOutput.style.marginBottom = '15px'
            outputs.appendChild(winOutput)
            scorePlayers += 1;
            scorePlayer.textContent = scorePlayers;
            botChoose = null;
            return;
        } else if(rock < botChoose && botChoose === 2) {                        
            winOutput.textContent = "You Lose from dumb bot🤕????"
            winOutput.style.marginBottom = '15px'
            outputs.appendChild(winOutput)            
            scoreComputers += 1;
            scoreComputer.textContent = scoreComputers;
            botChoose = null;
            return;
        }
    }
});

document.getElementById("Paper").addEventListener('click', ()=> {
    outputs.innerHTML = ""
    botChoose = randomNumber();
    paper = 1;
    for(let i=0;i<lengthBot;i++) {
        if(paper === botChoose) {            
            winOutput.textContent = "You got tie from bot, oh no..😟"
            winOutput.style.marginBottom = '15px'
            outputs.appendChild(winOutput)            
            botChoose = null;
            return;
        } else if(paper > botChoose && botChoose === 0) {
            winOutput.textContent = "You win from loser bot😆"
            winOutput.style.marginBottom = '15px'
            outputs.appendChild(winOutput)
            scorePlayers += 1;
            scorePlayer.textContent = scorePlayers;
            botChoose = null;
            return;
        } else if(paper < botChoose && botChoose === 2) {                        
            winOutput.textContent = "You Lose from dumb bot🤕????"
            winOutput.style.marginBottom = '15px'
            outputs.appendChild(winOutput)            
            scoreComputers += 1;
            scoreComputer.textContent = scoreComputers;
            botChoose = null;
            return;
        }
    }
});

document.getElementById("Scissors").addEventListener('click', ()=> {
    outputs.innerHTML = ""
    botChoose = randomNumber();
    scissors = 2;
    for(let i=0;i<lengthBot;i++) {
        if(scissors === botChoose) {            
            winOutput.textContent = "You got tie from bot, oh no..😟"
            winOutput.style.marginBottom = '15px'
            outputs.appendChild(winOutput)            
            botChoose = null;
            return;
        } else if(scissors > botChoose && botChoose === 1) {
            winOutput.textContent = "You win from loser bot😆"
            winOutput.style.marginBottom = '15px'
            outputs.appendChild(winOutput)
            scorePlayers += 1;
            scorePlayer.textContent = scorePlayers;
            botChoose = null;
            return;
        } else if(scissors > botChoose && botChoose === 0) {                        
            winOutput.textContent = "You Lose from dumb bot🤕????"
            winOutput.style.marginBottom = '15px'
            outputs.appendChild(winOutput)            
            scoreComputers += 1;
            scoreComputer.textContent = scoreComputers;
            botChoose = null;
            return;
        }
    }
});