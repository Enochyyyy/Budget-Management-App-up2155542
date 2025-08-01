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

// Set budget
setBudgetBtn.addEventListener('click', () => {
  const budgetValue = Number(budgetInput.value);
  if (budgetValue > 0) {
    totalBudget = budgetValue;
    updateDisplay();
    budgetInput.value = '';
  } else {
    alert('Please enter a valid budget amount.');
  }
});

// Add expense
addExpenseBtn.addEventListener('click', () => {
  const name = expenseNameInput.value.trim();
  const amount = Number(expenseAmountInput.value);

  if (name !== '' && amount > 0) {
    expenses.push({ name, amount });
    totalExpenses += amount;
    updateDisplay();
    displayExpenses();

    expenseNameInput.value = '';
    expenseAmountInput.value = '';
  } else {
    alert('Please enter a valid name and amount.');
  }
});

// Update all displays
function updateDisplay() {
  totalBudgetDisplay.textContent = totalBudget.toFixed(2);
  totalExpensesDisplay.textContent = totalExpenses.toFixed(2);
  const remaining = totalBudget - totalExpenses;
  remainingDisplay.textContent = remaining.toFixed(2);
}

// Show expenses
function displayExpenses() {
  expensesList.innerHTML = '';
  expenses.forEach((expense) => {
    const li = document.createElement('li');
    li.textContent = `${expense.name} - £${expense.amount.toFixed(2)}`;
    expensesList.appendChild(li);
  });
}
