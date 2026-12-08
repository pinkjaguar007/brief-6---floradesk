// edit and delete
export function EditDeleteB(plants, openmodal, renderPlants, kpi) {
    const grid = document.getElementById("plants-grid");

    grid.addEventListener("click", (event) => {
        const card = event.target.closest(".card");
        if (!card) return;

        // the id in the HTML is always a string
        const id = card.dataset.id;
        const plant = plants.find((plant) => String(plant.id) === id);
        if (!plant) return;

        // edit
        if (event.target.closest(".edit")) {
            openmodal(plant);
        }

        // delete
        if (event.target.closest(".delete")) {
            const index = plants.findIndex((plant) => String(plant.id) === id);
            if (index !== -1) {
                plants.splice(index, 1);
            }

            renderPlants(plants);
            kpi(plants);
        }
    });
}
