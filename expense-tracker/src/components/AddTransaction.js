import React,{Component} from "react";

import "./AddTransaction.css"

class AddTransaction extends Component{
    state={type:"income",amount:"",category: "",date: ""};

    handleChange=(e)=>{
        this.setState({[e.target.name]: e.target.value})
    }
    handleSubmit=(e)=>{
        e.preventDefault();

        this.props.onAdd(this.state)

        this.setState({type: "income",amount: "",category: "",date: ""})
    }

    render(){
        return(
            <form onSubmit={this.handleSubmit} className="add-transaction-form">
                <h2 className="form-heading">Add Transaction</h2>
                <select name="type" value={this.state.type} onChange={this.handleChange}>
                        <option value="income">Income</option>
                        <option value="expenses">Expenses</option>
                </select>
                <input type="number" name="amount" value={this.state.amount} placeholder="Amount" onChange={this.handleChange} required/>
                <input type="text" name="category" value={this.state.category} placeholder="Category" onChange={this.handleChange} required/>
                <input type="date" name="date" value={this.state.date} onChange={this.handleChange} required/>
                <button type="submit">Add</button>

            </form>
        )
    }
}
export default AddTransaction