var toggleOpen = document.getElementById('toggleOpen');
var toggleClose = document.getElementById('toggleClose');
var collapseMenu = document.getElementById('collapseMenu');

function handleClick() {
  if (collapseMenu.style.display === 'block') {
    collapseMenu.style.display = 'none';
  } else {
    collapseMenu.style.display = 'block';
  }
}

toggleOpen.addEventListener('click', handleClick);
toggleClose.addEventListener('click', handleClick);

/////////  CATEGORY /////////

let catlist = document.getElementById('catlist')
let card = document.getElementById('card')
let data = []
fetch('https://69c2d0987518bf8facbf976c.mockapi.io/product1/category')
    .then(res => res.json())
    .then(cat => {
        cat.map(c => {
            catlist.innerHTML += `<button onclick="filtrproduct('${c.name}')" class="bg-pink-400 text-white px-4 py-1 rounded cursor-pointer">${c.name}</button>`
        })
    })


fetch('https://69c2d0987518bf8facbf976c.mockapi.io/product1/product')
    .then(res => res.json())
    .then(resData => {
        data = resData;
        allProducts = resData;
        renderData(data)
    })

function renderData(data) {
  card.innerHTML = data.map(p => 
    `
      <div class="bg-white border border-[#fedae0] w-[200px] h-[300px] rounded-xl mx-auto mt-4" style="box-shadow:0 0 15px #ffc3cd;">
        <div class="flex items-center justify-center bg-white rounded-t-xl">
            <img src="${p.image}" class="w-[170px] h-[190px] " alt="Card image" />
        </div>
        <div class="p-3">
            <h3 class="text-slate-900 text-sm font-semibold">${p.name}</h3>
            <p class=" text-sm text-slate-500 leading-relaxed">${p.category}</p>
            <div class="flex justify-between items-center mt-2">
              <p class=" text-sm text-pink-400 font-semibold leading-relaxed">${p.price}$</p>
              <button onclick="addBasket(${p.id})" type="button" class="px-3 py-1 rounded-lg text-white text-sm font-medium tracking-wider border-none outline-none bg-pink-400 hover:bg-pink-600 cursor-pointer">Add</button>
            </div>
        </div>
      </div>
    `  
  ).join('')
}
function filtrproduct(name) {
    console.log(name);
    const result = (name === 'all') ? data : data.filter(f => f.category === name)
    renderData(result)

}

/////////  SƏBƏT /////////

let sebetcontainer = document.getElementById('sebetcontainer');
let cardContainer = document.getElementById("cardContainer");
let count = document.getElementById("count");
let price = document.getElementById("price");
let allProducts = [];
let cart = [];


function newProducts(products){
    sebetcontainer.innerHTML = products.map(item => `
        <div class="bg-white border border-[#fedae0] w-[250px] h-[380px] rounded-xl mx-auto my-5" style="box-shadow:0 0 15px #ffc3cd;">
            <div class="flex items-center justify-center bg-gray-50 rounded-t-xl">
                <img src="${item.image}" class="w-[150px] h-[190px] p-3 " alt="Card image" />
            </div>
            <div class="p-3">
                <h3 class="text-slate-900 text-sm font-semibold">${item.name}</h3>
                <p class=" text-sm text-slate-500 leading-relaxed">${item.category}</p>
                
                <div class="flex justify-between items-center mt-3">
                  <p class=" text-sm text-slate-700 font-semibold leading-relaxed">${item.price}$</p>
                  <button onclick="addBasket(${item.id})" type="button"
                        class="px-3 py-2 rounded-lg text-white text-sm font-medium tracking-wider border-none outline-none bg-pink-400 hover:bg-pink-600 cursor-pointer">Add Cart</button>
                </div>
            </div>
        </div>
    `).join("");
    }


function opencart() {
  let modal = document.getElementById('modal')
  modal.style.display === 'none' ? modal.style.display = 'block' : modal.style.display = 'none'
}

function addBasket(id) {
  let existingProduct = cart.find(item => Number(item.id) === Number(id))
  if (existingProduct) {
    existingProduct.count += 1
  } else {
    let product = allProducts.find(p => Number(p.id) === Number(id));
    cart.push({...product, count: 1 });
  }
  showcart();
  count.innerHTML = cart.reduce((total, item) => total + item.count, 0);
}

function showcart() {
  cardContainer.innerHTML = "";
  let totalPay = 0;
  cardContainer.innerHTML = cart.map((item, index) => {
    totalPay += item.price * item.count
    return `
      <div class="grid md:grid-cols-4 items-center md:gap-4 gap-6 py-4">
        <div class="col-span-2 flex items-center gap-6">
          <div class="w-20 h-20 shrink-0">
            <img src='${item.image}'
              class="w-full h-full object-contain" />
          </div>
          <div>
            <h3 class="text-[15px] font-semibold text-slate-900">${item.name}</h3>
            <h6 class="text-sm text-slate-500 mt-1">Category: <span class="ml-2 font-semibold">${item.category}</span>
            </h6>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <button onclick="updateCount(${index},'minus')"  class="w-7 h-7 bg-gray-200 hover:bg-gray-300 rounded-full font-bold cursor-pointer">-</button>
          <span class="text-sm font-bold">${item.count}</span>
          <button onclick="updateCount(${index},'plus')"   class="w-7 h-7 bg-gray-200 hover:bg-gray-300 rounded-full font-bold cursor-pointer">+</button>
        </div>
        <div class="flex items-center">
          <h4 class="text-[15px] font-semibold text-slate-900">${(item.price * item.count)}$</h4>
          <svg onclick="removBasket(${index})" xmlns="http://www.w3.org/2000/svg" class="w-3 cursor-pointer shrink-0 fill-red-500 ml-auto"
            viewBox="0 0 320.591 320.591">
            <path
              d="M30.391 318.583a30.37 30.37 0 0 1-21.56-7.288c-11.774-11.844-11.774-30.973 0-42.817L266.643 10.665c12.246-11.459 31.462-10.822 42.921 1.424 10.362 11.074 10.966 28.095 1.414 39.875L51.647 311.295a30.366 30.366 0 0 1-21.256 7.288z"
              data-original="#000000"></path>
            <path
              d="M287.9 318.583a30.37 30.37 0 0 1-21.257-8.806L8.83 51.963C-2.078 39.225-.595 20.055 12.143 9.146c11.369-9.736 28.136-9.736 39.504 0l259.331 257.813c12.243 11.462 12.876 30.679 1.414 42.922-.456.487-.927.958-1.414 1.414a30.368 30.368 0 0 1-23.078 7.288z"
              data-original="#000000"></path>
          </svg>
        </div>
      </div>    
     `
  })
    .join("")
  price.innerHTML = `
   <li class="flex flex-wrap gap-4 text-sm py-3 font-bold text-pink-500">
      Total <span class="ml-auto">${totalPay.toFixed(2)} $</span>
    </li>
  `
}

function removBasket(index) {
  let modal = document.getElementById('modal')
  cart.splice(index, 1)
  showcart();
  count.innerHTML = cart.reduce((total, item) => total + item.count, 0);
  cart.length == 0 ? modal.style.display = 'none' : modal.style.display = 'block'
}

function updateCount(index, action) {
  if (action === 'plus') {
    cart[index].count += 1
  } else if (action === 'minus') {
    if (cart[index].count > 1) {
      cart[index].count -= 1
    }else {
    cart.splice(index, 1)
  } 
  }
  showcart();
  count.innerHTML = cart.reduce((total, item) => total + item.count, 0);
}

/////////  SEARCH /////////

let searchInput = document.getElementById('searchInput')
let srchcontainer = document.getElementById('srchcontainer')
let searchBlock = document.getElementById('searchBlock')

searchInput.addEventListener('input', (e) => {
  searchData(e.target.value)
  e.target.value == 0 ? searchBlock.style.display = 'none' : searchBlock.style.display = 'flex'
})
function searchData(searchInput){
  const keywords = searchInput.toLowerCase();
  const findFiltre = data.filter(item => item.name.toLowerCase().includes(keywords));
  searchAllData(findFiltre);
  renderData(findFiltre);                       
}
function searchAllData(data) {
    srchcontainer.innerHTML = data.map(p => `
      <div class="flex items-center flex-row gap-1">
        <img src="${p.image}" class="w-[100px] h-full object-cover rounded">
        <div class="flex flex-col gap-2 mx-3">
          <h4 class="mt-2 font-bold text-pink-500">${p.name}</h4>
          <p class="text-pink-700">${p.category}</p>
          <p class="text-pink-400 font-bold text-lg">${p.price} $</p>
        </div>
      </div>
    `).join('')
}