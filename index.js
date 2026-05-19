import { getStockData } from "./fakeStockAPIs.js"
console.log(getStockData)
setInterval(function(){
    const stockData = getStockData()
    renderStockTicket(stockData)
}, 1500)

let prevPrice = null

function renderStockTicket(stockData){
    const stockDisplayName = document.getElementById('name')
    const stockDisplaySymbol = document.getElementById('symbol')
    const stockDisplayPrice = document.getElementById('price')
    const stockDisplayPriceIcon = document.getElementById('price-icon')
    const stockDisplayTime = document.getElementById('time')

    const { name, sym, price, time} = stockData
    const priceDirectionIcon = price > prevPrice ? 'green.png' : price < prevPrice ? 'red.png' : 'grey.png'
    const priceIconElement = document.createElement('img')
    priceIconElement.src = priceDirectionIcon
    priceIconElement.alt= 'price direction icon'
    stockDisplayPriceIcon.innerHTML=''
    stockDisplayPriceIcon.appendChild(priceIconElement)

    stockDisplayName.innerHTML = " " +name
    stockDisplaySymbol.innerHTML =" " +sym
    stockDisplayPrice.innerHTML = " "+ price
    stockDisplayTime.innerHTML = " "+time
    
    prevPrice = price
}