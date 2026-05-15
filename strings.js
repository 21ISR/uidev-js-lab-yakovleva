const sentence = "  javascript — это просто!  "
const trimcast = sentence.trim()
const whoutj = trimcast.slice(1, -1)
console.log(trimcast.slice(0, 1).toUpperCase()+whoutj)

const lastname = "Иванов"
const firstname = "Иван"
const group = "ИСР-21"
const score = "4.75"
console.log(`Студент ${lastname} ${firstname}, группа ${group}, средний балл: ${score}`)

const data = "2025-03-15"
const dataArray = data.split('-')
const newdata = dataArray.reverse()
console.log(newdata.join('.'))

const str = "Node.js разработчик"
console.log(str.startsWith("Node"), str.endsWith("разработчик"))

const n = "42"
console.log(n.padStart(8, "0"))