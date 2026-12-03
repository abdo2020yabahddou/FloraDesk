import {plants} from "./data/api.js";

const itemsInStock = document.getElementById("itemsInStock")
const totalPlants = document.getElementById("totalPlants")
const priceTotal = document.getElementById("priceTotal")
const criticalStock = document.getElementById("criticalStock")
let totalQuantity = 0
let totalPrice = 0
let inCriticalStock = []

itemsInStock.textContent = plants.length.toString()
for (let i = 0; i < plants.length; i++) {
    totalQuantity += Number(plants[i].quantity)
}
totalPlants.textContent = totalQuantity

for (let i = 0; i < plants.length; i++) {
    totalPrice += Number(plants[i].price)
}
priceTotal.textContent = totalPrice

for (let i = 0; i < plants.length; i++) {
    if (plants[i].quantity <= 5) {
        inCriticalStock.push(plants[i])
    }
}

criticalStock.textContent = inCriticalStock.length.toString()