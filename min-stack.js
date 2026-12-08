var MinStack = function () {
  this.stack = [];
  this.min = Infinity;
  this.minIndexesStack = [];
};

/**
 * @param {number} value
 * @return {void}
 */
MinStack.prototype.push = function (value) {
  this.stack.push(value);

  if (value < this.min) {
    this.min = value;
    this.minIndexesStack.push(this.stack.length - 1);
  }
};

/**
 * @return {void}
 */
MinStack.prototype.pop = function () {
  const topRemoved = this.stack.pop();

  if (topRemoved === this.min) {
    this.minIndexesStack.pop();
    const newMinIndex = this.minIndexesStack[this.minIndexesStack.length - 1];
    this.min = this.stack[newMinIndex];
  }
};

/**
 * @return {number}
 */
MinStack.prototype.top = function () {
  return this.stack[this.stack.length - 1];
};

/**
 * @return {number}
 */
MinStack.prototype.getMin = function () {
  return this.min;
};

/**
 * Your MinStack object will be instantiated and called as such:
 * var obj = new MinStack()
 * obj.push(value)
 * obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.getMin()
 */

const stack = new MinStack();

stack.push(1);
