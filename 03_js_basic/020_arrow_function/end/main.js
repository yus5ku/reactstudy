// POINT アロー関数の使い方
function fn(number) {
  return number * 2;
}

console.log(fn(2));
console.log(fn(4));

const fnArrow = (number,number2) => {
  console.log(number);
  console.log(number2);
  return number * 2;
  return number2 * 3;
};

const fnArrowObj = number => ({ result: number * 2 })

console.log(fnArrowObj(2));