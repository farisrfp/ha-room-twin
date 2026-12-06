import "../card/room-twin-card.js";

const card = document.querySelector("room-twin-card");
let light_on = false;
let door_open = false;
let unavailable = false;

function update() {
  card.hass = {
    states: {
      "light.example": { state: unavailable ? "unavailable" : light_on ? "on" : "off" },
      "binary_sensor.example": { state: door_open ? "on" : "off" }
    }
  };
}

card.setConfig({ room: "demo" });
document.querySelector("#light").addEventListener("click", () => { light_on = !light_on; update(); });
document.querySelector("#door").addEventListener("click", () => { door_open = !door_open; update(); });
document.querySelector("#unavailable").addEventListener("click", () => { unavailable = !unavailable; update(); });
document.querySelector("#theme").addEventListener("click", () => document.body.classList.toggle("dark"));
card.addEventListener("hass-more-info", event => {
  document.querySelector("#selection").textContent = "More Info: " + event.detail.entityId;
});
update();
