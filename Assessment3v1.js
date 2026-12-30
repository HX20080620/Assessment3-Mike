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
