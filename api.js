

export async function getPlants() {

    try {
        const response = await fetch('plants.json');
        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }

        const data = await response.json();


        return data.plants;

        } catch (error) {
        console.error('Impossible de charger les plantes :', error);
        throw error;
    }

    
 }
