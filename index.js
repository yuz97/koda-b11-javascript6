//manual

let fruits = ["apel", "orange", "banana", "grape", "jackfruit"];
let arr = [];

for (let i = 0; i < fruits.length; i++) {
  if (fruits[i].length > 5) {
    console.log(fruits[i]);
  }
}

console.log("\n");

//builtin function
for (const val of fruits.values()) {
  if (val.length > 5) {
    console.log(val);
  }
}
