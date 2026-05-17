let districts = [];

fetch('data.json')

.then(response => response.json())

.then(data => {

    districts = data;

    displayDistricts(districts);

});



function displayDistricts(data){

    const container = document.getElementById("district-container");

    container.innerHTML = "";



    data.forEach(district => {

        container.innerHTML += `

        <div class="card">

            <div class="card-content">

                <h2>${district.name}</h2>

                <p><strong>🍛 Famous Food:</strong> ${district.food}</p>

                <p><strong>🏞️ Tourist Place:</strong> ${district.place}</p>

            </div>

        </div>

        `;

    });

}



/* Search Function */

document.getElementById("search")

.addEventListener("input", function(){

    let value = this.value.toLowerCase();



    let filtered = districts.filter(district =>

        district.name.toLowerCase().includes(value)

    );



    displayDistricts(filtered);

});