const http = require("http");

const users = [
  {
    id: 1,
    name: "Rahul",
    age: 22,
    email: "rahul@gmail.com",
  },
  {
    id: 2,
    name: "Amit",
    age: 24,
    email: "amit@gmail.com",
  },
  {
    id: 3,
    name: "Priya",
    age: 21,
    email: "priya@gmail.com",
  },
  {
    id: 4,
    name: "Neha",
    age: 23,
    email: "neha@gmail.com",
  },
];

const server = http.createServer((req, res) => {
  // CORS Headers / istall cors and replec this 4 lines
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Content-Type", "application/json");

  // Handle Preflight Request
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    //    console.log("OPTIONS request hit!");
    return res.end();
  }

  // GET API - Get All Users
  if (req.url === "/users" && req.method === "GET") {
    res.writeHead(200);
    return res.end(JSON.stringify(users));
  }

  // POST API - Register New User
  else if (req.url === "/register" && req.method === "POST") {
    let body = "";

    // Receive Data From Frontend
    req.on("data", (chunk) => {
      body += chunk.toString(); // body = body + chunk.toString()
    });

    // When Complete Data Is Received
    req.on("end", () => {
      try {
        const userData = JSON.parse(body);
        console.log(userData);

        // Validation
        if (!userData.name || !userData.age || !userData.email) {
          res.writeHead(400);
          return res.end(
            JSON.stringify({
              message: "All fields are required",
            }),
          );
        }

        // Create New User
        const newUser = {
          id: users.length + 1,
          name: userData.name,
          age: Number(userData.age),
          email: userData.email,
        };

        // Store User In Array
        users.push(newUser);

        res.writeHead(201);

        res.end(
          JSON.stringify({
            message: "Registration Successful",
            user: newUser,
          }),
        );
      } catch (error) {
        res.writeHead(400);

        res.end(
          JSON.stringify({
            message: "Invalid JSON Data",
          }),
        );
      }
    });
  }

  // Invalid Route
  else {
    res.writeHead(404);

    res.end(
      JSON.stringify({
        message: "Route Not Found",
      }),
    );
  }
});

server.listen(5000, () => {
  console.log("Server listening at port 5000");
});

// ----------------------------

// const http = require("http");
// const querystring = require("querystring");

// const server = http.createServer((req, res) => {

//     // CORS Headers
//     res.setHeader("Access-Control-Allow-Origin", "*");
//     res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
//     res.setHeader("Access-Control-Allow-Headers", "Content-Type");

//     // Response Content Type
//     res.setHeader("Content-Type", "application/json");

//     // Handle OPTIONS Request
//     if (req.method === "OPTIONS") {
//         console.log("OPTIONS request hit!");

//         res.writeHead(204);
//         return res.end();
//     }

//     // POST API - Register User
//     if (req.url === "/register" && req.method === "POST") {

//         console.log("POST request hit!");

//         let body = "";

//         // Receive Data From Frontend
//         req.on("data", (chunk) => {
//             body += chunk.toString();
//         });

//         // When Complete Data Is Received
//         req.on("end", () => {

//             // Convert URL Encoded Data Into Object
//             const userData = querystring.parse(body);

//             console.log("Received User Data:", userData);

//             res.writeHead(200);

//             res.end(JSON.stringify({
//                 message: "Registration Successful",
//                 user: userData
//             }));
//         });
//     }

//     else {
//         res.writeHead(404);
//         res.end(JSON.stringify({
//             message: "Route Not Found"
//         }));
//     }

// });

// server.listen(5000, () => {
//     console.log("Server running at http://localhost:5000");
// });
