import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validate_config, validate_room, state_view } from "../card/room-model.js";

const demo = JSON.parse(readFileSync(new URL("../card/rooms/demo.json", import.meta.url), "utf8"));

test("accepts a local room name and entity overrides", () => {
  assert.deepEqual(validate_config({ room: "demo", entities: { main_light: "light.example_two" } }), {
    room: "demo", entities: { main_light: "light.example_two" }
  });
});

test("rejects invalid room names and entity overrides", () => {
  for (const room of ["../secret", "https://example.com", "", 123, ["demo"], null]) assert.throws(() => validate_config({ room }));
  assert.throws(() => validate_config({ room: "demo", entities: { main_light: "not_an_entity" } }));
  assert.throws(() => validate_config({ room: "demo", entities: [] }));
});

test("validates demo bindings and applies overrides without mutation", () => {
  const result = validate_room(demo, { main_light: "light.example_two" });
  assert.equal(result.bindings[0].entity_id, "light.example_two");
  assert.equal(demo.bindings[0].entity_id, "light.example");
  assert.throws(() => validate_room(demo, { missing: "light.example" }));
});

test("rejects unsafe filenames, duplicate IDs and unknown kinds", () => {
  assert.throws(() => validate_room({ ...demo, svg: "../demo.svg" }));
  assert.throws(() => validate_room({ ...demo, bindings: [demo.bindings[0], demo.bindings[0]] }));
  assert.throws(() => validate_room({ ...demo, bindings: [{ ...demo.bindings[0], kind: "invalid" }] }));
});

test("demo SVG contains exactly one group for every bound object", () => {
  const svg = readFileSync(new URL("../card/rooms/demo.svg", import.meta.url), "utf8");
  for (const { object_id } of demo.bindings) {
    assert.equal([...svg.matchAll(new RegExp('<g\\s+id="' + object_id + '"', "g"))].length, 1);
  }
});

test("renders explicit light and door states", () => {
  assert.deepEqual(state_view({ kind: "light" }, { state: "on" }), { state: "on", text: "On" });
  assert.deepEqual(state_view({ kind: "light" }, { state: "off" }), { state: "off", text: "Off" });
  assert.deepEqual(state_view({ kind: "door" }, { state: "on" }), { state: "open", text: "Open" });
  assert.deepEqual(state_view({ kind: "door" }, { state: "off" }), { state: "closed", text: "Closed" });
});

test("does not confuse missing or unavailable data with off or zero", () => {
  for (const value of [undefined, { state: "unknown" }, { state: "unavailable" }]) {
    assert.deepEqual(state_view({ kind: "sensor" }, value), { state: "unavailable", text: "Unavailable" });
  }
  assert.deepEqual(state_view({ kind: "sensor" }, { state: "0", attributes: { unit_of_measurement: "W" } }), { state: "value", text: "0 W" });
});
