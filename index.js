//manual

let fruits = ["apel", "orange", "banana", "grape", "jackfruit"];
for (let i = 0; i < fruits.length; i++) {
  if (fruits[i].length > 5) {
    console.log(fruits[i]);
  }
}

//builtin function
const res = fruits.filter((word) => {
  return word.length > 5;
});
console.log(res);
// ["orange", "banana", "jackfruit"];
