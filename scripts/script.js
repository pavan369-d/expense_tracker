
const expenseBtn = document.getElementById("expense-btn");
const expenseTitle = document.getElementById("description");
const expenseAmount = document.getElementById("amount");

const expenseList = document.getElementById("expense-list");
const totalAmountNumber = document.getElementById("total-amount-number");
const expenses = [];

if(localStorage.getItem("expenses")){
    const history = JSON.parse(localStorage.getItem("expenses"))||[];
    console.log(history)

    history.forEach(item=>{
        expenses.push(item);
        renderExpense(item);
    })

    calculateTotalAmount(expenses);


}

expenseBtn.addEventListener("click",updateExpense);

function updateExpense(e){
    e.preventDefault();
    const title = expenseTitle.value.trim();
    const amount = Number(expenseAmount.value);

    if(!title || amount<=0) return;

    const newExpense = {
        title,
        amount:Number(amount)
    };
    expenses.push(newExpense);
    localStorage.setItem("expenses",JSON.stringify(expenses));
    renderExpense(newExpense);
    calculateTotalAmount(expenses);
    expenseTitle.value = "";
    expenseAmount.value = "";
}

function renderExpense({title,amount}){
  const li = document.createElement("li");
  li.innerHTML = `${title} - $${amount}`;
  expenseList.appendChild(li);
}

function calculateTotalAmount(expenses){
    const totalAmount = expenses.reduce((sum,exp)=>sum+exp.amount,0);
    totalAmountNumber.innerHTML = `$${totalAmount}`;
}