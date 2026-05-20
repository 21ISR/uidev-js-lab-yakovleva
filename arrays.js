const score = [4, 5, 3, 5, 2, 4, 5, 3]
const sum = score.reduce((acc, n) => acc + n, 0)
const len = score.length
console.log((sum/len).toFixed(2))

const hor = score.filter(n => n > 3)
const hormap = hor.map(n => 'Оценка:' +n)
console.log(hor, hormap)

const fruct = ["банан", "яблоко", "вишня", "абрикос", "груша"]
const fructsort = fruct.sort()
console.log(fructsort.join(', '))

const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]
const filter = products.filter(n => n.price < 10000)
const map = products.map(n => n.name)
const reduce = products.reduce((acc, n) => acc + n.price, 0)
console.log(filter, map, reduce)

const mas = [12, 45, 7, 33, 18] 
const massome = mas.some(n => n > 40)
const masevery = mas.every(n => n > 5)
console.log(massome, masevery)