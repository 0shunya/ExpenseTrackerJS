document.addEventListener("DOMContentLoaded", () => {
  const expenseForm = document.getElementById("expense-form");
  const expenseNameInput = document.getElementById("expense-name");
  const expenseAmountInput = document.getElementById("expense-amount");
  const expenseList = document.getElementById("expense-list");
  const totalAmountDisplay = document.getElementById("total-amount");

  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  let totalAmount = calculateTotal();



  expenseForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const ExpName = expenseNameInput.value.trim();
    const ExpAmount = parseFloat(expenseAmountInput.value.trim());
    // console.log(typeof ExpAmount);

    if(ExpName !== "" && !isNaN(ExpAmount) && ExpAmount > 0){
      const NewExpense = {
        id: Date.now(),
        name: ExpName,
        amount: ExpAmount
      }
      // alert('data passed')

      expenses.push(NewExpense)
      // alert('data pushed')

      expenseNameInput.value = "";
      expenseAmountInput.value = "";
      SaveExpToLocal()
      updateTotal()

      console.log(parseFloat(calculateTotal()));
    }
  })



  function calculateTotal(){
    return expenses.reduce((sum, expenseItem) => sum + expenseItem.amount, 0)    
  }
      

  function SaveExpToLocal(){
    localStorage.setItem("expenses", JSON.stringify(expenses));
    // alert('data saved in local')
  }

  function updateTotal() {
    totalAmount = calculateTotal();
    totalAmountDisplay.textContent = totalAmount.toFixed(2);
  }
  

  
});
