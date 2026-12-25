import { useState } from 'react';
import './App.css';

function App() {
  const [weight, setWeight] = useState('');
  const [waterIntake, setWaterIntake] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [error, setError] = useState('');

  // คำนวณตามสูตร: น้ำหนัก x 2.2 x 30 / 2
  const handleCalculate = (event) => {
    event.preventDefault();
    const numericWeight = Number(weight);

    if (!weight || Number.isNaN(numericWeight) || numericWeight <= 0) {
      setError('กรุณากรอกน้ำหนักที่มากกว่า 0 กิโลกรัม');
      setWaterIntake(null);
      return;
    }

    const result = (numericWeight * 2.2 * 30) / 2;
    // ป้องกันเศษทศนิยมคลาดเคลื่อนของ JavaScript (เช่น 1980.0000000000005)
    setWaterIntake(Number(result.toFixed(2)));
    setError('');
  };

  // สลับธีม สว่าง / มืด
  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className={`app-wrapper ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="calculator-card">
        <div className="top-bar">
          <span className="formula-badge">สูตร: น้ำหนัก × 2.2 × 30 / 2</span>
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
          >
            {isDarkMode ? '☀️ โหมดสว่าง' : '🌙 โหมดมืด'}
          </button>
        </div>

        <h1 className="title">ควรดื่มน้ำวันละเท่าไหร่ ?</h1>

        <div className="result-box">
          <span className="result-value">
            {waterIntake !== null ? waterIntake.toLocaleString() : 'X'} มล.
          </span>
        </div>

        <form className="calc-form" onSubmit={handleCalculate}>
          <label htmlFor="weight-input" className="input-label">
            น้ำหนักของคุณ (กิโลกรัม)
          </label>
          <input
            id="weight-input"
            type="number"
            step="any"
            min="0"
            className="weight-input"
            placeholder="น้ำหนักของคุณ (กิโลกรัม)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="calc-btn">
            คำนวณ
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;