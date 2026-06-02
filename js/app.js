const user = {
  name: "Mango",
  age: 20,
  hobby: "html",
  premium: true,
};

user.mood = "happy"
user.hobby = "skydiving"
user.premium = false

for (const key of Object.keys(user)) {
  console.log(key + ": " + user[key])
}





function countProps(obj) {
  console.log(Object.keys(obj).length)
}

countProps({ name: "Mango", age: 2 })





function findBestEmployee(employees) {
  let bestEmployee = ""
  let maxTasks = 0

  for (const name in employees) {
    if (employees[name] > maxTasks) {
      maxTasks = employees[name]
      bestEmployee = name
    }
  }

  console.log(bestEmployee)
}

findBestEmployee({
  sasha: 29,
  david: 35,
  masha: 1,
});





function countTotalSalary(employees) {
  let totalSalary = 0

  for (const name in employees) {
    totalSalary += employees[name]
  }

  console.log(totalSalary)
}

countTotalSalary({
  mango: 100,
  poly: 150,
  alfred: 80,
});





function getAllPropValues(arr, prop) {
  const values = []

  for (const obj of arr) {
    values.push(obj[prop])
  }

  console.log(values)
}

const products = [
  { name: "apple", price: 30 },
  { name: "banana", price: 25 },
  { name: "orange", price: 40 },
];

getAllPropValues(products, "name")
getAllPropValues(products, "price")




function calculateTotalPrice(allProducts, productName) {
  let totalPrice = 0

  for (const product of allProducts) {
    if (product.name === productName) {
      totalPrice = product.price * product.quantity
    }
  }

  console.log(totalPrice)
}

const allProducts = [
  { name: "apple", price: 30, quantity: 5 },
  { name: "banana", price: 25, quantity: 3 },
  { name: "orange", price: 40, quantity: 2 },
];

calculateTotalPrice(allProducts, "banana")
calculateTotalPrice(allProducts, "apple")