const invalidRanges = {
  10: [
    [77100001, 77550000],
    [78000001, 78450000],
    [78900001, 96350000],
    [96350001, 96800000],
    [96800001, 97250000],
    [98150001, 98600000],
    [104900001, 105350000],
    [105350001, 105800000],
    [106700001, 107150000],
    [107600001, 108050000],
    [108050001, 108500000],
    [109400001, 109850000]
  ],
  20: [
    [87280145, 91646549],
    [96650001, 97100000],
    [99800001, 100250000],
    [100250001, 100700000],
    [109250001, 109700000],
    [110600001, 111050000],
    [111050001, 111500000],
    [111950001, 112400000],
    [112400001, 112850000],
    [112850001, 113300000],
    [114200001, 114650000],
    [114650001, 115100000],
    [115100001, 115550000],
    [118700001, 119150000],
    [119150001, 119600000],
    [120500001, 120950000]
  ],
  50: [
    [67250001, 67700000],
    [69050001, 69500000],
    [69500001, 69950000],
    [69950001, 70400000],
    [70400001, 70850000],
    [70850001, 71300000],
    [76310012, 85139995],
    [86400001, 86850000],
    [90900001, 91350000],
    [91800001, 92250000]
  ]
};

function isInRange(value, ranges) {
  return ranges.some(([from, to]) => value >= from && value <= to);
}

function checkPrefixInAnyRange(prefix, ranges) {
  const prefixStr = prefix.toString();
  
  for (const [from, to] of ranges) {
    const fromStr = from.toString();
    const toStr = to.toString();
    
    if (fromStr.startsWith(prefixStr) || toStr.startsWith(prefixStr)) {
      return { from, to };
    }
    
    if (prefixStr.length >= 3) {
      const multiplier = Math.pow(10, fromStr.length - prefixStr.length);
      const minForPrefix = prefix * multiplier;
      const maxForPrefix = prefix * multiplier + (multiplier - 1);
      
      if (maxForPrefix >= from && minForPrefix <= to) {
        return { from, to };
      }
    }
  }
  return null;
}

function verify() {
  const resultEl = document.getElementById('result');
  const serialInput = document.getElementById('serial');
  const denomination = Number(document.getElementById('denomination').value);
  const serialValue = Number(serialInput.value);
  
  if (!serialValue || serialValue <= 0) {
    resultEl.textContent = 'Ingresa un número de serie válido';
    resultEl.className = 'mt-4 text-lg font-semibold text-amber-400';
    return;
  }

  const ranges = invalidRanges[denomination];
  const inputLen = serialValue.toString().length;

  if (inputLen >= 8) {
    const invalid = isInRange(serialValue, ranges);
    if (invalid) {
      resultEl.textContent = 'Serie inválida: coincide con una de las series sin valor legal.';
      resultEl.className = 'mt-4 text-lg font-semibold text-rose-400';
    } else {
      resultEl.textContent = 'Serie válida dentro del rango oficial.';
      resultEl.className = 'mt-4 text-lg font-semibold text-emerald-400';
    }
  } else {
    const matchingRange = checkPrefixInAnyRange(serialValue, ranges);
    if (matchingRange) {
      resultEl.textContent = 'Prefijo inválido: coincide con el rango ' + matchingRange.from.toLocaleString() + ' - ' + matchingRange.to.toLocaleString();
      resultEl.className = 'mt-4 text-lg font-semibold text-rose-400';
    } else {
      resultEl.textContent = 'Prefijo válido: no coincide con ningún rango de series inválidas.';
      resultEl.className = 'mt-4 text-lg font-semibold text-emerald-400';
    }
  }
}

function clearForm() {
  const resultEl = document.getElementById('result');
  const serialInput = document.getElementById('serial');
  serialInput.value = '';
  resultEl.textContent = '';
  resultEl.className = 'mt-4 text-lg font-semibold';
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('verify').addEventListener('click', verify);
  document.getElementById('clear').addEventListener('click', clearForm);
  
  document.getElementById('serial').addEventListener('input', () => {
    if (serialInput.value.length >= 3) {
      verify();
    }
  });
  
  document.getElementById('serial').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') verify();
  });
});
