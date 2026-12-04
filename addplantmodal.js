


const plantmodal = document.getElementById("plant-modal")
const openmodalbtn = document.getElementById("btn-open-modal")
const closemodalbtn= document.getElementById("btn-cancel-modal")
const plantform = document.getElementById("plant-form")
const inputname = document.getElementById("input-name")
const inputscientific = document.getElementById ("input-scientific")
const inputcategory = document.getElementById ("input-category")
const inputexposition = document.getElementById ("input-exposition")
const inputwatering = document.getElementById ("input-watering")
const inputqty = document.getElementById ("input-qty")
const inputprice = document.getElementById ("input-price")
const inputimage = document.getElementById ("input-image")
const closemodalsymbol = document.getElementById(" btn-close-modal")


export function openmodal() {

plantmodal.classList.remove("hidden");
plantmodal.classList.add("flex");
}

 export function closemodal() {
  plantmodal.classList.remove("flex");
  plantmodal.classList.add("hidden");

}
openmodalbtn.addEventListener("click", openmodal);
closemodalbtn.addEventListener("click", closemodal);





