import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import '../Compound.css'


export function CompoundVisualiser() {
  const [data, setData] = useState([]);
  const [years, setYears] = useState(25);
  const [savings, setSavings] = useState(['10000', '20000', '30000', '40000', '50000']);
  const [returns, setReturns] = useState(['15', '15', '15', '15', '15']);



  const handleCalculate = () => {
    const calculatedData = [];
    for (let i = 0; i < years; i++) {
      const yearData = { year: i + 1 };
      savings.forEach((saving, index) => {
        const rate = parseFloat(returns[index]) / 100;
        const prevValue = i === 0 ? 0 : calculatedData[i - 1][`saving${index + 1}`];
        const newSaving = parseFloat(saving);
        yearData[`saving${index + 1}`] = (prevValue + newSaving) * (1 + rate);
      });
      calculatedData.push(yearData);
    }
    setData(calculatedData);
  }; ``

  return (
    <div className="compound-visualiser">
      <h2>Compound Interest Visualiser💸</h2>

      <label className="input-row">
        Number of Years:
        <input type="number" value={years} onChange={(e) => setYears(parseInt(e.target.value))} />
      </label>

      <br />

        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="input-row">

            <label>
              Annual Saving {index + 1}:
              <input
                type="text"
                value={`$${savings[index].toLocaleString()}`}
                onChange={(e) =>
                  setSavings((prevSavings) =>
                    prevSavings.map((s, i) => (i === index ? parseFloat(e.target.value.replace(/\D/g, '')) || '' : s))
                  )
                }
              />
            </label>
            <label>
              Annual Return {index + 1}:
              <input
                type="text"
                value={`${returns[index]}%`}
                onChange={(e) =>
                  setReturns((prevReturns) =>
                    prevReturns.map((r, i) =>
                      i === index ? parseFloat(e.target.value.replace(/[^\d.]/g, '')) || '' : r
                    )
                  )
                }
              />
            </label>

          </div>
        ))} 
      <br />
      <button onClick={handleCalculate}>Calculate</button>
      <br />

      <ResponsiveContainer width="100%" height={450}>
        <LineChart
          data={data}
          margin={{
            top: 50,
            right: 30,
            left: 100,
            bottom: 50,
          }}
        >
          <XAxis
            dataKey="year"
            // label={{ value: 'Year', position: 'insideBottom', offset: -10 }} 
            tickFormatter={(tick) => `Year ${tick}`}
          />
          <YAxis
            tickFormatter={(tick) => `$${tick.toLocaleString()}`}
          // label={{ value: 'Amount'}} 

          />
          <CartesianGrid strokeDasharray="3 3" />

          {/* <Tooltip
            formatter={(value, name) => [`$${value.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}`, `Saving ${name.slice(-1)}`]}
          /> */}

          <Tooltip 
              content={({ payload }) => {
                if (!payload || !payload.length) return null;

                // Sort the data in descending order based on the value
                const sortedPayload = [...payload].sort((a, b) => b.value - a.value);

                return (
                  <div className="custom-tooltip">
                    <p>{`Year: ${sortedPayload[0]?.payload.year}`}</p>
                    {sortedPayload.map((entry, index) => (
                      <p key={index} style={{ color: 'var(--chart-tooltip-series-text)' }}>
                        {`Saving ${entry.name.slice(-1)}: $${entry.value.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}`}
                      </p>
                    ))}
                  </div>
                );
              }}
            />


          <Legend />
          {Array.from({ length: 5 }).map((_, index) => (
            <Line
              type="basis"
              dataKey={`saving${index + 1}`}
              stroke="var(--chart-line)"
              key={index}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CompoundVisualiser;
