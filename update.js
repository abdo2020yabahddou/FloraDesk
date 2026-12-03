import {
    emptyFields, hideModal,
    plantCategory,
    plantExposition,
    plantId, plantImage,
    plantName,
    plantPrice,
    plantQuantity,
    plantScientifiqueName, validateFields
} from "./addCard.js";
import {plants} from "./data/api.js";
import {renderCards} from "./displayCard.js";

export const updateBtn1 = document.getElementById("updateBtn")

export function updateCard(card) {
    plantId.value = card.id
    plantName.value = card.name
    plantName.disabled = true
    plantScientifiqueName.value = card.scientificName
    plantScientifiqueName.disabled = true
    plantCategory.value = card.category
    plantExposition.value = card.exposition
    plantExposition.disabled = true
    plantPrice.value = card.price
    plantQuantity.value = card.quantity
    plantImage.value = card.image
    plantImage.disabled = true
}

function updateFunc(id, card) {
    let plant = plants.find(plant => plant.id === id)
    if (!plant) {
        return false;
    }
    plant.name = card.name
    plant.scientificName = card.scientificName
    plant.category = card.category
    plant.exposition = card.exposition
    plant.quantity = card.quantity
    plant.price = card.price
    plant.image = card.image
    return true;
}

updateBtn1.addEventListener("click", () => {
    if (validateFields() === false) {
        return false;
    } else {
        const newPlantCard = {
            id: plantId.value,
            name: plantName.value,
            scientificName: plantScientifiqueName.value,
            category: plantCategory.value,
            exposition: plantExposition.value,
            quantity: plantQuantity.value,
            price: plantPrice.value,
            image: plantImage.value
        }

        const updated = updateFunc(newPlantCard.id, newPlantCard);
        if (!updated) {
            return false;
        }
        Swal.fire({
            title: "Edited!",
            text: "Your card has been edited.",
            icon: "success"
        });
        renderCards(plants);
        emptyFields()
        hideModal()
    }
})