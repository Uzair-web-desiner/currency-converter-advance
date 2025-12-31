import React, { useState, useEffect } from 'react';
import CurrencyInput from './CurrencyInput';
import TrendChart from './TrendChart';
import { RATES } from '../data/mockRates';

const ConverterCard = () => {
    const [amount, setAmount] = useState(1);
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('EUR');
    const [exchangeRate, setExchangeRate] = useState(0.92);
    const [convertedAmount, setConvertedAmount] = useState(0);

    useEffect(() => {
        // Calculate Cross Rate
        const rateFrom = RATES[fromCurrency];
        const rateTo = RATES[toCurrency];
        const rate = rateTo / rateFrom;

        setExchangeRate(rate);
    }, [fromCurrency, toCurrency]);

    useEffect(() => {
        setConvertedAmount((amount * exchangeRate).toFixed(2));
    }, [amount, exchangeRate]);

    const handleSwap = () => {
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
    };

    return (
        <div style={{
            background: 'var(--color-bg-card)',
            padding: '2rem',
            borderRadius: '12px',
            border: '1px solid var(--color-primary)', // Gold border for Fintech look
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            width: '100%',
            maxWidth: '500px',
            position: 'relative'
        }}>
            {/* Golden Screw/Rivets decoration (Corners) */}
            {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map(pos => (
                <div key={pos} style={{
                    position: 'absolute',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--color-primary)',
                    top: pos.includes('top') ? '10px' : 'auto',
                    bottom: pos.includes('bottom') ? '10px' : 'auto',
                    left: pos.includes('left') ? '10px' : 'auto',
                    right: pos.includes('right') ? '10px' : 'auto',
                    boxShadow: 'inset 1px 1px 2px rgba(0,0,0,0.5)'
                }} />
            ))}

            <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h2 style={{
                    fontSize: '1.5rem',
                    margin: 0,
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    borderBottom: '2px solid var(--color-primary)',
                    display: 'inline-block',
                    paddingBottom: '0.5rem'
                }}>
                    Currency Converter
                </h2>
            </header>

            <CurrencyInput
                label="From"
                amount={amount}
                currency={fromCurrency}
                currencies={Object.keys(RATES)}
                onAmountChange={setAmount}
                onCurrencyChange={setFromCurrency}
            />

            <div style={{ textAlign: 'center', margin: '-1rem 0 0.5rem 0' }}>
                <button
                    onClick={handleSwap}
                    style={{
                        background: 'var(--color-bg)',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-primary)',
                        borderRadius: '50%',
                        width: '40px',
                        height: '40px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.2rem'
                    }}>
                    ⇅
                </button>
            </div>

            <CurrencyInput
                label="To"
                amount={convertedAmount}
                currency={toCurrency}
                currencies={Object.keys(RATES)}
                // Read only for "To" usually, but could allow reverse calc. keeping simple for now.
                onAmountChange={() => { }}
                onCurrencyChange={setToCurrency}
            />

            <div style={{
                marginTop: '2rem',
                padding: '1rem',
                background: 'rgba(17, 34, 64, 0.5)',
                borderTop: '1px solid var(--color-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                color: 'var(--color-primary)'
            }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Exchange Rate</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>
                    1 {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}
                </span>
            </div>

            <button style={{
                width: '100%',
                marginTop: '1.5rem',
                padding: '1rem',
                background: 'linear-gradient(135deg, #FFD700 0%, #C5A059 100%)',
                border: 'none',
                borderRadius: '4px',
                color: '#0a192f',
                fontWeight: 'bold',
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '1px'
            }}>
                Convert Now
            </button>

            <TrendChart fromCurrency={fromCurrency} toCurrency={toCurrency} />

        </div>
    );
};

export default ConverterCard;
