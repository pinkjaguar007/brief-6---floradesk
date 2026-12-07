// search by common name or scientific name
export function searchPlants(plants, text) {
    const search = text.trim().toLowerCase();

    // no text = keep everything
    if (search === "") {
        return plants;
    }

    return plants.filter((plant) => {
        const name = plant.name.toLowerCase();
        const scientific = plant.scientificName.toLowerCase();

        return name.includes(search) || scientific.includes(search);
    });
}
