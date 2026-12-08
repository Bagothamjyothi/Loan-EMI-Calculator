# Loan EMI Calculator

A responsive React + Vite sample app for estimating monthly loan EMI, total interest and total repayment.

## Features
- Inputs for loan amount, annual interest rate and tenure (years or months)
- Input validation with clear inline error messages
- EMI calculation using the standard reducing-balance formula
- Handles 0% interest
- Displays monthly EMI, total interest, total repayment and payment count
- Responsive layout and accessible labels

## Run locally
1. Install Node.js (18 or later).
2. Extract this project and open the project folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Production build
Run `npm run build`. The optimized site is generated in the `dist` folder.

## Calculation
For principal `P`, monthly interest rate `r` (annual rate / 12 / 100), and number of monthly payments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

For a 0% interest rate, EMI is `P / n`.

## Notes
This calculator provides an estimate only. It does not include processing fees, insurance, taxes or lender-specific rounding rules.
