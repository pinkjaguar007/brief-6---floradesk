import { getPlants } from './api.js';
import { renderPlants, showError } from './render.js';
import { paginate } from './pagination.js';
import './addplantmodal.js';

let plants = [];

async function startapp() {
    try {
        plants = await getPlants();
        paginate(plants, renderPlants);
        kpi();
        
    } catch (error) {
        console.error('Impossible de charger les plantes :', error);
        showError();
    }
}

startapp();





//kpi stats 

function kpi() {

    const kpirefs = document.getElementById('kpi-refs');
    const kpiqty = document.getElementById('kpi-qty');
    const kpivalue = document.getElementById('kpi-value');
    // kpi refs
    let totalplants = 0;
    let plantqty = 0 ;
    let plantvalue = 0;
  
    plants.forEach(plant => {
        //kpi refs
        if (plant.quantity > 0) {
            totalplants++;
        }
        // kpi qty
        plantqty = plantqty + plant.quantity

        //kpi value 

       
        plantvalue = plantvalue + plant.price * plant.quantity        



    });

    console.log(plantqty);


    kpirefs.textContent = totalplants
    kpiqty.textContent = plantqty + " units "
    kpivalue.textContent = plantvalue  +  " DH " 
    
}

