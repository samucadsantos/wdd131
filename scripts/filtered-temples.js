const temples = [
  {
    templeName: "Aba Nigeria",
    location: "Aba, Nigeria",
    dedicated: "2005, August, 7",
    area: 11500,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
  },
  {
    templeName: "Manti Utah",
    location: "Manti, Utah, United States",
    dedicated: "1888, May, 21",
    area: 74792,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
  },
  {
    templeName: "Payson Utah",
    location: "Payson, Utah, United States",
    dedicated: "2015, June, 7",
    area: 96630,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
  },
  {
    templeName: "Yigo Guam",
    location: "Yigo, Guam",
    dedicated: "2020, May, 2",
    area: 6861,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
  },
  {
    templeName: "Washington D.C.",
    location: "Kensington, Maryland, United States",
    dedicated: "1974, November, 19",
    area: 156558,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
  },
  {
    templeName: "Lima Perú",
    location: "Lima, Perú",
    dedicated: "1986, January, 10",
    area: 9600,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
  },
  {
    templeName: "Mexico City Mexico",
    location: "Mexico City, Mexico",
    dedicated: "1983, December, 2",
    area: 116642,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
  },
  {
    templeName: "São Paulo Brazil",
    location: "São Paulo, Brazil",
    dedicated: "1978, October, 30",
    area: 59246,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/sao-paulo-brazil/400x250/sao-paulo-brazil-temple-lds-187030-wallpaper.jpg"
  },
  {
    templeName: "Recife Brazil",
    location: "Recife, Pernambuco, Brazil",
    dedicated: "2000, December, 15",
    area: 37200,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/recife-brazil/400x250/recife-brazil-temple-lds-700205-wallpaper.jpg"
  },
  {
    templeName: "Curitiba Brazil",
    location: "Curitiba, Paraná, Brazil",
    dedicated: "2008, June, 1",
    area: 27850,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/curitiba-brazil/400x250/curitiba-brazil-temple-lds-852263-wallpaper.jpg"
  },
  {
    templeName: "Rome Italy",
    location: "Rome, Italy",
    dedicated: "2019, March, 10",
    area: 41010,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/rome-italy/2019/400x250/1-Rome-Temple-2160936.jpg"
  },
  {
    templeName: "St. George Utah",
    location: "St. George, Utah, United States",
    dedicated: "1877, April, 6",
    area: 143969,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/st-george-utah/400x250/st-george-temple-lds-149536-wallpaper.jpg"
  }
];

// The "dedicated" value starts with the year: "2005, August, 7"
function getDedicatedYear(temple) {
    return parseInt(temple.dedicated.split(",")[0], 10);
}

const filters = {
    home: () => true,
    old: (temple) => getDedicatedYear(temple) < 1900,
    new: (temple) => getDedicatedYear(temple) > 2000,
    large: (temple) => temple.area > 90000,
    small: (temple) => temple.area < 10000
};

const templesList = document.querySelector(".temples-list");
const galleryTitle = document.querySelector("#gallery-title");
const filterLinks = document.querySelectorAll("nav a[data-filter]");

function createTempleCard(temple) {
    const card = document.createElement("section");
    const name = document.createElement("h2");
    const location = document.createElement("p");
    const dedicated = document.createElement("p");
    const area = document.createElement("p");
    const image = document.createElement("img");

    card.classList.add("temple-card");

    name.textContent = temple.templeName;
    location.innerHTML = `<span class="label">Location:</span> ${temple.location}`;
    dedicated.innerHTML = `<span class="label">Dedicated:</span> ${temple.dedicated}`;
    area.innerHTML = `<span class="label">Size:</span> ${temple.area.toLocaleString("en-US")} sq ft`;

    image.setAttribute("src", temple.imageUrl);
    image.setAttribute("alt", `${temple.templeName} Temple`);
    image.setAttribute("loading", "lazy");
    image.setAttribute("width", "400");
    image.setAttribute("height", "250");

    card.append(name, location, dedicated, area, image);

    return card;
}

function displayTemples(list) {
    templesList.innerHTML = "";

    if (list.length === 0) {
        templesList.innerHTML = `<p class="empty">No temples found.</p>`;
        return;
    }

    list.forEach((temple) => {
        templesList.appendChild(createTempleCard(temple));
    });
}

filterLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

        filterLinks.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");

        galleryTitle.textContent = link.textContent;
        displayTemples(temples.filter(filters[link.dataset.filter]));

        // Close the mobile menu after choosing a filter
        button.classList.remove("open");
        nav.classList.remove("open");
    });
});

// Hamburger menu
const button = document.querySelector("#toggle-nav");
const nav = document.querySelector("nav ul");

button.addEventListener("click", () => {
    button.classList.toggle("open");
    nav.classList.toggle("open");
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) {
        button.classList.remove("open");
        nav.classList.remove("open");
    }
});

displayTemples(temples);
