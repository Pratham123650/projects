const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', maximumFractionDigits: 0,
})
const percent = new Intl.NumberFormat('en-US', {
  style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1,
})

function FinancialBars({ title, rows, scale }) {
  return (
    <figure className="card financial-chart">
      <figcaption>
        <h3>{title}</h3>
        <p>Academic financial model · Annual USD</p>
      </figcaption>
      <ul className="financial-bars">
        {rows.map(({ label, amount }) => (
          <li key={label}>
            <div><span>{label}</span><strong>{dollars.format(amount)}</strong></div>
            <span className="financial-bar" aria-hidden="true">
              <span style={{ width: `${amount / scale * 100}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </figure>
  )
}

export default function FinancialModel({ model }) {
  const { customers, annualSubscription, expenses } = model
  const revenue = customers * annualSubscription
  const costs = expenses.reduce((total, expense) => total + expense.amount, 0)
  const profit = revenue - costs
  const results = [
    { label: 'Annual revenue', amount: revenue },
    { label: 'Annual operating expenses', amount: costs },
    { label: 'Annual operating profit', amount: profit },
  ]
  const metrics = [
    ...results.map(({ label, amount }) => ({ label, value: dollars.format(amount) })),
    { label: 'Operating profit margin', value: percent.format(profit / revenue), formula: 'Operating profit ÷ revenue' },
    { label: 'Return on operating costs', value: percent.format(profit / costs), formula: 'Operating profit ÷ operating expenses' },
  ]

  return (
    <div className="financial-model">
      <p>Academic financial model for {customers} departments at {dollars.format(annualSubscription)} per department per year.</p>
      <dl className="financial-metrics">
        {metrics.map(({ label, value, formula }) => (
          <div className="card financial-metric" key={label}>
            <dt>{label}</dt>
            <dd>
              <strong>{value}</strong>
              {formula && <span>{formula}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <div className="financial-charts">
        <FinancialBars title="Projected operating results" rows={results} scale={revenue} />
        <FinancialBars title="Projected operating expense breakdown" rows={expenses} scale={costs} />
      </div>
    </div>
  )
}
