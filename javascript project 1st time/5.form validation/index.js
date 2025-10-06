function validateForm() {
    let username=document.getElementById("username").value.trim();
    let email=document.getElementById("email").value.trim();
    let password=document.getElementById("password").value.trim();

    document.getElementById("userError").innerHTML="";
    document.getElementById("emailError").innerHTML="";
    document.getElementById("passError").innerHTML="";
    document.getElementById("successMsg").innerHTML="";
    let valid=true;
    if (username.length <3) {
         document.getElementById("userError").innerHTML="Username must be at least 3 characters";
         valid=false;
        
    } else if(!email.includes("@") || !email.includes(".")){
            document.getElementById("emailError").innerHTML="Enter a valid email"
            valid=false
    }else if( password.length <6){
        document.getElementById("passError").innerHTML="Password must be at least 6 characters" 
       valid=false;
    }
  if (valid){
     document.getElementById("successMsg").innerHTML="Form Submitted Successfully ✅"
  }

    }