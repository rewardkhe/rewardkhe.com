// export function ExpenseCalculator(){
//   return (
//     <>
//       <h3>Welcome to Expenses Calculator</h3>
//       <hr></hr>
//     </>
//   );
// }

import React, { useState } from 'react';

const ExpenseRow = () => {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState(365);
  const [calculatedAmount, setCalculatedAmount] = useState(0);

  const handleAmountChange = (e) => {
    setAmount(e.target.value);
    calculateValue(e.target.value, frequency);
  };

  const handleFrequencyChange = (e) => {
    setFrequency(parseInt(e.target.value, 10)); // Ensure frequency is a number
    calculateValue(amount, parseInt(e.target.value, 10));
  };

  const calculateValue = (amount, frequency) => {
    const annualAmount = (parseFloat(amount) / frequency) * 365;
    setCalculatedAmount(annualAmount.toFixed(2));
  };

  return (
    <div style={{ display: 'flex', marginBottom: '10px' }}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Expense Name"
        style={{ flex: 2, marginRight: '10px' }}
      />
      <input
        type="number"
        value={amount}
        onChange={handleAmountChange}
        placeholder="Amount"
        style={{ flex: 1, marginRight: '10px' }}
      />
      <select
        value={frequency}
        onChange={handleFrequencyChange}
        style={{ flex: 1, marginRight: '10px' }}
      >
        <option value="365">Annually</option>
        <option value="90">Quarterly</option>
        <option value="30">Monthly</option>
        <option value="28">4 Weekly</option>
        <option value="14">Fortnightly</option>
        <option value="7">Weekly</option>
      </select>
      <input
        type="text"
        value={calculatedAmount}
        readOnly
        placeholder="Annual Amount"
        style={{ flex: 1 }}
      />
    </div>
  );
};

const ExpenseCalculator = () => {
  const [rows, setRows] = useState([0]);

  const addRow = () => {
    setRows([...rows, rows.length]);
  };

  return (
    <div>
      <h2>Expenses Calculator</h2>
      {rows.map((row, index) => (
        <ExpenseRow key={index} />
      ))}
      <button onClick={addRow} style={{ marginTop: '20px' }}>
        Add Expense
      </button>
    </div>
  );
};

export default ExpenseCalculator;
