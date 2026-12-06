import { validate_config, validate_room, state_view } from "./room-model.js";

const svg_ns = "http://www.w3.org/2000/svg";
const tags = new Set(["svg", "g", "path", "rect", "circle", "ellipse", "line", "polyline", "polygon", "text", "tspan", "title"]);
const attrs = new Set(["xmlns", "id", "class", "viewBox", "width", "height", "x", "y", "x1", "x2", "y1", "y2", "cx", "cy", "r", "rx", "ry", "d", "points", "transform", "fill", "fill-rule", "fill-opacity", "stroke", "stroke-width", "stroke-opacity", "stroke-linecap", "stroke-linejoin", "opacity", "font-size", "font-weight", "text-anchor", "dominant-baseline", "preserveAspectRatio"]);

function parse_scene(source) {
  const doc = new DOMParser().parseFromString(source, "image/svg+xml");
  const root = doc.documentElement;
  if (doc.doctype || root.localName !== "svg" || root.namespaceURI !== svg_ns || !root.hasAttribute("viewBox")) {
    throw new Error("Invalid SVG scene");
  }
  const seen = new Set();
  for (const node of [root, ...root.querySelectorAll("*")]) {
    if (node.namespaceURI !== svg_ns || !tags.has(node.localName)) throw new Error("Unsupported SVG element");
    for (const attr of node.attributes) {
      if (!attrs.has(attr.name) || /url\s*\(|javascript:|data:|\\/i.test(attr.value)) throw new Error("Unsupported SVG attribute: " + attr.name);
      if (["fill", "stroke"].includes(attr.name) && !/^(?:#[0-9a-f]{3,8}|[a-z]+|rgba?\([\d.,%\s]+\)|hsla?\([\d.,%\s]+\))$/i.test(attr.value)) {
        throw new Error("Unsupported SVG paint");
      }
    }
    if (node.id && seen.has(node.id)) throw new Error("Duplicate SVG ID: " + node.id);
    if (node.id) seen.add(node.id);
  }
  return document.importNode(root, true);
}

class RoomTwinCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = new URL("./room-twin-card.css", import.meta.url).href;
    this.card = document.createElement("ha-card");
    this.scene = document.createElement("div");
    this.scene.className = "scene";
    this.status = document.createElement("div");
    this.status.className = "status";
    this.status.setAttribute("role", "status");
    this.labels = document.createElement("div");
    this.labels.className = "labels";
    this.card.append(this.status, this.scene, this.labels);
    this.shadowRoot.append(style, this.card);
    this.objects = [];
  }

  setConfig(config) {
    const next = validate_config(config);
    if (JSON.stringify(next) === JSON.stringify(this.config)) return;
    this.config = next;
    if (this.isConnected) this.load();
  }

  connectedCallback() {
    if (this.config) this.load();
  }

  disconnectedCallback() {
    this.request?.abort();
  }

  set hass(value) {
    this.hass_data = value;
    this.update_states();
  }

  getCardSize() {
    return 4;
  }

  async load() {
    this.request?.abort();
    const request = new AbortController();
    this.request = request;
    const config = this.config;
    this.objects = [];
    this.scene.replaceChildren();
    this.labels.replaceChildren();
    this.status.textContent = "Loading room…";
    try {
      const base = new URL("./rooms/", import.meta.url);
      const response = await fetch(new URL(config.room + ".json", base), { signal: request.signal, credentials: "same-origin" });
      if (!response.ok) throw new Error("Room definition could not be loaded");
      const room = validate_room(await response.json(), config.entities);
      const svg_response = await fetch(new URL(room.svg, base), { signal: request.signal, credentials: "same-origin" });
      if (!svg_response.ok) throw new Error("Room SVG could not be loaded");
      const svg = parse_scene(await svg_response.text());
      if (request.signal.aborted) return;
      const objects = room.bindings.map(binding => {
        const group = svg.querySelector("#" + binding.object_id);
        if (!group || group.localName !== "g") throw new Error("Missing SVG group: " + binding.object_id);
        group.setAttribute("role", "button");
        group.setAttribute("tabindex", "0");
        group.classList.add("bound_object");
        const select = () => {
          if (!this.hass_data?.states?.[binding.entity_id]) return;
          this.dispatchEvent(new CustomEvent("hass-more-info", {
            detail: { entityId: binding.entity_id },
            bubbles: true,
            composed: true
          }));
        };
        group.addEventListener("click", select);
        group.addEventListener("keydown", event => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          select();
        });
        const label = document.createElement("button");
        label.type = "button";
        label.addEventListener("click", select);
        return { binding, group, label };
      });
      this.objects = objects;
      this.scene.replaceChildren(svg);
      this.labels.replaceChildren(...objects.map(item => item.label));
      this.status.textContent = "";
      this.update_states();
    } catch (error) {
      if (request.signal.aborted) return;
      this.status.textContent = "Room unavailable: " + error.message;
    }
  }

  update_states() {
    for (const item of this.objects) {
      const entity = this.hass_data?.states?.[item.binding.entity_id];
      const view = state_view(item.binding, entity);
      const text = item.binding.label + " · " + view.text;
      if (item.group.dataset.state !== view.state) item.group.dataset.state = view.state;
      if (item.group.getAttribute("aria-label") !== text) item.group.setAttribute("aria-label", text);
      if (item.label.textContent !== text) item.label.textContent = text;
      item.label.disabled = !entity;
      item.group.setAttribute("aria-disabled", String(!entity));
    }
  }
}

if (!customElements.get("room-twin-card")) {
  customElements.define("room-twin-card", RoomTwinCard);
}
