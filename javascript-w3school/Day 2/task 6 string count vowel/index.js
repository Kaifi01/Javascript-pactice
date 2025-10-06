let name="Kaifi AliMallick";
function vowl(name){
let count=0;
let vowel="AEIOUaeiou";
   for (let i=0; i <name.length; i ++ ) {
    if ( vowel.includes(name[i])) {
        count++
    }
    
   }
    return count;
    
    
}

console.log(vowl(name));

