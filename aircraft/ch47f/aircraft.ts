import type { Control } from "../../core/dcsbios/controls.ts";

export const AIRCRAFT = {
	id: "ch47f", module: "CH-47F", dcsName: "CH-47Fbl1", name: "CH-47F", fullName: "CH-47F Chinook",
} as const;

export const SEATS = {
	position: "SEAT_POSITION",
	seats: [
		{ prefix: "PLT_", category: "PLT ", description: "Pilot ", name: "pilot" },
		{ prefix: "CPLT_", category: "CPLT ", description: "Copilot ", name: "copilot" },
	],
};

export const KNOWN_LAMPS: Record<string, string> = {
	MASTER_CAUTION: "MASTER_CAUTION_LIGHT",
	RAD_ALT_SET_HI_TEST: "RAD_ALT_HI_LIGHT",
	BATT_LOW_TEST: "BATT_LOW_LIGHT",
	ASE_ARM: "ASE_ARM_LAMP",
	ELECTRICAL_APU: "ELECTRICAL_APU_READY",
	FIRE_HANDLE_ENG1_PULL: "FIRE_HANDLE_ENG1_LIGHT",
	FIRE_HANDLE_ENG2_PULL: "FIRE_HANDLE_ENG2_LIGHT",
	TROOP_JUMP_LIGHT: "TROOP_JUMP_LIGHT_GREEN",
};
for (const prefix of ["", "AE_", "LG_", "RG_", "TC_"]) {
	for (const button of ["ICS", "VOX", "HOT_MIC", "CALL"]) {
		const id = prefix + "LPCAP_" + button;
		KNOWN_LAMPS[id + "_BUTTON"] = id + "_LIGHT";
	}
}

// DCS-BIOS 0.11.9 exports these dimmable lamps as gauges. Both jump lamps say green.
const lamps = new Set([...Object.values(KNOWN_LAMPS), "TROOP_JUMP_LIGHT_RED", "ELECTRICAL_UTILITY_PRESSURE", "DAFCS_CPLR_LIGHT"]);
export function prepareControl(c: Control): void {
	const id = c.identifier;
	c.knownLamp = null;
	if (lamps.has(id) && !c.inputs.length) c.control_type = "led";
	if (id === "TROOP_JUMP_LIGHT_GREEN") c.description = "Jump Light (Green)";
	if (id === "TROOP_JUMP_LIGHT_RED") c.description = "Jump Light (Red)";
	if (id.startsWith("ELECTRICAL_GEN_") || id === "HYD_RAMP_EMER") c.unlit = [1];
	if (id === "DAFCS_SYSTEM") c.unlit = [0, 4];
	if (id === "CYCLIC_XMIT") c.unlit = [0];
	if (/^(C?PLT_)?CB_/.test(id) && !id.endsWith("_COLLAR")) c.positions = ["OUT", "IN"];
	if (id.endsWith("_COVER")) c.positions = ["CLOSED", "OPEN"];
	if (id.endsWith("_PUSH") && id.includes("LPCAP_")) c.positions = ["MONITOR", "MUTE"];
	if (/^(CYCLIC|THRUST|MFCU)_.*_[XY]$/.test(id) && c.inputs.some(i => i.interface === "set_state" && i.max_value === 2)) {
		c.positions = id.endsWith("_X") ? ["LEFT", "CENTRE", "RIGHT"] : ["DOWN", "CENTRE", "UP"];
	}
}

// Names in DCS-BIOS value order, checked against cockpit arguments in Helios.
export const POSITION_NAMES: Record<string, string[]> = {
	ARC_186_FREQUENCY_MODE: ["OFF", "TR", "DF"],
	ARC_186_FREQUENCY_SELECTION: ["FM", "AM", "MAN", "PRE"],
	DAFCS_MODE: ["MANUAL", "AUTO"],
	DAFCS_SYSTEM: ["OFF", "1", "BOTH", "2", "OFF"],
	EMERG_AUX_ZEROIZE: ["ZERO", "OFF"],
	EXT_LIGHT_ANTICOLLISION_IR_PATTERN: ["1", "2", "3", "4", "5"],
	EXT_LIGHT_ANTICOLLISION_MODE: ["OFF", "TOP IR", "LOWER IR", "BOTH IR", "TOP FAA", "LOWER FAA", "BOTH FAA"],
	EXT_LIGHT_FORM_PATTERN: ["FLASH", "STEADY"],
	EXT_LIGHT_POSITION_PATTERN: ["FLASH", "STEADY"],
	FADEC_ENGINE_START: ["1", "OFF", "2"],
	FADEC_ENG1_MODE: ["REV", "PRI"],
	FADEC_ENG2_MODE: ["REV", "PRI"],
	FADEC_ENG1_NR: ["DEC", "CENTRE", "INC"],
	FADEC_ENG2_NR: ["DEC", "CENTRE", "INC"],
	FADEC_LOAD_SHARE: ["PTIT", "TRQ"],
	FADEC_OSPD: ["2", "OFF", "1"],
	FUEL_CROSSFEED: ["CLOSE", "OPEN"],
	INT_LIGHT_STALK_CB_UNLOCK: ["LOCK", "UNLOCK"],
	LIGHT_SEARCHLIGHT: ["RET", "ON"],
	CYCLIC_XMIT: ["OFF", "STAGE 1", "STAGE 2"],
	THRUST_HOVER_ALT: ["DOWN", "CENTRE", "UP"],
};
export const HIGH_END_OF_THREE = "up";
export const HIGH_END = { HYD_RAMP_EMER: "down", FADEC_ENGINE_START: "right", FADEC_OSPD: "left", EMERG_AUX_ZEROIZE: "down" } as const;
export const SPRING_KEYS_ONLY = true;
export const SPRING_LOADED = {
	ELECTRICAL_APU: { from: [2], rest: 1 },
	HYD_RAMP_EMER: { from: [0, 2] },
	CYCLIC_XMIT: { from: [1, 2], rest: 0 },
};
export const CENTRED: Record<string, [string, string]> = { MFCU_S1_X: ["Left", "Right"], MFCU_S1_Y: ["Down", "Up"] };
export const ROTARY_KNOBS = { ARC_186_FREQUENCY_MODE: "cw" } as const;
export const KNOWN_PUSH_BUTTONS = [];
export const LEVER_KNOBS = {};
export const KNOWN_COLOURS = {};
export const INDICATORS = [];
export const DIAL_PRESETS: [string, string][] = [
	["Cockpit lighting", "LIGHT_INSTRUMENT_DIM | INST\nLIGHT_CENTER_CONSOLE_DIM | CONSOLE\nLIGHT_STICK_POSITION_DIM | STICK\nINT_LIGHT_DIM | INT"],
	["Audio", "LPCAP_MASTER_VOLUME | MASTER\nLPCAP_R1_KNOB | FM1\nLPCAP_R2_KNOB | UHF\nLPCAP_R3_KNOB | VHF\nLPCAP_R5_KNOB | FM2"],
];
