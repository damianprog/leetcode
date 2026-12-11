/**
 * @param {string[]} tokens
 * @return {number}
 */
const evalRPN = function (tokens) {
  const stack = [];
  const operators = new Set(["+", "-", "*", "/"]);

  for (let i = 0; i < tokens.length; i++) {
    if (operators.has(tokens[i])) {
      const firstNumber = stack.pop();
      const secondNumber = stack.pop();
      const newNumber = eval(`${secondNumber} ${tokens[i]} ${firstNumber}`);

      stack.push(Math.trunc(newNumber));
    } else {
      stack.push(Number(tokens[i]));
    }
  }

  return stack[stack.length - 1];
};

const tokens = ["4", "13", "5", "/", "+"];

console.log(evalRPN(tokens));
