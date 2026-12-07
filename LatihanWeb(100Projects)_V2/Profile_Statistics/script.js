const numberParagphJob = document.getElementById("NumberJob");
const numberParagphWeb = document.getElementById("NumberWeb");
const numberParagphApps = document.getElementById("NumberApps");

const yearsExperience = 3;
const appps = 21;
const web = 68;

let changeYear_Experience = 0;
let changeApps = 0;
let changeWeb = 0;

let status1 = false;
let status2 = false;
let status3 = false;

updateNumber();

function updateNumber() {    
    numberParagphJob.innerText = changeYear_Experience;
    numberParagphWeb.innerText = changeWeb;
    numberParagphApps.innerText = changeApps;

    if(changeYear_Experience === yearsExperience)   {        
        status1 = true;
    } else {
        changeYear_Experience ++;
    } 

    if(changeApps === appps)   {        
        status2 = true;
    } else {
        changeApps ++;
    } 
    
    if(changeWeb === web)   {        
        status3 = true;
    } else {
        changeWeb ++;
    }   

    setTimeout(() => {
        if(status1 === false || status2 === false || status3 === false) {
            updateNumber();
        } else {
            return;
        }
    },25);
};