// Обчислення f(x) з рядка

/**
 * Evaluate a mathematical expression given as a string.
 *
 * @param {number} x - the value of x in the expression.
 * @param {string} funcStr - the mathematical expression as a string.
 * @returns {number} the result of evaluating the expression.
 */
function f(x, funcStr) {
  return eval(funcStr);
}

// Метод лівих прямокутників з забезпеченням точності eps

/**
 * Calculate the definite integral of a function using the left
 * rectangle method.
 *
 * @param {number} a - the lower bound of the integral.
 * @param {number} b - the upper bound of the integral.
 * @param {function} func - the function to integrate.
 * @param {number} eps - the desired accuracy of the integral.
 * @returns {object} an object containing the result of the
 * integral and the number of subintervals used.
 */
function leftRectangles(a, b, func, eps) {
  let n = 10;
  let prev = 0;

  while (true) {
    let h = (b - a) / n;
    let sum = 0;

    for (let i = 0; i < n; i++) {
      sum += func(a + i * h);
    }

    let I = h * sum;

    if (Math.abs(I - prev) < eps) {
      return { I, n };
    }

    prev = I;
    n *= 2;
  }
}

// Метод трапецій з подвійним перерахунком

/**
 * Calculate the definite integral of a function using the trapezoid
 * rule with a subsidiary refinement.
 *
 * @param {number} a - the lower bound of the integral.
 * @param {number} b - the upper bound of the integral.
 * @param {function} func - the function to integrate.
 * @param {number} eps - the desired accuracy of the integral.
 * @returns {object} an object containing the result of the
 * integral and the number of subintervals used.
 */
function trapezoidDouble(a, b, func, eps) {
  let n = 10;

  /**
   * Calculate the definite integral of a function using the trapezoid
   * rule.
   *
   * @param {number} n - the number of subintervals to divide the
   * integral into.
   * @returns {number} the result of the integral.
   */
  function trap(n) {
    let h = (b - a) / n;
    let sum = 0.5 * (func(a) + func(b));

    for (let i = 1; i < n; i++) {
      sum += func(a + i * h);
    }
    return h * sum;
  }

  let I1 = trap(n);
  let I2;

  while (true) {
    n *= 2;
    I2 = trap(n);

    if (Math.abs(I2 - I1) < eps) {
      return { I: I2, n };
    }

    I1 = I2;
  }
}

/**
 * Calculate the definite integral of a function using the left
 * rectangle method and the trapezoid rule with a subsidiary
 * refinement, and display the results in the HTML page.
 *
 * @returns {void}
 */
function calculate() {
  const funcStr = document.getElementById("func").value;
  const a = parseFloat(document.getElementById("a").value);
  const b = parseFloat(document.getElementById("b").value);
  const eps1 = parseFloat(document.getElementById("eps1").value);
  const eps2 = parseFloat(document.getElementById("eps2").value);

  const left = leftRectangles(a, b, (x) => f(x, funcStr), eps1);
  const trap = trapezoidDouble(a, b, (x) => f(x, funcStr), eps2);

  document.getElementById("output").innerHTML = `
        <h3>Використані формули:</h3>

        <div class="formula">
        Метод лівих прямокутників:<br>
        I ≈ h Σ f(a + i·h),    i = 0..n-1<br>
        h = (b - a) / n
        </div>

        <div class="formula">
        Метод трапецій (подвійний перерахунок):<br>
        Iₙ = h [ (f(a) + f(b)) / 2 + Σ f(a + i·h) ]<br>
        Похибка: |I₂ₙ - Iₙ| < ε
        </div>

        <h3>Результати обчислень:</h3>

        <p><b>Метод лівих прямокутників:</b><br>
        Значення інтегралу: <b>${left.I.toFixed(6)}</b><br>
        Кількість розбиттів n = ${left.n}</p>

        <p><b>Метод трапецій:</b><br>
        Значення інтегралу: <b>${trap.I.toFixed(6)}</b><br>
        Кількість розбиттів n = ${trap.n}</p>

        <h3>Порівняння результатів:</h3>
        <p>Різниця між методами: <b>${Math.abs(left.I - trap.I).toFixed(
          6
        )}</b></p>
    `;
}
