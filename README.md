# Loan EMI Calculator

A small React component that shows the monthly EMI, total interest and total payment for a loan.

## Run

Needs Node.js 18 or later.

    npm install
    npm run dev     # start locally
    npm test        # run tests
    npm run build   # production build

## Formula

Reducing-balance EMI: `EMI = P × r × (1+r)^n / ((1+r)^n − 1)`, where `P` is the loan amount,
`r` the annual rate / 1200 and `n` the number of months. At 0% interest, `EMI = P / n`.

## Validation

| Input | Allowed |
| --- | --- |
| Loan amount | ₹1,000 to ₹10,00,00,000 (commas accepted) |
| Interest rate | 0 to 50% per year |
| Tenure | 1 to 30 years, or 1 to 360 months (whole numbers) |

## Structure

- `src/emi.js`: calculation and validation, no React
- `src/EmiCalculator.jsx`: the component
- `emi.test.js`: tests

Figures are estimates, rounded to the nearest rupee. They exclude fees and taxes.
