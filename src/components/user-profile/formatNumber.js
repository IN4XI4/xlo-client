export const formatNumber = (value) => (value ?? 0).toLocaleString('en-US');
export const formatDecimal = (value) => (value ?? 0).toLocaleString('en-US', { maximumFractionDigits: 1 });
