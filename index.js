const bunnies = require("./bunnies.json");

function asciiBunnies() {
    const bunnieNames = Object.keys(bunnies);
    return bunnies[
        bunnieNames[Math.floor(Math.random() * bunnieNames.length)]
    ].join("\n");
}

module.exports = asciiBunnies;
