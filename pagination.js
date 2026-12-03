export function paginate(plants, renderPlants, currentPage = 1) {

    const pagination = document.querySelector("#pagination");
    const itemsPerPage = 20;
    const totalPages = Math.ceil(plants.length / itemsPerPage);

    // show plants on the actual page 


    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    const plantsPage = plants.slice(startIndex, endIndex);

    renderPlants(plantsPage);

    // create bottons


    pagination.innerHTML = "";
    for (let i = 1; i <= totalPages; i++) {

        const button = document.createElement("button");

        button.textContent = i;

        if (i === currentPage) {
            button.className = "px-4 py-2 rounded-lg text-sm font-medium bg-teal-800 text-white";
        } else {
            button.className = "px-4 py-2 rounded-lg text-sm font-medium bg-white border border-stone-200 hover:bg-stone-100";
        }

        button.addEventListener("click", () => {
            paginate(plants, renderPlants, i);
        });

        pagination.appendChild(button);
    }
}