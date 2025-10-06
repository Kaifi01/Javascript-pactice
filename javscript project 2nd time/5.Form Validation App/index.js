const form=document.getElementById("myForm");
form.addEventListener("submit",function(e){
    e.preventDefault();
    let username=document.getElementById("username").value.trim();
    let email=document.getElementById("email").value.trim();
    let password=document.getElementById("password").value.trim();

let usererror=document.getElementById("userError");
let emailError=document.getElementById("emailError");
let passError=document.getElementById("passError");

usererror.innerHTML="";
emailError.innerHTML="";
passError.innerHTML="";
  let value=true;
  if( username < 3){
    usererror.innerHTML="Username must be at least 3 characters!";
    value=false;
  }
   if(!email.includes("@")|| !email.includes(".")){
    emailError.innerHTML="Please enter a valid email!";
    value=false;
   }
   if( password  < 6){
    passError.innerHTML="Password must be at least 6 characters!";
    value=false
   }

   if (value) {
    alert("Form Submitted Successfully ✅");
    form.reset();
   }
})