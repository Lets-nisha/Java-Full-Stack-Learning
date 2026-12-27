const express = require("express");
const app = express();

app.use(express.json());

// ----------------------------------------------------------------

// app.get("/about", (req, res) => {
//   res.send("welcome to about...!!");
// });

// app.post("/users", (req, res) => {
//   //sinle iske liye express.json() allw
//   console.log(req.body);
//   res.send("Request Received...!!");

// });
// ----------------------------------------------------------------
// app.get("/user", (req, res) => {
//   console.log(req.body);
//   res.json({
//     id: 1,
//     name: "nisha",
//     age: 19,
//     email: "nisha@gmail.com",
//   });
// });

// app.get("/student/:id/:name", (req, res) => {
//   console.log(req.params);
//   res.json(req.params);
// });

// ----------------------------------------------------------------

// app.get("/product", (req, res) => {
//   res.json({
//     category: req.query.category,
//     price: req.query.price,
//   });
// });

// app.get("/product", (req, res) => {
//   res.json({
//     category: req.query.category,
//     price: req.query.price,
//   });
// });

// ----------------------------------------------------------------

// app.use((req, res, next) => {
//   if (!req.query.age) {
//     res.send("age must not 18 ");
//   } else if (req.query.age < 18) {
//     res.send("age must be > 18 ");
//   } else {
//     next();
//   }
// });

// --------------------------------chexk authentication route--------------------------------

// let auth = (req, res, next) => {
//   let authentication = false;
//   if (authentication == true) {
//     res.send("authentication true");
//     next();
//   } else {
//     res.status(401).send("Unauthorized User");
//   }
// };

// app.get("/about", auth, (req, res) => {
//   res.send("welcome to about...!!");
// });

// -----------------------------checkRequest-----------------------------------

// const checkRequest = (req, res, next) => {
//   console.log("Request method : ", req.method);
//   console.log("request URL : ", req.url);
//   next();
// };

// app.use(checkRequest);

// ---------------------------------addCustomKey-------------------------------

// const addCustomKey = (req, res, next) => {
//   req.userName = "Nisha";
//   next();
// };

// app.use(addCustomKey);  // sare route ke liye krna ha tab ye use karte hain otherwise not

// app.get("/login", addCustomKey, (req, res) => {
//   res.send("Helo " + req.userName);
// });

// ---------------------------------add count + 1 throw hit route-------------------------------------------

// let count = 0;
// const addcountHitRoute = (req, res, next) => {
// count = count + 1;
//   count++
//   console.log(`Totale count is : ${count}`);
//   next();
// };

// app.use(addcountHitRoute);

// app.get("/", (req, res) => {
//   res.send("welcome to home...!!");
// });

// app.get("/about", (req, res) => {
//   res.send("welcome to about...!!");
// });

// -------------------------------------admin access or not ------------------------------------------------

// const checkAdmin = (req, res, next) => {
//   let role = req.query.role;
//   if (role == "admin") {
//     console.log("Admin Dashboard ");
//     next();
//   } else {
//     res.send("Access deny");
//   }
// };

// app.get("/admin", checkAdmin, (req, res) => {
//   res.send("welcome to admin dashboard...!!");
// });

// -------------------------------------------lent 3 se km ha tou kuch show nahi ho------------------------------------------

// const checkLength = (req, res, next) => {
//   let userLength = req.query.name.length;
//   if (userLength <= 3) {
//     res.send(" access deny ");
//   } else {
//     next();
//   }
// };

// app.get("/user", checkLength, (req, res) => {
//   res.send("welcome to about...!!");
// });

// ---------------------------------------print current time ------------------------------------------
// const checkCurrentTime = (req, res, next) => {
//   let startTime = Date.now();
//   res.on("finish", () => {
//     console.log(
//       "Finish time : " + Date.now() + " | Start Time : " + startTime + " ms",
//     );

//     console.log("Finish time :", Date.now() - startTime, "ms");
//   });
//   next();
// };

// app.use(checkCurrentTime);
// ----------------------------------------------Events-----------------------------------------------

/*
const EventEmitter = require("events");

// create an obj
const event = new EventEmitter();

// event listener
event.once("greet", () => {
  //once execute only one time
  console.log("helo student");
});

event.on("greet", () => {
  //on execute many time
  console.log("helo student");
});

event.emit("greet");
event.emit("greet");
event.emit("greet");

// but execute dono hote h 
*/

// ------------------------------------------remove event listener-----------------------------------------------------
const EventEmitter = require("events");
const event = new EventEmitter();

// function greetstudent() {
//   console.log("helo student");
// }

// event.on("greet", greetstudent);
// event.emit("greet");

// event.removeListener("greet", greetstudent);
// event.emit("greet");
// ------------------------------------------------------removeAll-------------------------

// event.on("greet", () => {
//   console.log("student 1");
// });

// event.on("greet", () => {
//   console.log("student 2");
// });

// // event.emit("greet");
// event.removeAllListeners("greet");
// event.emit("greet");
// -------------------------------------------------------listener kitne ha count krna ha ----------------------------------------
// event.on("greet", () => {
//   console.log("student 1");
// });

// event.on("greet", () => {
//   console.log("student 2");
// });
// let data = event.listenerCount("greet");
// console.log(data);

// -----------------------------------------pass student name age -----------------------------------------

// event.on("student", (name, age) => {
//   console.log(`Name is : ${name}`);
//   console.log(`Age is : ${age}`);
// });

// pehle event pass karte hai and baad me arguments pass karte hain
// event.emit("student", "nisha", 19);

// ---------------------------------------sum 2 num-------------------------------------------
// let sum = 0;
// event.on("sum", (num1, num2) => {
//   sum = num1 + num2;
//   console.log(sum);
// });

// event.emit("sum", 10 + 20);
// ----------------------------------------------------------------------------------

// function welcomeEvents() {
//   console.log("Welcome Events ");
// }
// event.on("welcome", welcomeEvents);

// function welcomeMiddleware(req, res, next) {
//   event.emit("welcome");
//   next();
// }
// app.get("/", welcomeMiddleware, (req, res) => {
//   res.send("Welcome Events ");
// });

// app.listen(5000, () => {
//   console.log("server runing port 5000");
// });

// ----------------------------------------------------------------------------------
//create a middleware that logs every request using events
// meands print method and url of each request using event

// event.on("showUrlEvent", () => {});

// const checkRequest = (req, res, next) => {
//   event.emit("showUrlEvent");
//   console.log("request URL : ", req.url);
//   next();
// };

// app.use(checkRequest);
// app.get("/about", (req, res) => {
//   res.send("request about ");
// });

// app.get("/contact", (req, res) => {
//   res.send("request contact");
// });

// app.listen(5000, () => {
//   console.log("server runing port 5000");
// });
// -------------------------------------------print name throw event---------------------------------------

// event.on("printUsername",(name)=>{
//  console.log("Login successfully ",name)
// })

// function loginMiddleware (req,res,next){
// let (userName) = req.body
// event.emit("printUsername", userName)
// next()
// }

// app.post("/login",loginMiddleware, (req, res )=>{
//   res.send("Login successful")
// })

//  app.listen(5000, () => {
//   console.log("server runing port 5000");
// });

// ----------------------------------------------------------------------------------------------------------

// app.get("/", (req, res) => {
//   res.send("welcome to home...!!");
// });

// app.get("/about", (req, res) => {
//   res.send("welcome to about...!!");
// });

// app.get("/contact", (req, res) => {
//   res.send("welcome to contact...!!");
// });

// app.get("/project", (req, res) => {
//   res.send("welcome to project...!!");
// });

// let PORT = 4000;
// app.listen(PORT, () => {
//   console.log("start server .......!!", PORT);
// });
