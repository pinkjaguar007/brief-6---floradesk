
//kpi stats

export function kpi(plants) {
    const kpirefs = document.getElementById('kpi-refs');
    const kpiqty = document.getElementById('kpi-qty');
    const kpivalue = document.getElementById('kpi-value');
    const stocknote = document.getElementById('stock-note');

    let totalplants = 0;
    let plantqty = 0;
    let plantvalue = 0;
    let outofstock = 0;

    plants.forEach((plant) => {

        // kpi refs
        if (plant.quantity > 0) {
            totalplants++;
        }

        // kpi qty
        plantqty = plantqty + plant.quantity;

        // kpi value
        plantvalue = plantvalue + plant.price * plant.quantity;

        // plants that need restocking first
        if (plant.quantity === 0) {
            outofstock++;
        }
    });

    kpirefs.textContent = totalplants;
    kpiqty.textContent = plantqty.toLocaleString("en-US") + " units";
    kpivalue.textContent = plantvalue.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + " DH";

    // a small restock reminder above the inventory
    if (outofstock > 0) {
        stocknote.textContent = outofstock + " out of stock";
        stocknote.classList.remove("hidden");
    } else {
        stocknote.classList.add("hidden");
    }
}
