import React from 'react';

const CurrencyInput = ({
  label,
  amount,
  currency,
  onAmountChange,
  onCurrencyChange,
  currencies = ['USD', 'EUR', 'GBP', 'JPY', 'CAD']
}) => {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{
        display: 'block',
        fontSize: '0.8rem',
        color: 'var(--color-text-muted)',
        marginBottom: '0.5rem',
        textTransform: 'uppercase',
        letterSpacing: '1px'
      }}>
        {label}
      </label>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          {/* Currency Flag/Icon could go here */}
          <select
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value)}
            style={{
              width: '100%',
              fontWeight: 'bold',
              appearance: 'none', /* Custom arrow would need more CSS, keeping standard for now */
              cursor: 'pointer'
            }}
          >
            {currencies.map((curr) => (
              <option key={curr} value={curr}>
                {curr}
              </option>
            ))}
          </select>
        </div>
        <div style={{ flex: 2, display: 'flex', alignItems: 'center', gap: '5px' }}>
          <button
            onClick={() => onAmountChange(Math.max(0, Number(amount) - 1))}
            style={{
              padding: '0.5rem',
              background: 'var(--color-bg-card)', // Darker background
              border: '1px solid var(--color-primary)', // Gold border
              color: 'var(--color-primary)',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold',
              minWidth: '30px'
            }}
          >
            -
          </button>

          <input
            type="number"
            value={amount}
            onChange={(e) => onAmountChange(e.target.value)}
            style={{
              flex: 1,
              textAlign: 'center',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              width: '100%' // Ensure it takes available space
            }}
            placeholder="0.00"
          />

          <button
            onClick={() => onAmountChange(Number(amount) + 1)}
            style={{
              padding: '0.5rem',
              background: 'var(--color-bg-card)',
              border: '1px solid var(--color-primary)',
              color: 'var(--color-primary)',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold',
              minWidth: '30px'
            }}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default CurrencyInput;
