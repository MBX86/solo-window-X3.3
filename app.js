let player = {
  level: 1,
  exp: 0,
  health: 100,
  rank: "F",
  lastReset: null
};

function updateHUD() {
  document.getElementById("level").textContent = player.level;
  document.getElementById("exp").textContent = player.exp;
  document.getElementById("health").textContent = player.health;
  document.getElementById("rank").textContent = player.rank;
}

function showSection(section) {
  alert("عرض القسم: " + section);
}

document.getElementById("menu-btn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("hidden");
});

updateHUD();
