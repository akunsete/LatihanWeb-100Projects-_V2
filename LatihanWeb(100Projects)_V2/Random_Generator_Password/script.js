const keyboardChars = [
  // Huruf Kecil (a-z)
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 
  'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
  
  // Huruf Besar (A-Z)
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
  
  // Angka (0-9)
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
  
  // Simbol (Standard QWERTY)
  '`', '~', '!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '_', 
  '-', '+', '=', '{', '[', '}', ']', '|', '\\', ':', ';', '"', '\'', 
  '<', ',', '>', '.', '?', '/'
];

let procces = "Proses.......";
let gabungProses = ""
let prosesRun = false;
const inputPassword = document.getElementById("inputPassword");
const iconCopy = document.getElementById("iconCopy");

const generatePasswordBtn = document.getElementById("GeneratePassword");
let statusBtnActive = false;
let characterCombine = "";

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve,ms));
}

async function generatePassword() {  
    prosesRun = true;            
    for(i=0;i < procces.length;i++)   {   
        if(gabungProses.length === procces.length) {            
            break
        }       
        gabungProses += procces.charAt(i);                     
        inputPassword.value = gabungProses        
        await delay(300)
    }    
    prosesRun = false 
    let randomNum = Math.floor(Math.random() * keyboardChars.length);        

    if(characterCombine.length === 8) {
        gabungProses = ""
        inputPassword.value = characterCombine        
        characterCombine = ""
        statusBtnActive = false;      
        generatePasswordBtn.disabled  = false; 
        generatePasswordBtn.style.backgroundColor = "black" 
    }else {
        let accesCharacter = keyboardChars[randomNum];
        characterCombine += accesCharacter;
        setTimeout(() => {
            generatePassword();        
        },100)
    }
}

generatePasswordBtn.addEventListener("click", () => {
    if(statusBtnActive === false) {
        generatePasswordBtn.disabled  = true;
        generatePasswordBtn.style.backgroundColor = "red"
        statusBtnActive = true;
        generatePassword()
    }
});

iconCopy.addEventListener('click', () => {
    if(prosesRun === false) {
        inputPassword.select();
        inputPassword.setSelectionRange(0,99999);   
        navigator.clipboard.writeText(inputPassword.value)
    }
})