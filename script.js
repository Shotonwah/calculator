let display;
document.addEventListener("DOMContentLoaded", () => {
    display = document.querySelector(".display");
});

function appendToDisplay(input){
    const display = document.querySelector(".display");
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "error";
    }
    
}