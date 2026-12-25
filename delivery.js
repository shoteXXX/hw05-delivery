// delivery.js - პროგრამა ითვლის შეკვეთის მიტანის საფასურს.
// Rules: წევრებისთვის ან 50 ლარის და მეტი შეკვეთისთვის მიტანა უფასოა.
// სხვა შემთხვევაში მიტანა ღირს 3 ლარი + 0.5 ლარი ყოველ კილომეტრზე.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
let deliveryFee = 3 + distanceKm * 0.5;


// decision
let isFreeDelivery;

if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
    isFreeDelivery = true;
} else {
    isFreeDelivery = false;
}

// result
if (isFreeDelivery) {
    console.log(`შეკვეთის ჯამია ${orderTotal} ლარი. მიტანა უფასოა!`);
} else {
    console.log(`შეკვეთის ჯამია ${orderTotal} ლარი. მიტანის საფასურია ${deliveryFee} ლარი.`);
}