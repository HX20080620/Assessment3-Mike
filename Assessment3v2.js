const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let vehicleNames = ['Small Car', 'Sedan', 'SUV', 'Luxury Car', 'Van'];
let vehiclePrices = [45, 60, 85, 120, 100];
let serviceNames = ['GPS Navigation', 'Child Seat', 'Insurance'];
let servicePrices = [10, 8, 15];

let quantities = [];
let serviceChoices = [];
let days = 0;
let payment = 0;
let vehicleTotal = 0;
let serviceTotal = 0;
let discount = 0;
let finalAmount = 0;
let change = 0;
let readCount = 0;
let serviceCount = 0;

function calculateVehicleTotal(quantities, days) {
  let total = 0;
  for (let i = 0; i < vehiclePrices.length; i++) {
    total = total + quantities[i] * vehiclePrices[i] * days;
  }
  return total;
}
-
function calculateServiceTotal(serviceChoices) {
  let total = 0;
  for (let i = 0; i < servicePrices.length; i++) {
    if (serviceChoices[i] === 1) {
      total = total + servicePrices[i];
    }
  }
  return total;
}

function calculateDiscount(vehicleTotal) {
  let discount = 0;
  if (vehicleTotal >= 300) {
    discount = 30;
  }
  return discount;
}

function printReceipt() {
  console.log('===== CITYDRIVE RENTAL RECEIPT =====');
  for (let i = 0; i < vehicleNames.length; i++) {
    let lineTotal = quantities[i] * vehiclePrices[i] * days;
    console.log(vehicleNames[i] + ': ' + quantities[i] + ' x $' + vehiclePrices[i] + ' x ' + days + ' days = $' + lineTotal);
  }
  console.log('Additional Services:');
  for (let j = 0; j < serviceNames.length; j++) {
    let serviceCost = 0;
    if (serviceChoices[j] === 1) {
      serviceCost = servicePrices[j];
    }
    console.log(serviceNames[j] + ': $' + serviceCost);
  }
  console.log('Vehicle rental total: $' + vehicleTotal);
  console.log('Additional services: $' + serviceTotal);
  console.log('Discount: $' + discount);
  console.log('Final amount: $' + finalAmount);
  console.log('Payment received: $' + payment);
  console.log('Change: $' + change);
  console.log('Thank you for choosing CityDrive!');
}
