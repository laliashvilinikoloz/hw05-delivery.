// delivery.js - ითვლის მიტანის საფასურს შეკვეთისთვის
// Rules: მიტანა უფასოა წევრებისთვის ან 50 ლარის და მეტი შეკვეთისთვის,
//        სხვა შემთხვევაში 3 ლარი + 0.5 ლარი ყოველ კილომეტრზე

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const feePerKm = 0.5;
let deliveryFee = baseFee + feePerKm * distanceKm;

// decision
const isFree = isMember || orderTotal >= 50;

if (isFree) {
  deliveryFee = 0;
}

// result
if (isFree) {
  console.log(`შეკვეთა ${orderTotal} ლარი, ${distanceKm} კმ: მიტანა უფასოა.`);
} else {
  console.log(`შეკვეთა ${orderTotal} ლარი, ${distanceKm} კმ: მიტანის საფასურია ${deliveryFee} ლარი.`);
}