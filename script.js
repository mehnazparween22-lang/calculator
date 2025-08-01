// script.js
const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.getAttribute('data-value');

    if (value) {
      display.value += value;
    } else if (button.id === 'clear') {
      display.value = '';
    } else if (button.id === 'equals') {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = 'Error';
      }
    }
  });
});

// Optional: Handle keyboard input
document.addEventListener('keydown', function (e) {
  const key = e.key;
  if ('0123456789+-*/.'.includes(key)) {
    display.value += key;
  } else if (key === 'Enter') {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = 'Error';
    }
  } else if (key === 'Backspace') {
    display.value = display.value.slice(0, -1);
  } else if (key === 'Escape') {
    display.value = '';
  }
});