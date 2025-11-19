const form = document.getElementById("calcForm");
const resultsSection = document.getElementById("results");
const outputList = document.getElementById("outputList");
const congratsDiv = document.getElementById("congrats");

// Constants
const GRAMS_PER_KG = 1000;
const KG_PER_GALLON_GAS = 8.89; // ~2.31 kg/L × 3.785 L/gal
const AVG_DAILY_MILES_US = 30; // National avg car miles/day

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const miles = parseFloat(document.getElementById("miles").value);
  const gPerMile = parseFloat(document.getElementById("vehicle").value);
  const fuelCost = parseFloat(document.getElementById("fuel").value);

  if (isNaN(miles) || miles <= 0 || isNaN(fuelCost) || fuelCost <= 0) {
    alert("Please enter valid numbers!");
    return;
  }

  // CO₂ avoided per day (kg)
  const co2PerDayKg = (miles * gPerMile) / GRAMS_PER_KG;

  // Gas saved per day (gallons)
  const gasPerDayGal = co2PerDayKg / KG_PER_GALLON_GAS;

  // Money saved per day
  const moneyPerDay = gasPerDayGal * fuelCost;

  // Weekly / Monthly / Yearly
  const periods = { weekly: 7, monthly: 30, yearly: 365 };
  const savings = {};
  for (const [period, days] of Object.entries(periods)) {
    savings[period] = {
      co2: (co2PerDayKg * days).toFixed(2),
      money: (moneyPerDay * days).toFixed(2)
    };
  }

  // Determine medal
  let medal = "bronze", emoji = "3rd place medal";
  const userAnnualMiles = miles * 365;
  if (userAnnualMiles >= AVG_DAILY_MILES_US * 365 * 1.5) {
    medal = "gold"; emoji = "1st place medal";
  } else if (userAnnualMiles >= AVG_DAILY_MILES_US * 365) {
    medal = "silver"; emoji = "2nd place medal";
  }

  // Show medal safely
  congratsDiv.className = `medal ${medal}`;
  congratsDiv.innerHTML = ""; // Clear safely
  const emojiSpan = document.createElement("span");
  emojiSpan.textContent = emoji;
  emojiSpan.setAttribute("aria-label", `${medal} medal`);
  const textSpan = document.createElement("span");
  textSpan.textContent = ` You're a ${medal.charAt(0).toUpperCase() + medal.slice(1)} Eco-Warrior!`;
  congratsDiv.appendChild(emojiSpan);
  congratsDiv.appendChild(textSpan);
  congratsDiv.classList.remove("hidden");

  // Build results safely (no innerHTML)
  outputList.innerHTML = ""; // Clear list
  const periodLabels = { weekly: "Weekly", monthly: "Monthly", yearly: "Yearly" };
  const icons = { weekly: "Seedling", monthly: "Money bag", yearly: "Trophy" };

  for (const period of ["weekly", "monthly", "yearly"]) {
    const li = document.createElement("li");
    li.className = period;

    // Left side: icon + label
    const left = document.createElement("span");

    const iconSpan = document.createElement("span");
    iconSpan.textContent = icons[period];
    iconSpan.setAttribute("aria-hidden", "true");
    left.appendChild(iconSpan);

    const labelSpan = document.createElement("span");
    labelSpan.textContent = " " + periodLabels[period];
    left.appendChild(labelSpan);

    // Right side: values
    const right = document.createElement("span");
    right.className = "value";

    const co2Line = document.createElement("div");
    co2Line.textContent = `${savings[period].co2} kg CO₂`;
    const moneyLine = document.createElement("div");
    moneyLine.textContent = `$${savings[period].money}`;

    right.appendChild(co2Line);
    right.appendChild(moneyLine);

    li.appendChild(left);
    li.appendChild(right);
    outputList.appendChild(li);
  }

  resultsSection.classList.remove("hidden");
});