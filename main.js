import { getPlants } from './api.js';
import { renderPlants, showError } from './render.js';
import { kpi } from './kpi.js';
import { validateName, validateQuantite, validatePrice } from './validation.js';
import { searchPlants } from './search.js';
import { filterByCategory, sortPlants } from './filtre.js';
import { Weather } from './weather.js';


let plants = [];


let editingId = null;


async function startapp() {
    try {
        const loadedPlants = await getPlants();
        plants.push(...loadedPlants);
        renderPlants(plants);
        kpi(plants);

    } catch (error) {
        console.error('Could not load the plants:', error);
        showError();
    }


    
}


// modal and form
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
const messageScientific = document.querySelector("#scientific-error");
const messageQty = document.querySelector("#qty-error");
const messagePrice = document.querySelector("#price-error");
const modaltitle = document.getElementById("modal-title");
const searchinput = document.getElementById("search-input");
const filtercategory = document.getElementById("filter-category");
const sortselect = document.getElementById("sort-select");


// open the modal (empty for add, filled for edit)
function openmodal(plant) {
    plantform.reset();
    messageName.textContent = "";
    messageScientific.textContent = "";
    messageQty.textContent = "";
    messagePrice.textContent = "";

    editingId = null;

    if (plant) {
        editingId = plant.id;
        inputname.value = plant.name;
        inputscientific.value = plant.scientificName;
        inputcategory.value = plant.category;
        inputexposition.value = plant.exposition;
        inputwatering.value = plant.watering;
        inputqty.value = plant.quantity;
        inputprice.value = plant.price;
        inputimage.value = plant.image;
        modaltitle.textContent = "Edit plant";
    } else {
        modaltitle.textContent = "Add plant";
    }

    plantmodal.classList.remove("hidden");
    plantmodal.classList.add("flex");
}

export function closemodal() {
    plantmodal.classList.remove("flex");
    plantmodal.classList.add("hidden");
    editingId = null;
}

openmodalbtn.addEventListener("click", () => openmodal());
closemodalbtn.addEventListener("click", closemodal);
closemodalsymbol.addEventListener("click", closemodal);


// validate the form, then add or update
plantform.addEventListener("submit", (event) => {
    event.preventDefault()

    const nameIsValid = validateName(inputname, messageName);
    const scientificIsValid = validateName(inputscientific, messageScientific);
    const qtyIsValid = validateQuantite(inputqty, messageQty);
    const priceIsValid = validatePrice(inputprice, messagePrice);

    if (!nameIsValid || !scientificIsValid || !qtyIsValid || !priceIsValid) return;

    addnewplant();
});


// adding or updating a plant in the plants array
function addnewplant() {

    let id = String(Date.now());
    if (editingId) {
        id = editingId;
    }

    const newplant = {

        id: id,
        name: inputname.value.trim(),
        scientificName: inputscientific.value.trim(),
        category: inputcategory.value,
        exposition: inputexposition.value,
        watering: inputwatering.value,
        quantity: Number(inputqty.value),
        price: Number(inputprice.value),
        image: inputimage.value.trim()

    };

    if (editingId) {
        const index = plants.findIndex((plant) => plant.id === editingId);
        if (index !== -1) {
            plants[index] = newplant;
        }
    } else {
        plants.unshift(newplant);
    }

    renderPlants(plants);
    kpi(plants);
    closemodal();
    plantform.reset();

}






// edit and delete buttons
const plantgrid = document.getElementById("plants-grid");

plantgrid.addEventListener("click", (event) => {
    const card = event.target.closest(".card");
    if (!card) return;

    // the id in the HTML is always a string
    const id = card.dataset.id;
    const index = plants.findIndex((plant) => plant.id === id);
    if (index === -1) return;

    // edit
    if (event.target.closest(".edit")) {
        openmodal(plants[index]);
    }

    // delete
    if (event.target.closest(".delete")) {
        plants.splice(index, 1);
        renderPlants(plants);
        kpi(plants);
    }
});


Weather();


//  search box


searchinput.addEventListener("input", () => {
    const searched = searchPlants(plants, searchinput.value);
    const filtered = filterByCategory(searched, filtercategory.value);
    const sorted = sortPlants(filtered, sortselect.value);

    renderPlants(sorted);
    kpi(plants);
});

//  choose a category
filtercategory.addEventListener("change", () => {
    const searched = searchPlants(plants, searchinput.value);
    const filtered = filterByCategory(searched, filtercategory.value);
    const sorted = sortPlants(filtered, sortselect.value);




    renderPlants(sorted);
    kpi(plants);
});


// when I choose a sort
sortselect.addEventListener("change", () => {
    const searched = searchPlants(plants, searchinput.value);
    const filtered = filterByCategory(searched, filtercategory.value);
    const sorted = sortPlants(filtered, sortselect.value);

    renderPlants(sorted);
    kpi(plants);
});


startapp();



 




