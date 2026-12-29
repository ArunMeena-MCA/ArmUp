const { createStore } = require("./jsonStore");

const store = createStore("leads.json", []);

const readLeads = () => store.read();

function saveLead(lead) {
  store.write([lead, ...store.read()]); // newest first
  return lead;
}

module.exports = { readLeads, saveLead };
