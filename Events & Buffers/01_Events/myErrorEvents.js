const EventEmitter = require("events");
const eventEmitter = new EventEmitter();

eventEmitter.on("error", (err) => {
  console.log(`error: ${err.message}`);
});

eventEmitter.emit("error", new Error("Something went wrong"));
