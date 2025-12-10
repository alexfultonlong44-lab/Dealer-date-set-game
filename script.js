const cars = [
  "https://upload.wikimedia.org/wikipedia/commons/3/3e/Car_top_view_sports_car.svg",
  "https://upload.wikimedia.org/wikipedia/commons/4/4e/Pickup_Truck_top_view.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2e/Muscle_car_top_view.svg"
];
let salespeople = [
  { name: "Alex", car: cars[0], progress: 0.22 },
  { name: "David", car: cars[1], progress: 0.35 },
  { name: "Maria", car: cars[2], progress: 0.55 },
  { name: "Josh", car: cars[0], progress: 0.41 },
  { name: "Tina", car: cars[1], progress: 0.28 }
];
function renderRace() {
  const raceTrack = document.getElementById("raceTrack");
  raceTrack.innerHTML = "";
  salespeople.forEach((sp, i) => {
    const lane = document.createElement("div");
    lane.className = "lane";
    lane.innerHTML = `<div class="lane-name">${sp.name}</div>
      <img src="${sp.car}" class="car" id="car-${i}" />`;
    raceTrack.appendChild(lane);
    requestAnimationFrame(() => {
      document.getElementById(`car-${i}`).style.transform =
        `translateX(${sp.progress * 88}%)`;
    });
  });
}
function renderLeaderboard() {
  const list = document.getElementById("leaderboardList");
  list.innerHTML = "";
  [...salespeople].sort((a,b) => b.progress - a.progress)
    .forEach((sp, i) => {
      const div = document.createElement("div");
      div.className = "leader-card";
      div.textContent = `${i+1}. ${sp.name} — ${(sp.progress * 100).toFixed(1)}%`;
      list.appendChild(div);
    });
}
renderRace();
renderLeaderboard();
setInterval(() => {
  salespeople.forEach(sp => {
    sp.progress = Math.min(1, sp.progress + Math.random() * 0.02);
  });
  renderRace();
  renderLeaderboard();
}, 4000);
