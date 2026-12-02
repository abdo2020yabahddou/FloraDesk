import axios from "axios";
import {renderCards} from "../displayCard.js";

const errorHandlerMsg = document.getElementById("errorHandlerMsg")
const refreshBtn = document.getElementById("refreshBtn")

export let plants = []
export async function getData() {
    const url = "plants.json"
    try {
        const response = await axios.get(url)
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