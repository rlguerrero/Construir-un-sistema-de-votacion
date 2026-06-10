const poll = new Map();
function addOption (option) {
  if (option === null || option === undefined || option.trim() === "") {
    return `Option cannot be empty.`;
  }
  if (!poll.has(option)) {
    poll.set(option, new Set());
    return `Option "${option}" added to the poll.`;
  }
  else {
    return `Option "${option}" already exists.`
  }
};

function vote (option, voterId) {
  if (!poll.has(option)) { return `Option "${option}" does not exist.`}
  else {
    if (poll.get(option).has(voterId)) {return `Voter ${voterId} has already voted for "${option}".`}
    else {
      poll.get(option).add(voterId);
      return `Voter ${voterId} voted for "${option}".`
    }
  }
}

addOption("Spain");
addOption("Argentina");
addOption("France");
vote("Spain", "01");
vote("Argentina", "02");
vote("France", "03");
vote("Spain", "02");

function displayResults() {
  let result = `Poll Results:`
  for (let [key, value] of poll.entries()) {
    result += `\n${key}: ${value.size} votes`
  }
  return result;
}
