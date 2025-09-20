import React, { useState, useEffect } from 'react';
import '../App.css';

function JourneyPage() {
  const [balance, setBalance] = useState(2360);
  const [transactions, setTransactions] = useState([]);
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your AI Financial Mentor. Log a transaction below to get started.", sender: 'ai' }
  ]);

  useEffect(() => {
    const initialBalance = 2360;
    const totalFromTransactions = transactions.reduce((sum, tx) => sum + tx.amount, 0);
    setBalance(initialBalance + totalFromTransactions);
  }, [transactions]);

  const getAiResponse = (transaction) => {
    if (transaction.type === 'credit') {
        return `Great job adding ₹${Math.abs(transaction.amount)}! Consistent income is key.`;
    }
    if (transaction.description.toLowerCase().includes('coffee')) {
        return "A small treat is nice! Remember, small expenses like this can add up over time.";
    }
    if (transaction.amount < -500) {
        return `That's a significant expense of ₹${Math.abs(transaction.amount)}. Make sure it aligns with your savings goals!`;
    }
    return "Got it. I've logged that transaction for you.";
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    const form = e.target;
    const description = form.description.value;
    const amount = parseFloat(form.amount.value);
    const type = amount >= 0 ? 'credit' : 'debit';
    
    const newTransaction = { 
        id: Date.now(), 
        description, 
        amount: type === 'credit' ? amount : -Math.abs(amount), 
        type, 
        date: new Date().toISOString().split('T')[0] 
    };

    const userMessage = { text: `Logged a ${type} of ₹${Math.abs(amount)} for "${description}".`, sender: 'user' };
    const aiResponse = { text: getAiResponse(newTransaction), sender: 'ai' };

    setTransactions([newTransaction, ...transactions]);
    setMessages([...messages, userMessage, aiResponse]);
    form.reset();
  };
    
  return (
    <div className="new-journey-container">
        <div className="new-header">
            <h1>Your Financial Mentor</h1>
            <p>An AI-powered guide to help you manage your finances.</p>
        </div>

        <div className="finance-grid">
            <div className="new-card balance-card">
                <h3>Current Balance</h3>
                <p>₹{balance.toLocaleString('en-IN')}</p>
            </div>
            <div className="new-card transactions-card">
                <h3>Log a New Transaction</h3>
                <form className="transaction-form" onSubmit={handleAddTransaction}>
                    <input name="description" type="text" placeholder="Description (e.g., Books)" required />
                    <input name="amount" type="number" step="any" placeholder="Amount (+ for income, - for expense)" required />
                    <button type="submit" className="new-btn-primary">Log Transaction</button>
                </form>
            </div>
        </div>

        <div className="new-card chat-container">
             <h3>Mentor Chat</h3>
             <div className="chat-box">
                {messages.map((msg, index) => (
                    <div key={index} className={`chat-message ${msg.sender}`}>
                        <p>{msg.text}</p>
                    </div>
                ))}
             </div>
        </div>
    </div>
  );
}

export default JourneyPage;