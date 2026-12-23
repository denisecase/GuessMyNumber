const select = (selector) => document.querySelector(selector);
const input = select("input");
const submit = select("#submit");
const feedback = select("#feedback");
const tiles = select("#tiles");
const versions = JSON.parse(select("#java-data").textContent);
const picker = select("#version");
let secret, low, high, guesses, won, outcome;

for (const version of versions) picker.add(new Option(version.name));
if (versions.length) {
  select("#versions").hidden = false;
  select("details").hidden = false;
  picker.onchange = showVersion;
}

function showVersion() {
  const version = versions[picker.selectedIndex];
  if (version) {
    select("summary").textContent = "View Java source · " + version.name + ".java";
    select("code").textContent = version.source;
  }
  if (!guesses) {
    feedback.textContent = "Make your first guess.";
  } else if (version) {
    feedback.textContent = version.attempts[guesses - 1][outcome];
  } else {
    // The unbuilt HTML preview has no Java data.
    feedback.textContent = won ? "Correct!" : "Too " + outcome + "!";
  }
}

for (let n = 1; n <= 100; n++) {
  const tile = document.createElement("button");
  tile.textContent = n;
  tile.onclick = () => guess(n);
  tiles.append(tile);
}

function render() {
  select("#range").textContent = won ? "Found it!" : "Range: " + low + "–" + high;
  select("#count").textContent = guesses + (guesses === 1 ? " guess" : " guesses");
  for (const tile of tiles.children) {
    const n = Number(tile.textContent);
    tile.disabled = won || n < low || n > high;
    tile.classList.toggle("winner", won && n === secret);
  }
  input.disabled = won;
  input.value = "";
  submit.textContent = won ? "Play again ↻" : "Guess ↗";
}

function start() {
  low = 1;
  high = 100;
  secret = Math.floor(Math.random() * high) + 1;
  guesses = 0;
  won = false;
  showVersion();
  render();
}

function guess(n) {
  if (!Number.isInteger(n) || n < low || n > high) {
    feedback.textContent = "Choose a whole number from " + low + " to " + high + ".";
    input.select();
    return;
  }
  guesses++;
  won = n === secret;
  outcome = won ? "correct" : n < secret ? "low" : "high";
  if (n < secret) low = n + 1;
  if (n > secret) high = n - 1;
  showVersion();
  render();
  if (won) submit.focus({preventScroll: true});
}

select("form").onsubmit = (event) => {
  event.preventDefault();
  if (won) start();
  else guess(input.valueAsNumber);
  if (!won) input.focus();
};
select("#reset").onclick = start;
start();
