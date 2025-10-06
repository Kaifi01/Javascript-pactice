let tasks=[];
function addTask(){
const input=document.getElementById("taskInput").value;
if (input ==="") return alert("Please enter a task!");
const task={
    id:Date.now(),
     input: input,
    complete :false
}
tasks.push(task);
document.getElementById("taskInput").value="";

displaytask()
}

function deletetask(id){
 tasks=tasks.filter(item=>item.id !==id );
 displaytask()
}


function displaytask(){
    const tasklist=document.getElementById("taskList");
    tasklist.innerHTML="";
    tasks.forEach(item=>{
        const li=document.createElement("li");
        li.innerHTML=`
        <span  >${item.input}  <button onclick=deletetask(${item.id})> Delete</button> </span>

        `
        tasklist.appendChild(li)
    })
}
console.log(tasks);
