const productItems = [
  {
    id: 1,
    img: "https://wallpapers.com/images/hd/traditional-white-sofa-png-06212024-edekw9lvv5ju4hrk.png",
    productName: "Sectional Sofa",
    price: 90,
    created_at: "13 - 10 - 2022",
    quantity: 3,
  },
  {
    id: 2,
    img: "https://img.freepik.com/premium-photo/sofa-hd-wallpaper-stock-image_871881-77674.jpg",
    productName: "Chesterfield Sofa",
    price: 40,
    created_at: "14 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 3,
    img: "https://static.vecteezy.com/system/resources/thumbnails/021/869/377/small_2x/blue-sofa-isolated-generative-ai-free-photo.jpg",
    productName: "Loveseat",
    price: 70,
    created_at: "15 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 4,
    img: "https://img.freepik.com/premium-photo/sofa-hd-wallpaper-stock-image_871881-77674.jpg",
    productName: "Sleeper Sofa",
    price: 60,
    created_at: "16 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 5,
    img: "https://img.freepik.com/premium-photo/modern-single-sofa-isolated-white-background_932772-2043.jpg",
    productName: "Recliner Sofa",
    price: 40,
    created_at: "17 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 6,
    img: "https://img.freepik.com/premium-photo/sofa-isolated-white-background_1166140-24842.jpg",
    productName: "Mid-Century Modern Sofa",
    price: 70,
    created_at: "18 - 10 - 2022",
    quantity: 5,
  },

  {
    id: 7,
    img: "https://img.freepik.com/premium-photo/modern-fabric-couch-modern-room-interior-comfortable-sofa-white-background-3d-rendering_370527-799.jpg",
    productName: "Sectional Sofa",
    price: 110,
    created_at: "19 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 8,
    img: "https://img.freepik.com/premium-photo/sofa-hd-wallpaper-stock-image_871881-77674.jpg",
    productName: "Chesterfield Sofa",
    price: 240,
    created_at: "20 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 9,
    img: "https://img.freepik.com/premium-photo/3d-furniture-modern-fabric-single-sofa-isolated-white-background-decoration-design-living_180922-445.jpg",
    productName: "Loveseat",
    price: 270,
    created_at: "21 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 10,
    img: "https://img.freepik.com/premium-photo/sofa-hd-wallpaper-stock-image_871881-77674.jpg",
    productName: "Sleeper Sofa",
    price: 260,
    created_at: "1 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 11,
    img: "https://pngpix.com/images/hd/scandinavian-style-sofa-png-05252024-cxry42u80hgmzbqh.jpg",
    productName: "Recliner Sofa",
    price: 240,
    created_at: "11 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 12,
    img: "https://png.pngtree.com/png-clipart/20220103/original/pngtree-sofa-png-image_7017875.png",
    productName: "Mid-Century Modern Sofa",
    price: 270,
    created_at: "15 - 10 - 2022",
    quantity: 5,
  },

  {
    id: 13,
    img: "https://image.architonic.com/pfm3-3/20794084/Sancal-Producto-Sofa-Link-22-HD-arcit18.jpg",
    productName: "Sectional Sofa",
    price: 390,
    created_at: "16 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 14,
    img: "https://img.freepik.com/premium-psd/modern-sofa-isolated-white-background_787500-19966.jpg",
    productName: "Chesterfield Sofa",
    price: 340,
    created_at: "16 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 15,
    img: "https://png.pngtree.com/png-clipart/20220103/original/pngtree-sofa-png-image_7016338.png",
    productName: "Sectional Sofa",
    price: 90,
    created_at: "14 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 16,
    img: "https://pngpix.com/images/hd/sofa-with-detailed-stitching-png-92-ocz35pqcie0yhp87.jpg",
    productName: "Chesterfield Sofa",
    price: 40,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 17,
    img: "https://static.vecteezy.com/system/resources/thumbnails/021/869/377/small_2x/blue-sofa-isolated-generative-ai-free-photo.jpg",
    productName: "Loveseat",
    price: 70,
    created_at: "26 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 18,
    img: "https://img.freepik.com/premium-psd/modern-sofa-isolated-white-background_787500-19966.jpg",
    productName: "Sleeper Sofa",
    price: 60,
    created_at: "23 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 19,
    img: "https://www.pngmart.com/files/7/Yellow-Sofa-PNG-Transparent-Image.png",
    productName: "Recliner Sofa",
    price: 40,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 20,
    img: "https://static.vecteezy.com/system/resources/previews/047/585/177/non_2x/midcentury-modern-single-sofa-isolated-on-transparent-background-free-png.png",
    productName: "Mid-Century Modern Sofa",
    price: 70,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },

  {
    id: 21,
    img: "https://static.vecteezy.com/system/resources/previews/024/807/230/original/modern-white-sofa-isolated-on-transparent-background-ai-generated-png.png",
    productName: "Sectional Sofa",
    price: 110,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 22,
    img: "https://m.media-amazon.com/images/I/71lToRCEeNL._SL1500_.jpg",
    productName: "Chesterfield Sofa",
    price: 240,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 23,
    img: "https://m.media-amazon.com/images/I/61r6oE1sL3L._SL1500_.jpg",
    productName: "Loveseat",
    price: 270,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 24,
    img: "https://static.vecteezy.com/system/resources/previews/047/584/803/original/midcentury-modern-single-sofa-isolated-on-transparent-background-free-png.png",
    productName: "Sleeper Sofa",
    price: 260,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 25,
    img: "https://png.pngtree.com/png-vector/20250217/ourmid/pngtree-smart-3-in-sofa-hd-png-image_15491472.png",
    productName: "Recliner Sofa",
    price: 240,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 26,
    img: "https://img.freepik.com/premium-photo/modern-fabric-couch-modern-room-interior-comfortable-sofa-white-background-3d-rendering_370527-821.jpg",
    productName: "Mid-Century Modern Sofa",
    price: 270,
    created_at: "24 - 10 - 2022",
    quantity: 5,
  },

  {
    id: 27,
    img: "https://png.pngtree.com/png-clipart/20220909/original/pngtree-single-blue-couch-sofa-interior-furniture-transparant-background-png-image_8500187.png",
    productName: "Sectional Sofa",
    price: 390,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 28,
    img: "https://static.vecteezy.com/system/resources/thumbnails/034/114/677/small_2x/retro-vintage-armchairs-single-seat-sofas-isolated-on-transparent-background-ai-generative-free-png.png",
    productName: "Chesterfield Sofa",
    price: 340,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 29,
    img: "https://static.vecteezy.com/system/resources/thumbnails/021/869/377/small_2x/blue-sofa-isolated-generative-ai-free-photo.jpg",
    productName: "Loveseat",
    price: 370,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 30,
    img: "https://png.pngtree.com/png-clipart/20220110/original/pngtree-sofa-png-image_7064655.png",
    productName: "Recliner Sofa",
    price: 340,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 31,
    img: "https://static.vecteezy.com/system/resources/previews/026/844/818/original/minimalistic-modern-living-room-grey-sofa-clipart-on-transparent-background-modern-home-decor-interior-couch-living-room-furniture-living-room-decor-home-interior-decorative-element-free-png.png",
    productName: "Mid-Century Modern Sofa",
    price: 370,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 32,
    img: "/assets/product-img-1.jpg",
    productName: "Mid-Century Modern Sofa",
    price: 370,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 33,
    img: "/assets/product-img-2.jpg",
    productName: "Mid-Century Modern Sofa",
    price: 370,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 34,
    img: "/assets/product-img-3.jpg",
    productName: "Mid-Century Modern Sofa",
    price: 370,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 35,
    img: "/assets/product-img-4.jpg",
    productName: "Mid-Century Modern Sofa",
    price: 370,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 36,
    img: "/assets/product-img-5.jpg",
    productName: "Mid-Century Modern Sofa",
    price: 370,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
  {
    id: 37,
    img: "/assets/product-img-6.jpg",
    productName: "Mid-Century Modern Sofa",
    price: 370,
    created_at: "13 - 10 - 2022",
    quantity: 5,
  },
];


priceUnder100.addEventListener("change",filterData);
priceUnder300.addEventListener("change",filterData);
priceAbove300.addEventListener("change",filterData);

const container = document.getElementById("productContainer");




function getFilteredData() {
  let result = [];
 
  productItems.forEach((item) => {
    if(priceUnder100.checked && item.price > 0 && item.price < 100) {
      result.push(item)
    }
    if(priceUnder300.checked && item.price >= 100 && item.price <= 300) {
      result.push(item)
    }
    if(priceAbove300.checked && item.price > 300) {
      result.push(item)
    }
  })
   if(!priceUnder100.checked &&
      !priceUnder300.checked && 
      !priceAbove300.checked
   ){
    return productItems;
   }
   return result
}

function displayProducts (products) {
  container.innerHTML = "";
  products.forEach((item) => {
    container.innerHTML += `
       <div class="box w_33 border_1px">
              <div>
                <img
                  class="img_100 map-container"
                  src="${item.img}"
                  alt=""
                />
              </div>
              <div class="p_24">
                <p class="mb_16 xsm_normal">BRAND</p>

                <p class="fs_20">${item.productName}</p>
                <p class="fw_600 mb_8">
                  <del> $78.00</del> <span class="fw_400"> $ ${item.price}</span>
                </p>
                <div>
                  <button class="btn_sm addToCart"  data-id="${item.id}">Add to cart</button>
                  <p class="fw_500 mt_16"> Date ${item.created_at}</p>
                </div>
              </div>
            </div>
    `
  })
}

function filterData() {
  const data = getFilteredData();
  displayProducts(data);
}


// ADD TO CART
// when cart is added
// ADD TO CART
container.addEventListener("click", function (e) {
  if (!e.target.classList.contains("addToCart")) return;

  // GET ID FROM BUTTON
  const id = Number(e.target.dataset.id);

  // FIND PRODUCT FROM ARRAY
  const product = productItems.find((item) => item.id === id);

  const name = product.productName;
  const price = product.price;
  const img = product.img;

  // ARRAY QUANTITY
  const maxQty = product.quantity;

  // UNIQUE KEY
  const cartKey = id;

  // IF ALREADY EXISTS
  if (cart[cartKey]) {
    // VALIDATION
    if (cart[cartKey].quantity >= maxQty) {
      alert(`Only ${maxQty} quantity available`);
      return;
    }

    cart[cartKey].quantity++;
    cart[cartKey].qtyEl.innerText = cart[cartKey].quantity;
  } else {
    const div = document.createElement("div");

    div.classList.add("cart-item");

    // SAVE ID IN CART ITEM
    div.setAttribute("data-id", id);

    div.innerHTML = `
      <div style="
        margin-top:20px;
        align-items:center;
        justify-content:center;
        display:flex;
        flex-direction:column;
      ">

        <img src="${img}" width="100%">

        <p class="item-name fs_20">${name}</p>

        <p class="fw_400 mt_12">$${price}</p>

        <div style="display:flex; gap:10px; align-items:center;">
          <button class="dec btn_sm mt_16">-</button>
          <p class="qty mt_16">1</p>
          <button class="inc btn_sm mt_16">+</button>
        </div>
      </div>
    `;

    cartBox.appendChild(div);

    cart[cartKey] = {
      id: id,
      price: price,
      quantity: 1,
      maxQuantity: maxQty,
      qtyEl: div.querySelector(".qty"),
      div: div,
    };
  }

  totalItems++;
  totalPrice += price;

  updateCartUI();
});

// hide and show UI
const cartSection = document.getElementById("cartSection");
const productSection = document.getElementById("productSection");

cartSection.style.display = "none";

function updateCartUI() {
  totalItemEl.innerText = `Your order (${totalItems})`;
  totalPriceEl.innerText = `Total price $ ${totalPrice}`;

  if (totalItems === 0) {
    // hide cart
    cartSection.style.display = "none";
    productSection.style.width = "100%";
  } else {
    // SHOW cart again ✅ (this is missing)
    cartSection.style.display = "block";
    productSection.classList.add("w_100");
    productSection.classList.remove("w_60");
  }
}

//  increase dec btn
const cartBox = document.querySelector(".product_items");
const totalItemEl = document.getElementById("totalItem");
const totalPriceEl = document.getElementById("totalPrice");

let totalItems = 0;
let totalPrice = 0;
let cart = {};
// CART ITEM CONTROLS (increase, decrease, remove)
cartBox.addEventListener("click", function (e) {
  const itemDiv = e.target.closest(".cart-item");
  if (!itemDiv) return;

  const id = itemDiv.dataset.id;
  const item = cart[id];

  // INCREASE
  if (e.target.classList.contains("inc")) {
    // VALIDATION FROM ARRAY
    if (item.quantity >= item.maxQuantity) {
      alert(`Only ${item.maxQuantity} quantity available`);
      return;
    }

    item.quantity++; // quantity inc
    item.qtyEl.innerText = item.quantity; //update ui

    totalItems++;
    totalPrice += item.price;
  }

  // DECREASE
  if (e.target.classList.contains("dec")) {
    item.quantity--;
    totalItems--;
    totalPrice -= item.price;

    if (item.quantity <= 0) {
      // REMOVE automatically
      item.div.remove();
      delete cart[name];
    } else {
      item.qtyEl.innerText = item.quantity;
    }
  }
  // REMOVE
  if (e.target.classList.contains("remove")) {
    totalItems -= item.quantity;
    totalPrice -= item.quantity * item.price;
    item.div.remove();
    delete cart[name];
  }

  updateCartUI();
});




//first we convert data to real data 
function parseDate(dateStr) {
  const [day, month, year] = dateStr.split("-");
  return new Date(year, month - 1, day);
}
// filter data acc to drop down menu
const select = document.querySelector(".select_btn");

select.addEventListener("change", function () {
  const value = this.value;

  let data = [...getFilteredData()];

  if (value === "Alphabetically, A-Z") {
    data.sort((a, b) => a.productName.localeCompare(b.productName));
  } else if (value === "Alphabetically, Z-A") {
    data.sort((a, b) => b.productName.localeCompare(a.productName));
  } else if (value === "Price, low to high") {
    data.sort((a, b) => a.price - b.price);
  } else if (value === "Price, high to low") {
    data.sort((a, b) => b.price - a.price);
  } else if (value === "Date, old to new") {
    data.sort((a, b) => parseDate(a.created_at) - parseDate(b.created_at));
  } else if (value === "Date, new to old") {
    data.sort((a, b) => parseDate(b.created_at) - parseDate(a.created_at));
  }
  displayProducts(data);
});
