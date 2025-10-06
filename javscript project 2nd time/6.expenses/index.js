let expensesz=[];
function addExpense(){
    
const dese=document.getElementById("desc").value.trim();
 const amount=document.getElementById("amount").value.trim();

 if ( dese ==="" || isNaN(amount) || amount< 0) {
    alert("Please enter valid details!");
    return;
 }
    const expense={
        id:Date.now(),
        dese,
        amount
    }
     expensesz.push(expense);
     document.getElementById("desc").value="";
     document.getElementById("amount").value="";
      renderlist()
}
//console.log(expensesz);
function renderlist(){
    const list=document.getElementById("list");
    list.innerHTML="";
    expensesz.forEach(item=>{
        const li=document.createElement("li");
        li.innerHTML=`
        ${item.dese}  -$${item.amount};
        <span class="delete" onclick="deleteExpense(${item.id})">❌</span>
        `
        list.appendChild(li)
    })
    updateall()
}
function deleteExpense(id){
    expensesz=expensesz.filter(item=>item.id!==id);
    renderlist()
}
function updateall(){
    const total=expensesz.reduce((sum,exp)=>sum+exp.amount,0);
     document.getElementById("total").innerText = total;
}