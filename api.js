

export async function getPlants() {

    const response = await fetch('plants.json');
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    return data.plants;

 }

 
