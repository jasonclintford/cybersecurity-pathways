import { siteData } from "./data.js";

const setText = (selector, value) => {
  const el = document.querySelector(selector);
  if (el) el.textContent = value;
};

const createList = (items) =>
  items.map((item) => `<li>${item}</li>`).join("");

const renderRoadmap = () => {
  const root = document.querySelector("[data-roadmap]");
  if (!root) return;

  root.innerHTML = siteData.roadmapPhases
    .map(
      (phase) => `
      <article class="panel panel-glow">
        <p class="chip">${phase.phase}</p>
        <h3>${phase.goals[0]}</h3>
        <p class="muted">Duration: ${phase.durationWeeks} weeks</p>
        <div class="split-list">
          <section>
            <h4>Phase Goals</h4>
            <ul>${createList(phase.goals)}</ul>
          </section>
          <section>
            <h4>Required Skills</h4>
            <ul>${createList(phase.requiredSkills)}</ul>
          </section>
          <section>
            <h4>Cert Options</h4>
            <ul>${createList(phase.certOptions)}</ul>
          </section>
          <section>
            <h4>Deliverables</h4>
            <ul>${createList(phase.deliverables)}</ul>
          </section>
        </div>
      </article>
    `
    )
    .join("");
};

const renderDomainCards = () => {
  const root = document.querySelector("[data-domains]");
  if (!root) return;

  root.innerHTML = siteData.domains
    .map(
      (domain) => `
      <article class="panel">
        <h3>${domain.name}</h3>
        <p>${domain.whoItsFor}</p>
        <h4>Core Knowledge</h4>
        <ul>${createList(domain.coreKnowledge)}</ul>
        <h4>Starter Tools</h4>
        <p>${domain.starterTools.join(" · ")}</p>
        <h4>First Projects</h4>
        <ul>${createList(domain.firstProjects)}</ul>
      </article>
    `
    )
    .join("");
};

const renderCertTable = () => {
  const root = document.querySelector("[data-certs]");
  if (!root) return;

  const rows = siteData.certs
    .map(
      (cert) => `
      <tr>
        <td>${cert.name}</td>
        <td>${cert.provider}</td>
        <td>${cert.level}</td>
        <td>${cert.estStudyHours}</td>
        <td>${cert.estCostUSD}</td>
        <td>${cert.outcomes[0]}</td>
      </tr>
    `
    )
    .join("");

  root.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Certification</th>
          <th>Provider</th>
          <th>Level</th>
          <th>Study Hours</th>
          <th>Est. Cost (USD)</th>
          <th>Main Outcome</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
};

const renderSkills = () => {
  const root = document.querySelector("[data-skills]");
  if (!root) return;

  root.innerHTML = siteData.skillsMatrix
    .map(
      (skill) => `
      <article class="panel">
        <p class="chip">${skill.category}</p>
        <h3>${skill.skill}</h3>
        <p><strong>Target:</strong> ${skill.beginnerTarget}</p>
        <p><strong>Proof:</strong> ${skill.proofOfSkill}</p>
      </article>
    `
    )
    .join("");
};

const renderSimpleList = (selector, items) => {
  const root = document.querySelector(selector);
  if (!root) return;
  root.innerHTML = createList(items);
};

const toggleNav = () => {
  const button = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");
  if (!button || !menu) return;

  button.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
  });
};

const init = () => {
  setText("[data-updated]", siteData.updatedAt);
  setText("[data-year]", String(new Date().getFullYear()));
  renderRoadmap();
  renderDomainCards();
  renderCertTable();
  renderSkills();
  renderSimpleList("[data-weekly-cadence]", siteData.weeklyCadence);
  renderSimpleList("[data-labs]", siteData.starterLabPlatforms);
  renderSimpleList("[data-portfolio]", siteData.portfolioBlueprint);
  toggleNav();
};

init();
