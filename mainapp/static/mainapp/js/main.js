const render = (id, html) => {
  const el = document.getElementById(id);
  if (el) el.innerHTML = html;
};

document.addEventListener('DOMContentLoaded', () => {

  
  let projectsHTML = "";
  for (let p of portfolioData.projects) {
    let linkBtn = "";
    if (p.link) {
      linkBtn = `<a href="${p.link}" target="_blank" class="btn">Жобаны көру 🔗</a>`;
    }

    projectsHTML += `
      <div class="project-card">
        <h3>${p.title}</h3>
        <div class="tech">${p.tech}</div>
        <p>${p.description}</p>
        ${linkBtn}
      </div>
    `;
  }
  render('projects-container', projectsHTML);

  
  let mainSkillsHTML = "";
  for (let s of portfolioData.skills.main) {
    mainSkillsHTML += `<div class="skill-item">${s}</div>`;
  }
  render('main-skills-container', mainSkillsHTML);

  
  let learningSkillsHTML = "";
  for (let s of portfolioData.skills.learning) {
    learningSkillsHTML += `<div class="skill-item">${s}</div>`;
  }
  render('learning-skills-container', learningSkillsHTML);

  
  let contactsHTML = "";
  for (let c of portfolioData.contacts) {
    contactsHTML += `
      <div class="social-box">
        <h3>${c.label}</h3>
        <a href="${c.link}" target="_blank">${c.value}</a>
      </div>
    `;
  }
  render('contacts-container', contactsHTML);

 
  console.table(portfolioData.projects);
});