let count=0;
function rendercounter(){
 document.getElementById("counter").innerHTML=count;
}

function increment() {
  if (count < 10) {
    count++;

  }
 // document.getElementById("counter").innerHTML = count;
rendercounter()
}

function decrement(){
    if( count> 0){
      count--;
    }
    
   // document.getElementById("counter").innerHTML = count;
   rendercounter()
    
}
function reset(){
    count=0;
     // document.getElementById("counter").innerHTML = count;
     rendercounter()
}
