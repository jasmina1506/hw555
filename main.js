function repeatAction(n, action) {
  if (typeof action !== 'function') {
    throw new TypeError('Аргумент action должен быть функцией');
  }

  if (typeof n !== 'number' || Number.isNaN(n) || n <= 0) {
    return;
  }

  for (let step = 1; step <= n; step++) {
    action(step);
  }
}