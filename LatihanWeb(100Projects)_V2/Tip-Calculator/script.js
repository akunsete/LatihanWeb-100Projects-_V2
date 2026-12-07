const inputBill = document.querySelector(".billInput");
const inputTip = document.querySelector(".tipInput");

document.getElementById("calculateBtn").addEventListener("click", function(){    
    let formula = inputBill.value * (1 + (inputTip.value/100)); 
    console.log(formula)
    const numTotal = document.querySelector(".numTotal");
    numTotal.textContent = formula.toFixed(2)
});