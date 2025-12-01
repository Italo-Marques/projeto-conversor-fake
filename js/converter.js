/* js/converter.js
   Conversor de moedas fake usando JSON de taxas simuladas.
   Código modular, documentado e pronto para expandir.
*/

// Simulação de taxas — matriz simples (não são taxas reais)
const RATES = {
  "BRL": { "USD": 0.20, "EUR": 0.18, "BRL": 1,   "JPY": 31.5 },
  "USD": { "BRL": 5.07, "EUR": 0.93, "USD": 1,   "JPY": 157.3 },
  "EUR": { "BRL": 5.45, "USD": 1.08, "EUR": 1,   "JPY": 169.0 },
  "JPY": { "BRL": 0.032, "USD": 0.0064, "EUR": 0.0059, "JPY": 1 }
};

// Lista ordenada de moedas para popular selects
const CURRENCIES = Object.keys(RATES);

// Utilitários
function formatNumber(value, currencyCode = ''){
  // Formata com máximo de 2 casas, mas preserva decimais quando necessário
  const num = Number(value);
  if (Number.isNaN(num)) return '-';
  return num.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + (currencyCode ? ` ${currencyCode}` : '');
}

function getRate(from, to){
  if (!RATES[from] || typeof RATES[from][to] === 'undefined') return null;
  return Number(RATES[from][to]);
}

// DOM
const form = document.getElementById('converterForm');
const inputValor = document.getElementById('valor');
const selectFrom = document.getElementById('moedaFrom');
const selectTo = document.getElementById('moedaTo');
const resultDiv = document.getElementById('result');
const btnSwap = document.getElementById('btnSwap');

// Popula selects
function populateSelects(){
  CURRENCIES.forEach(code =>{
    const o1 = document.createElement('option'); o1.value = code; o1.textContent = code;
    const o2 = document.createElement('option'); o2.value = code; o2.textContent = code;
    selectFrom.appendChild(o1);
    selectTo.appendChild(o2);
  });
  // Valores padrão
  selectFrom.value = 'BRL';
  selectTo.value = 'USD';
}

// Lógica de conversão
function convertValue(){
  const from = selectFrom.value;
  const to = selectTo.value;
  const raw = inputValor.value;
  const amount = Number(raw);

  if (!raw || Number.isNaN(amount)){
    resultDiv.textContent = 'Digite um valor válido.';
    return;
  }

  if (from === to){
    resultDiv.textContent = `Mesma moeda: ${formatNumber(amount, from)}`;
    return;
  }

  const rate = getRate(from, to);
  if (rate === null){
    resultDiv.textContent = 'Par de moedas não suportado.';
    return;
  }

  const converted = amount * rate;
  resultDiv.textContent = `${formatNumber(amount, from)} → ${formatNumber(converted, to)} (taxa simulada: ${rate})`;
}

// Troca de moedas
function swapCurrencies(){
  const a = selectFrom.value;
  selectFrom.value = selectTo.value;
  selectTo.value = a;
}

// Inicialização e eventos
function init(){
  populateSelects();

  form.addEventListener('submit', function(e){
    e.preventDefault();
    convertValue();
  });

  btnSwap.addEventListener('click', function(){
    swapCurrencies();
    // Recalcula após trocar
    if (inputValor.value) convertValue();
  });

  // Enter no input realiza conversão
  inputValor.addEventListener('keydown', function(e){
    if (e.key === 'Enter'){
      e.preventDefault();
      convertValue();
    }
  });
}

// Executa init quando DOM estiver pronto
if (document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}