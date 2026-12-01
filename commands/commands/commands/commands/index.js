const menu = require("./menu");
const help = require("./help");
const ping = require("./ping");

const commands = {
  menu,
  help,
  ping
};

function getCommand(name) {
  return commands[name] || null;
}

module.exports = {
  commands,
  getCommand
};
