var MinStack = function () {
  this.stack = [];
  this.min = Infinity;
  this.minStack = [];
};

/**
 * @param {number} value
 * @return {void}
 */
MinStack.prototype.push = function (value) {
  this.stack.push(value);

  if (value <= this.min) {
    this.min = value;
    this.minStack.push(value);
  }
};

/**
 * @return {void}
 */
MinStack.prototype.pop = function () {
  const topRemoved = this.stack.pop();

  if (topRemoved === this.min) {
    this.minStack.pop();
    this.min = this.minStack[this.minStack.length - 1];
  }

  if (this.minStack.length === 0) {
    this.min = Infinity;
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
