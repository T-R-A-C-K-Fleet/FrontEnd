const signals = {
  coolant: { label: 'Coolant temperature', value: 'coolant', unit: '°C', rule: 'The coolant score falls as temperature rises toward 110 °C.' },
  voltage: { label: 'Module voltage', value: 'voltage', unit: 'V', rule: 'The voltage score falls as voltage drops toward 12.5 V.' },
  airflow: { label: 'Airflow', value: 'maf', unit: 'g/s', rule: 'The airflow score falls when MAF per engine load drops from its learned baseline.' },
};

export function getRulAlert(frame) {
  const rul = frame?.rul;
  if (!rul || !['failed', 'degrading'].includes(rul.status)) return null;
  const scores = Object.entries(rul.scores || {}).filter(([key, value]) => signals[key] && Number.isFinite(value));
  const lowest = scores.length ? Math.min(...scores.map(([, value]) => value)) : null;
  const keys = rul.limiting_signals?.filter(key => signals[key]) ||
    scores.filter(([, value]) => value === lowest).map(([key]) => key);
  const details = keys.map(key => {
    const signal = signals[key];
    const value = frame[signal.value];
    return {
      label: signal.label, score: rul.scores[key],
      reading: Number.isFinite(value) ? value + ' ' + signal.unit : 'Reading unavailable',
      rule: signal.rule,
    };
  });
  const failed = rul.status === 'failed';
  return {
    vehicle: frame.vehicle_id, time: frame.time, status: rul.status, details,
    title: failed ? 'RUL health threshold reached' : 'RUL health is declining',
    explanation: failed
      ? 'The rolling fitted health index reached 2% or less.'
      : 'The rolling health trend is declining and the estimator reports a finite remaining life.',
    fitted: Number.isFinite(rul.fitted_health_index) ? Math.round(rul.fitted_health_index * 100) : null,
    seconds: rul.rul_s,
  };
}
