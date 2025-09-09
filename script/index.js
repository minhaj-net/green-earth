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
     <li  id="${category.id}" class=" category-btn p-2 rounded-sm pl-2 flex flex-row border-none hover:bg-[#15803D]">
            ${category.category_name}
            </li>
    `;
    cetegoryContainer.append(newEl);
  }
  cetegoryContainer.addEventListener("click", (e) => {
    showLoading();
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
    // console.log(card.id);
    const cardElement = document.createElement("div");
    cardElement.innerHTML = `
      <div id="${card.id}" class="w-full h-full mb-3 bg-white rounded-xl p-3">
            <div class="flex w- justify-center 
            items-center mb-3  w-full h-[200px] 
            rounded-lg">
             <img class="w-full h-[190px] rounded-lg" src="${card.image}" alt="">
            </div>
            <h3 onclick="loadCradDetails(${card.id})" class="font-semibold text-[14px] text-[#1F2937]">${card.name}</h3>
            <p class="h-[80px] text-[12px] text-gray-500 mb-2">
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
    <div id="${plant.id}" class="w-full h-full mb-3 bg-white rounded-xl p-3 shadow-lg">
            <div class="flex justify-center  items-center w-full h-[200px] rounded-lg mb-3">
                <img class="w-full h-full rounded-lg" src="${plant.image}" alt="">
            </div>
            <h3 onclick="loadCradDetails(${plant.id})" class="font-semibold text-[14px] text-[#1F2937]">${plant.name}</h3>
            <p class="h-[80px] text-[12px] text-gray-500 mb-2">
             ${plant.description}
            </p>
            <span class="flex justify-between items-center">
              <button class="btn !bg-[#dcfce7] !rounded-lg">${plant.category}</button>
              <h4><i class="fa-solid fa-bangladeshi-taka-sign"></i>${plant.price}</h4>
            </span>
            <button class="btn btn-block !rounded-full !text-white !bg-[#15803D] mt-2 ">
              Add to Cart
            </button>
          </div>
      `;

    allCatContainer.append(newEl);
  });
};
let addBtn = [];

// add to cart butom click handler
const allCatContainer = document.getElementById("all-card-container");
allCatContainer.addEventListener("click", (e) => {
  if (e.target.innerText === "Add to Cart") {
    handleAddToCart(e);
    const cardName = e.target.parentNode.childNodes[3].innerText;
    alert(cardName + " has been added to the cart.");
    // console.log(addBtn);
    /*
    const totalPrice = document.getElementById("total-price").innerText;
    const cardPrice = e.target.parentNode.childNodes[7].childNodes[3].innerText;
    // console.log(cardPrice);
    const sum = Number(totalPrice) + Number(cardPrice);
    document.getElementById("total-price").innerText = sum;
    */
  }
});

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
            <div class="p-3 mb-2 w-full h-[240px]">
                <img class="w-full h-full rounded-xl" src="${details.image}" alt="">
            </div>
              <h4 class=" mb-2 font-normal text-md"><span class="font-semibold text-md">Category</span> : ${details.category} </h4>
              <h4 class="mb-2"><span class="font-semibold text-md">Price</span>: <span></span>  <i class="fa-solid fa-bangladeshi-taka-sign"></i>${details.price}</h4>
              <p class="mb-2"> <span class="font-semibold text-md">Describtion: </span>${details.description} </p>
  `;
  document.getElementById("details_modal").showModal();
};

const handleAddToCart = (e) => {
  const cardPrice = e.target.parentNode.childNodes[7].childNodes[3].innerText;
  const cardName = e.target.parentNode.childNodes[3].innerText;
  const cardId = e.target.parentNode.id;
  addBtn.push({
    cardId: cardId,
    cardName: cardName,
    cardPrice: cardPrice,
  });
  displayYourCart(addBtn);

  document.getElementById("total-price").innerText = addBtn.reduce(
    (a, i) => a + Number(i.cardPrice),
    0
  );
};
const displayYourCart = (addBtn) => {
  const cartHere = document.getElementById("add-to-card-btn");
  cartHere.innerHTML = "";
  addBtn.forEach((cart) => {
    const newEleme = document.createElement("div");
    newEleme.innerHTML = `
           <div class="flex justify-between items-center py-1 m-2 rounded-lg  px-5 bg-[#F0FDF4]">
              <div>
              <h3 class="text-[#1F2937] text-[14px] font-semibold">${cart.cardName}</h3>
              <h3 class="text-[#1F2937] text-[14px]"> <i class="fa-solid fa-bangladeshi-taka-sign"></i>${cart.cardPrice} <i class="fa-solid fa-xmark text-gray-500"></i><span> 1</span></h3>
            </div>
            <span onclick="removeCart(${cart.cardId})"
            >
              <i class=" fa-solid fa-xmark"></i>
            </span>
            </div>
      `;
    cartHere.appendChild(newEleme);
  });
};
loadAllTrees();

loadCetegory();

const removeCart = (id) => {
  const filterDelete = addBtn.filter((btn) => id !== Number(btn.cardId));
  addBtn = filterDelete;

  displayYourCart(filterDelete);

  let totalCost = 0;

  addBtn.forEach((value) => {
    const cost = Number(value.cardPrice);
    totalCost += cost;
  });

  document.getElementById("total-price").innerText = totalCost;
};

const showLoading = () => {
  const allCatContainer = document.getElementById("all-card-container");
  allCatContainer.innerHTML = `
     <div class="flex justify-center col-span-full ">
            <div><span class="loading loading-dots loading-xl"></span></div> 
          </div>
  `;
};
