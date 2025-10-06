
function agecal(){
    let input=Number(document.getElementById("input").value);
    if (12 > input) {
        document.getElementById("demo").innerHTML="child"
    } else if ( 18 > input) {
        document.getElementById("demo").innerHTML="Adolescence "
    }else if( 59  > input){
   document.getElementById("demo").innerHTML="Adult "
    }else{
         document.getElementById("demo").innerHTML=" senior Adult "
    }
    document.getElementById("input").value=""
}