const inputAnswers = document.getElementById("EnterAnswer");
const textRandomNum1 = document.getElementById("RandomNum1");
const textRandomNum2 = document.getElementById("RandomNum2");
const scoreNum = document.getElementById("ScoreNum");
const submitBtn = document.getElementById("Submit");

let randomNum1
let randomNum2
let score = 0

function randomNum() {
    randomNum1 = Math.floor(Math.random()*100) + 1
    randomNum2 = Math.floor(Math.random()*50) + 1    
}

randomNum()

textRandomNum1.innerText = randomNum1
textRandomNum2.innerText = randomNum2

let calculation = randomNum1 * randomNum2

submitBtn.addEventListener('click', function() {
    let answer = Number(inputAnswers.value)    
    if(answer === calculation && inputAnswers.value) {
        inputAnswers.value = ""
        randomNum()
        textRandomNum1.innerText = randomNum1
        textRandomNum2.innerText = randomNum2            
        calculation = randomNum1 * randomNum2
        score += 1
        scoreNum.textContent = score
    } else if(inputAnswers.value) {
        inputAnswers.value = ""
        randomNum()
        textRandomNum1.innerText = randomNum1
        textRandomNum2.innerText = randomNum2            
        calculation = randomNum1 * randomNum2
        score -= 1
        scoreNum.textContent = score        
    } else {
        alert("BRO INPUT SOMETHING")
    }
})