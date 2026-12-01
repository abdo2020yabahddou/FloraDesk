import {plants} from "./main.js";
import {renderCards} from "./ui.js";

const searchInput = document.getElementById("searchInput")
const categoryFilter = document.getElementById("categoryFilter")
const sortFilter = document.getElementById("sortFilter")
let search_input = ""

async function search() {
    const inputTrim = searchInput.trim()
    const filterPlants = plants.filter(plant => {
        return plant.name.toLowerCase().includes(inputTrim) || plant.scientificName.toLowerCase().includes(inputTrim)
    })
    await renderCards(filterPlants)
}

async function filterByCategory() {
    const filterPlants = plants.filter(plant => {
        return categoryFilter.value === "all" || plant.category === categoryFilter.value
    })
    await renderCards(filterPlants)
}

async function sortByAttribute() {
    const filterPlants = [...plants];

    if (sortFilter.value === "quantity") {
        filterPlants.sort((a, b) => a.quantity - b.quantity);
    }
    else if (sortFilter.value === "price-asc") {
        filterPlants.sort((a, b) => a.price - b.price);
    }
    else if (sortFilter.value === "price-desc") {
        filterPlants.sort((a, b) => b.price - a.price);
    }
    else if (sortFilter.value === "name-asc") {
        filterPlants.sort((a, b) => a.name.localeCompare(b.name));
    }
    else if (sortFilter.value === "name-desc") {
        filterPlants.sort((a, b) => b.name.localeCompare(a.name));
    }

    await renderCards(filterPlants);
}

searchInput.addEventListener("input", async (event) => {
    search_input = event.target.value.toLowerCase();
    await search()
})

categoryFilter.addEventListener("change", async () => {
    await filterByCategory()
})

sortFilter.addEventListener("change", async () => {
    await sortByAttribute()
})