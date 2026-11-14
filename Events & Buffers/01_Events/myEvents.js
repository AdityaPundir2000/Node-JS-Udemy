const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("greet", (username) => {
  console.log(`Hello ${username} and welcome to events in node.js`);
});
eventEmitter.on("greet", (username) => {
  console.log(`Hey ${username} and welcome to node.js`);
});
eventEmitter.once("pushNotify", () => {
  console.log(`This is a push notification occuring only once`);
});

eventEmitter.emit('greet','Aditya');
// eventEmitter.emit('greet','Pundir');
// eventEmitter.emit('pushNotify');
// eventEmitter.emit('pushNotify');

// const myListener = () => console.log("I am a test listener");
// eventEmitter.on("test", myListener);
// eventEmitter.emit("test");
// eventEmitter.emit("test");
// eventEmitter.removeListener("test", myListener);
// eventEmitter.emit("test");
// console.log(eventEmitter.listeners("greet", "Aditya"));
