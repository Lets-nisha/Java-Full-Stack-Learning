console.log("suagat hai backend main 😂😂")

const app = require("./app.js")

console.log(app.a)

// const fs = require("fs")
// fs.writeFileSync("hello.txt", "hello world")

// console.log(__dirname)
// console.log(__filename)
 
// ---------------------------------------------

const http = require("http")
http.createServer((req, res) => {
res.end("hello world")
// res.end()
}).listen(5000, () => {
    console.log("server is running on port 5000")
})