let display=document.getElementById("display");
//console.log(value);

function append(value){
     display.value+=value
}
function clearDisplay(){
    display.value="";
}
function backspace(value){
    display.value=display.value.slice(0,-1)
}




function calculate(){
    display.value=eval(display.value)
}