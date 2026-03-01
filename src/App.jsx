import { useState } from "react";
import "./App.css";

function App() {

  let [total, setTotal] = useState(50000);
  let [isEdit, setisEdit] = useState(false);
  let [saveIndex, setSaveIndex] = useState(null);

  let [money, setMoney] = useState({
    name: "",
    amount: 0,
    category: "",
  })

  let [records, setRecords] = useState([])



  // step 1
  let changeExpense = (e) => {
    let n = e.target.name;
    let v = e.target.value;

    setMoney({
      ...money,
      [n]: v,

    })
  }
  // 2nd step
  let handleSubmit = () => {
    if (!money.name || !money.amount || !money.category) return;
    let newRecords = [...records, money]
    setRecords(newRecords);
    setTotal(total - Number(money.amount));
    setMoney({
      name: "",
      amount: '',
      category: '',
    })

    let spent = money.amount;
    setTotal(total - amount);
  }

  let handleDelete = (index) => {
    let val = records[index]
    records.splice(index, 1);
    setRecords([...records]);
    setTotal(total + Number(val.amount))
  }

  let handleEdit = (index) => {
    let val = records[index]
    setMoney({
      name: val.name,
      amount: val.amount,
      category: val.category,
    })
    setisEdit(true)
    setSaveIndex(index)
  }

  let handleUpdate = () => {
    records[saveIndex] = money;
    setRecords([...records])
    setMoney({
      name: "",
      amount: "",
      category: ""
    })
    setisEdit(false)
    setSaveIndex(null)
  }


  return (
    <div className="app-container">
      <div className="expense-form">
        <h1>Total Amount: ${total}</h1>

        <label>Name</label>
        <input type="text" name="name" value={money.name} onChange={changeExpense} placeholder="Enter the Name of Spending." />

        <label>Category</label>

        <select name="category" value={money.category} onChange={changeExpense}>
          <option value="">Select category</option>
          <option value="food">Food</option>
          <option value="travel">Travel</option>
          <option value="shopping">Shopping</option>
        </select>

        <label>Expense</label>
        <input type="number" name="amount" value={money.amount} placeholder="Enter the Amount." onChange={changeExpense} />



        {!isEdit && <button onClick={handleSubmit}>Add Expense</button>}
        {isEdit && <button onClick={handleUpdate}>Update</button>}

        <h3>Expenses</h3>
        <div className="expenses-container">
          {
            records.map((v, i) => {
              return (
                <div className="expense-card" key={i}>
                  <p><strong>Expense:</strong> {v.name}</p>
                  <p><strong>Amount:</strong> ${v.amount}</p>
                  <p><strong>Category:</strong> {v.category || '—'}</p>
                  <button onClick={() => { handleDelete(i) }}>Delete</button>
                  <button onClick={() => handleEdit(i)}>Edit</button>
                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}

export default App;