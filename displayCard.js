import {updateBtn1, updateCard} from "./update.js";
import {plantName, savePlantBtn} from "./addCard.js";

export const plantGrid = document.getElementById("plantGrid")
export const plantModal = document.getElementById("plantModal")
export const plantModalTitle = document.getElementById("plantModalTitle")
export const plantModalDesc = document.getElementById("plantModalDesc")

export function creatCard(card) {
    const plantCard = document.createElement("div")
    plantCard.className = "card h-100 shadow-sm border-0";

    const plantName = document.createElement("h5")
    plantName.className = "card-title fw-bold text-success";
    plantName.textContent = card.name

    const plantScientificName = document.createElement("h4")
    plantScientificName.className = "text-muted fst-italic small";
    plantScientificName.textContent = card.scientificName

    const plantCategory = document.createElement("h4")
    plantCategory.className = "mb-2";
    plantCategory.textContent = card.category

    const plantExposition = document.createElement("h4")
    plantExposition.className = "mb-3";
    plantExposition.textContent = card.exposition

    const plantPrice = document.createElement("h4")
    plantPrice.className = "mb-2";
    plantPrice.textContent = card.price + " DH"

    const plantQuantity = document.createElement("h4")
    plantQuantity.className = "mb-2";
    plantQuantity.textContent = card.quantity

    const image = document.createElement("img")
    image.src = card.image
    image.classList.add("card-img-top");
    image.alt = card.name || "Card image"

    const stockCritique = document.createElement("span");
    if (card.quantity <= 5) {
        stockCritique.className = "badge bg-danger-subtle text-danger";
        stockCritique.textContent = "Stock critique"
    }

    const deleteBtn = document.createElement("button")
    deleteBtn.className = "btn btn-outline-danger btn-sm flex-fill";
    deleteBtn.textContent = "delete"

    deleteBtn.addEventListener("click", async () => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "No, cancel"
        })
        if (result.isConfirmed) {
            plantCard.remove()
            Swal.fire({
                title: "Deleted!",
                text: "Your item has been deleted.",
                icon: "success"
            });
        }
    })

    const updateBtn = document.createElement("button")
    updateBtn.className = "btn btn-success btn-sm flex-fill";
    updateBtn.textContent = "update"

    updateBtn.addEventListener("click", () => {
        savePlantBtn.style.display = "none"
        updateBtn1.style.display = "block"
        plantModalDesc.textContent = ""
        plantModalTitle.textContent = "Update the card informations"
        plantModal.style.display = "block"
        updateCard(card)
    })

    const buttons = document.createElement("div")
    buttons.className = "d-flex gap-2 mt-3";
    buttons.append(deleteBtn, updateBtn)

    plantCard.append(stockCritique, image, plantName, plantScientificName, plantCategory, plantExposition, plantPrice, plantQuantity, buttons)
    return plantCard;
}

export function renderCards(plants) {
    plantGrid.innerHTML = ""
    plants.forEach(plantCard => {
        const card = creatCard(plantCard)
        plantGrid.append(card)
    })
}