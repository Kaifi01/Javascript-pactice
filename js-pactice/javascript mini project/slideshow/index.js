const slideshow=document.querySelectorAll(".slideshow-element");
console.log(slideshow);
let countelements=1;
setInterval(() => {
    countelements++;
    let currentelement=document.querySelector(".current");
    currentelement.classList.remove("current");

    if( countelements > slideshow.length ){
    slideshow[0].classList.add("current");
    countelements=1;

    }else{
   currentelement.nextElementSibling.classList.add("current");
    }
   
},3000);