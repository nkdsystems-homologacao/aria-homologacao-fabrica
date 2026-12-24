module.exports = { frete: (pesoKg) => { if (!(pesoKg > 0)) throw new RangeError('peso invalido'); return Math.round((10 + 2.5 * pesoKg) * 100) / 100; } };
