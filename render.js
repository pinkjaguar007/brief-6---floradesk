
const plantsGrid = document.getElementById('plants-grid');
const plantsEmpty = document.getElementById('plants-empty');
const plantsCount = document.getElementById('plants-count');
const template = document.getElementById('plant-template');


// show the plants on the page
export function renderPlants(plants) {

    plantsGrid.innerHTML = "";

    // number of plants shown
    if (plants.length === 1) {
        plantsCount.textContent = "1 plant";
    } else {
        plantsCount.textContent = plants.length + " plants";
    }

    // no result
    if (plants.length === 0) {
        plantsEmpty.classList.remove("hidden");
        return;
    }

    plantsEmpty.classList.add("hidden");

    plants.forEach((plant) => {

        const clone = template.content.cloneNode(true);

        const card = clone.querySelector(".card");
        card.dataset.id = plant.id;

        if (plant.quantity === 0) {
            card.classList.replace("border-stone-200", "border-red-300");
            clone.querySelector(".badge-out").classList.remove("hidden");
        } else if (plant.quantity <= 5) {
            card.classList.replace("border-stone-200", "border-amber-300");
            clone.querySelector(".badge-low").classList.remove("hidden");
        }

        const photo = clone.querySelector(".image");
        photo.onerror = () => {
            photo.onerror = null;
            photo.src = "plant-placeholder.svg";
        };
        photo.src = plant.image || "plant-placeholder.svg";
        photo.alt = plant.name;

        const editButton = clone.querySelector(".edit");
        editButton.setAttribute("aria-label", "Edit " + plant.name);

        const deleteButton = clone.querySelector(".delete");
        deleteButton.setAttribute("aria-label", "Delete " + plant.name);

        clone.querySelector(".name").textContent = plant.name;
        clone.querySelector(".scientific").textContent = plant.scientificName;
        clone.querySelector(".category").textContent = plant.category;
        clone.querySelector(".exposition").textContent = plant.exposition;
        clone.querySelector(".watering").textContent = plant.watering;
        clone.querySelector(".quantity").textContent = plant.quantity;
        clone.querySelector(".price").textContent = plant.price;




        plantsGrid.appendChild(clone);


    

    });
}

export function showError() {
    plantsGrid.innerHTML = `
        <p class="text-center text-red-600 bg-red-50 p-4 rounded-2xl border border-red-200">
            Could not load the inventory. Check the plants.json file.
        </p>
    `;
}
