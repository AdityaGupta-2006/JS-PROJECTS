let inputSlider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue")
let passBox=document.getElementById("passBox");
let lowerCase=document.getElementById("lowercase");
let upperCase=document.getElementById("uppercase");
let symbols=document.getElementById("symbols");
let numbers=document.getElementById("numbers");
let genBtn= document.getElementById("genBtn");
let copyIcon = document.getElementById("copyIcon");


sliderValue.textContent=inputSlider.value;
inputSlider.addEventListener("input",()=>{
    sliderValue.textContent=inputSlider.value;
})

genBtn.addEventListener("click",()=>{
    passBox.value=generatePassword();
})

let upperChars="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let lowerChars="abcdefghijklmnopqrstuvwxyz"
let allNumbers="0123456789"
let allSymbols="!@#$%&^*~"


function generatePassword(){
    let genPassword="";
    let allChars="";

    allChars+=lowerCase.checked ? lowerChars : "";
    allChars+=upperCase.checked ? upperChars : "";
    allChars+=numbers.checked ? allNumbers : "";
    allChars+=symbols.checked ? allSymbols : "";

    if (allChars=="" || allChars.length==0){
        return genPassword
    }

    let i=1;
    while(i<=inputSlider.value){
        genPassword+=allChars.charAt(Math.floor(Math.random()*allChars.length));
        i++
    }
    return genPassword


}

copyIcon.addEventListener("click",()=>{
    if (passBox.value!=""){
    navigator.clipboard.writeText(passBox.value);
    copyIcon.innerText="check";
    copyIcon.title= "Password Copied"

    setTimeout(()=>{
        copyIcon.innerText="content_copy";
        copyIcon.title="";
    },3000)
    }
})
