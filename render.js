

const plantsGrid = document.getElementById('plants-grid');
const template = document.getElementById('plant-template');


// renderPlants function  to show plants on the page 



export function renderPlants(plants) {

    plantsGrid.innerHTML = "";
    

    plants.forEach((plant) => {

        const clone = template.content.cloneNode(true);

        const card = clone.querySelector(".card");
        card.dataset.id = plant.id;

          if (plant.quantity <= 5) {
              card.classList.replace("border-stone-200", "border-red-300");
              clone.querySelector(".badge-critical").classList.remove("hidden");
          }

        const photo = clone.querySelector(".image");
        photo.src = plant.image;
        photo.alt = plant.name;

        clone.querySelector(".name").textContent = plant.name;
        clone.querySelector(".scientific").textContent = plant.scientificName;
        clone.querySelector(".category").textContent = plant.category;
        clone.querySelector(".exposition").textContent = plant.exposition;
        clone.querySelector(".watering").textContent = plant.watering;
        clone.querySelector(".quantity").textContent = plant.quantity;
        clone.querySelector(".price").textContent = plant.price;

        plantsGrid.appendChild(clone);

        console.log()
    });
}

export function showError() {
    plantsGrid.innerHTML = `
        <p class="col-span-full text-center text-red-600 bg-red-50 p-4 rounded-xl border border-red-200">
            Erreur lors du chargement de l'inventaire. Vérifiez le fichier plants.json.
        </p>
    `;
}