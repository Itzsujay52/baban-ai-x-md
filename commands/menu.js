module.exports = {
  name: "menu",
  description: "Show all available commands",

  execute() {
    return `
╭─── BABAN AI X MD ───╮
│
│  .menu  - Show commands
│  .help  - Help guide
│  .ping  - Check status
│
╰─────────────────────╯
    `;
  }
};
