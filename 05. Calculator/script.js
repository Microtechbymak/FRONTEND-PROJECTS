const display = document.getElementById('display');

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    // Only allow numbers, operators, and decimal points for safety
    if (!/^[0-9+\-*/.\s]+$/.test(display.value)) {
      display.value = 'Error';
      return;
    }
    display.value = Function('"use strict"; return (' + display.value + ')')();
  } catch (error) {
    display.value = 'Error';
  }
}

// Optional: keyboard support
document.addEventListener('keydown', function (e) {
  if (/[0-9+\-*/.]/.test(e.key)) {
    appendValue(e.key);
  } else if (e.key === 'Enter') {
    calculate();
  } else if (e.key === 'Backspace') {
    deleteLast();
  } else if (e.key === 'Escape') {
    clearDisplay();
  }
});