import { DIFFICULTY } from '../models/Difficulty';

export const generateOperation = (difficulty) => {
  const { range, operators } = DIFFICULTY[difficulty];
  const num1 = Math.floor(Math.random() * (range[1] - range[0] + 1)) + range[0];
  const num2 = Math.floor(Math.random() * (range[1] - range[0] + 1)) + range[0];
  const operator = operators[Math.floor(Math.random() * operators.length)];
  let result;
  switch (operator) {
    case '+': result = num1 + num2; break;
    case '-': result = num1 - num2; break;
    case '*': result = num1 * num2; break;
    case '/': result = Math.floor(num1 / num2); break;
  }
  return { operation: `${num1} ${operator} ${num2}`, result };
};
