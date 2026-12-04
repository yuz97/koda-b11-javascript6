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
