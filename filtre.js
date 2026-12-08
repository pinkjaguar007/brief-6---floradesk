// keep only the plants from one category ("all" = keep everything)
export function filterByCategory(plants, category) {
    if (category === "all") {
        return plants;
    }

    return plants.filter((plant) => plant.category === category);
}

// sort a copy of the list (never sort plants itself)
export function sortPlants(plants, sort) {
    const list = [...plants];

    if (sort === "name-desc") {
        return list.sort((a, b) => b.name.localeCompare(a.name, "fr"));
    }

    if (sort === "price-asc") {
        return list.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-desc") {
        return list.sort((a, b) => b.price - a.price);


        
    }

    if (sort === "qty-asc") {
        return list.sort((a, b) => a.quantity - b.quantity);
    }

    // name-asc (default)
    return list.sort((a, b) => a.name.localeCompare(b.name, "fr"));
}
