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
        applyFilters();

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
const inputqty = document.getElementById("input-qty")
const inputprice = document.getElementById("input-price")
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
const resetfiltersbtn = document.getElementById("btn-reset-filters");


// apply the search, category and sort, then redraw
function applyFilters() {
    const searched = searchPlants(plants, searchinput.value);
    const filtered = filterByCategory(searched, filtercategory.value);
    const sorted = sortPlants(filtered, sortselect.value);

    renderPlants(sorted);
    kpi(plants);
}







// open the modal empty if i want to  add, filled if i want to edit  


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
        inputimage.value = plant.image || "";
        modaltitle.textContent = "Edit plant";
    } else {
        modaltitle.textContent = "Add plant";
    }

    plantmodal.classList.remove("hidden");
    plantmodal.classList.add("flex");
    inputname.focus();

}

function closemodal() {
    plantmodal.classList.remove("flex");
    plantmodal.classList.add("hidden");
    editingId = null;
}

openmodalbtn.addEventListener("click", () => openmodal());
closemodalbtn.addEventListener("click", closemodal);
closemodalsymbol.addEventListener("click", closemodal);

// close with a click on the dark background or with Escape
plantmodal.addEventListener("click", (event) => {
    if (event.target === plantmodal) closemodal();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !plantmodal.classList.contains("hidden")) {
        closemodal();
    }
});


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






// adding a new plant  or updating a plant in the plants array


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

        // show the full list so the new plant is not hidden by a filter
        searchinput.value = "";
        filtercategory.value = "all";
    }

    applyFilters();
    closemodal();
    plantform.reset();

}






// edit and delete buttons 
const plantgrid = document.getElementById("plants-grid");

plantgrid.addEventListener("click", (event) => {
    const card = event.target.closest(".card");
    if (!card) return;

    // finding the plant index by comparing the id 

    const id = card.dataset.id;
    const index = plants.findIndex((plant) => plant.id === id);
    if (index === -1) return;

    // edit
    if (event.target.closest(".edit")) {
        openmodal(plants[index]);
    }

    // delete
    if (event.target.closest(".delete")) {
        if (!window.confirm("Delete " + plants[index].name + "?")) return;
        plants.splice(index, 1);
        applyFilters();
    }
});


Weather();


//  search box


searchinput.addEventListener("input", applyFilters);

// choose a category
filtercategory.addEventListener("change", applyFilters);

// when I choose a sort
sortselect.addEventListener("change", applyFilters);

// empty state: put the three controls back to default
resetfiltersbtn.addEventListener("click", () => {
    searchinput.value = "";
    filtercategory.value = "all";
    sortselect.value = "name-asc";
    applyFilters();
});


startapp();



 


