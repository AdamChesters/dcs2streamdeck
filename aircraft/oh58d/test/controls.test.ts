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

test("Kiowa has separate display controls and centred rockers", () => {
	assert.equal(aircraftByDcsName("OH58D")?.AIRCRAFT.id, "oh58d");
	for (const side of ["PLT", "CPLT"]) {
		const c = get("MFD_" + side + "_BRIGHTNESS");
		assert.deepEqual(keyModes(c).map(m => m.label), ["Hold INC", "Hold DEC"]);
		assert.equal(releaseArgument(c, "hold:0"), "1");
	}
	assert.equal(leverAt(get("PLT_CYCLIC_DISPLAY_SELECT_LR"), 0), "left");
});

test("Kiowa central OFF, generator reset, CMWS and lamp feedback", () => {
	assert.equal(look("FRONT_OVERHEAD_BATT_1", 1).lit, false);
	assert.equal(look("FRONT_OVERHEAD_BATT_1", 2).state, "ON");
	assert.equal(releaseArgument(get("FRONT_OVERHEAD_DC_GEN"), "hold:0"), "1");
	assert.deepEqual(keyModes(get("CMWS_ON_OFF_TEST")).map(m => m.mode), ["hold:2", "set:1", "set:0", "cycle"]);
	assert.equal(suggestLamp(get("ARMAMENT_MASTER_ARM"), controls), "ARMAMENT_ARMED");
	assert.ok(catalog(controls).some(c => c.id === "MPD_SEL_1" && c.led));
	assert.equal(lampColour(get("DASH_FADEC_MAN")), "yellow");
	assert.equal(get("DASH_FADEC_AUTO").family?.length, 2);
});
