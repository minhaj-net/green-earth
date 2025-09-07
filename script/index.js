const loadCetegory = () => {
  const url = `https://openapi.programming-hero.com/api/categories`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      displayCetegory(data.categories);
    });
};

const displayCetegory = (categories) => {
  const cetegoryContainer = document.getElementById("cetegory-container");
  cetegoryContainer.innerHTML = "";
  for (let category of categories) {
    // console.log(category.id);
    const newEl = document.createElement("div");
    newEl.innerHTML = `
     <button  id="${category.id}" class=" category-btn btn btn-wide flex flex-row !border-none hover:bg-[#15803D]">
            ${category.category_name}
            </button>
    `;
    cetegoryContainer.append(newEl);
  }
  cetegoryContainer.addEventListener("click", (e) => {
    loaddiffcategoryCard(e.target.id);
    const allCateBTn = document.querySelectorAll(".category-btn");
    allCateBTn.forEach((btn) => {
      btn.classList.remove("btn-active", "btn-active-custom");
    });
    e.target.classList.add("btn-active", "btn-active-custom");
  });
};

// Functionality for ALl Trees Button here
const loadAllTrees = () => {
  const url = `https://openapi.programming-hero.com/api/plants`;
  fetch(url)
    .then((res) => res.json())
    .then((card) => displayAllCard(card.plants));
};

const displayAllCard = (cards) => {
  const allCardContainer = document.getElementById("all-card-container");
  allCardContainer.innerHTML = "";
  cards.forEach((card) => {
    const cardElement = document.createElement("div");
    cardElement.innerHTML = `
      <div class="w-full h-full rounded-xl p-3">
            <div class="flex w- justify-center 
            items-center mb-3  w-full h-[200px] 
            rounded-lg">
             <img class="w-full h-[190px] rounded-lg" src="${card.image}" alt="">
            </div>
            <h3 onclick="loadCradDetails(${card.id})" class="font-semibold text-[14px] text-[#1F2937]">${card.name}</h3>
            <p class="text-[12px] text-gray-500 mb-2">
             ${card.description}
            </p>
            <span class="flex justify-between items-center">
              <button class="btn !bg-[#dcfce7] !rounded-lg">${card.category}</button>
              <h4><i class="fa-solid fa-bangladeshi-taka-sign"></i>${card.price}</h4>
            </span>
            <button  class="btn btn-block !rounded-full !text-white !bg-[#15803D] mt-2 add-to-card">
              Add to Cart
            </button>
          </div>
    `;
    allCardContainer.append(cardElement);
  });
};

//differnt category btn cliked event and show card
const loaddiffcategoryCard = (id) => {
  const url = `https://openapi.programming-hero.com/api/category/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((diffcategory) => {
      displayCardCategory(diffcategory.plants);
    });
};

const displayCardCategory = (plants) => {
  const allCatContainer = document.getElementById("all-card-container");
  allCatContainer.innerHTML = "";
  plants.forEach((plant) => {
    const newEl = document.createElement("div");
    newEl.innerHTML = `
    <div class="w-full h-full rounded-xl p-3 shadow-lg">
            <div class="flex justify-center  items-center w-full h-[200px] rounded-lg mb-3">
                <img class="w-full h-[190px] rounded-lg" src="${plant.image}" alt="">
            </div>
            <h3 onclick="loadCradDetails(${plant.id})" class="font-semibold text-[14px] text-[#1F2937]">${plant.name}</h3>
            <p class="text-[12px] text-gray-500 mb-2">
             ${plant.description}
            </p>
            <span class="flex justify-between items-center">
              <button class="btn !bg-[#dcfce7] !rounded-lg">${plant.category}</button>
              <h4><i class="fa-solid fa-bangladeshi-taka-sign"></i>${plant.price}</h4>
            </span>
            <button id="add-to-card"  class="btn btn-block !rounded-full !text-white !bg-[#15803D] mt-2 ">
              Add to Cart
            </button>
          </div>
      `;

    allCatContainer.append(newEl);
  });
};

// for modal in card title

const loadCradDetails = (id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayCradDetails(data.plants));
};

const displayCradDetails = (details) => {
  const detailsContainer = document.getElementById("details-container");
  detailsContainer.innerHTML = `
  <h3 class="font-bold text-xl mb-3 ">${details.name}</h3>
            <div class="p-3 mb-2 ">
                <img class="w-full h-[190px] rounded-xl" src="${details.image}" alt="">
            </div>
              <h4 class=" mb-2 font-normal text-md"><span class="font-semibold text-md">Category</span> : ${details.category} </h4>
              <h4 class="mb-2"><span class="font-semibold text-md">Price</span>: <span></span>  <i class="fa-solid fa-bangladeshi-taka-sign"></i>${details.price}</h4>
              <p class="mb-2"> <span class="font-semibold text-md">Describtion: </span>${details.description} </p>
  `;
  // console.log(detailsContainer);
  document.getElementById("details_modal").showModal();
};

// const addToCartBtn = document.querySelectorAll(".add-to-card");
// console.log(addToCartBtn);

loadAllTrees();

loadCetegory();
