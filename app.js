// ===== Service details (edit the text here any time) =====
const services = {
  design: {
    icon: "🎨",
    title: "Website Designing",
    desc: "A good design makes visitors understand your business in seconds. I design clean, modern layouts that look great on phones, tablets and computers.",
    points: [
      "Layout and look that matches your brand",
      "Mobile-friendly on every screen",
      "Easy-to-read text and clear buttons",
      "Simple navigation so customers find things fast"
    ]
  },
  building: {
    icon: "💻",
    title: "Website Building",
    desc: "I turn the design into a fast, working website using HTML, CSS and JavaScript, so customers can learn about you and reach you easily.",
    points: [
      "Responsive pages that load quickly",
      "Contact details, timings and services in one place",
      "Clean code that is easy to update later",
      "Ready to publish online"
    ]
  },
  landing: {
    icon: "🚀",
    title: "Landing Pages",
    desc: "A single focused page built to make visitors take one action, like calling you, messaging you or signing up for an offer.",
    points: [
      "One clear message and one clear goal",
      "Strong call-to-action buttons",
      "Great for gyms, shops, events and offers",
      "Quick to build and easy to share"
    ]
  },
  tools: {
    icon: "📊",
    title: "Custom Business Tools",
    desc: "Simple dashboards and web apps that replace spreadsheets, notebooks and repeated manual work with something organized.",
    points: [
      "Product or stock records in a searchable list",
      "Customer ledger with pending balances",
      "Sales insights at a glance",
      "Built around how your business already works"
    ]
  },
  support: {
    icon: "🛠️",
    title: "Improvements & Support",
    desc: "Already have a website or tool? I can refine it, fix problems or add a new feature without starting over.",
    points: [
      "Fix layout or mobile issues",
      "Add a new section or feature",
      "Make a clunky workflow easier to use",
      "Small updates when your business changes"
    ]
  }
};

const EMAIL = "sahilaanand006@gmail.com";

// ===== Elements =====
const modal = document.getElementById("serviceModal");
const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalList = document.getElementById("modalList");
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("cfName");
const messageInput = document.getElementById("cfMessage");

let currentService = null;

// ===== Open modal =====
function openModal(key) {
  const s = services[key];
  if (!s) return;
  currentService = s;

  modalIcon.textContent = s.icon;
  modalTitle.textContent = s.title;
  modalDesc.textContent = s.desc;
  modalList.innerHTML = "";
  s.points.forEach((point) => {
    const li = document.createElement("li");
    li.textContent = point;
    modalList.appendChild(li);
  });

  messageInput.value = "";
  messageInput.placeholder = `Tell me about your ${s.title.toLowerCase()} needs…`;

  modal.showModal();
}

document.querySelectorAll("[data-service]").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.service));
});

// ===== Close modal (X button, outside click) =====
modal.querySelector("[data-close]").addEventListener("click", () => modal.close());

modal.addEventListener("click", (e) => {
  const box = modal.getBoundingClientRect();
  const inside =
    e.clientX >= box.left && e.clientX <= box.right &&
    e.clientY >= box.top && e.clientY <= box.bottom;
  if (!inside) modal.close();
});

// ===== Contact box: opens the visitor's email app with everything filled in =====
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const subject = `Enquiry: ${currentService ? currentService.title : "Website project"}`;
  const body = `Hi Sahil,\n\n${messageInput.value}\n\n— ${nameInput.value}`;
  window.location.href =
    `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  modal.close();
  form.reset();
});

// ===== Scroll reveal =====
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealItems.forEach((el) => io.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("visible"));
}

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();