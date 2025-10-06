let tasks=[];

function addTask(){
let input=document.getElementById("taskInput").value;

   const tesk={
    id:Date.now(),
    task:input,
     
   }
  tasks.push(tesk)
disply()
}


function deletetsk(id) {
      tasks = tasks.filter(item => item.id !== id);
      disply();
    }

function disply(){
    
      taskList.innerHTML = ""; 
    console.log(tasks);
    
      tasks.map((item)=>{
        const li=document.createElement("li");
         li.innerHTML=`
         <span> ${item.task} </span>
           <button onclick=deletetsk(${item.id})>  Del </button>
         `
         taskList.appendChild(li);
      })
    
}
