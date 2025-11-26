const api = {
  list: () => fetch('http://localhost:5000/transactions').then(r => r.json()),
  create: (data) => fetch('http://localhost:5000/transaction', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(data)
  })
};

const txList = document.getElementById('txList');
const balance = document.getElementById('balance');
const income = document.getElementById('income');
const expense = document.getElementById('expense');

async function load(){
  const txs = await api.list();
  let inc = 0, exp = 0;
  txList.innerHTML = '';

  txs.forEach(t=>{
    if(t.type==='income') inc += t.amount;
    else exp += t.amount;

    const li = document.createElement('li');
    li.innerHTML = `<span>${t.category}</span>
                    <b>${t.type==='income'?'+':'-'}₹${t.amount}</b>`;
    txList.appendChild(li);
  });

  income.textContent = `Income: ₹${inc}`;
  expense.textContent = `Expense: ₹${exp}`;
  balance.textContent = `₹${inc-exp}`;
}

// ✅ FORM SUBMIT TO MONGODB
document.getElementById('quickForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const transaction = {
    type: document.getElementById("quickType").value,
    amount: Number(document.getElementById("quickAmt").value),
    category: document.getElementById("quickCat").value
  };

  await api.create(transaction);
  load(); // reload list after save
});

// Initial load
load();
