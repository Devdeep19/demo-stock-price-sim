 export function getStockData(){
    return{
    name: 'IT',
    sym: 'it',
    price: (Math.random()*3).toFixed(2),
    time: new Date().toLocaleTimeString()
    }
}