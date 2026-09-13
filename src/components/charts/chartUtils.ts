/** Picks a "nice" axis maximum and step count so ticks land on round numbers. */
export function niceScale(maxValue: number, tickCount = 5) {
  if (maxValue <= 0) return { niceMax: 1, ticks: [0, 1] };

  const roughStep = maxValue / (tickCount - 1);
  const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const residual = roughStep / magnitude;
  const niceResidual = residual >= 5 ? 10 : residual >= 2 ? 5 : residual >= 1 ? 2 : 1;
  const step = niceResidual * magnitude;
  const niceMax = Math.ceil(maxValue / step) * step;

  const ticks: number[] = [];
  for (let t = 0; t <= niceMax + step / 2; t += step) {
    ticks.push(Math.round(t * 1000) / 1000);
  }
  return { niceMax, ticks };
}

export function formatValue(value: number): string {
  if (Math.abs(value) >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (Math.abs(value) >= 1_000) return `${Math.round(value / 1000)}k`;
  if (Number.isInteger(value)) return value.toString();
  const decimals = Math.abs(value) < 1 ? 3 : 2;
  return parseFloat(value.toFixed(decimals)).toString();
}
