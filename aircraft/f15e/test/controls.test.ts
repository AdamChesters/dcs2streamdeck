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

test("Strike Eagle names match DCS command values, including reversed BIOS lists", () => {
	assert.equal(aircraftByDcsName("F-15ESE")?.AIRCRAFT.id, "f15e");
	assert.deepEqual(get("F_HUD_D_A_N_MODE").positions, ["NIGHT", "AUTO", "DAY"]);
	assert.deepEqual(get("F_AC_MAX_NORM_MIN").positions, ["MIN", "NORM", "MAX"]);
	assert.equal(look("F_AC_AUTO_MAN_OFF", 0).lit, false);
	assert.equal(look("F_AC_AUTO_MAN_OFF", 2).lit, true);
	assert.equal(look("R_TGP_LASER", 0).state, "SAFE");
	for (const id of ["F_LG_GEAR", "F_HOOK", "R_HOOK"]) {
		assert.equal(leverAt(get(id), 1), "down");
		assert.equal(look(id, 1).state, "DOWN");
	}
});

test("front and rear display rockers increase at zero and release to centre", () => {
	for (const id of ["F_MPD_L_BRIGHT", "R_MPCD_R_CONT"]) {
		assert.deepEqual(keyModes(get(id)).map(m => m.label), ["Hold INC", "Hold DEC"]);
		assert.equal(releaseArgument(get(id), "hold:0"), "1");
		assert.equal(look(id, 1).lit, false);
		assert.equal(catalog(controls).find(c => c.id === id)?.dial, false);
	}
	assert.equal(look("R_MPCD_R_PW", 0).lit, true);
	assert.equal(look("R_MPCD_R_PW", 2).lit, false);
	assert.equal(suggestLamp(get("F_MASTER_CAUTION_BTN"), controls), "F_MASTER_CAUTION_L");
	assert.equal(lampColour(get("F_LG_LEFT_R_L")), "red");
	assert.equal(get("F_LG_LEFT_G_L").family?.length, 2);
});
