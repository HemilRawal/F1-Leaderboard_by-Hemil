document.addEventListener("DOMContentLoaded", function () {

    // DRIVER LIST
    const driverList = document.getElementById("driver-list");
    const topdriver = document.getElementById("top-driver");

   fetch("https://api.jolpi.ca/ergast/f1/current/driverStandings.json")
  .then(response => response.json())
  .then(data => {
    const drivers = data.MRData.StandingsTable.StandingsLists[0].DriverStandings;

    driverList.innerHTML = "";

    // 1️⃣ Fill top 10 list
    for (let i = 0; i < 10; i++) {
        const driver = drivers[i];

        const li = document.createElement("li");

        li.textContent =
            driver.Driver.givenName + " " +
            driver.Driver.familyName + " - " +
            driver.points + " pts";

        driverList.appendChild(li);
    }

    // 2️⃣ Fill top driver card
    topdriver.innerHTML = "";

    const tdriver = drivers[0]; 

    const name = document.createElement("li");
    name.textContent =
        "Name: " +
        tdriver.Driver.givenName + " " +
        tdriver.Driver.familyName;

    const team = document.createElement("li");
    team.textContent =
        "Team: " +
        tdriver.Constructors[0].name;

    const points = document.createElement("li");
    points.textContent =
        "Points: " +
        tdriver.points;

    topdriver.appendChild(name);
    topdriver.appendChild(team);
    topdriver.appendChild(points);
});

    // CONSTRUCTOR LIST
    const constructorList = document.getElementById("constructor-list");
    const topconstructor = document.getElementById("top-constructor");

    fetch("https://api.jolpi.ca/ergast/f1/current/constructorStandings.json")
        .then(response => response.json())
        .then(data => {
            const constructors = data.MRData.StandingsTable.StandingsLists[0].ConstructorStandings;

            constructorList.innerHTML = "";
            console.log(constructors);

            for (let i = 0; i < 10; i++) {
                const team = constructors[i];

                const li = document.createElement("li");

                li.textContent =
                    team.Constructor.name + " - " +
                    team.points + " pts";

                constructorList.appendChild(li);
            }

    //TOP CONSTRUCTOR
    topconstructor.innerHTML = "";
    const tconstructor = constructors[0];

    

    const team = document.createElement("li");
    team.textContent =
        "Team: " +
        tconstructor.Constructor.name + " ";

    const points = document.createElement("li");
    points.textContent =
        "Points: " +
        tconstructor.points;

    
    topconstructor.appendChild(team);
    topconstructor.appendChild(points);


        });

});

const gpWinner = document.getElementById("gp-winner");

fetch("https://api.jolpi.ca/ergast/f1/current/last/results.json")
  .then(response => response.json())
  .then(data => {
    const race = data.MRData.RaceTable.Races[0];
    const winner = race.Results[0];

    gpWinner.innerHTML = "";

    const name = document.createElement("li");
    name.textContent =
        "Name: " +
        winner.Driver.givenName + " " +
        winner.Driver.familyName;

    const raceName = document.createElement("li");
    raceName.textContent =
        "Race: " +
        race.raceName;

    const team = document.createElement("li");
    team.textContent =
        "Team: " +
        winner.Constructor.name;

    gpWinner.appendChild(name);
    gpWinner.appendChild(raceName);
    gpWinner.appendChild(team);
});