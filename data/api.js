import axios from "axios";
import {renderCards} from "../displayCard.js";

const errorHandlerMsg = document.getElementById("errorHandlerMsg")
const refreshBtn = document.getElementById("refreshBtn")

export let plants = []
const PLANTS_API_URL = "plants.json"

export async function getData() {
    try {
        const response = await axios.get(PLANTS_API_URL)
        plants = response.data.plants
        renderCards(plants)
    } catch (e) {
        errorHandler(e)
    }
}

export function errorHandler(error) {
    errorHandlerMsg.style.display = "block"
    refreshBtn.style.display = "block"
    console.log(error.message)
}

refreshBtn.addEventListener("click", async () => {
    await getData();
})

await getData()