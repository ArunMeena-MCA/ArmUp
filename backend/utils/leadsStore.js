const { createStore } = require("./store");

const store = createStore("leads", []);

const readLeads = () => store.read();
const saveLead = (lead) => store.update((leads) => leads.unshift(lead)); // newest first

module.exports = { readLeads, saveLead };
