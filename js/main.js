/* Mobile menu */
const btn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

btn.addEventListener("click", function () {
  nav.classList.toggle("open");
});

/* Login / Sign up tabs (only on login.html) */
const tabs = document.querySelectorAll(".tab");
const forms = document.querySelectorAll(".auth-form");

function showForm(id) {
  tabs.forEach(function (t) {
    t.classList.toggle("active", t.dataset.target === id);
  });
  forms.forEach(function (f) {
    f.hidden = f.id !== id;
  });
}

tabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    showForm(tab.dataset.target);
  });
});

if (location.hash === "#signup" && tabs.length) {
  showForm("signupForm");
}

/* Demo submit: no server yet, so we only show a message */
forms.forEach(function (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const msg = form.querySelector(".auth-msg");
    msg.classList.remove("error");

    if (form.id === "signupForm") {
      const p1 = document.getElementById("su-pass").value;
      const p2 = document.getElementById("su-pass2").value;
      if (p1 !== p2) {
        msg.textContent = "Passwords do not match.";
        msg.classList.add("error");
        return;
      }
      msg.textContent = "Account created! (demo only)";
    } else {
      msg.textContent = "Logged in! (demo only)";
    }
    form.reset();
  });
});
