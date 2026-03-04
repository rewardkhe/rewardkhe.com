import { useEffect, useMemo, useState } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import '../ExpenseCalculator.css';

const STORAGE_KEY_ROWS = 'expense-calculator-rows';
const STORAGE_KEY_TOTAL_FREQUENCY = 'expense-calculator-total-frequency';

const DEFAULT_ROWS = [
  { name: 'Rent', frequency: 7, amount: '600', displayFrequency: 'annually' },
  { name: 'Car', frequency: 7, amount: '300', displayFrequency: 'annually' },
  { name: 'Food', frequency: 7, amount: '200', displayFrequency: 'annually' },
];

const TOTAL_FREQUENCIES = new Set(['365', '90', '30', '28', '14', '7', '1']);
const DISPLAY_FREQUENCIES = new Set(['annually', 'quarterly', 'monthly', '4-weekly', 'fortnightly', 'weekly', 'daily']);
const PIE_COLORS = ['#2563eb', '#16a34a', '#f97316', '#dc2626', '#7c3aed', '#0891b2', '#ca8a04', '#db2777'];
const RADIAN = Math.PI / 180;

function sanitizeRows(rows) {
  if (!Array.isArray(rows)) return DEFAULT_ROWS;

  const sanitized = rows
    .filter((row) => row && typeof row === 'object')
    .map((row) => ({
      name: typeof row.name === 'string' ? row.name : '',
      frequency: Number.isFinite(Number(row.frequency)) ? Number(row.frequency) : 7,
      amount: row.amount !== undefined && row.amount !== null ? String(row.amount) : '',
      displayFrequency: DISPLAY_FREQUENCIES.has(row.displayFrequency) ? row.displayFrequency : 'annually',
    }));

  return sanitized.length ? sanitized : DEFAULT_ROWS;
}

function annualizedAmount(amount, frequency) {
  const parsedAmount = parseFloat(amount);
  const parsedFrequency = Number(frequency);
  if (Number.isNaN(parsedAmount) || !Number.isFinite(parsedFrequency) || parsedFrequency <= 0) return 0;
  return (parsedAmount / parsedFrequency) * 365;
}

function normalizeForFrequency(annualAmount, frequency) {
  switch (frequency) {
    case '365': return annualAmount;
    case '90': return annualAmount / 4;
    case '30': return annualAmount / 12;
    case '28': return annualAmount / 13;
    case '14': return annualAmount / 26;
    case '7': return annualAmount / 52;
    case '1': return annualAmount / 365;
    default: return 0;
  }
}

function calculateDisplayAmount(amount, frequency, displayFrequency) {
  const annual = annualizedAmount(amount, frequency);
  const mappedFrequency = {
    annually: '365',
    quarterly: '90',
    monthly: '30',
    '4-weekly': '28',
    fortnightly: '14',
    weekly: '7',
    daily: '1',
  }[displayFrequency] || '365';

  return normalizeForFrequency(annual, mappedFrequency).toFixed(2);
}

function renderOutsidePercentLabel({ cx, cy, midAngle, outerRadius, percent, fill, name }) {
  if (!percent || percent <= 0) return null;

  const labelRadius = outerRadius + 18;
  const rawX = cx + labelRadius * Math.cos(-midAngle * RADIAN);
  const rawY = cy + labelRadius * Math.sin(-midAngle * RADIAN);

  const padding = 22;
  const minX = padding;
  const maxX = (cx * 2) - padding;
  const minY = padding;
  const maxY = (cy * 2) - padding;

  const x = Math.max(minX, Math.min(rawX, maxX));
  const y = Math.max(minY, Math.min(rawY, maxY));

  return (
    <text
      x={x}
      y={y}
      fill={fill || 'currentColor'}
      textAnchor="middle"
      dominantBaseline="central"
      fontSize="12"
      fontWeight="700"
    >
      <tspan x={x} dy="-0.4em">{`${(percent * 100).toFixed(1)}%`}</tspan>
      <tspan x={x} dy="1.2em">{name}</tspan>
    </text>
  );
}

const ExpenseRow = ({ row, onRowChange, onRemove }) => {
  const calculatedAmount = useMemo(
    () => calculateDisplayAmount(row.amount, row.frequency, row.displayFrequency),
    [row.amount, row.frequency, row.displayFrequency],
  );

  return (
    <div className="expense-row-grid">
      <button
        type="button"
        onClick={onRemove}
        aria-label="Remove expense item"
        title="Remove expense item"
        className="expense-remove-btn"
      >
        <span />
      </button>
      <input
        type="text"
        value={row.name}
        onChange={(e) => onRowChange({ ...row, name: e.target.value })}
        placeholder="Expense Name"
        className="expense-cell-control expense-name-input"
      />
      <select
        value={row.frequency}
        onChange={(e) => onRowChange({ ...row, frequency: parseInt(e.target.value, 10) })}
        className="expense-cell-control"
      >
        <option value="365">Annually</option>
        <option value="90">Quarterly</option>
        <option value="30">Monthly</option>
        <option value="28">4 Weekly</option>
        <option value="14">Fortnightly</option>
        <option value="7">Weekly</option>
        <option value="1">Daily</option>
      </select>
      <input
        type="number"
        value={row.amount}
        onChange={(e) => onRowChange({ ...row, amount: e.target.value })}
        placeholder="Amount"
        className="expense-cell-control"
      />
      <select
        value={row.displayFrequency}
        onChange={(e) => onRowChange({ ...row, displayFrequency: e.target.value })}
        className="expense-cell-control"
      >
        <option value="annually">Annually</option>
        <option value="quarterly">Quarterly</option>
        <option value="monthly">Monthly</option>
        <option value="4-weekly">4 Weekly</option>
        <option value="fortnightly">Fortnightly</option>
        <option value="weekly">Weekly</option>
        <option value="daily">Daily</option>
      </select>
      <input
        type="text"
        value={calculatedAmount}
        readOnly
        placeholder="Calculated Amount"
        className="expense-cell-control"
      />
    </div>
  );
};

export const ExpenseCalculator = () => {
  const [rows, setRows] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY_ROWS);
    if (!saved) return DEFAULT_ROWS;

    try {
      return sanitizeRows(JSON.parse(saved));
    } catch {
      return DEFAULT_ROWS;
    }
  });

  const [totalFrequency, setTotalFrequency] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY_TOTAL_FREQUENCY);
    return TOTAL_FREQUENCIES.has(saved) ? saved : '365';
  });
  const [salary, setSalary] = useState(() => localStorage.getItem('expense-calculator-salary') || '');
  const [showMixInfo, setShowMixInfo] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_ROWS, JSON.stringify(rows));
  }, [rows]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_TOTAL_FREQUENCY, totalFrequency);
  }, [totalFrequency]);

  useEffect(() => {
    localStorage.setItem('expense-calculator-salary', salary);
  }, [salary]);

  const annualTotal = useMemo(
    () => rows.reduce((acc, row) => acc + annualizedAmount(row.amount, row.frequency), 0),
    [rows],
  );

  const totalCalculated = useMemo(
    () => normalizeForFrequency(annualTotal, totalFrequency).toFixed(2),
    [annualTotal, totalFrequency],
  );

  const pieData = useMemo(() => {
    const baseExpenses = rows
      .map((row, index) => ({
        name: row.name.trim() || `Item ${index + 1}`,
        value: annualizedAmount(row.amount, row.frequency),
      }))
      .filter((row) => row.value > 0);

    const salaryValue = parseFloat(salary);
    if (Number.isNaN(salaryValue) || salaryValue <= 0) return baseExpenses;

    const expensesTotal = baseExpenses.reduce((sum, row) => sum + row.value, 0);
    const data = [...baseExpenses];

    if (salaryValue > expensesTotal) {
      data.push({ name: 'Savings', value: salaryValue - expensesTotal });
    } else if (expensesTotal > salaryValue) {
      data.push({ name: 'Overspend', value: expensesTotal - salaryValue });
    }

    return data;
  }, [rows, salary]);

  const updateRow = (index, nextRow) => {
    setRows((prevRows) => prevRows.map((row, i) => (i === index ? nextRow : row)));
  };

  const addRow = () => {
    setRows((prevRows) => [
      ...prevRows,
      { name: '', frequency: 7, amount: '', displayFrequency: 'annually' },
    ]);
  };

  const removeRow = (index) => {
    setRows((prevRows) => {
      if (prevRows.length === 1) return prevRows;
      return prevRows.filter((_, i) => i !== index);
    });
  };

  return (
    <div className="expense-calc">
      <h2>Expenses Calculator</h2>
      <div className="expense-layout">
        <div className="expense-left-pane">
          <div className="expense-table-wrap">
            <div className="expense-row-grid expense-header-row">
              <div></div>
              <div className="expense-header-cell">Expense Item</div>
              <div className="expense-header-cell">Frequency</div>
              <div className="expense-header-cell">Amount</div>
              <div className="expense-header-cell">Display As</div>
              <div className="expense-header-cell">Calculated</div>
            </div>
            {rows.map((row, index) => (
              <ExpenseRow
                key={index}
                row={row}
                onRowChange={(nextRow) => updateRow(index, nextRow)}
                onRemove={() => removeRow(index)}
              />
            ))}
          </div>
          <button onClick={addRow} className="expense-add-btn">
            Add Expense item
          </button>
          <div className="expense-total-row">
            <select
              value={totalFrequency}
              onChange={(e) => setTotalFrequency(e.target.value)}
              className="expense-cell-control expense-total-control"
            >
              <option value="365">Annually Total</option>
              <option value="90">Quarterly Total</option>
              <option value="30">Monthly Total</option>
              <option value="28">4 Weekly Total</option>
              <option value="14">Fortnightly Total</option>
              <option value="7">Weekly Total</option>
              <option value="1">Daily Total</option>
            </select>
            <input
              type="text"
              value={totalCalculated}
              readOnly
              className="expense-cell-control expense-total-control"
            />
          </div>
        </div>
        <aside className="expense-right-pane">
          <div className="expense-mix-header">
            <h3>Expense Mix</h3>
            <button
              type="button"
              className="expense-info-btn"
              aria-label="How savings and overspend are calculated"
              aria-expanded={showMixInfo}
              onClick={() => setShowMixInfo((prev) => !prev)}
            >
              i
            </button>
          </div>
          {showMixInfo && (
            <div className="expense-mix-info">
              <p><strong>Savings</strong>: shown when salary is greater than total annual expenses.</p>
              <p><strong>Overspend</strong>: shown when annual expenses are greater than salary.</p>
            </div>
          )}
          <div className="expense-salary-row">
            <label htmlFor="expense-salary-input">Salary (Annually)</label>
            <input
              id="expense-salary-input"
              type="number"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              placeholder="Enter annual salary"
              className="expense-cell-control expense-salary-input"
            />
          </div>
          <div className="expense-pie-wrap">
            {pieData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius="72%"
                    label={renderOutsidePercentLabel}
                    labelLine={false}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => Number(value).toLocaleString(undefined, { maximumFractionDigits: 2 })} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="expense-pie-empty">Add non-zero values to render the chart.</div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ExpenseCalculator;
