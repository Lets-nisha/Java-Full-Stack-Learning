console.log("suagat hai backend main 😂😂");

// const app = require("./app.js");

// console.log(app.a);

// const fs = require("fs")
// fs.writeFileSync("hello.txt", "hello world")

// console.log(__dirname)
// console.log(__filename)

// ---------------------------------------------if , else , if else -----------------------------------





// const http = require("http");
// http.createServer((req, res) => {
    //  res.setHeader( "Content-Type", "application/json" );

    // if (req.url === "/login" && req.method === "GET") {

    //   res.end(
    //   JSON.stringify({
    //   message: "10 users fetched successfully",
    //   data: users,
    //   status: 200
    // })
    // );

    // } else if (req.url === "/about" && req.method === "GET") {
    //   res.end(
    //     JSON.stringify(
    //         { 
    //             message: "hello from about page", 
    //             status: 200
    //         }
    //         )
    //     );
    // } else if (req.url === "/contact" && req.method === "GET") {
    //   res.end(
    //     JSON.stringify(
    //         { 
    //             message: "hello from contact page", 
    //             status: 200 
    //         }
    //     )
    //   );
    // } else {
    //   res.end(
    //     JSON.stringify(
    //         { 
    //             message: "hello from home page", 
    //             status: 200 
    //         }
    //     )
    //   );
    // }

// ---------------------------------------------switch-------------------------------------------

// switch (req.url) {
//   case "/login":
//     res.end("hello from login page");
//     break;
//   case "/about":
//     res.end("hello from about page");
//     break;
//   case "/contact":
//     res.end("hello from contact page");
//     break;
//   default:
//     res.end("hello from home page");
//     break;
// }
// ---------------------------------------------

    // res.end("hello world")
    // res.end()
//   })

// ---------------------------------------------


// const http = require("http");

const http = require("http");

const cors = require('cors');

const users = [
    { id: 1, name: "Aarav Sharma", email: "aarav@example.com", role: "admin" },
    { id: 2, name: "Priya Verma", email: "priya@example.com", role: "user" },
    { id: 3, name: "Rohan Gupta", email: "rohan@example.com", role: "user" },
    { id: 4, name: "Ananya Singh", email: "ananya@example.com", role: "editor" },
    { id: 5, name: "Vikram Patel", email: "vikram@example.com", role: "user" },
    { id: 6, name: "Neha Kapoor", email: "neha@example.com", role: "user" },
    { id: 7, name: "Kabir Mehta", email: "kabir@example.com", role: "moderator" },
    { id: 8, name: "Sneha Joshi", email: "sneha@example.com", role: "user" },
    { id: 9, name: "Aditya Nair", email: "aditya@example.com", role: "user" },
    { id: 10, name: "Kavya Reddy", email: "kavya@example.com", role: "editor" }
  ];

//   const userData = document.querySelector(".userData");

//   userData.innerHTML = users.map((user) => {
//     return `<div class="user">
//         <h1>${user.id}</h1>
//         <h2>${user.name}</h2>
//         <p>Email: ${user.email}</p>
//         <p>Role: ${user.role}</p>
//       </div>`
//   })

http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" ,
    "Access-Control-Allow-Origin": "*"
    });
    res.end(JSON.stringify(users));
  })
  .listen(5000, () => {
    console.log("server is running on port 5000");
  });


// ---------------------------------------------
