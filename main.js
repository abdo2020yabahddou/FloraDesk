import axios from "axios";
import {renderCards} from "./ui.js";

export async function getData() {
    const url = "plants.json"
    try {
        const response = await axios.get(url)
        await renderCards(response.data.plants)
        console.log(response.data.plants)
    } catch (e) {
        console.log(e)
    }
}

await getData()