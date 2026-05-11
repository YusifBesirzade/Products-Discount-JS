let products = document.getElementById('products')
let count = document.getElementById('count')
let producttotalprice = document.getElementById('producttotalprice')
let producttotaldiscount = document.getElementById('producttotaldiscount')
let producttotalpercent = document.getElementById('producttotalpercent')
let productresultprice = document.getElementById('productresultprice')

const ShopItems = [
    { id: 1, name: "AirPods Max", desc: "Standart Qiymet", price: 549, discount: 0 },
    { id: 2, name: "Apple Watch", desc: "Endirim Tetbiq Olundu", price: 399, discount: 60 },
    { id: 3, name: "MacBook Air", desc: "Endirim Tetbiq Olundu", price: 1999, discount: 150 }
]

let basket = []

function addbasket(id) {
    const item = ShopItems.find(p => p.id === id)

    basket.push(item)

    renderBasket()
}

function renderBasket() {
    products.innerHTML = ''

    basket.forEach((item, index) => {
        products.innerHTML += `
        <div class="flex justify-between items-center border-b py-2">
            <div class="font-medium flex flex-col gap-1">
              <p class="text-black">${item.name}</p>
              <p class="text-[#919395]">${item.desc}</p>
            </div>
            <div class="flex gap-3">
              <span class="font-bold">${item.price - item.discount} AZN</span >
              <button onclick="removeFromBasket(${index})" class="text-[#AEB0B4] cursor-pointer">Sil</button>
            </div>
        </div >
            `
    })

    count.innerHTML = basket.length

    calculateTotal()
}

function removeFromBasket(index) {
    basket.splice(index, 1)

    renderBasket()
}

function calculateTotal() {
    let totalPrice = 0
    let totalDiscount = 0
    let couponPercent = producttotalpercent.value

    basket.forEach((item) => {
        totalPrice += item.price
        totalDiscount += item.discount
    })

    let resultPrice = totalPrice - totalDiscount

    if (couponPercent < 0) {
        couponPercent = 0
        producttotalpercent.value = 0
    }
    else if (couponPercent > 100) {
        couponPercent = 100
        producttotalpercent.value = 100
    }

    if (couponPercent > 0) {
        resultPrice = resultPrice - (resultPrice * couponPercent / 100)
    }

    producttotalprice.innerHTML = totalPrice + "AZN"
    producttotaldiscount.innerHTML = totalDiscount + "AZN"
    productresultprice.innerHTML = resultPrice.toFixed(0) + "AZN"
}

producttotalpercent.oninput = function () {
    calculateTotal()
}