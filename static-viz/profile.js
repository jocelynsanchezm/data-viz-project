// National estimates from notebooks/03_labor_participation.ipynb,
// notebooks/05_care.ipynb and notebooks/06_salary_gap.ipynb.
// Each pair is [women, men].
async function initializeProfile() {
  const profilePanel = document.querySelector(".profile-explorer");
  if (!profilePanel) return;

  const response = await fetch("./profile-data.json");

  if (!response.ok) {
    throw new Error(`Could not load profile data (${response.status})`);
  }

  const {
    income: profileIncome,
    participation: profileParticipation,
    care: profileCare
  } = await response.json();

const profileGroups = ["Women", "Men"];
const profileSexOptions = profilePanel.querySelectorAll('input[name="profile-sex"]');
const profileAge = document.querySelector("#profile-age");
const profileEducation = document.querySelector("#profile-education");
const profileNumber = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });
const profileMoney = new Intl.NumberFormat("en-MX", {
  style: "currency", currency: "MXN", currencyDisplay: "narrowSymbol", maximumFractionDigits: 0
});

for (const age of Object.keys(profileParticipation)) profileAge.add(new Option(age));
for (const education of Object.keys(profileIncome)) profileEducation.add(new Option(education));
profileAge.value = "30–59";
profileEducation.value = "University";

const profileMetrics = [
  { title: "Monthly labor income", max: 35000,
    format: value => `${profileMoney.format(value)} MXN` },
  { title: "Labor force participation", max: 100,
    format: value => `${profileNumber.format(value)}%` }
];

const profileCards = profileMetrics.map(metric => {
  const card = document.createElement("article");
  card.className = "profile-card";
  card.innerHTML = `
    <h3>${metric.title}</h3>
    <p class="profile-scope"></p>
    ${profileGroups.map(group => `
      <div class="profile-row" data-sex="${group.toLowerCase()}">
        <div class="profile-row-label"><span>${group}</span><strong></strong></div>
        <div class="profile-track" aria-hidden="true"><span class="profile-bar"></span></div>
      </div>`).join("")}
    <p class="profile-gap"></p>`;
  profilePanel.querySelector(".profile-cards").append(card);
  return card;
});

const careCard = profilePanel.querySelector(".profile-care");
const careGroups = profileGroups.map((group, index) => {
  const block = document.createElement("div");
  block.className = "profile-care-group";
  block.dataset.sex = group.toLowerCase();
  block.innerHTML = `
    <p>${group} <strong>${profileNumber.format(profileCare[index])}%</strong></p>
    <div class="profile-people" aria-hidden="true"></div>`;
  const grid = block.querySelector(".profile-people");
  for (let person = 0; person < 100; person += 1) {
    const icon = document.createElement("span");
    icon.classList.toggle("filled", person < Math.round(profileCare[index]));
    grid.append(icon);
  }
  careCard.querySelector(".profile-care-grids").append(block);
  return block;
});

function updateProfileCard(index, selected, values, scope, summary) {
  const card = profileCards[index];
  const metric = profileMetrics[index];
  card.querySelector(".profile-scope").textContent = scope;
  card.querySelector(".profile-gap").textContent = summary;
  card.querySelectorAll(".profile-row").forEach((row, group) => {
    row.dataset.selected = group === selected;
    row.querySelector("strong").textContent = metric.format(values[group]);
    row.querySelector(".profile-bar").style.width = `${values[group] / metric.max * 100}%`;
  });
}

function renderProfile() {
  const isMen = profilePanel.querySelector('input[name="profile-sex"]:checked').value === "men";
  const selected = Number(isMen);
  const other = 1 - selected;
  const group = profileGroups[selected];
  const comparisonGroup = profileGroups[other].toLowerCase();
  const income = profileIncome[profileEducation.value];
  const participation = profileParticipation[profileAge.value];
  const incomeGap = Math.round(Math.abs(income[selected] / income[other] - 1) * 100);
  const participationGap = profileNumber.format(participation[1] - participation[0]);

  profilePanel.querySelector(".profile-headline").textContent = isMen
    ? "The advantage men have in Mexico: higher earnings and a lower likelihood of providing care."
    : "The inequality women face in Mexico: lower earnings and a higher likelihood of providing care.";

  updateProfileCard(0, selected, income,
    profileEducation.value,
    `At the same education level, ${group.toLowerCase()} earn ${incomeGap}% ${isMen ? "more" : "less"} than ${comparisonGroup} on average. This percentage is relative to ${comparisonGroup}’s average earnings.`);

  updateProfileCard(1, selected, participation,
    `Age ${profileAge.value}`,
    `${group}’s participation rate is ${participationGap} percentage points ${isMen ? "higher" : "lower"}.`);

  const careRatio = profileCare[selected] / profileCare[other];
  careCard.querySelector(".profile-gap").textContent = isMen
    ? `Men were ${Math.round((1 - careRatio) * 100)}% less likely than women to provide care.`
    : `Women were ${profileNumber.format(careRatio)} times as likely as men to provide care.`;
  careGroups.forEach((block, index) => {
    block.dataset.selected = index === selected;
  });
}

for (const control of [...profileSexOptions, profileAge, profileEducation]) {
  control.addEventListener("change", renderProfile);
}

renderProfile();
profilePanel.hidden = false;

}

initializeProfile().catch(error => {
  console.error(error);
  const message = document.createElement("p");
  message.textContent = "The profile data could not be loaded. Please refresh the page.";
  document.querySelector(".profile-explorer").before(message);
});
