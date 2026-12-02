import {plants} from "./data/api.js";

const itemsInStock = document.getElementById("itemsInStock")
const totalPlants = document.getElementById("totalPlants")
const priceTotal = document.getElementById("priceTotal")
let totalQuantity = 0
let totalPrice = 0


itemsInStock.textContent = plants.length.toString()
for (let i = 0; i < plants.length; i++) {
    totalQuantity += Number(plants[i].quantity)
}

totalPlants.textContent = totalQuantity

for (let i = 0; i < plants.length; i++) {
    totalPrice += Number(plants[i].price)
}
priceTotal.textContent = totalPrice