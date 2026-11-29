
document.addEventListener("DOMContentLoaded", function () {
  
// POPULAR DESTINATION BUTTONS

const destinationButtons = document.querySelectorAll(".destination-btn");

destinationButtons.forEach(function (btn) {

    btn.addEventListener("click", function () {

        const selectedDestination = btn.dataset.destination;

        const destinationInput = document.getElementById("destination");

        destinationInput.value = selectedDestination;

        document.getElementById("planner").scrollIntoView({
            behavior: "smooth"
        });

        destinationInput.focus();

    });

});


    const button = document.getElementById("generateBtn");
    const result = document.getElementById("result");
    const bookingMessage = document.getElementById("bookingMessage");

    const destinationInput = document.getElementById("destination");

    // DESTINATION DATA FOR EXISTING CITIES

    const destinationData = {

        goa: {
            activities: [
                "Visit Baga Beach",
                "Explore Fort Aguada",
                "Relax at Calangute Beach",
                "Visit Basilica of Bom Jesus",
                "Explore Anjuna Beach"
            ],
            attractions: ["Baga Beach", "Fort Aguada", "Calangute Beach"],
            food: ["Goan Fish Curry", "Bebinca", "Goan Prawn Curry"],
            transport: ["Local Bus", "Taxi", "Scooter Rental"],
            costs: { hotel: 2000, food: 700, travel: 500, activities: 400 }
        },

        mumbai: {
            activities: [
                "Visit Gateway of India",
                "Explore Marine Drive",
                "Visit Siddhivinayak Temple",
                "Explore Elephanta Caves",
                "Visit Juhu Beach"
            ],
            attractions: ["Gateway of India", "Marine Drive", "Juhu Beach"],
            food: ["Vada Pav", "Pav Bhaji", "Mumbai Sandwich"],
            transport: ["Local Train", "Metro", "BEST Bus", "Taxi"],
            costs: { hotel: 2500, food: 800, travel: 700, activities: 500 }
        },

        jaipur: {
            activities: [
                "Explore Amer Fort",
                "Visit Hawa Mahal",
                "Explore City Palace",
                "Visit Jantar Mantar",
                "Explore Jal Mahal"
            ],
            attractions: ["Amer Fort", "Hawa Mahal", "City Palace"],
            food: ["Dal Baati Churma", "Ghewar", "Pyaaz Kachori"],
            transport: ["City Bus", "Auto Rickshaw", "Taxi"],
            costs: { hotel: 1800, food: 600, travel: 400, activities: 300 }
        },

        manali: {
            activities: [
                "Visit Hadimba Temple",
                "Explore Solang Valley",
                "Enjoy Mall Road",
                "Visit Vashisht Temple",
                "Explore Old Manali"
            ],
            attractions: ["Solang Valley", "Hadimba Temple", "Mall Road"],
            food: ["Siddu", "Thukpa", "Himachali Dham"],
            transport: ["Local Bus", "Taxi", "Rental Cab"],
            costs: { hotel: 2200, food: 700, travel: 700, activities: 400 }
        },

        pune: {
            activities: [
                "Visit Shaniwar Wada",
                "Explore Aga Khan Palace",
                "Visit Sinhagad Fort",
                "Explore Dagdusheth Temple",
                "Visit Saras Baug"
            ],
            attractions: ["Shaniwar Wada", "Aga Khan Palace", "Sinhagad Fort"],
            food: ["Misal Pav", "Puran Poli", "Mastani"],
            transport: ["PMPML Bus", "Metro", "Auto Rickshaw", "Cab"],
            costs: { hotel: 1500, food: 600, travel: 400, activities: 300 }
        }
    };

    // GENERAL ACTIVITIES FOR WORLDWIDE DESTINATIONS

    const generalActivities = [
        "Explore a popular landmark",
        "Discover the local culture",
        "Visit a famous sightseeing area",
        "Explore local shopping streets",
        "Enjoy a scenic location"
    ];

    const afternoonActivities = [
        "Enjoy local food and sightseeing",
        "Explore historical places",
        "Visit nearby shopping areas",
        "Discover scenic viewpoints",
        "Explore local culture"
    ];

    const eveningActivities = [
        "Enjoy a beautiful sunset",
        "Explore local markets",
        "Enjoy the local atmosphere",
        "Try local cuisine",
        "Enjoy an evening walk"
    ];

    // SAFE TEXT FOR HTML

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });
    }

    // COPY LINK FUNCTION

    async function copyLink(url, messageElement) {

        try {
            await navigator.clipboard.writeText(url);
            messageElement.textContent =
                "✅ Link copied! Paste it into Chrome.";
        } catch (error) {
            messageElement.textContent =
                "Copy this link manually: " + url;
        }
    }

    // TRANSPORT BOOKING SEARCH

    function searchTransport(type) {
     
      const startingCity = document.getElementById("startingCity").value.trim();
      if (!startingCity) {
    bookingMessage.textContent = "⚠️ Please enter your starting city!";
    return;
      }
      
       const destination = destinationInput.value.trim();
        const travelDate = document.getElementById("travelDate").value;
        const returnDate = document.getElementById("returnDate").value;

        if (!destination) {
            bookingMessage.textContent =
                "⚠️ Please enter a destination first!";
            return;
        }

        if (!travelDate) {
            bookingMessage.textContent =
                "⚠️ Please select your departure date!";
            return;
        }

        if (returnDate && returnDate <= travelDate) {
            bookingMessage.textContent =
                "⚠️ Return date must be later than departure date!";
            return;
        }

    const queries = {
    flight: "flights from " + startingCity + " to " + destination,
    train: "trains from " + startingCity + " to " + destination,
    bus: "buses from " + startingCity + " to " + destination
};

        let searchText =
            queries[type] + " departing on " + travelDate;

        if (returnDate) {
            searchText += " returning on " + returnDate;
        } else {
            searchText += " one way";
        }

        const searchUrl =
            "https://www.google.com/search?q=" +
            encodeURIComponent(searchText);

        bookingMessage.innerHTML = `
            <p>✅ ${type.toUpperCase()} search link ready!</p>
            <p>Journey: ${travelDate}</p>
            <p>Return: ${returnDate || "One-way journey"}</p>
            <button id="copyBookingBtn">
                Copy Booking Search Link
            </button>
            <p id="bookingCopyMessage"></p>
        `;

        document.getElementById("copyBookingBtn")
            .addEventListener("click", function () {
                copyLink(
                    searchUrl,
                    document.getElementById("bookingCopyMessage")
                );
            });
    }

    // BOOKING BUTTON EVENTS

    document.getElementById("flightBtn")
        ?.addEventListener("click", function () {
            searchTransport("flight");
        });

    document.getElementById("trainBtn")
        ?.addEventListener("click", function () {
            searchTransport("train");
        });

    document.getElementById("busBtn")
        ?.addEventListener("click", function () {
            searchTransport("bus");
        });

    // DIRECT BOOKING WEBSITES

    document.getElementById("irctcBtn")
        ?.addEventListener("click", function () {
            window.open(
                "https://www.irctc.co.in/nget/train-search",
                "_blank"
            );
        });

    document.getElementById("googleFlightsBtn")
        ?.addEventListener("click", function () {
            window.open(
                "https://www.google.com/travel/flights",
                "_blank"
            );
        });

    document.getElementById("redBusBtn")
        ?.addEventListener("click", function () {
            window.open(
                "https://www.redbus.in/",
                "_blank"
            );
        });

    // RETURN DATE VALIDATION

    const departureInput =
        document.getElementById("travelDate");

    const returnInput =
        document.getElementById("returnDate");

    departureInput?.addEventListener("change", function () {

        if (departureInput.value) {

            const nextDay = new Date(
                departureInput.value + "T00:00:00"
            );

            nextDay.setDate(nextDay.getDate() + 1);

            returnInput.min =
                nextDay.toISOString().split("T")[0];
        }

        if (
            returnInput.value &&
            returnInput.value <= departureInput.value
        ) {
            returnInput.value = "";
        }
    });

    // WORLDWIDE TRIP GENERATOR

    if (button) {

        button.addEventListener("click", function () {

            const destination =
                destinationInput.value.trim();

            const days =
                Number(document.getElementById("days").value);

            const budget =
                Number(document.getElementById("budget").value);

            // VALIDATION

            if (
                !destination ||
                !Number.isInteger(days) ||
                days <= 0 ||
                !Number.isFinite(budget) ||
                budget <= 0
            ) {
                result.textContent =
                    "⚠️ Please enter a destination, valid number of days and budget.";
                return;
            }

            if (days > 30) {
                result.textContent =
                    "⚠️ Please choose a trip duration of 30 days or less.";
                return;
            }

            const safeDestination = escapeHTML(destination);

            // FIND EXISTING DESTINATION OR USE GENERAL DATA

            const destinationKey =
                destination.split(",")[0].trim().toLowerCase();

            const specificData =
                destinationData[destinationKey];

            const activities =
                specificData
                    ? specificData.activities
                    : generalActivities.map(function (activity) {
                        return activity + " in " + safeDestination;
                    });

            // APPROXIMATE DAILY COSTS

            const estimate = specificData
                ? specificData.costs
                : {
                    hotel: 3500,
                    food: 1200,
                    travel: 1000,
                    activities: 800
                };

            const hotel = estimate.hotel * days;
            const food = estimate.food * days;
            const travel = estimate.travel * days;
            const activitiesCost = estimate.activities * days;

            const totalEstimatedCost =
                hotel + food + travel + activitiesCost;

            const dailyBudget = budget / days;
            const remainingBudget = budget - totalEstimatedCost;

            // SEARCH LINKS

            const mapsUrl =
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(destination + " tourist attractions");

            const hotelSearchUrl =
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent("hotels in " + destination);

            const restaurantSearchUrl =
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent("restaurants in " + destination);

            const weatherSearchUrl =
                "https://www.google.com/search?q=" +
                encodeURIComponent(destination + " weather forecast");

            const attractionSearchUrl =
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent("popular tourist attractions in " + destination);

            const foodSearchUrl =
                "https://www.google.com/search?q=" +
                encodeURIComponent("famous local food in " + destination);

            const transportSearchUrl =
                "https://www.google.com/search?q=" +
                encodeURIComponent("local transportation in " + destination);

            // START ITINERARY

            let itinerary = `
                <h3>✈️ Your ${safeDestination} Trip Plan</h3>
                <p>🗓️ Duration: ${days} days</p>
            `;

            // DAY-WISE ITINERARY

            for (let i = 1; i <= days; i++) {

                const index = (i - 1) % 5;

                itinerary += `
                    <div class="day">
                        <h4>Day ${i}</h4>

                        <p>🌅 Morning:
                        ${activities[index]}</p>

                        <p>☀️ Afternoon:
                        ${afternoonActivities[index]}</p>

                        <p>🌙 Evening:
                        ${eveningActivities[index]}</p>
                    </div>
                `;
            }

            // POPULAR ATTRACTIONS

            itinerary += `
                <h3>📍 Popular Attractions</h3>
            `;

            if (specificData) {

                itinerary += `
                    <ul>
                        ${specificData.attractions.map(function (item) {
                            return "<li>" + escapeHTML(item) + "</li>";
                        }).join("")}
                    </ul>
                `;

            } else {

                itinerary += `
                    <p>Explore popular attractions in ${safeDestination}.</p>
                    <button id="copyAttractionsBtn">
                        📍 Search Popular Attractions
                    </button>
                    <p id="attractionsMessage"></p>
                `;
            }

            // MAPS

            itinerary += `
                <h3>🗺️ Explore Destination on Map</h3>

                <button id="copyMapsBtn">
                    📍 Copy Google Maps Link
                </button>

                <p id="mapMessage"></p>
            `;

            // HOTEL SEARCH

            itinerary += `
                <h3>🏨 Find Hotels</h3>

                <button id="copyHotelBtn">
                    🏨 Copy Hotel Search Link
                </button>

                <p id="hotelMessage"></p>
            `;

            // RESTAURANT SEARCH

            itinerary += `
                <h3>🍽️ Find Restaurants</h3>

                <button id="copyRestaurantBtn">
                    🍽️ Copy Restaurant Search Link
                </button>

                <p id="restaurantMessage"></p>
            `;

            // WEATHER

            itinerary += `
                <h3>🌤️ Check Weather</h3>

                <button id="copyWeatherBtn">
                    🌤️ Copy Weather Search Link
                </button>

                <p id="weatherMessage"></p>
            `;

            // LOCAL FOOD

            itinerary += `
                <h3>🍴 Local Food to Try</h3>
            `;

            if (specificData) {

                itinerary += `
                    <ul>
                        ${specificData.food.map(function (item) {
                            return "<li>" + escapeHTML(item) + "</li>";
                        }).join("")}
                    </ul>
                `;

            } else {

                itinerary += `
                    <p>Discover local cuisine and popular dishes in ${safeDestination}.</p>
                    <button id="copyFoodBtn">
                        🍴 Search Local Food
                    </button>
                    <p id="foodMessage"></p>
                `;
            }

            // TRANSPORT OPTIONS

            itinerary += `
                <h3>🚕 Transportation Options</h3>
            `;

            if (specificData) {

                itinerary += `
                    <ul>
                        ${specificData.transport.map(function (item) {
                            return "<li>" + escapeHTML(item) + "</li>";
                        }).join("")}
                    </ul>
                `;

            } else {

                itinerary += `
                    <p>Check available local buses, trains, taxis and public transport.</p>
                    <button id="copyTransportBtn">
                        🚕 Search Local Transport
                    </button>
                    <p id="transportMessage"></p>
                `;
            }

            // EXPENSE BREAKDOWN

            itinerary += `
                <h3>💰 Estimated Expense Breakdown</h3>

                <p>🏨 Hotel: ₹${hotel.toLocaleString("en-IN")}</p>
                <p>🍽️ Food: ₹${food.toLocaleString("en-IN")}</p>
                <p>🚕 Travel: ₹${travel.toLocaleString("en-IN")}</p>
                <p>🎟️ Activities: ₹${activitiesCost.toLocaleString("en-IN")}</p>

                <h3>Estimated Total Cost: ₹${totalEstimatedCost.toLocaleString("en-IN")}</h3>

                <p>Your Budget: ₹${budget.toLocaleString("en-IN")}</p>

                <p>Daily Budget: ₹${dailyBudget.toFixed(2)}</p>

                <p>
                    ${remainingBudget >= 0
                        ? "✅ You are within your budget!"
                        : "⚠️ You are over your budget by ₹" +
                          Math.abs(remainingBudget).toLocaleString("en-IN")}
                </p>

                <p><small>
                    Note: Costs are approximate planning estimates in INR.
                    Actual prices depend on the destination, season and travel choices.
                    International travel costs may differ considerably.
                </small></p>

                <p>Have a wonderful journey! 🌍</p>
            `;

            // DISPLAY ITINERARY

            result.innerHTML = itinerary;

            // SMART TRAVEL RECOMMENDATIONS

            const smartRecommendations =
                document.getElementById("smartRecommendations");

            if (smartRecommendations) {

                smartRecommendations.innerHTML = `
                    <h2>✨ Smart Travel Recommendations</h2>

                    <ul>
                        <li>Check the weather before starting your journey.</li>
                        <li>Compare hotel prices before booking.</li>
                        <li>Explore local food and cultural experiences.</li>
                        <li>Keep some extra money for unexpected expenses.</li>
                        <li>Check local transport options before travelling.</li>
                    </ul>

                    <p>📍 Destination: ${safeDestination}</p>
                    <p>🗓️ Planned duration: ${days} days</p>
                `;
            }

            // BUDGET OPTIMIZATION

            const budgetOptimization =
                document.getElementById("budgetOptimization");

            if (budgetOptimization) {

                let suggestions = "";

                if (remainingBudget < 0) {

                    suggestions = `
                        <p>⚠️ Your estimated trip cost is above your budget.</p>
                        <ul>
                            <li>Compare affordable accommodation.</li>
                            <li>Choose economical local transport.</li>
                            <li>Look for free sightseeing attractions.</li>
                            <li>Compare restaurant prices.</li>
                            <li>Consider reducing your trip duration.</li>
                        </ul>
                    `;

                } else {

                    suggestions = `
                        <p>✅ Your estimated trip cost is within your budget.</p>
                        <ul>
                            <li>Keep some money for emergencies.</li>
                            <li>Compare prices before booking.</li>
                            <li>Look for discounts and affordable activities.</li>
                        </ul>
                    `;
                }

                budgetOptimization.innerHTML = `
                    <h2>💰 Budget Optimization</h2>
                    <p>Estimated remaining budget:
                    ₹${remainingBudget.toLocaleString("en-IN")}</p>
                    ${suggestions}
                `;
            }
// COPY BUTTON EVENTS

            const copyButtons = [
                ["copyMapsBtn", mapsUrl, "mapMessage"],
                ["copyHotelBtn", hotelSearchUrl, "hotelMessage"],
                ["copyRestaurantBtn", restaurantSearchUrl, "restaurantMessage"],
                ["copyWeatherBtn", weatherSearchUrl, "weatherMessage"],
                ["copyAttractionsBtn", attractionSearchUrl, "attractionsMessage"],
                ["copyFoodBtn", foodSearchUrl, "foodMessage"],
                ["copyTransportBtn", transportSearchUrl, "transportMessage"]
            ];

            copyButtons.forEach(function (item) {

                const copyButton =
                    document.getElementById(item[0]);

                if (copyButton) {

                    copyButton.addEventListener("click", function () {
                      const message =
                            document.getElementById(item[2]);

                        copyLink(item[1], message);
                    });
                }
            });

        });
    }

    console.log("TravelMate worldwide planner loaded successfully!");

});

 // BACK TO TOP BUTTON

document.addEventListener("DOMContentLoaded", function () {

    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});   