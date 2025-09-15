import React from "react";
import "./TransactionList.css";

const TransactionList = (props) => {
  const { transactions, onDelete } = props;

  return (
    <div className="transaction-list">
      <h2 className="history-heading">History</h2>
      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan="5" className="no-history">
                No History
              </td>
            </tr>
          ) : (
            transactions.map((txn) => (
              <tr key={txn.id}>
                <td>{txn.type}</td>
                <td>₹{txn.amount}</td>
                <td>{txn.category}</td>
                <td>{txn.date}</td>
                <td>
                  <button
                    onClick={() => onDelete(txn.id)}
                    className="delete-btn"
                  >
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png"
                      alt="delete"
                      className="delete-icon"
                    />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionList;
