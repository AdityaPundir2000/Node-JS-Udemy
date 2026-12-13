
const ChatRoom = require("./myChatRoom");

const chat = new ChatRoom();

// Listen for join event
chat.on("join", (user) => {
  console.log(`${user} has joined the chat`);
});

// Listen for message event
chat.on("sendMessage", (user, message) => {
  console.log(`${user}: ${message}`);
});

// Listen for leave event
chat.on("leave", (user) => {
  console.log(`${user} has left the chat`);
});

// Simulating the chat

chat.join("Alice");
chat.join("Bob");

chat.sendMessage("Alice", "Hey Bob, Good Morning");
chat.sendMessage("Bob", "Hey Alice, Good Morning");

chat.leave("Alice");

chat.sendMessage("Bob", "Hey Alice, hahahahahahahahahahah");

chat.leave("Bob");
