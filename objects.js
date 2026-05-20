const book = {
    title: "Мастер и маргарита",
    author: "Булгаков М. А.",
    year: "1967 г.",
    pages: "480 стр.",
    info() {
        return `${this.title}, ${this.author}, ${this.year}, ${this.pages}.`
    }
}

console.log(book.info())

const { title, author } = book
console.log(title)
console.log(author)
const { rating = 0 } = book
console.log(rating)

const students = [
  { name: "Анна", grade: 4.8, passed: true },
  { name: "Борис", grade: 2.9, passed: false },
  { name: "Вера", grade: 3.5, passed: true },
  { name: "Григорий", grade: 4.1, passed: true },
  { name: "Дарья", grade: 2.5, passed: false },
 
]
const passtudent = students.filter(n => n.passed == true)
const mapstud = passtudent.map(n => n.name)
console.log(mapstud)
const findstud = students.find(n => n.grade > 4.5)
console.log(findstud)
const sum = students.reduce((acc, n) => acc + n.grade, 0)
const len = students.length
console.log((sum/len).toFixed(2))

const u1 = { name: "Иван", age: 20, city: "Казань" }
const u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" }
const mergeUsers = {
    ...u1, ...u2
}
console.log(mergeUsers);

function countByField(arr, field) {
    return arr.reduce((acc, item) => {
        const keyr = item[field]
        acc[keyr] = (acc[keyr] || 0) + 1
        return acc
    }, {})
}

console.log(countByField(students, "passed"))