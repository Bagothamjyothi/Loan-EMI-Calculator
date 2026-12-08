import { useMemo, useState } from 'react';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
});

function calculateEmi(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return principal * monthlyRate * factor / (factor - 1);
}

export default function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('10');
  const [tenure, setTenure] = useState('5');
  const [unit, setUnit] = useState('years');

  const errors = useMemo(() => {
    const result = {};
    const p = Number(amount), r = Number(rate), t = Number(tenure);
    if (amount.trim() === '' || !Number.isFinite(p) || p <= 0) result.amount = 'Enter a loan amount greater than ₹0.';
    if (rate.trim() === '' || !Number.isFinite(r) || r < 0 || r > 100) result.rate = 'Enter an annual rate from 0% to 100%.';
    if (tenure.trim() === '' || !Number.isFinite(t) || t <= 0) result.tenure = 'Enter a tenure greater than 0.';
    if (!result.tenure && unit === 'years' && t > 50) result.tenure = 'Tenure cannot exceed 50 years.';
    if (!result.tenure && unit === 'months' && t > 600) result.tenure = 'Tenure cannot exceed 600 months.';
    return result;
  }, [amount, rate, tenure, unit]);

  const results = useMemo(() => {
    if (Object.keys(errors).length) return null;
    const months = Math.round(Number(tenure) * (unit === 'years' ? 12 : 1));
    if (months < 1) return null;
    const principal = Number(amount);
    const emi = calculateEmi(principal, Number(rate), months);
    const totalPayment = emi * months;
    return { emi, totalInterest: totalPayment - principal, totalPayment, months };
  }, [amount, rate, tenure, unit, errors]);

  const update = (setter) => (event) => setter(event.target.value);

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand-mark">CS</div>
        <div><strong>Credit Samadhaan</strong><span>Simple tools for smarter borrowing</span></div>
      </header>

      <section className="intro">
        <p className="eyebrow">PLAN YOUR LOAN</p>
        <h1>Loan EMI Calculator</h1>
        <p>Estimate your monthly payment and understand the total cost of your loan.</p>
      </section>

      <section className="calculator" aria-label="Loan EMI calculator">
        <div className="form-panel">
          <h2>Loan details</h2>

          <div className="field">
            <label htmlFor="amount">Loan amount (₹)</label>
            <input id="amount" type="number" min="1" step="1000" value={amount}
              onChange={update(setAmount)} aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? 'amount-error' : undefined} />
            {errors.amount && <small id="amount-error" className="error">{errors.amount}</small>}
          </div>

          <div className="field">
            <label htmlFor="rate">Annual interest rate (%)</label>
            <input id="rate" type="number" min="0" max="100" step="0.1" value={rate}
              onChange={update(setRate)} aria-invalid={Boolean(errors.rate)}
              aria-describedby={errors.rate ? 'rate-error' : undefined} />
            {errors.rate && <small id="rate-error" className="error">{errors.rate}</small>}
          </div>

          <div className="field">
            <label htmlFor="tenure">Loan tenure</label>
            <div className="tenure-control">
              <input id="tenure" type="number" min="1" step="1" value={tenure}
                onChange={update(setTenure)} aria-invalid={Boolean(errors.tenure)}
                aria-describedby={errors.tenure ? 'tenure-error' : undefined} />
              <select value={unit} onChange={(e) => setUnit(e.target.value)} aria-label="Tenure unit">
                <option value="years">Years</option>
                <option value="months">Months</option>
              </select>
            </div>
            {errors.tenure && <small id="tenure-error" className="error">{errors.tenure}</small>}
          </div>

          <p className="hint">This is an estimate. Actual lender terms, fees and rounding may vary.</p>
        </div>

        <div className="result-panel" aria-live="polite">
          <p className="result-label">YOUR ESTIMATED MONTHLY EMI</p>
          {results ? (
            <>
              <div className="emi">{currency.format(results.emi)}</div>
              <div className="result-divider" />
              <div className="result-row"><span>Total interest</span><strong>{currency.format(results.totalInterest)}</strong></div>
              <div className="result-row"><span>Total repayment</span><strong>{currency.format(results.totalPayment)}</strong></div>
              <div className="result-row"><span>Number of payments</span><strong>{results.months}</strong></div>
              <div className="bar" aria-label="Principal and interest breakdown">
                <span style={{ width: `${(Number(amount) / results.totalPayment) * 100}%` }} />
              </div>
              <div className="legend"><span><i className="principal-dot" /> Principal</span><span><i className="interest-dot" /> Interest</span></div>
            </>
          ) : (
            <div className="empty-state">Enter valid loan details to see your EMI estimate.</div>
          )}
        </div>
      </section>
      <footer>Loan EMI Calculator · For educational and planning purposes only</footer>
    </main>
  );
}
