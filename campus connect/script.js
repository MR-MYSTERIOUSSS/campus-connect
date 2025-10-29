// ====== LOGIN SYSTEM ======
function loginUser() {
  const email = document.getElementById('email').value;
  const pass = document.getElementById('password').value;
  const role = document.getElementById('role').value;

  if (role === "admin" && email === "admin@college.com" && pass === "12345") {
    alert("Welcome Admin!");
    window.location.href = "dashboard.html";
  } else if (role === "student" && email === "student@college.com" && pass === "12345") {
    alert("Welcome Student!");
    window.location.href = "tracker.html";
  } else {
    alert("Invalid credentials!");
  }
}

// ====== COMPLAINT FORM ======
document.addEventListener('DOMContentLoaded', () => {
  const complaintForm = document.getElementById('complaintForm');
  if (complaintForm) {
    complaintForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert("Complaint submitted successfully! Track it under 'Tracker' section.");
      complaintForm.reset();
    });
  }

  const noticeForm = document.getElementById('noticeForm');
  if (noticeForm) {
    noticeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('noticeTitle').value;
      const desc = document.getElementById('noticeDesc').value;
      localStorage.setItem(Date.now(), JSON.stringify({ title, desc }));
      alert("Notice uploaded successfully!");
      noticeForm.reset();
    });
  }

  const noticeList = document.getElementById('noticeList');
  if (noticeList) {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      const { title, desc } = JSON.parse(localStorage.getItem(key));
      const card = document.createElement('div');
      card.classList.add('notice-card');
      card.innerHTML = `<h3>${title}</h3><p>${desc}</p>`;
      noticeList.appendChild(card);
    }
  }
});

// ====== COMPLAINT TRACKER ======
let currentStep = 1;
const totalSteps = 4;

document.addEventListener('DOMContentLoaded', () => {
  const steps = document.querySelectorAll('.progress-step');
  const progressFill = document.getElementById('progress-fill');
  const statusText = document.getElementById('statusText');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');

  const statuses = ["Submitted", "In Review", "Processing", "Resolved"];

  function updateTracker() {
    steps.forEach((step, index) => {
      step.classList.toggle('active', index < currentStep);
    });
    const fillPercent = ((currentStep - 1) / (totalSteps - 1)) * 100;
    progressFill.style.width = fillPercent + "%";
    statusText.textContent = "Status: " + statuses[currentStep - 1];
  }

  nextBtn.addEventListener('click', () => {
    if (currentStep < totalSteps) {
      currentStep++;
      updateTracker();
    } else {
      alert("Complaint already resolved ✅");
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
      currentStep--;
      updateTracker();
    }
  });

  updateTracker();
});
