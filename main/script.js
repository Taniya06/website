// =====================================
// ENDPOINTS
// =====================================

const recruiterData = {
  "who-am-i": {
    status: 200,
    data: {
      name: "Taniya Paul",
      role: "Solution Architect",
      experience: "5 Years",
      specialization: "Java Backend Engineering",
      domain: "Telecom",
      status: "Open To Opportunities"
    }
  },

  "about-me": {
    status: 200,
    data: {
      summary:
        "Solution Architect with 5 years experience in Telecom. Transitioning into Senior Java Backend Engineering.",
      strengths: [
        "Java",
        "Spring Boot",
        "Microservices",
        "Cloud"
      ]
    }
  },

  "experience": {
    status: 200,
    data: {
      company: "BT",
      experience: "5 Years",
      role: "Solution Architect",
      previousRole: "Component Designer"
    }
  },

  "skills": {
    status: 200,
    data: {
      backend: [
        "Java",
        "Spring Boot",
        "Hibernate"
      ],
      cloud: [
        "GCP",
        "Firestore",
        "BigQuery"
      ]
    }
  },

  "projects": {
    status: 200,
    data: {
      featured: [
        "Work Allocator Re-Architecture",
        "Telecom Order Management",
        "Salesforce Migration"
      ]
    }
  },

  "architecture": {
    status: 204,
    data: {
      message:
        "Switch to Developer View to explore architecture details."
    }
  },

  "certifications": {
    status: 200,
    data: {
      certifications: [
        "Snowflake",
        "Java",
        "Telecom"
      ]
    }
  },

  "hire-me": {
    status: 200,
    data: {
      available: true,
      role: "Senior Java Backend Engineer",
      location: "India"
    }
  }
};

const developerData = {
  "who-am-i": {
    status: 200,
    data: {
      name: "Taniya Paul",
      stack: [
        "Java",
        "Spring Boot",
        "Kafka",
        "Kubernetes"
      ],
      architecture: true
    }
  },

  "architecture": {
    status: 200,
    data: {
      microservices: 12,
      kafkaTopics: 24,
      integrations: [
        "Salesforce",
        "WorkManager",
        "MetB"
      ],
      patterns: [
        "Saga",
        "CQRS",
        "Outbox"
      ]
    }
  },

  "projects": {
    status: 200,
    data: {
      project: "Work Allocator",
      eventFlow: [
        "WorkManager",
        "Kafka",
        "WorkAllocator",
        "3PC"
      ]
    }
  }
};

// =====================================
// GLOBALS
// =====================================

let currentMode = "recruiter";

// =====================================
// LOADER
// =====================================

window.addEventListener("load", () => {

  setTimeout(() => {

    document
      .getElementById("loader")
      .style.display = "none";

    const app =
      document.getElementById("app");

    app.classList.remove("hidden");
    app.classList.add("show");

    setRecruiterMode();

    loadEndpoint("who-am-i");

  }, 3200);

});

// =====================================
// MODE SWITCH
// =====================================

const recruiterBtn =
  document.getElementById("recruiterBtn");

const developerBtn =
  document.getElementById("developerBtn");

recruiterBtn.addEventListener(
  "click",
  setRecruiterMode
);

developerBtn.addEventListener(
  "click",
  setDeveloperMode
);

function setRecruiterMode() {

  currentMode = "recruiter";

  document.body.classList.remove(
    "developer-mode"
  );

  document.body.classList.add(
    "recruiter-mode"
  );

  recruiterBtn.classList.add("active");
  developerBtn.classList.remove("active");

  loadEndpoint("who-am-i");
}

function setDeveloperMode() {

  currentMode = "developer";

  document.body.classList.remove(
    "recruiter-mode"
  );

  document.body.classList.add(
    "developer-mode"
  );

  developerBtn.classList.add("active");
  recruiterBtn.classList.remove("active");

  loadEndpoint("architecture");
}

// =====================================
// SIDEBAR CLICK
// =====================================

document
  .querySelectorAll(".endpoint")
  .forEach(item => {

    item.addEventListener("click", () => {

      document
        .querySelectorAll(".endpoint")
        .forEach(e =>
          e.classList.remove("active")
        );

      item.classList.add("active");

      const endpoint =
        item.dataset.endpoint;

      document
        .getElementById("requestUrl")
        .value = "/" + endpoint;

      loadEndpoint(endpoint);

    });

  });

// =====================================
// SEND BUTTON
// =====================================

document
  .getElementById("sendBtn")
  .addEventListener(
    "click",
    sendRequest
  );

function sendRequest() {

  const url =
    document
      .getElementById("requestUrl")
      .value
      .replace("/", "")
      .trim();

  const method =
    document
      .getElementById("methodSelect")
      .value;

  simulateRequest(url, method);

}

// =====================================
// REQUEST PIPELINE
// =====================================

function simulateRequest(endpoint, method) {

  const output =
    document.getElementById(
      "responseOutput"
    );

  const states = [
    "Resolving DNS...",
    "Establishing Connection...",
    "Sending Request...",
    "Waiting For Response...",
    "Parsing JSON..."
  ];

  let index = 0;

  output.innerHTML =
    `<pre>${states[0]}</pre>`;

  const interval =
    setInterval(() => {

      index++;

      if(index < states.length){

        output.innerHTML =
          `<pre>${states[index]}</pre>`;

      } else {

        clearInterval(interval);

        processRequest(
          endpoint,
          method
        );

      }

    }, 180);

}

// =====================================
// REQUEST PROCESSOR
// =====================================

function processRequest(
  endpoint,
  method
) {

  let db =
    currentMode === "recruiter"
      ? recruiterData
      : developerData;

  if(method !== "GET"
     && endpoint !== "contact") {

    return renderError(
      405,
      "Method Not Allowed"
    );

  }

  if(!db[endpoint]) {

    return renderError(
      404,
      "Not Found"
    );

  }

  const response =
    db[endpoint];

  if(response.status === 204){

    return renderError(
      204,
      "No Content"
    );

  }

  renderSuccess(response);

}

// =====================================
// SUCCESS
// =====================================

function renderSuccess(response){

  document
    .getElementById("statusCode")
    .textContent =
    `${response.status} OK`;

  document
    .getElementById("latency")
    .textContent =
    Math.floor(
      Math.random()*90
    ) + "ms";

  document
    .getElementById("payloadSize")
    .textContent =
    (
      JSON.stringify(
        response.data
      ).length / 100
    ).toFixed(1)
    + " KB";

  document
    .getElementById("responseOutput")
    .innerHTML =
    `<pre>${JSON.stringify(
      response.data,
      null,
      2
    )}</pre>`;

}

// =====================================
// ERROR
// =====================================

function renderError(
  code,
  message
){

  document
    .getElementById("statusCode")
    .textContent =
    `${code} ${message}`;

  document
    .getElementById("responseOutput")
    .innerHTML =
`
<pre>
{
  "success": false,
  "status": ${code},
  "message": "${message}"
}
</pre>
`;

}

// =====================================
// LOAD ENDPOINT
// =====================================

function loadEndpoint(endpoint){

  document
    .getElementById("requestUrl")
    .value =
    "/" + endpoint;

  simulateRequest(
    endpoint,
    "GET"
  );

}

// =====================================
// COMMAND PALETTE
// =====================================

const palette =
  document.getElementById(
    "commandPalette"
  );

document.addEventListener(
  "keydown",
  e => {

    if(
      (e.ctrlKey || e.metaKey)
      &&
      e.key.toLowerCase() === "k"
    ){

      e.preventDefault();

      palette.classList.toggle(
        "hidden"
      );

    }

    if(e.key === "Escape"){

      palette.classList.add(
        "hidden"
      );

    }

  }
);

// =====================================
// CURSOR
// =====================================

const dot =
  document.querySelector(
    ".cursor-dot"
  );

const ring =
  document.querySelector(
    ".cursor-ring"
  );

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;

document.addEventListener(
  "mousemove",
  e => {

    mouseX = e.clientX;
    mouseY = e.clientY;

  }
);

function animateCursor(){

  ringX +=
    (mouseX-ringX)*0.15;

  ringY +=
    (mouseY-ringY)*0.15;

  dot.style.left =
    mouseX + "px";

  dot.style.top =
    mouseY + "px";

  ring.style.left =
    ringX + "px";

  ring.style.top =
    ringY + "px";

  requestAnimationFrame(
    animateCursor
  );

}

animateCursor();