let body = document.body;
let toggleButton = document.getElementById("BlackTheme");
toggleButton.addEventListener("click", function () {
  body.classList.toggle("noir");
});

function contenudutab(tabId) {
  let tabs = document.querySelectorAll(".tab");
  tabs.forEach(function (tab) {
    tab.classList.remove("visible");
    tab.classList.add("hidden");
  });

  let selectedTab = document.getElementById(tabId);
  selectedTab.classList.remove("hidden");
  selectedTab.classList.add("visible");
}
