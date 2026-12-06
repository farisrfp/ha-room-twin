const object_pattern = /^[a-z][a-z0-9_]*$/;
const entity_pattern = /^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;
const room_pattern = /^[a-z0-9][a-z0-9_-]*$/;
const kinds = new Set(["light", "door", "sensor", "device"]);

export function validate_config(config) {
  if (!config || typeof config.room !== "string" || !room_pattern.test(config.room)) {
    throw new Error("A valid room name is required");
  }
  const entities = config.entities ?? {};
  if (typeof entities !== "object" || Array.isArray(entities)) {
    throw new Error("entities must be an object");
  }
  for (const [key, value] of Object.entries(entities)) {
    if (!object_pattern.test(key) || typeof value !== "string" || !entity_pattern.test(value)) {
      throw new Error("Invalid entity override: " + key);
    }
  }
  return { room: config.room, entities: { ...entities } };
}

export function validate_room(room, overrides = {}) {
  if (!room || typeof room.svg !== "string" || !/^[a-z0-9][a-z0-9_-]*\.svg$/.test(room.svg) || !Array.isArray(room.bindings)) {
    throw new Error("Invalid room definition");
  }
  const seen = new Set();
  const bindings = room.bindings.map(binding => {
    if (!binding || typeof binding.object_id !== "string" || !object_pattern.test(binding.object_id) || seen.has(binding.object_id)) {
      throw new Error("Invalid or duplicate object ID");
    }
    seen.add(binding.object_id);
    const entity_id = Object.hasOwn(overrides, binding.object_id) ? overrides[binding.object_id] : binding.entity_id;
    if (typeof entity_id !== "string" || !entity_pattern.test(entity_id) || typeof binding.label !== "string" || !binding.label.trim() || !kinds.has(binding.kind)) {
      throw new Error("Invalid binding: " + binding.object_id);
    }
    return { object_id: binding.object_id, entity_id, label: binding.label, kind: binding.kind };
  });
  for (const key of Object.keys(overrides)) {
    if (!seen.has(key)) throw new Error("Unknown object override: " + key);
  }
  return { svg: room.svg, bindings };
}

export function state_view(binding, state) {
  if (!state || typeof state.state !== "string" || ["unknown", "unavailable"].includes(state.state)) {
    return { state: "unavailable", text: "Unavailable" };
  }
  const value = state.state;
  if (binding.kind === "door") {
    if (value === "on") return { state: "open", text: "Open" };
    if (value === "off") return { state: "closed", text: "Closed" };
  }
  if (value === "on" || value === "off") {
    return { state: value, text: value === "on" ? "On" : "Off" };
  }
  const unit = state.attributes?.unit_of_measurement;
  return { state: "value", text: unit ? value + " " + unit : value };
}
