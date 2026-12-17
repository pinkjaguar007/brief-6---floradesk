// search by common name or scientific name
// accents are ignored so "melisse" finds "Mélisse Officinale"
function normalize(text) {
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function searchPlants(plants, text) {
    const search = normalize(text.trim());

    // no text
    if (search === "") {
        return plants;
    }

    return plants.filter((plant) => {
        const name = normalize(plant.name);
        const scientific = normalize(plant.scientificName);

        return name.includes(search) || scientific.includes(search);
    });
}
