console.log("hello for user ")

const userName = 'jack'
const userAge = 28



const userData = (x) => {
    console.log("user dat client", x)
    return x**5
}

module.exports = {
    userName,
    userAge, userData
}
