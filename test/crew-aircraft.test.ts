import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { copyFileSync, mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { setTimeout as delay } from "node:timers/promises";

import { Fleet } from "../core/aircraft.ts";
import { DcsBiosClient } from "../core/dcsbios/client.ts";
import { keyDown, keyUp } from "../core/bindings.ts";

async function until(check: () => boolean) {
	for (let i = 0; i < 150; i++) {
		if (check()) return;
		await delay(20);
	}
	assert.fail("Timed out waiting for DCS-BIOS feedback");
}

for (const [id, module, name, control, held] of [
	["ch47f", "CH-47F", "CH-47Fbl1", "ELECTRICAL_APU", 2],
	["oh58d", "OH-58D", "OH58D", "MFD_CPLT_BRIGHTNESS", 2],
	["f15e", "F-15E", "F-15ESE", "R_MPCD_R_CONT", 0],
] as const) {
	test(module + " receives a key press and release over UDP", async () => {
		const dir = mkdtempSync(path.join(os.tmpdir(), "bios-"));
		const file = path.join(dir, module + ".json");
		copyFileSync("aircraft/" + id + "/test/fixtures/controls.json", file);
		const client = new DcsBiosClient({ exportPort: 35010, commandPort: 37778 });
		const fleet = new Fleet(client);
		fleet.load(dir);
		const sim = spawn(process.execPath, [
			"tools/fake-dcs.ts", "--aircraft", module, "--dcs-name", name, "--json", file,
			"--port", "35010", "--command-port", "37778",
		], { stdio: "ignore" });
		try {
			client.start();
			await until(() => fleet.flying()?.AIRCRAFT.id === id);
			const dcs = fleet.dcs(id);
			const lookup = fleet.lookup(id);
			const read = (key: string) => dcs.read(lookup(key)!);
			dcs.send(control, "1");
			await until(() => read(control) === 1);
			const settings = { control, mode: `hold:${held}` as const };
			assert.ok(keyDown(settings, lookup, dcs));
			await until(() => read(control) === held);
			keyUp(settings, lookup, dcs);
			await until(() => read(control) === 1);

			if (id === "ch47f") {
				dcs.send("MFD_IB_PWR", "2");
				await until(() => read("PLT_MFD_IB_PWR") === 2);
				client.send("SEAT_POSITION", "1");
				await until(() => read("MFD_IB_PWR") === 0);
				dcs.send("MFD_IB_PWR", "1");
				await until(() => read("CPLT_MFD_IB_PWR") === 1);
				assert.equal(read("PLT_MFD_IB_PWR"), 2);
			}
		} finally {
			client.stop();
			sim.kill();
			rmSync(dir, { recursive: true, force: true });
		}
	});
}
