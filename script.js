const menu=document.querySelector('.menu'),nav=document.querySelector('.nav');
menu?.addEventListener('click',()=>{nav.classList.toggle('open');menu.setAttribute('aria-expanded',nav.classList.contains('open'))});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');revealObserver.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.section,.join').forEach(el=>revealObserver.observe(el));

const sections=[...document.querySelectorAll('section[id]')],navLinks=[...document.querySelectorAll('.nav nav a[href^="#"]')];
const setActive=()=>{let current='home';const offset=window.scrollY+130;sections.forEach(s=>{if(s.offsetTop<=offset)current=s.id});navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')===`#${current}`))};
setActive();window.addEventListener('scroll',setActive,{passive:true});


/* =========================================
   UKJSFG — INTERACTIVE UNIT PROFILES
   ========================================= */

const unitProfiles = {
  "unit-sas": {
    title: "SPECIAL AIR SERVICE (SAS)",
    description:
      "The SAS is UKJSFG's specialist ground element, focusing on challenging small-team operations, reconnaissance and direct-action scenarios.",
    duties: [
      "Specialist ground operations",
      "Reconnaissance and intelligence gathering",
      "Small-team coordination",
      "Joint operations with other UKJSFG units"
    ],
    roles: "Rifleman, Medic, Recce, Sniper, Engineer / EOD"
  },

  "unit-sbs": {
    title: "SPECIAL BOAT SERVICE (SBS)",
    description:
      "The SBS is UKJSFG's maritime specialist element, conducting amphibious operations, coastal reconnaissance and specialist missions.",
    duties: [
      "Maritime and coastal operations",
      "Amphibious insertion and extraction",
      "Specialist reconnaissance",
      "Joint special forces operations"
    ],
    roles: "Rifleman, Medic, Recce, Sniper, Engineer / EOD"
  },

  "unit-srr": {
    title: "SPECIAL RECONNAISSANCE REGIMENT (SRR)",
    description:
      "The SRR specialises in surveillance, intelligence gathering and reconnaissance, supporting UKJSFG operations through detailed observation and reporting.",
    duties: [
      "Covert surveillance scenarios",
      "Intelligence gathering",
      "Target identification",
      "Plain-clothes reconnaissance operations"
    ],
    roles: "Recce, Sniper, Rifleman"
  },

  "unit-psc": {
    title: "PRE-SELECTION CADRE (PSC)",
    description: "The shared personnel development pathway for UKJSFG recruits preparing for either Special Forces selection or the Fleet Air Arm.",
    duties: ["Foundational in-game training", "Personnel development", "Teamwork and communication", "Preparation for the chosen career pathway"],
    roles: "Candidates and instructors"
  },

  "unit-flight": {
    title: "FLEET AIR ARM (FAA)",
    description:
      "The Fleet Air Arm (FAA) is UKJSFG’s independent aviation element. Personnel complete BCT and Pre-Selection Cadre training before aviation development; SF selection is not required.",
    duties: [
      "Helicopter transport",
      "Troop insertion and extraction",
      "Aerial reconnaissance",
      "Air-to-ground coordination"
    ],
    roles: "Pilot, Co-Pilot, Aircrew"
  }
};

// Connect clickable unit text to profiles
const unitModal = document.getElementById("unit-modal");

document.querySelectorAll(".unit-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    const unitId = link.getAttribute("href").substring(1);
    const unit = unitProfiles[unitId];

    if (!unit || !unitModal) return;

    document.getElementById("unit-modal-title").textContent =
      unit.title;

    document.getElementById("unit-modal-description").textContent =
      unit.description;

    document.getElementById("unit-modal-roles").textContent =
      unit.roles;

    const dutiesList = document.getElementById("unit-modal-duties");
    dutiesList.replaceChildren();

    unit.duties.forEach(duty => {
      const item = document.createElement("li");
      item.textContent = duty;
      dutiesList.appendChild(item);
    });

    unitModal.showModal();
  });
});

// Close using the X button
document.querySelector(".unit-modal-close")
  ?.addEventListener("click", () => {
    unitModal.close();
  });

// Close when clicking outside the panel
unitModal?.addEventListener("click", event => {
  if (event.target === unitModal) {
    unitModal.close();
  }
});



/* =========================================
   UKJSFG — SPECIALIST ROLE PROFILES
   ========================================= */

const roleProfiles = {
  "role-grenadier": {
    title: "GRENADIER",
    description: "A specialist in-game support role within UKJSFG ground elements, using the grenade-launcher gameplay mechanics to support the team's objectives.",
    duties: ["Supporting team objectives in simulated operations", "Managing assigned in-game equipment", "Coordinating with the team leader", "Maintaining safe and responsible gameplay"],
    training: "Unit integration and specialist in-game equipment familiarisation. Qualification requirements to be confirmed by UKJSFG Command."
  },

  "role-tac-comms": {
    title: "TACTICAL COMMUNICATIONS (TAC COMMS)",
    description: "Responsible for maintaining clear and organised in-game communications between personnel, command and supporting elements.",
    duties: ["Maintaining radio discipline during gameplay", "Relaying mission updates and messages", "Supporting coordination between ground elements and Flight", "Assisting with in-game communications equipment"],
    training: "Unit integration, radio familiarisation and communications assessment. Qualification requirements to be confirmed by UKJSFG Command."
  },

  "role-rifleman": {
    title: "RIFLEMAN",
    description: "The backbone of UKJSFG ground operations. Riflemen work as part of a team to complete objectives and support their section.",
    duties: [
      "General infantry duties",
      "Team movement and communication",
      "Objective security",
      "Supporting specialist personnel"
    ],
    training: "Basic infantry training, communications and weapons familiarisation."
  },

  "role-medic": {
    title: "COMBAT MEDIC",
    description: "Responsible for providing medical support and treating simulated casualties during UKJSFG operations.",
    duties: [
      "Treating wounded personnel in-game",
      "Casualty assessment",
      "Medical equipment management",
      "Coordinating casualty evacuation"
    ],
    training: "Team Medic ACMT and medical system familiarisation."
  },

  "role-recce": {
    title: "RECONNAISSANCE SPECIALIST",
    description: "Specialises in gathering intelligence, observing enemy activity and providing information to command.",
    duties: [
      "Reconnaissance patrols",
      "Observation and surveillance",
      "Intelligence reporting",
      "Target identification"
    ],
    training: "Reconnaissance, navigation and communications training."
  },

  "role-eod": {
    title: "ENGINEER / EOD",
    description: "Provides specialist engineering and explosive ordnance capabilities during simulated operations.",
    duties: [
      "In-game explosive hazard identification",
      "Engineering support",
      "Demolitions scenarios",
      "Equipment management"
    ],
    training: "Specialist engineering and EOD familiarisation."
  },

  "role-at": {
    title: "ANTI-TANK SPECIALIST",
    description: "Provides the section with specialist anti-vehicle capabilities during operations.",
    duties: [
      "Anti-vehicle support",
      "Equipment preparation",
      "Threat identification",
      "Coordination with section command"
    ],
    training: "Anti-tank equipment familiarisation."
  },

  "role-gunner": {
    title: "MACHINE GUNNER",
    description: "Provides supporting fire capabilities to assist team movement and objective security.",
    duties: [
      "Supporting-fire duties",
      "Weapon and ammunition management",
      "Squad coordination",
      "Defensive support"
    ],
    training: "Machine-gun familiarisation and supporting-fire training."
  },

  "role-pilot": {
    title: "PILOT",
    description: "Responsible for operating UKJSFG aircraft during transport, reconnaissance and support missions.",
    duties: [
      "Aircraft operation",
      "Troop insertion and extraction",
      "Flight navigation",
      "Air-to-ground communication"
    ],
    training: "BCT, Pre-Selection Cadre training and aviation assessment."
  },

  "role-copilot": {
    title: "CO-PILOT",
    description: "Supports the pilot with navigation, communications and aircraft coordination.",
    duties: [
      "Navigation assistance",
      "Flight communications",
      "Aircraft systems support",
      "Crew coordination"
    ],
    training: "BCT, Pre-Selection Cadre training and crew familiarisation."
  },

  "role-sniper": {
    title: "SNIPER",
    description: "A specialist observation and precision marksmanship role supporting UKJSFG operations.",
    duties: [
      "Long-range observation",
      "Intelligence reporting",
      "Precision marksmanship scenarios",
      "Reconnaissance support"
    ],
    training: "Marksman ACMT and specialist sniper assessment."
  }
};

// Reuse the existing UKJSFG pop-up panel
document.querySelectorAll(".role-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    const roleId = link.getAttribute("href").substring(1);
    const role = roleProfiles[roleId];

    if (!role || !unitModal) return;

    document.querySelector("#unit-modal .kicker")
      .textContent = "UKJSFG // SPECIALIST ROLE";

    document.getElementById("unit-modal-title")
      .textContent = role.title;

    document.getElementById("unit-modal-description")
      .textContent = role.description;

    const duties = document.getElementById("unit-modal-duties");
    duties.replaceChildren();

    role.duties.forEach(duty => {
      const item = document.createElement("li");
      item.textContent = duty;
      duties.appendChild(item);
    });

    document.getElementById("unit-modal-roles")
      .textContent = role.training;

    document.querySelector("#unit-modal h3")
      .textContent = "PRIMARY RESPONSIBILITIES";

    document.querySelectorAll("#unit-modal h3")[1]
      .textContent = "TRAINING & QUALIFICATIONS";

    unitModal.showModal();
  });
});

// Restore unit-specific headings when opening unit profiles
document.querySelectorAll(".unit-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector("#unit-modal .kicker")
      .textContent = "UKJSFG // UNIT PROFILE";

    document.querySelectorAll("#unit-modal h3")[1]
      .textContent = "SPECIALIST ROLES";
  });
});
