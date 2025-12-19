const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const resultDisplay = document.getElementById('result');

function updateResult() {
  const num1Str = num1Input.value;
  const num2Str = num2Input.value;

  const num1 = parseFloat(num1Str) || 0;
  const num2 = parseFloat(num2Str) || 0;

  // Determine decimal places for each input
  const decimals1 = (num1Str.split('.')[1] || '').length;
  const decimals2 = (num2Str.split('.')[1] || '').length;

  // Use the max decimals, limited to 8
  const decimalPlaces = Math.min(Math.max(decimals1, decimals2), 20);

  // Calculate and round
  const sum = num1 + num2;
  resultDisplay.textContent = sum.toFixed(decimalPlaces).replace(/\.?0+$/, '');
}

// Update result whenever the user types
num1Input.addEventListener('input', updateResult);
num2Input.addEventListener('input', updateResult);

// Open YouTube in new tab when heading button is clicked
document.getElementById('heading-button').addEventListener('click', () => {
  window.open('https://www.youtube.com', '_blank');
});


// Open recipe in new tab when title button is clicked
document.getElementById('title-button').addEventListener('click', () => {
    window.open('https://www.recipetineats.com/pancake-recipe/', '_blank');
});