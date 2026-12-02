import {plants} from "./data/api.js";
import {renderCards} from "./displayCard.js";

const searchInput = document.getElementById("searchInput")
const categoryFilter = document.getElementById("categoryFilter")
const sortFilter = document.getElementById("sortFilter")
let search_input = ""

function search() {
    const inputTrim = search_input.trim()
    const filterPlants = plants.filter(plant => {
        return plant.name.toLowerCase().includes(inputTrim) || plant.scientificName.toLowerCase().includes(inputTrim)
    })
    renderCards(filterPlants)
}

function filterByCategory() {
    const filterPlants = plants.filter(plant => {
        return categoryFilter.value === "all" || plant.category === categoryFilter.value
    })
    renderCards(filterPlants)
}

function sortByAttribute() {
    const filterPlants = [...plants];

    if (sortFilter.value === "quantity") {
        filterPlants.sort((a, b) => a.quantity - b.quantity);
    } else if (sortFilter.value === "price-asc") {
        filterPlants.sort((a, b) => a.price - b.price);
    } else if (sortFilter.value === "price-desc") {
        filterPlants.sort((a, b) => b.price - a.price);
    } else if (sortFilter.value === "name-asc") {
        filterPlants.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortFilter.value === "name-desc") {
        filterPlants.sort((a, b) => b.name.localeCompare(a.name));
    }

    renderCards(filterPlants);
}

searchInput.addEventListener("input", (event) => {
    search_input = event.target.value.toLowerCase();
    search()
})

categoryFilter.addEventListener("change", () => {
    filterByCategory()
})

sortFilter.addEventListener("change", () => {
    sortByAttribute()
})