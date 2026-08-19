
let apodImage = document.querySelector("#apod-image");
let apodVideo = document.querySelector("#apod-video");
let apodTitle = document.querySelector("#apod-title");
let apodExplanation = document.querySelector("#apod-explanation");
let apodDate = document.querySelector("#apod-date");
let apodDateDetail = document.querySelector("#apod-date-detail");
let apodDateInfo = document.querySelector("#apod-date-info");
let apodCopyright = document.querySelector("#apod-copyright");
let apodMediaType = document.querySelector("#apod-media-type");
let dateInput = document.querySelector("#apod-date-input");
let loadBtn = document.querySelector("#load-date-btn");
let todayBtn = document.querySelector("#today-apod-btn");
let launchesGrid = document.querySelector("#launches-grid");
let sections = document.querySelectorAll(".nav-link");
let section = document.querySelectorAll(".app-section");
let featuredLaunch = document.querySelector("#featured-launch");
let planetsGrid = document.querySelector("#planets-grid");
let planetDetails = document.querySelector("#planet-detail");
let tableBody =document.querySelector("#planet-comparison-tbody");
//! Navigation

for (let i = 0; i < sections.length; i++) {
  sections[i].addEventListener("click", function (e) {
    e.preventDefault();

    for (let j = 0; j < section.length; j++) {
      section[j].classList.add("hidden");
    }

    for (let k = 0; k < sections.length; k++) {
      sections[k].classList.remove("bg-blue-500/10", "text-blue-400");
      sections[k].classList.add("text-slate-300");
    }

    let sectionName = sections[i].getAttribute("data-section");

    document
      .querySelector(`[data-section="${sectionName}"].app-section`)
      .classList.remove("hidden");

    sections[i].classList.add("bg-blue-500/10", "text-blue-400");
  });
}


//!  NASA APOD 
async function loadToday(date) {
  let url = `https://api.nasa.gov/planetary/apod?api_key=t4CdSvBBOn5w8ubH7p40P9cwZbiHGzWUBKcQpZ2P`;
  if (date) {
    url += `&date=${date}`;
  }
  let res = await fetch(url);
  let data = await res.json();
  //  console.log(data);

  display(data);
}
function display(data) {
  apodTitle.innerHTML = data.title;
  apodExplanation.innerHTML = data.explanation;
  apodDate.innerHTML = `Astronomy Picture of the Day - ${data.date}`;
  apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
  apodDateInfo.innerHTML = data.date;
  apodMediaType.innerHTML = data.media_type;
  apodCopyright.innerHTML = `<i class="fa-solid fa-copyright"></i> Copyright : ${data.copyright}`;

  if (data.media_type === "image") {
    apodImage.classList.remove("hidden");
    apodVideo.classList.add("hidden");
    apodImage.src = data.url;
  } else if (data.media_type === "video") {
    apodImage.classList.add("hidden");
    apodVideo.classList.remove("hidden");
    apodVideo.src = data.url;
  }
}

loadBtn.addEventListener("click", function () {
  loadToday(dateInput.value);
});

todayBtn.addEventListener("click", function () {
  loadToday();
});

loadToday();


//! Launches

let dataList = [];
async function launches() {
  let res = await fetch(`https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`);
  let data = await res.json();
  // console.log(data.results[1]);
  dataList = data.results;

  displayLaunch();
}

launches();

function displayLaunch() {
  // console.log(dataList[0].image.image_url);
  let cartona = "";
  let launchDate = new Date(dataList[0].net);

  let formattedDate = launchDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  let formattedTime = launchDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  });

  let today = new Date();
  let daysLeft = Math.ceil((launchDate - today) / (1000 * 60 * 60 * 24));

  featuredLaunch.innerHTML = `<div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
              <div class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                        Go
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight" id="launchName">
                      ${dataList[0].name}
                    </h3>
                    <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${dataList[0].launch_service_provider.name}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${dataList[0].rocket.configuration.name}</span>
                      </div>
                    </div>
                    <div class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
                      <i class="fas fa-clock text-2xl text-blue-400"></i>
                      <div>
                        <p class="text-2xl font-bold text-blue-400">${daysLeft}</p>
                        <p class="text-xs text-slate-400">Days Until Launch</p>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${formattedDate}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${formattedTime} UTC</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${dataList[0].pad.location.name}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${dataList[0].pad.country.name}</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                      ${dataList[0].mission.description}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                        <i class="far fa-heart"></i>
                      </button>
                      <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                    <img class="w-full h-full object-cover" src="${dataList[0].image.image_url}" alt="${dataList[0].image.name}">
                    <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>`;

  for (let i = 1; i < dataList.length; i++) {
    // console.log(dataList[i].net);

    let launchDate = new Date(dataList[i].net);

    let formattedDate = launchDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });

    let formattedTime = launchDate.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    });

    cartona += ` <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
              <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
                <img class="w-full h-full object-cover" src="${dataList[i].image.image_url}" alt="${dataList[i].name}">
                <div class="absolute top-3 right-3">
                  <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                    Go
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                    ${dataList[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                   ${dataList[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formattedDate}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formattedTime} UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${dataList[i].rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${dataList[i].pad.location.name}</span>
                  </div>
                </div>
                <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                  <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                    Details
                  </button>
                  <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`;

    launchesGrid.innerHTML = cartona;
  }
}

//! Planets


let planetsList = [];
 async function planets(){
  
    let res = await fetch(`https://solar-system-opendata-proxy.vercel.app/api/planets`);
    let data = await res.json();
    console.log(data.bodies[0]);
    planetsList = data.bodies;


    displayPlanets();
    displayPlanetsTable();
 }

planets();

function displayPlanets(){
 let cartona ="";
 
 for(let i = 0; i < planetsList.length; i++){
  const distanceAU = (planetsList[i].semimajorAxis / 149597870.7).toFixed(2);
  
  cartona += `<div data-planet-id="${planetsList[i].id}" class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"             
              style="--planet-color: #eab308"
              onmouseover="this.style.borderColor='#eab30880'"
              onmouseout="this.style.borderColor='#334155'">
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="${planetsList[i].image}"
                  alt="${planetsList[i].name}"/>
              </div>
              <h4 class="font-semibold text-center text-sm">${planetsList[i].name}</h4>
              <p class="text-xs text-slate-400 text-center">${distanceAU} AU</p>
            </div>`
 }

 planetsGrid.innerHTML = cartona;
 let planetCards = document.querySelectorAll(".planet-card");
 for(let i = 0; i < planetCards.length; i++){
   planetCards[i].addEventListener("click" , function(e){
    
  let planetId = e.currentTarget.getAttribute("data-planet-id");

  let selectedPlanet = planetsList.find(
    planet => planet.id === planetId
  );
  planetDetail(selectedPlanet);
  })
 }
  
}

function planetDetail(planet){
  let cartona = "";

  cartona += `<div class="xl:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8">
              <div class="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0">
                <div class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6">
                  <img
                    id="planet-detail-image"
                    class="w-full h-full object-contain"
                    src="${planet.image}"
                    alt="${planet.description}"/>
                </div>
                <div class="flex-1">
                  <div class="flex items-center justify-between mb-3 md:mb-4">
                    <h3 id="planet-detail-name" class="text-2xl md:text-3xl font-space font-bold">
                     ${planet.name}
                    </h3>
                    <button class="w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                      <i class="far fa-heart"></i>
                    </button>
                  </div>
                  <p id="planet-detail-description" class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
                   ${planet.description}
                  </p>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
                <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                    <i class="fas fa-ruler text-xs"></i>
                    <span class="text-xs">Semimajor Axis</span>
                  </p>
                  <p id="planet-distance" class="text-sm md:text-lg font-semibold">
                    149.6M km
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                    <i class="fas fa-circle"></i>
                    Mean Radius
                  </p>
                  <p id="planet-radius" class="text-lg font-semibold">
                    ${planet.meanRadius} km
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                    <i class="fas fa-weight"></i>
                    Mass
                  </p>
                  <p id="planet-mass" class="text-lg font-semibold">
                    ${planet.mass.massValue} × 10^${planet.mass.massExponent} kg
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                    <i class="fas fa-compress"></i>
                    Density
                  </p>
                  <p id="planet-density" class="text-lg font-semibold">
                    ${planet.density} g/cm³
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                    <i class="fas fa-sync-alt"></i>
                    Orbital Period
                  </p>
                  <p id="planet-orbital-period" class="text-lg font-semibold">
                    ${planet.sideralOrbit} days
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                    <i class="fas fa-redo"></i>
                    Rotation Period
                  </p>
                  <p id="planet-rotation" class="text-lg font-semibold">
                    ${planet.sideralRotation} hours
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                    <i class="fas fa-moon"></i>
                    Moons
                  </p>
                  <p id="planet-moons" class="text-lg font-semibold">${planet.moons.length}</p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                    <i class="fas fa-arrows-alt-v"></i>
                    Gravity
                  </p>
                  <p id="planet-gravity" class="text-lg font-semibold">
                    ${planet.gravity} m/s²
                  </p>
                </div>
              </div>
            </div>
            <div class="space-y-6">
              <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-user-astronaut text-purple-400 mr-2"></i>
                  Discovery Info
                </h4>
                <div class="space-y-3 text-sm">
                  <div class="flex justify-between items-center py-2 border-b border-slate-700">
                    <span class="text-slate-400">Discovered By</span>
                    <span id="planet-discoverer" class="font-semibold text-right">${planet.discoveredBy}</span>
                  </div>
                  <div class="flex justify-between items-center py-2 border-b border-slate-700">
                    <span class="text-slate-400">Discovery Date</span>
                    <span id="planet-discovery-date" class="font-semibold">${planet.discoveryDate}</span>
                  </div>
                  <div class="flex justify-between items-center py-2 border-b border-slate-700">
                    <span class="text-slate-400">Body Type</span>
                    <span id="planet-body-type" class="font-semibold">${planet.bodyType}</span>
                  </div>
                  <div class="flex justify-between items-center py-2">
                    <span class="text-slate-400">Volume</span>
                    <span id="planet-volume" class="font-semibold">${planet.vol.volValue} × 10^${planet.vol.volExponent} km³</span>
                  </div>
                </div>
              </div>
              <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-lightbulb text-yellow-400 mr-2"></i>
                  Quick Facts
                </h4>
                <ul id="planet-facts" class="space-y-3 text-sm">
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300">Mass: ${planet.mass.massValue} × 10^${planet.mass.massExponent} kg</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300">Surface gravity: ${planet.gravity} m/s²</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300">Density: ${planet.density} g/cm³</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300">Axial tilt: ${planet.axialTilt}°</span>
                  </li>
                </ul>
              </div>
              <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-satellite text-blue-400 mr-2"></i>
                  Orbital Characteristics
                </h4>
                <div class="space-y-3 text-sm">
                  <div class="flex justify-between items-center py-2 border-b border-slate-700">
                    <span class="text-slate-400">Perihelion</span>
                    <span id="planet-perihelion" class="font-semibold">${(planet.perihelion / 1000000).toFixed(1)}M km</span>
                  </div>
                  <div class="flex justify-between items-center py-2 border-b border-slate-700">
                    <span class="text-slate-400">Aphelion</span>
                    <span id="planet-aphelion" class="font-semibold">${(planet.aphelion / 1000000).toFixed(1)}M km</span>
                  </div>
                  <div class="flex justify-between items-center py-2 border-b border-slate-700">
                    <span class="text-slate-400">Eccentricity</span>
                    <span id="planet-eccentricity" class="font-semibold">${planet.eccentricity}</span>
                  </div>
                  <div class="flex justify-between items-center py-2 border-b border-slate-700">
                    <span class="text-slate-400">Inclination</span>
                    <span id="planet-inclination" class="font-semibold">${planet.inclination.toFixed(2)}°</span>
                  </div>
                  <div class="flex justify-between items-center py-2 border-b border-slate-700">
                    <span class="text-slate-400">Axial Tilt</span>
                    <span id="planet-axial-tilt" class="font-semibold">${planet.axialTilt}°</span>
                  </div>
                  <div class="flex justify-between items-center py-2 border-b border-slate-700">
                    <span class="text-slate-400">Avg Temperature</span>
                    <span id="planet-temp" class="font-semibold">${planet.avgTemp}°C</span>
                  </div>
                  <div class="flex justify-between items-center py-2">
                    <span class="text-slate-400">Escape Velocity</span>
                    <span id="planet-escape" class="font-semibold">${(planet.escape / 1000).toFixed(2)} km/s</span>
                  </div>
                </div>
              </div>
              <button class="w-full py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors font-semibold">
                <i class="fas fa-book mr-2"></i>Learn More
              </button>
            </div>`

     planetDetails.innerHTML = cartona;      

}
   

function displayPlanetsTable(){
  let cartona ="";
  
  for(let i = 0; i < planetsList.length; i++){
    const distanceAU = (planetsList[i].semimajorAxis / 149597870.7).toFixed(2);
    cartona += `<tr class="hover:bg-slate-800/30 transition-colors">
                      <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10">
                        <div class="flex items-center space-x-2 md:space-x-3">
                          <div class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0" style="background-color: #eab308"></div>
                          <span class="font-semibold text-sm md:text-base whitespace-nowrap">${planetsList[i].name} nnnnnn</span>
                        </div>
                      </td>
                      <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                        ${distanceAU} AU
                      </td>
                      <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                        ${planetsList[i].meanRadius*2}
                      </td>
                      <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                        ${(planetsList[i].mass.massValue * 10 ** planet.mass.massExponent) / 5.972e24}
                      </td>
                      <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                        ${planetsList[i].sideralOrbit} years
                      </td>
                      <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                        ${planetsList[i].moons.length}
                      </td>
                      <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <span class="px-2 py-1 rounded text-xs bg-orange-500/50 text-orange-200"> ${planetsList[i].bodyType}</span>
                      </td>
               </tr>`;

     tableBody.innerHTML = cartona;               
  }
}



