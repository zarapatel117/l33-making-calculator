let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function renderTransactions() {
  const list = document.getElementById("list");
  list.innerHTML = "";
  let balance = 0;

  transactions.forEach(t => {
    const li = document.createElement("li");
    li.textContent = `${t.desc} - ₹${t.amount}`;
    if (t.type === "income") {
      li.classList.add("income");
      balance += t.amount;
    } else {
      li.classList.add("expense");
      balance -= t.amount;
    }
    list.appendChild(li);
  });

  document.getElementById("balance").textContent = "Balance: ₹" + balance;
}

function addTransaction() {
  const desc = document.getElementById('desc').value;
  const amount = parseFloat(document.getElementById('amount').value);
  const type = document.getElementById('type').value;

  if (desc === "" || isNaN(amount)) {
    alert("Please enter description and amount!");
    return;
  }

  const newTransaction = { desc, amount, type };
  transactions.push(newTransaction);

  localStorage.setItem("transactions", JSON.stringify(transactions));

  renderTransactions();

  document.getElementById("desc").value = "";
  document.getElementById("amount").value = "";
}

renderTransactions();
