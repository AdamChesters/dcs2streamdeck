import assert from "node:assert/strict";
import { test } from "node:test";

import { aircraftByDcsName } from "../../../core/aircraft.data.ts";
import { keyLook } from "../../../core/bindings.ts";
import { catalog, suggestLamp } from "../../../core/catalog.ts";
import { keyModes, lampColour, leverAt, loadControls, releaseArgument } from "../../../core/dcsbios/controls.ts";
import * as aircraft from "../aircraft.ts";

const controls = loadControls(new URL("fixtures/controls.json", import.meta.url).pathname, aircraft);
const get = (id: string) => controls.get(id)!;
const look = (control: string, value: number) =>
	keyLook({ control }, id => controls.get(id ?? ""), { connected: true, read: () => value, send() {} });

test("Chinook pilot and copilot share a key and its caution lamp", () => {
	assert.equal(aircraftByDcsName("CH-47Fbl1")?.AIRCRAFT.id, "ch47f");
	const button = get("MASTER_CAUTION");
	assert.deepEqual(button.seat?.variants.map(c => c.identifier), ["PLT_MASTER_CAUTION", "CPLT_MASTER_CAUTION"]);
	assert.equal(suggestLamp(button, controls), "MASTER_CAUTION_LIGHT");
	assert.ok(catalog(controls).some(c => c.id === "MASTER_CAUTION_LIGHT" && c.led));
	assert.equal(lampColour(get("TROOP_JUMP_LIGHT_RED")), "red");
	assert.equal(get("TROOP_JUMP_LIGHT_GREEN").family?.length, 2);
});

test("START returns to RUN, ramp down returns to HOLD, generator OFF RESET stays dark", () => {
	assert.deepEqual(keyModes(get("ELECTRICAL_APU")).map(m => m.mode), ["hold:2", "set:1", "set:0", "cycle"]);
	assert.equal(releaseArgument(get("ELECTRICAL_APU"), "hold:2"), "1");
	assert.equal(leverAt(get("HYD_RAMP_EMER"), 2), "down");
	assert.equal(releaseArgument(get("HYD_RAMP_EMER"), "hold:2"), "1");
	assert.equal(look("ELECTRICAL_GEN_1", 1).lit, false);
	assert.equal(look("ELECTRICAL_GEN_1", 2).lit, true);
	assert.equal(look("EMERG_AUX_ZEROIZE", 1).lit, false);
	assert.equal(look("FADEC_ENGINE_START", 0).lit, true);
	assert.equal(look("FADEC_ENGINE_START", 1).lit, false);
});

test("panel prefixes do not pair unrelated audio and generator lamps", () => {
	assert.equal(suggestLamp(get("LG_LPCAP_R1_PUSH"), controls), undefined);
	assert.equal(suggestLamp(get("ELECTRICAL_GEN_APU"), controls), undefined);
	assert.equal(suggestLamp(get("ELECTRICAL_APU"), controls), "ELECTRICAL_APU_READY");
	const preset = catalog(controls).find(c => c.id === "ARC_186_PRESET");
	assert.equal(preset?.auto, "inc");
	assert.ok(preset?.dial);
});
