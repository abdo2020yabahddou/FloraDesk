import {creatCard, plantGrid, plantModal, plantModalDesc, plantModalTitle} from "./displayCard.js";
import {updateBtn1} from "./update.js";

const addPlantTop = document.getElementById("addPlantTop")
const closeBtn = document.getElementById("closeBtn")
export const savePlantBtn = document.getElementById("savePlantBtn")
export const plantId = document.getElementById("plantId")
export const plantName = document.getElementById("plantName")
export const plantScientifiqueName = document.getElementById("plantScientifiqueName")
export const plantCategory = document.getElementById("plantCategory")
export const plantExposition = document.getElementById("plantExposition")
export const plantPrice = document.getElementById("plantPrice")
export const plantQuantity = document.getElementById("plantQuantity")
export const plantImage = document.getElementById("plantImage")

export function emptyFields() {
    plantName.value = ""
    plantScientifiqueName.value = ""
    plantCategory.value = ""
    plantExposition.value = ""
    plantQuantity.value = ""
    plantPrice.value = ""
    plantImage.value = ""
}

addPlantTop.addEventListener("click", () => {
    updateBtn1.style.display = "none"
    savePlantBtn.style.display = "block"
    plantModalDesc.textContent = "Fill in your plant's information"
    plantModalTitle.textContent = "Add a plant"
    plantScientifiqueName.disabled = false
    plantName.disabled = false
    plantExposition.disabled = false
    plantImage.disabled = false
    plantModal.style.display = "flex"
})

export function hideModal() {
    plantModal.style.display = "none"
}

window.onclick = function (event) {
    if (event.target === plantModal) {
        hideModal()
        emptyFields()
    }
}

closeBtn.addEventListener("click", () => {
    hideModal()
    emptyFields()
})

export function validatePlantName() {
    const namePattern = /^[\p{L}\s]+$/u;
    if (plantName.value.trim() === "") {
        return false;
    }

    if (!namePattern.test(plantName.value.trim())) {
        return false;
    }
    if (plantScientifiqueName.value.trim() === "") {
        return false;
    }

    if (!namePattern.test(plantScientifiqueName.value.trim())) {
        return false;
    }
}

export function validateFields() {
    const isNameValid = validatePlantName()
    const isPlantCategoryValid = plantCategory.value !== "";
    const isPlantExpositionValid = plantExposition.value !== "";
    const isPlantPriceValid = plantPrice.value.trim() !== "";
    const isPlantQuantityValid = plantQuantity.value !== "";

    if (!isPlantCategoryValid) {
        return false;
    }

    if (!isPlantExpositionValid) {
        return false;
    }

    if (!isPlantPriceValid) {
        return false
    }

    if (!isPlantQuantityValid) {
        return false
    }

    return isNameValid && isPlantCategoryValid && isPlantExpositionValid && isPlantPriceValid && isPlantQuantityValid;
}

savePlantBtn.addEventListener("click", () => {
    if (validateFields() === false) {
        return false;
    }
    const newPlantCard = {
        name: plantName.value,
        scientificName: plantScientifiqueName.value,
        category: plantCategory.value,
        exposition: plantExposition.value,
        quantity: plantQuantity.value,
        price: plantPrice.value,
        image: plantImage.value
    }
    const plantCreated = creatCard(newPlantCard)
    plantGrid.append(plantCreated)
    Swal.fire({
        title: "Added!",
        text: "Your card has been added.",
        icon: "success"
    });
    emptyFields()
    hideModal()

})
