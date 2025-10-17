const arr = [1, 2, 3, 4, 5];

Array.prototype.filter2 = function (fn) {
  const result = [];
  this.forEach((element, index, array) => {
    if (fn(element, index, array)) {
      result.push(element);
    }
  });
  return result;
};

Array.prototype.map2 = function (fn) {
  const result = [];
  this.forEach((element, index, array) => {
    result.push(fn(element, index, array));
  });
  return result;
};

const newArr = arr.filter2((element, index, array) => element > 3);
const newMap = arr.map2((element, index, array) => (element = element + 3));

console.log(newArr);
console.log(newMap);