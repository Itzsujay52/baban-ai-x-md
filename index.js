const { commands } = require("./COMMANDS");

console.log("BABAN AI X MD is starting...");
console.log("Project is ready!");

for (const command of Object.values(commands)) {
  console.log("\n" + command.execute());
}
