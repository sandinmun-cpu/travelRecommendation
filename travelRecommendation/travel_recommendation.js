let travelData = {};

// Fetch travel recommendation data from the JSON file
fetch("travel_recommendation_api.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to load travel data.");
        }

        return response.json();
    })
    .then(data => {
        travelData = data;
        console.log("Travel data loaded successfully:", travelData);
    })
    .catch(error => {
        console.error("Error loading JSON:", error);

        document.getElementById("message").textContent =
            "Unable to load recommendations. Please check your JSON file.";
    });


// Search function
function searchDestination() {

    const keyword = document
        .getElementById("searchInput")
        .value
        .trim()
        .toLowerCase();

    const results = document.getElementById("results");
    const message = document.getElementById("message");

    results.innerHTML = "";
    message.textContent = "";

    if (keyword === "") {
        message.textContent = "Please enter a keyword.";
        return;
    }

    let recommendations = [];

    // Accept beach and beaches
    if (keyword === "beach" || keyword === "beaches") {
        recommendations = travelData.beaches || [];
    }

    // Accept temple and temples
    else if (keyword === "temple" || keyword === "temples") {
        recommendations = travelData.temples || [];
    }

    // Accept country and countries
    else if (keyword === "country" || keyword === "countries") {
        recommendations = travelData.countries || [];
    }

    else {
        message.textContent =
            "No recommendations found. Please search for beach, temple, or country.";
        return;
    }

    if (recommendations.length === 0) {
        message.textContent = "No recommendations available.";
        return;
    }

    displayResults(recommendations);

}


// Display recommendation results
function displayResults(recommendations) {

    const results = document.getElementById("results");

    results.innerHTML = "";

    recommendations.forEach(place => {

        const card = document.createElement("div");

        card.className = "result-card";

        const image = document.createElement("img");
        image.src = place.imageUrl;
        image.alt = place.name;

        const heading = document.createElement("h2");
        heading.textContent = place.name;

        const description = document.createElement("p");
        description.textContent = place.description;

        card.appendChild(image);
        card.appendChild(heading);
        card.appendChild(description);

        results.appendChild(card);

    });

}


// Reset function
function clearResults() {

    document.getElementById("searchInput").value = "";

    document.getElementById("results").innerHTML = "";

    document.getElementById("message").textContent = "";

}