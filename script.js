const inputSlider =  document.querySelector("[data-lengthSlider]");
const lengthDisplay = document.querySelector("[data-lengthNumber]");
const passwordDisplay = document.querySelector("[data-pass-display]");
const copyMsg = document.querySelector("[data-copyMsg]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numbersCheck = document.querySelector("#numbers");
const symbolsCheck = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".generateButton");
const allCheckBox = document.querySelectorAll("input[type=checkbox]");
const symbols = '!@#$%^&*()<>?{}|~`/-+=';

let password = "";
let passwordLength = 5;
let checkCount = 0;

 function handleSlider(){
    inputSlider.value = passwordLength;
    lengthDisplay.innerText = passwordLength;
 }
 handleSlider();
 function setIndicator(color){
    indicator.style.backgroundColor = color;
     
 }
function getRndInteger(min,max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function generateRandomNumber(){
return getRndInteger(0,9);
}

function generateLowercase(){
    return String.fromCharCode(getRndInteger(97,123));
}

function generateUppercase(){
    return String.fromCharCode(getRndInteger(65,90));
}

function generateSymbol(){
    const rndnum = getRndInteger(0,symbols.length);
    return symbols.charAt(rndnum);
}

function calcStrength() {
    let hasUpper = uppercaseCheck.checked;
    let hasLower = lowercaseCheck.checked;
    let hasNumbers = numbersCheck.checked;
    let hasSymbols = symbolsCheck.checked;

    let strengthLevel = 0;

    if (hasUpper) strengthLevel++;
    if (hasLower) strengthLevel++;
    if (hasNumbers) strengthLevel++;
    if (hasSymbols) strengthLevel++;

    // Strength logic
    if (strengthLevel === 4 && passwordLength >= 12) {
        // Strong
        indicator.style.backgroundColor = "green";
        indicator.style.boxShadow = "0 0 10px green";
    } else if (strengthLevel >= 2 && passwordLength >= 8) {
        // Medium
        indicator.style.backgroundColor = "yellow";
        indicator.style.boxShadow = "0 0 10px yellow";
    } else {
        // Weak
        indicator.style.backgroundColor = "red";
        indicator.style.boxShadow = "0 0 10px red";
    }
}

// async function copyContent(){
//     try{
//         await navigator.clipboard.writeText(passwordDisplay.value);
//         copyMsg.innerText='copied';

//     }
//     catch(e){
//         copyMsg.innerText='failed';
//     }
//    copyMsg.classList.add("active");

//    setTimeout(()=>{
//     copyMsg.classList.remove("active");
//    },2000);

// }

async function copyContent() {
    try {
        await navigator.clipboard.writeText(passwordDisplay.value);
        copyMsg.innerText = 'Copied!';
        console.log('Password copied successfully'); // Debug log
    } catch (e) {
        console.log('Clipboard API failed, trying fallback:', e); // Debug log
        // Fallback for older browsers
        try {
            passwordDisplay.select();
            passwordDisplay.setSelectionRange(0, 99999); // For mobile devices
            document.execCommand('copy');
            copyMsg.innerText = 'Copied!';
        } catch (fallbackError) {
            console.log('Fallback copy failed:', fallbackError); // Debug log
            copyMsg.innerText = 'Copy failed';
        }
    }
    
    // Ensure the message is visible
    copyMsg.style.display = 'block';
    copyMsg.classList.add("active");
    
    setTimeout(() => {
        copyMsg.classList.remove("active");
        // Optional: hide after animation completes
        setTimeout(() => {
            if (!copyMsg.classList.contains("active")) {
                copyMsg.style.display = 'none';
            }
        }, 300); // Adjust based on your CSS transition duration
    }, 2000);
}

function handleCheckBoxChange(){
    checkCount=0;
    allCheckBox.forEach((checkbox)=>{
        if(checkbox.checked){
            checkCount++;
        }
    });

    if(passwordLength<checkCount){
        passwordLength=checkCount;  
        handleSlider();
    }
}

allCheckBox.forEach((checkbox)=>{
    checkbox.addEventListener('change',handleCheckBoxChange);
});

inputSlider.addEventListener('input',(e)=>{
    passwordLength = e.target.value;
    handleSlider();
});

copyMsg.addEventListener('click' , ()=>{
    if(passwordDisplay.value) copyContent(); 

});

// Get the copy button instead of just the message span
const copyBtn = document.querySelector("[data-copy]");

copyBtn.addEventListener('click', () => {
    if (passwordDisplay.value) copyContent();
});

function shufflePassword(password) {
    // Convert string to array
    let array = password.split("");

    // Fisher-Yates shuffle
    for (let i = array.length - 1; i > 0; i--) {
        // Get a random index
        const j = Math.floor(Math.random() * (i + 1));

        // Swap elements at positions i and j
        [array[i], array[j]] = [array[j], array[i]];
    }

    // Convert array back to string
    return array.join("");
}


generateBtn.addEventListener('click', ()=>{
    if(checkCount<=0) return;
    if(passwordLength<checkCount){
        passwordLength=checkCount;
        handleSlider(); 

    }

    password = '';

    if(uppercaseCheck.checked){
        password += generateUppercase();
    }
    if(lowercaseCheck.checked){
        password += generateLowercase();
    }
    if(numbersCheck.checked){
        password += generateRandomNumber();
    }
    if(symbolsCheck.checked){
        password += generateSymbol();
    }

    let funcArr = [] ;
    if(uppercaseCheck.checked){
        funcArr.push(generateUppercase);
    }
    if(lowercaseCheck.checked){
        funcArr.push(generateLowercase);
    }
    if(numbersCheck.checked){
        funcArr.push(generateRandomNumber);
    }
    if(symbolsCheck.checked){
        funcArr.push(generateSymbol);
    }

    // for(let i=0;i<funcArr.length;i++){
    //     password += funcArr[i];
    // }

    for(let i=0;i<passwordLength-funcArr.length;i++){
        let randIndex = getRndInteger(0,funcArr.length-1);
        password += funcArr[randIndex]();
    }

    password=shufflePassword(password);

    passwordDisplay.value = password;

    calcStrength();

});

