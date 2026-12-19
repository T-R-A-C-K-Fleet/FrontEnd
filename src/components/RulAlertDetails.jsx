export default function RulAlertDetails({ alert }) {
  if (!alert) return null;
  return <div className={'rul-alert-details ' + (alert.status === 'failed' ? 'critical' : 'warning')}>
    <strong>{alert.title}</strong>
    <p>{alert.explanation}</p>
    {alert.fitted != null && <p>Fitted health index · {alert.fitted}%</p>}
    {alert.details.map(detail => <div className="rul-signal-detail" key={detail.label}>
      <b>Lowest current score · {detail.label}</b>
      <span>{detail.reading} · {Math.round(detail.score * 100)}% health</span>
      <small>{detail.rule}</small>
    </div>)}
  </div>;
}
