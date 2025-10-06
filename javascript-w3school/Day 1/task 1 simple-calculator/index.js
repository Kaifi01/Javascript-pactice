

//let show=document.getElementById("show").value;
function calculation(){
    let text1=Number(document.getElementById("text1").value);
let text2=Number(document.getElementById("text2").value);
let opera=document.getElementById("opera").value;
let shoe1;
  if (opera=="+") {
     shoe1=text1+text2;
  }else if(opera=="-"){
      shoe1=text1-text2;
  }else if(opera=="*"){
     shoe1=text1*text2;
  }else if(opera=="/"){
    shoe1=text1/text2;
  }else if(opera=="%"){
    shoe1=text1%text2;
  }
  
  else{
    shoe1="please enter valid code"
  }
 
 document.getElementById("show").innerHTML=shoe1;
}