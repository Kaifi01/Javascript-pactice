let expenses=[];
function addExpense(){
    let desc=document.getElementById("desc").value.trim();
    let amount=parseFloat(document.getElementById("amount").value);
    if (desc === "" || isNaN(amount) || amount <= 0) {
        alert("please enter valid detials")
        return;
    }
    const expense={
        id:Date.now(),
        desc,
        amount
    }
    expenses.push(expense);
    document.getElementById("desc").value="";
    document.getElementById("amount").value=""
renderexpenses()
}

function deleteExpense(id){
expenses=expenses.filter(item=> item.id!==id)
renderexpenses()
}
function renderexpenses(){
    const expensesList=document.getElementById("expenseList");
    expensesList.innerHTML="";
    expenses.forEach(item=>{
        const li=document.createElement("li");
        li.innerHTML=`
        ${item.desc} - ${item.amount}
         <button class="deleteBtn" onclick="deleteExpense(${item.id})">X</button>
        `;
        expensesList.appendChild(li)
    })
}
//console.log(expenses);
