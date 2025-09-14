// Progress Bar Animation for Skills Section
document.addEventListener("DOMContentLoaded", function () {
  const progressValues = [
    { selector: ".html-progress", value: 80 },
    { selector: ".php-progress", value: 85 },
    { selector: ".javascript-progress", value: 60 },
    { selector: ".reactjs-progress", value: 50 },
  ];

  progressValues.forEach((item) => {
    document.querySelectorAll(item.selector).forEach((el) => {
      let start = 0;
      const end = item.value;
      const interval = setInterval(() => {
        if (start <= end) {
          el.textContent = `${start}%`;
          start++;
        } else {
          clearInterval(interval);
        }
      }, 15);
    });
  });
});

// Back to Top Button
const backToTopBtn = document.getElementById("btn-back-to-top");
window.onscroll = function () {
  if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
};
backToTopBtn.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};