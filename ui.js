const plantGrid = document.getElementById("plantGrid")
const plantModal = document.getElementById("plantModal")
const addPlantTop = document.getElementById("addPlantTop")
const closeBtn = document.getElementById("closeBtn")

addPlantTop.addEventListener("click", () => {
    plantModal.style.display = "flex"
})

closeBtn.addEventListener("click", () => {
    plantModal.style.display = "none"
})

function creatCard(card) {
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

    const plantQuantity = document.createElement("h4")
    plantQuantity.className = "mb-2";
    plantQuantity.textContent = card.quantity

    const plantPrice = document.createElement("h4")
    plantPrice.className = "mb-2";
    plantPrice.textContent = card.price

    const plantExposition = document.createElement("h4")
    plantExposition.className = "mb-3";
    plantExposition.textContent = card.exposition

    const deleteBtn = document.createElement("button")
    deleteBtn.className = "btn btn-outline-danger btn-sm flex-fill";
    deleteBtn.textContent = "delete"

    deleteBtn.addEventListener("click", () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "No, cancel"
        }).then((result) => {
            if (result.isConfirmed) {
                plantCard.remove()
                Swal.fire({
                    title: "Deleted!",
                    text: "Your item has been deleted.",
                    icon: "success"
                });
            }
        });
    })

    const updateBtn = document.createElement("button")
    updateBtn.className = "btn btn-success btn-sm flex-fill";
    updateBtn.textContent = "update"

    updateBtn.addEventListener("click", () => {
        // plantModal.style.display="block"
    })

    const buttons = document.createElement("div")
    buttons.className = "d-flex gap-2 mt-3";
    buttons.append(deleteBtn, updateBtn)

    plantCard.append(plantName, plantScientificName, plantCategory, plantQuantity, plantExposition, buttons)
    return plantCard;
}

export async function renderCards(plants) {
    plantGrid.innerHTML = ""
    plants.forEach(plantCard => {
        const card = creatCard(plantCard)
        plantGrid.append(card)
    })
}