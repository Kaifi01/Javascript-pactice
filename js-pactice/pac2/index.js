/*function squre(x){
    console.log(`squpe ${x} = ${x*x}`);
    
}

function higherorder(x,squre1){
  squre1(x)
}
higherorder(4,squre);
*/
const task1=(callback)=>{
    console.log("task1");
    callback();
}
const task2=(callback)=>{
    console.log("task2");
    callback();
    
}
const task3=(callback)=>{
    console.log("task3");
    callback();
    
}
const task4=(callback)=>{
    console.log("task 4");
    callback();
    
}
const task5=()=>{
    console.log("task 5");
    
}
task1(()=>{
    task2(()=>{
        task3(()=>{
            task4(()=>{
                task5();
            })
        })
    })
})