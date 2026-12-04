

//kpi stats 

export function kpi( plants ) {
  console.log ( plants)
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


