import React, { useState, useEffect } from 'react';

const ExpenseRow = ({ defaultName = '', defaultFrequency = 7, defaultAmount = '', defaultDisplayFrequency = 'weekly', onAmountChange }) => {
  const [name, setName] = useState(defaultName);
  const [frequency, setFrequency] = useState(defaultFrequency);
  const [amount, setAmount] = useState(defaultAmount);
  const [displayFrequency, setDisplayFrequency] = useState(defaultDisplayFrequency);
  const [calculatedAmount, setCalculatedAmount] = useState(0);

  useEffect(() => {
    calculateValue(defaultAmount, defaultFrequency, defaultDisplayFrequency);
  }, [defaultAmount, defaultFrequency, defaultDisplayFrequency]);

  const handleAmountChange = (e) => {
    const newAmount = e.target.value;
    setAmount(newAmount);
    calculateValue(newAmount, frequency, displayFrequency);
    onAmountChange(newAmount, frequency);
  };

  const handleFrequencyChange = (e) => {
    const newFrequency = parseInt(e.target.value, 10);
    setFrequency(newFrequency);
    calculateValue(amount, newFrequency, displayFrequency);
    onAmountChange(amount, newFrequency);
  };

  const handleDisplayFrequencyChange = (e) => {
    const newDisplayFrequency = e.target.value;
    setDisplayFrequency(newDisplayFrequency);
    calculateValue(amount, frequency, newDisplayFrequency);
  };

  const calculateValue = (amount, frequency, displayFrequency) => {
    let result = 0;
    if (!isNaN(parseFloat(amount)) && isFinite(frequency) && frequency > 0) {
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
        <option value="quarterly">Quarterly</option>
        <option value="monthly">Monthly</option>
        <option value="4-weekly">4 Weekly</option>
        <option value="fortnightly">Fortnightly</option>
        <option value="weekly">Weekly</option>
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
  const [rows, setRows] = useState([
    { name: 'Rent', frequency: 7, amount: '600', displayFrequency: 'annually' },
    { name: 'Car', frequency: 7, amount: '300', displayFrequency: 'annually' },
    { name: 'Food', frequency: 7, amount: '200', displayFrequency: 'annually' },
  ]);

  const [total, setTotal] = useState(0);
  const [totalFrequency, setTotalFrequency] = useState('365');
  const [totalDisplayFrequency, setTotalDisplayFrequency] = useState('annually');

  useEffect(() => {
    calculateTotal();
  }, [rows]);

  const calculateTotal = () => {
    const totalAmount = rows.reduce((acc, row) => {
      const annualAmount = (parseFloat(row.amount) / row.frequency) * 365;
      return acc + annualAmount;
    }, 0);
    setTotal(totalAmount.toFixed(2));
  };

  const handleAmountChange = (newAmount, newFrequency, index) => {
    const newRows = [...rows];
    newRows[index] = { ...newRows[index], amount: newAmount, frequency: newFrequency };
    setRows(newRows);
  };

  const addRow = () => {
    setRows([...rows, { name: '', frequency: 7, amount: '', displayFrequency: 'annually' }]);
  };

  const calculateTotalForFrequency = (frequency, totalAmount) => {
    let result = 0;
    if (frequency) {
      switch (frequency) {
        case '365': // Annually
          result = parseFloat(totalAmount);
          break;
        case '90': // Quarterly
          result = parseFloat(totalAmount) / 4;
          break;
        case '30': // Monthly
          result = parseFloat(totalAmount) / 12;
          break;
        case '28': // 4-Weekly
          result = parseFloat(totalAmount) / 13;
          break;
        case '14': // Fortnightly
          result = parseFloat(totalAmount) / 26;
          break;
        case '7': // Weekly
          result = parseFloat(totalAmount) / 52;
          break;
        default:
          result = 0;
      }
    }
    return isNaN(result) ? "0.00" : result.toFixed(2);
  };

  const totalCalculated = calculateTotalForFrequency(totalFrequency, total);

  return (
    <div>
      <h2>Expenses Calculator</h2>
      {rows.map((row, index) => (
        <ExpenseRow
          key={index}
          defaultName={row.name}
          defaultFrequency={row.frequency}
          defaultAmount={row.amount}
          defaultDisplayFrequency={row.displayFrequency}
          onAmountChange={(newAmount, newFrequency) => handleAmountChange(newAmount, newFrequency, index)}
        />
      ))}
      <button onClick={addRow} style={{ marginTop: '20px' }}>
        Add Expense item
      </button>
      {/* Total Row */}
      <div style={{ display: 'flex', marginTop: '20px', fontWeight: 'bold' }}>
        <div style={{ flex: 4, marginRight: '10px' }}></div>
        <select
          value={totalFrequency}
          onChange={(e) => setTotalFrequency(e.target.value)}
          style={{ flex: 1, marginRight: '10px' }}
        >
          <option value="365">Annually Total</option>
          <option value="90">Quarterly Total</option>
          <option value="30">Monthly Total</option>
          <option value="28">4 Weekly Total</option>
          <option value="14">Fortnightly Total</option>
          <option value="7">Weekly Total</option>
        </select>
        <input
          type="text"
          value={totalCalculated}
          readOnly
          style={{ flex: 1, marginRight: '10px' }}
        />
      </div>
    </div>
  );
};

export default ExpenseCalculator;
