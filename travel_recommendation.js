const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("searchbtn");
const clearBtn = document.getElementById("clearbtn");
const results = document.getElementById("results");

let travelData = {};

fetch("travel_recommendation_api.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        travelData = data;
    })
    .catch(function (error) {
        console.log(error);
    });
// fetch code...

searchBtn.addEventListener("click", searchRecommendations);

function searchRecommendations() {

    const keyword = searchInput.value.trim().toLowerCase();

    if (keyword.includes("beach")) {
        displayResults(travelData.beaches);

    } else if (keyword.includes("temple")) {
        displayResults(travelData.temples);

    } else if (keyword.includes("country")) {
        displayResults(travelData.countries);

    } else {
        results.innerHTML = "<h2>No results found.</h2>";
    }
}

function displayResults(places) {

    results.innerHTML = "";

    places.forEach(function (place) {

        results.innerHTML += `
            <div class="card">
                <img src="${place.imageUrl}" alt="${place.name}">
                <h2>${place.name}</h2>
                <p>${place.description}</p>
            </div>
        `;

    });

}
clearBtn.addEventListener("click", clearResults);
function clearResults() {

    searchInput.value = "";

    results.innerHTML = "";

}