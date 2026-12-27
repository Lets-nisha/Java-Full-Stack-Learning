const EventEmitter = require("node:events");

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

myEmitter.on("waterFull", () => {
  console.log("please turn of the motor !");
  setTimeout(() => {
    console.log("please turn of the motor ! its a gentle reminder");
  }, 3000);
});

myEmitter.emit("waterFull");
