import { Component } from 'react';
import './App.css';
import axios from "axios"
import AddTransaction from './components/AddTransaction';
import TransactionList from './components/TransactionList';
import TransactionChart from './components/TransactionChart';

class App extends Component {
  state = { transactions: [] ,filterType: "all"}

  componentDidMount() {
    axios.get("http://localhost:4000/transactions")
      .then((response) => {
        this.setState({ transactions: response.data })
      })
      .catch((error) => console.error("Error fetching transactions:", error));
  }

  handleAddTransaction = (txn) => {
    axios.post("http://localhost:4000/transactions", txn)
      .then((response) => {
        const newTxn = { ...txn, id: response.data.id }; // <-- backend ID
        this.setState({ transactions: [...this.state.transactions, newTxn] });
      })
      .catch((error) => {
        console.log("Error adding transaction: ", error);
      });
  };

  handleDeleteTransaction = (id) => {
    axios.delete(`http://localhost:4000/transactions/${id}`)
      .then(() => {
        this.setState({ transactions: this.state.transactions.filter((txn) => txn.id !== id) });
      })
      .catch((error) => {
        console.log("Error Deleting Transaction: ", error);
      });
  };

  render() {
    const {transactions,filterType}=this.state

    const totalIncome=transactions.filter(txn=>txn.type==="income").reduce((sum,txn)=>sum+Number(txn.amount),0);
    const totalExpenses=transactions.filter(txn=>txn.type==="expenses").reduce((sum,txn)=>sum+Number(txn.amount),0);
    const netBalance=totalIncome-totalExpenses
    const filteredTxn=transactions.filter((txn)=>filterType==="all"? true: txn.type===filterType)
    return (

      <div className='App'>
        <div className='header'>
            <div>
              <h1>Hi, User</h1>
              <p>Welcome back to your <span>Money Manager</span></p>
            </div>

        </div>
        <h1>Expense Tracker</h1>
      <div className="container5">
      <div className="container2">
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
            alt="balance"
            className="img"
          />
        </div>
        <div>
          <p>Your Balance</p>
          <span className={netBalance >= 0 ? "balance-positive" : "balance-negative"}>
              ₹{netBalance}
            </span>
        </div>
      </div>
      <div className="container3">
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
            alt="income"
            className="img"
          />
        </div>
        <div>
          <p>Your Income</p>
          <p data-testid="incomeAmount">₹{totalIncome}</p>
        </div>
      </div>
      <div className="container4">
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
            alt="expenses"
            className="img"
          />
        </div>
        <div>
          <p>Your Expenses</p>
          <p data-testid="expensesAmount">₹{totalExpenses}</p>
        </div>
      </div>
    </div>
        <div className='Transaction'>
          <AddTransaction onAdd={this.handleAddTransaction} />
          <TransactionChart transactions={transactions}/>
        </div>
        
        <div className="filter-buttons">
          <button
            className={`all ${this.state.filterType === "all" ? "active" : ""}`}
            onClick={() => this.setState({ filterType: "all" })}
          >
            All
          </button>
          <button
            className={`income ${this.state.filterType === "income" ? "active" : ""}`}
            onClick={() => this.setState({ filterType: "income" })}
          >
            Income
          </button>
          <button
            className={`expenses ${this.state.filterType === "expenses" ? "active" : ""}`}
            onClick={() => this.setState({ filterType: "expenses" })}
          >
            Expenses
          </button>
        </div>
        
        <TransactionList
          transactions={filteredTxn}
          onDelete={this.handleDeleteTransaction}
        />
      </div>
    )
  }
}

export default App;
