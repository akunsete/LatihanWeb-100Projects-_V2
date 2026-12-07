const ageOutput = document.getElementById("ageOutput");

function monthStringToNumPrev(month) {
    return new Date(Date.parse(month)).getMonth()+1
}

function monthStringToNumNow(month) {
    return new Date(Date.parse(month)).getMonth()+1
}

document.getElementById("CalculateBtn").addEventListener("click", function() {
    const InputData = document.getElementById("InputData").value;
    let datePrev = new Date(InputData);
    let yearPrev = datePrev.getFullYear();    
    let monthPrev = datePrev.getMonth();
    let dayPrev = datePrev.getDate();
    
    let dateNow = new Date();
    let monthNow = dateNow.getMonth();
    let yearNow = dateNow.getFullYear();    
    let currentYear = yearNow - yearPrev;
    let dayNow = dateNow.getDate();

    if(monthNow > monthPrev || monthNow === monthPrev) {
        if(dayNow >= dayPrev) {
            ageOutput.textContent = currentYear
            console.log("WORK")
            return            
        } else {
            ageOutput.textContent = currentYear - 1
            console.log("WORK2")
            return                  
        }
    }else if(monthNow < monthPrev) {
            ageOutput.textContent = currentYear - 1
            console.log("WORK2")
            return            
        }
});