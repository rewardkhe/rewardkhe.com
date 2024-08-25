import React, { useState } from 'react';

const ExpenseRow = () => {
  const [name, setName] = useState('');
  const [frequency, setFrequency] = useState(365);
  const [amount, setAmount] = useState('');
  const [displayFrequency, setDisplayFrequency] = useState('annually');
  const [calculatedAmount, setCalculatedAmount] = useState(0);

  const handleAmountChange = (e) => {
    const newAmount = e.target.value;
    setAmount(newAmount);
    calculateValue(newAmount, frequency, displayFrequency);
  };

  const handleFrequencyChange = (e) => {
    const newFrequency = parseInt(e.target.value, 10);
    setFrequency(newFrequency);
    calculateValue(amount, newFrequency, displayFrequency);
  };

  const handleDisplayFrequencyChange = (e) => {
    const newDisplayFrequency = e.target.value;
    setDisplayFrequency(newDisplayFrequency);
    calculateValue(amount, frequency, newDisplayFrequency);
  };

  const calculateValue = (amount, frequency, displayFrequency) => {
    let result;
    switch (displayFrequency) {
      case 'annually':
        result = (parseFloat(amount) / frequency) * 365;
        break;
      case 'monthly':
        result = (parseFloat(amount) / frequency) * 30;
        break;
      case 'weekly':
        result = (parseFloat(amount) / frequency) * 7;
        break;
      case 'fortnightly':
        result = (parseFloat(amount) / frequency) * 14;
        break;
      case '4-weekly':
        result = (parseFloat(amount) / frequency) * 28;
        break;
      case 'quarterly':
        result = (parseFloat(amount) / frequency) * 90;
        break;
      default:
        result = 0;
    }
    setCalculatedAmount(result.toFixed(2));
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
        type="number"
        value={amount}
        onChange={handleAmountChange}
        placeholder="Amount"
        style={{ flex: 1, marginRight: '10px' }}
      />

      <select
        value={displayFrequency}
        onChange={handleDisplayFrequencyChange}
        style={{ flex: 1, marginRight: '10px' }}
      >
        <option value="annually">Annually</option>
        <option value="monthly">Monthly</option>
        <option value="weekly">Weekly</option>
        <option value="fortnightly">Fortnightly</option>
        <option value="4-weekly">4 Weekly</option>
        <option value="quarterly">Quarterly</option>
      </select>
      <input
        type="text"
        value={calculatedAmount}
        readOnly
        placeholder="Calculated Amount"
        style={{ flex: 1 }}
      />
    </div>
  );
};

export const ExpenseCalculator = () => {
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
        Add Expense item
      </button>
    </div>
  );
};

export default ExpenseCalculator;
