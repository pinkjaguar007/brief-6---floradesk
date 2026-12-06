import { getPlants } from './api.js';
import { renderPlants, showError } from './render.js';
import { paginate } from './pagination.js';
import { kpi } from './kpi.js';
import { validateName } from './validation.js';


let plants = [];


async function startapp() {
    try {
        plants = await getPlants();
        paginate(plants, renderPlants);
        kpi(plants);



    } catch (error) {
        console.error('Impossible de charger les plantes :', error);
        showError();
    }
}


// add modal 
const plantmodal = document.getElementById("plant-modal")
const openmodalbtn = document.getElementById("btn-open-modal")
const closemodalbtn = document.getElementById("btn-cancel-modal")
const plantform = document.getElementById("plant-form")
const inputscientific = document.getElementById("input-scientific")
const inputcategory = document.getElementById("input-category")
const inputexposition = document.getElementById("input-exposition")
const inputwatering = document.getElementById("input-watering")
export const inputqty = document.getElementById("input-qty")
export const inputprice = document.getElementById("input-price")
const inputimage = document.getElementById("input-image")
const closemodalsymbol = document.getElementById("btn-close-modal")
const inputname = document.querySelector("#input-name");
const messageName = document.querySelector("#name-error");
const errorMessage = document.querySelectorAll(".error-message");



function openmodal() {

    plantmodal.classList.remove("hidden");
    plantmodal.classList.add("flex");
}

export function closemodal() {
    plantmodal.classList.remove("flex");
    plantmodal.classList.add("hidden");

}
openmodalbtn.addEventListener("click", openmodal);
closemodalbtn.addEventListener("click", closemodal);
closemodalsymbol.addEventListener("click", closemodal);

let haserror = false;



plantform.addEventListener("submit", (event) => {
    event.preventDefault()
    validateName(inputname, messageName);
    errorMessage.forEach((error) => {
        if (error.textContent !== "") {
            haserror = true;
        } else {
            haserror = false;
            error.textContent = "";
        }
    });

    if (haserror) return;
    addnewplant();
});

// adding the new plant to the plants array 
function addnewplant() {

    const newplant = {

        id: Date.now(),
        name: inputname.value,
        scientificName: inputscientific.value,
        category: inputcategory.value,
        exposition: inputexposition.value,
        watering: inputwatering.value,
        quantity: Number(inputqty.value),
        price: Number(inputprice.value),
        image: inputimage.value

    };
    plants.unshift(newplant)
    paginate(plants, renderPlants);
    kpi(plants);


}



console.log(plants)




startapp();
addnewplant();














