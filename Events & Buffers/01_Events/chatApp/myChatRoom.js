const EventEmitter = require("events");

class RoomChat extends EventEmitter {
  constructor() {
    super();
    this.users = new Set();
  }

  // Add user to chat
  join(user) {
    this.users.add(user);
    this.emit("join", user);
  }

  // Send message
  sendMessage(user, message) {
    if (this.users.has(user)) {
      this.emit("sendMessage", user, message);
    } else {
      console.log(`${user} has not joined the chat`);
    }
  }

  // Remove user from chat
  leave(user) {
    if (this.users.has(user)) {
      this.users.delete(user);
      this.emit("leave", user);
    } else {
      console.log(`${user} is not in the chat`);
    }
  }
}

module.exports = RoomChat;
