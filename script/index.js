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
     <button  id="${category.id}" class=" category-btn btn btn-wide !border-none hover:bg-[#15803D]">
            ${category.category_name}
            </button>
    `;
    cetegoryContainer.append(newEl);
  }
  cetegoryContainer.addEventListener("click", (e) => {
    // console.log(e.target.id);
    loaddiffcategoryCard(e.target.id);
    // const allBtn = document.querySelectorAll(".category-btn");
    // console.log(allBtn);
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
            <div class="flex w- justify-center items-center mb-3  w-[250px] h-[200px] rounded-lg border">
              <img
               ${card.image}
              />
            </div>
            <h3 class="font-semibold text-[14px] text-[#1F2937]">${card.name}</h3>
            <p class="text-[12px] text-gray-500 mb-2">
             ${card.description}
            </p>
            <span class="flex justify-between items-center">
              <button class="btn !bg-[#dcfce7] !rounded-lg">${card.category}</button>
              <h4><i class="fa-solid fa-bangladeshi-taka-sign"></i>${card.price}</h4>
            </span>
            <button class="btn btn-block !rounded-full !bg-[#15803D] mt-2">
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
    .then((diffcategory) => displayCardCategory(diffcategory.plants));
};

const displayCardCategory = (plants) => {
  console.log(plants);
  const allCatContainer = document.getElementById("all-card-container");
  // console.log(allCatContainer);
  allCatContainer.innerHTML = "";
  plants.forEach((plant) => {
    const newEl = document.createElement("div");
    newEl.innerHTML = `
    <div class="w-full h-full rounded-xl p-3">
            <div class="flex justify-center border items-center w-[250px] h-[200px] rounded-lg mb-3">
              <img
               ${plant.image}
              />
            </div>
            <h3 class="font-semibold text-[14px] text-[#1F2937]">${plant.name}</h3>
            <p class="text-[12px] text-gray-500 mb-2">
             ${plant.description}
            </p>
            <span class="flex justify-between items-center">
              <button class="btn !bg-[#dcfce7] !rounded-lg">${plant.category}</button>
              <h4><i class="fa-solid fa-bangladeshi-taka-sign"></i>${plant.price}</h4>
            </span>
            <button class="btn btn-block !rounded-full !bg-[#15803D] mt-2">
              Add to Cart
            </button>
          </div>
      `;

    allCatContainer.append(newEl);
  });
};

loadAllTrees();

loadCetegory();
