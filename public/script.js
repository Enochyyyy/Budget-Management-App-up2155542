// script.js

// Get elements
const budgetInput = document.getElementById('budget');
const setBudgetBtn = document.getElementById('setBudgetBtn');
const expenseNameInput = document.getElementById('expense-name');
const expenseAmountInput = document.getElementById('expense-amount');
const addExpenseBtn = document.getElementById('addExpenseBtn');
const totalBudgetDisplay = document.getElementById('total-budget');
const totalExpensesDisplay = document.getElementById('total-expenses');
const remainingDisplay = document.getElementById('remaining');
const expensesList = document.getElementById('expenses');

// App state
let totalBudget = 0;
let totalExpenses = 0;
let expenses = [];

// === Load Data from Local Storage ===
window.addEventListener('load', () => {
  const savedBudget = localStorage.getItem('budget');
  const savedExpenses = localStorage.getItem('expenses');

  if (savedBudget) {
    totalBudget = parseFloat(savedBudget);
  }

  if (savedExpenses) {
    expenses = JSON.parse(savedExpenses);
    totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  }

  updateDisplay();
  displayExpenses();
});

// === Set Budget Button ===
setBudgetBtn.addEventListener('click', () => {
  const budgetValue = Number(budgetInput.value);
  if (budgetValue > 0) {
    totalBudget = budgetValue;
    localStorage.setItem('budget', totalBudget);
    updateDisplay();
    budgetInput.value = '';
  } else {
    alert('Please enter a valid budget amount.');
  }
});

// === Add Expense Button ===
addExpenseBtn.addEventListener('click', () => {
  const name = expenseNameInput.value.trim();
  const amount = Number(expenseAmountInput.value);

  if (name !== '' && amount > 0) {
    const newExpense = { name, amount };
    expenses.push(newExpense);
    totalExpenses += amount;

    // Save to local storage
    localStorage.setItem('expenses', JSON.stringify(expenses));

    updateDisplay();
    displayExpenses();

    expenseNameInput.value = '';
    expenseAmountInput.value = '';
  } else {
    alert('Please enter a valid name and amount.');
  }
});

// === Update Totals on Screen ===
function updateDisplay() {
  totalBudgetDisplay.textContent = totalBudget.toFixed(2);
  totalExpensesDisplay.textContent = totalExpenses.toFixed(2);
  remainingDisplay.textContent = (totalBudget - totalExpenses).toFixed(2);
}

// === Display Expense List with Delete Buttons ===
function displayExpenses() {
  expensesList.innerHTML = '';

  expenses.forEach((expense, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${expense.name} - £${expense.amount.toFixed(2)}
      <button class="delete-btn" onclick="deleteExpense(${index})">❌</button>
    `;
    expensesList.appendChild(li);
  });
}

// === Delete Expense by Index ===
function deleteExpense(index) {
  const removed = expenses.splice(index, 1)[0];
  totalExpenses -= removed.amount;

  // Update local storage
  localStorage.setItem('expenses', JSON.stringify(expenses));

  updateDisplay();
  displayExpenses();
}

// Reset App
document.getElementById("resetAppBtn").addEventListener("click", () => {
    const confirmReset = confirm("Are you sure you want to reset everything?");
    if (confirmReset) {
      localStorage.clear();
      location.reload(); // refresh the page
    }
  });
  
   
  

