function calc(){
let num=document.getElementById("num").value;
if (num %2==0) {
    document.getElementById("demo").innerHTML="Even number"
} else {
     document.getElementById("demo").innerHTML="odd number"
}
}