function table(){
let num=document.getElementById("demo").value;
for ( let i=1; i<=10; i++) {
      document.getElementById("demo1").innerHTML+=num+" ";
       document.getElementById("demo2").innerHTML+=i+" ";
       document.getElementById("demo3").innerHTML+=num*i+" ";
}
    
}