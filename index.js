//manual

// let fruits = ["apel", "orange", "banana", "grape", "jackfruit"];
// for (let i = 0; i < fruits.length; i++) {
//   if (fruits[i].length > 5) {
//     console.log(fruits[i]);
//   }
// }

// console.log("\n");
// //builtin function
// for (const val of fruits.values()) {
//   if (val.length > 5) {
//     console.log(val);
//   }
// }

// const rates = {
//   USD: 1,
//   IDR: 16000,
// };

// function konfersiMataUang(jumlah, from, to) {
//   const res = jumlah / rates[from];
//   return res * rates[to];
// }

function formatCurrencyManual(nominal, mataUang) {
  let simbol = mataUang + " ";
  if (mataUang === "IDR") {
    simbol = "Rp ";
  } else if (mataUang === "USD") {
    simbol = "$ ";
  }

  let angka = (nominal + 0.5) | 0;
  let hasil = "";

  while (angka >= 1000) {
    let sisa = angka % 1000;
    angka = (angka / 1000) | 0;
    let tigaDigit = "";

    if (sisa < 10) {
      tigaDigit = "00" + sisa;
    } else if (sisa < 100) {
      tigaDigit = "0" + sisa;
    } else {
      tigaDigit = "" + sisa;
    }
    hasil = "." + tigaDigit + hasil;
  }

  return simbol + angka + hasil;
}

function formatCurrency(nominal, mataUang) {
  return new Intl.NumberFormat("id-ID", {
    currency: mataUang,
    style: "currency",
    maximumFractionDigits: 0,
  }).format(nominal);
}

function convertCurrency(nominal, kurs) {
  return nominal * kurs;
}

const hasilKonversi = convertCurrency(1, 16000);
const hasilKonversi2 = convertCurrency(1, 16000);

console.log(formatCurrency(hasilKonversi, "IDR"));
console.log(formatCurrencyManual(hasilKonversi2, "IDR"));
console.log(formatCurrencyManual(hasilKonversi2, "USD"));

// 1. concat()
const kata1 = "kucing";
const kata2 = "putih";
const jumlah = 2;

const res = kata1.concat(" ", kata2, " ada ", jumlah);
console.log(res); //kucing putih ada 2

//2. find()
const hewan = ["kucing", "ayam", "bebek", "kuda", "monyet"];
const getHewan = hewan.find((item) => {
  let res = item === "kuda";
  return res;
});
console.log(getHewan); //kuda

// 3.filter
const fruits = ["apel", "semangka", "pisang", "melon", "jambu"];
let result = fruits.filter((fruit) => {
  return fruit.length > 5;
});
console.log(result); //[ 'semangka', 'pisang' ]

//4.forEach
const fruits2 = ["apel", "semangka", "pisang", "melon", "jambu"];
fruits2.forEach((fruit) => {
  console.log(fruit);
});

// 5.join
const fruits3 = ["apel", "semangka", "pisang", "melon", "jambu"];
console.log(fruits3.join("-"));

// 6.reduce
const arrAngka = [1, 2, 3, 4, 5, 6];
let resAngka = arrAngka.reduce((acc, curr) => acc + curr, 0);
console.log(resAngka);

//7.push
const people = ["andi", "asep", "anang"];
people.push("hermansyah");
console.log(people);

// 8.sort
const people2 = ["xavier", "silva", "andika", "vany", "herman", "amran"];
people2.sort();
console.log(people2);

//9.splice
const people3 = ["andi", "asep", "anang"];
people3.splice(0, 1);
console.log(people3);

//10.reverse
const people4 = ["xavier", "silva", "andika", "vany", "herman", "amran"];
console.log(people4.reverse());

// 11 split
const str = "budi pergi ke pasar bersama ibu";
const words = str.split(" ");
console.log(words);
console.log(words[0], words[3]);

// 12 replace
const str2 = "budi pergi ke pasar bersama ibu";
const words2 = str2.replace("budi", "yoseph");
console.log(words2);

//13.toUppercase
const kata = "ilham";
console.log(kata.toUpperCase());

//14.toLowercase
let namaOrg = "ILHAM";
console.log(namaOrg.toLocaleLowerCase());

// 15.trim
let kata3 = " Muhammad Ilham ";
console.log(kata3.trim());

//16.substring()
let namaPendek = "Yusri";
let name = namaPendek.substring(0, 3);
console.log(name);

// 17.Date()
let tanggal = new Date();
console.log(tanggal.getDate());

//18.Intl.NumberFormat()
let nominal = 1000;
let rupiah = new Intl.NumberFormat("id-ID", {
  currency: "IDR",
  style: "currency",
}).format(nominal);
console.log(rupiah);

// 19.includes
let baca = "ani pergi memancing dilaut";
let hasil = baca.includes("memancing"); //true
let hasil2 = baca.includes("memasak"); //false
console.log(hasil);
console.log(hasil2);

// 20. repeat
let hello = "hello from the outside \n";
let callHello = hello.repeat(3);
console.log(callHello);
