let count=0;

let counterdisplay=document.getElementById("counter");
let incresebutton=document.getElementById("increaseBtn");
let Decreasebutton=document.getElementById("decreaseBtn");
let resetbutton=document.getElementById("resetBtn");


incresebutton.addEventListener("click",function (){

    count++;
    if (count > 10) {
         document.getElementById("counter").innerHTML.disabled=true;
    } else {
           document.getElementById("counter").innerHTML=count;
    }
    
} )
Decreasebutton.addEventListener("click",function (){
        count--;
    if (count < 0) {
           document.getElementById("counter").innerHTML.disabled=true;
    } else {
     document.getElementById("counter").innerHTML=count;
  
    }
   
})
resetbutton.addEventListener("click",function (){
    count=0;
 document.getElementById("counter").innerHTML=count;
})