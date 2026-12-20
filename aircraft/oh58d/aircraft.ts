import type { Control } from "../../core/dcsbios/controls.ts";

// No player seat output. Keep the separate pilot and copilot panels.
export const AIRCRAFT = {
	id: "oh58d", module: "OH-58D", dcsName: "OH58D", name: "OH-58D", fullName: "OH-58D Kiowa Warrior",
} as const;

export function prepareControl(c: Control): void {
	const id = c.identifier;
	c.knownLamp = null;
	// DCS-BIOS calls the instrument segments, CMWS arrows and exterior lamps metadata.
	if (c.control_type === "metadata" && /\((green|blue|yellow|red|white|orange)\)$/i.test(c.description)) {
		c.control_type = "led";
		if (/\(orange\)$/i.test(c.description)) c.knownColour = "yellow";
	}
	if (id.includes("_COVER")) c.positions = ["CLOSED", "OPEN"];
	if (id.endsWith("_LR") || id === "CHANNEL_SELECT_LEFT_RIGHT") c.positions = ["LEFT", "CENTRE", "RIGHT"];
	if (id.endsWith("_UD") || id === "CHANNEL_SELECT_UP_DOWN") c.positions = ["DOWN", "CENTRE", "UP"];
	if (/^MFD_(CPLT|PLT)_(BRIGHTNESS|CONTRAST)$/.test(id)) c.positions = ["DEC", "CENTRE", "INC"];
	if (id.endsWith("_PRIMARY_BACKUP")) c.positions = ["BACKUP", "PRIMARY"];
	if (id.endsWith("_MANUAL_NVG")) c.positions = ["NVG", "MANUAL"];
	if (id.startsWith("MMS_") && id.endsWith("_AUTO")) c.positions = ["MANUAL", "AUTO"];
	if (id.startsWith("DASH_FADEC_")) c.family = ["DASH_FADEC_AUTO", "DASH_FADEC_MAN"];
}

export const KNOWN_LAMPS = {
	ARMAMENT_MASTER_ARM: "ARMAMENT_ARMED",
	DASH_FADEC: "DASH_FADEC_AUTO",
	M4_CPLT_DEPLOY: "M4_CPLT_DEPLOYED",
};
export const POSITION_NAMES: Record<string, string[]> = {
	FRONT_OVERHEAD_BATT_1: ["PREHEAT", "OFF", "ON"],
	FRONT_OVERHEAD_BATT_2: ["PREHEAT", "OFF", "ON"],
	FRONT_OVERHEAD_DC_GEN: ["RESET", "OFF", "ON"],
	FRONT_OVERHEAD_ESSENTIAL_BUS: ["RUN", "START"],
	FRONT_OVERHEAD_POSITION_LIGHTS: ["DIM", "OFF", "BRT"],
	ARMAMENT_MASTER_ARM: ["OFF", "STBY", "ARM"],
	MMS_LASER_POWER: ["OFF", "STBY", "ON"],
	CMWS_ARM: ["SAFE", "ARM"],
	CMWS_BYPASS: ["BYPASS", "AUTO"],
	CMWS_ON_OFF_TEST: ["OFF", "ON", "TEST"],
	MFD_CPLT_AUX_IDM_INIT: ["INIT", "CENTRE", "IDM"],
	MFD_CPLT_AUX_WPN_ASE: ["ASE", "CENTRE", "WPN"],
	PLT_COLLECTIVE_ENGINE_RPM_TRIM: ["DEC", "CENTRE", "INC"],
	PLT_COLLECTIVE_SCAS_ENGAGE: ["DISENGAGE", "CENTRE", "ENGAGE"],
	SCAS_PITCH_ROLL: ["DISENGAGE", "ENGAGE"],
	SCAS_YAW: ["DISENGAGE", "ENGAGE"],
};
export const HIGH_END_OF_THREE = "up";
export const HIGH_END = {};
export const SPRING_KEYS_ONLY = true;
export const SPRING_LOADED = {
	FRONT_OVERHEAD_DC_GEN: { from: [0], rest: 1 },
	CMWS_ON_OFF_TEST: { from: [2], rest: 1 },
};
export const KNOWN_PUSH_BUTTONS = [];
export const LEVER_KNOBS = {};
export const KNOWN_COLOURS = {};
export const INDICATORS = [];
export const DIAL_PRESETS: [string, string][] = [
	["Lighting", "FRONT_OVERHEAD_INSTRUMENT_BRIGHTNESS | INST\nFRONT_OVERHEAD_CONSOLE_BRIGHTNESS | CONSOLE\nFRONT_OVERHEAD_FLOOD_BRIGHTNESS | FLOOD"],
	["Displays", "MPD_BRIGHTNESS | MPD\nPDU_BRIGHTNESS | PDU\nRWR_BRIGHTNESS | RWR\nRFI_BRIGHTNESS_KNOB | RFI"],
	["Pilot audio", "PLT_CSC_VOLUME | VOL\nPLT_CSC_VOX | VOX\nPLT_CSC_NAV_A_VOLUME | NAV A\nPLT_CSC_NAV_B_VOLUME | NAV B"],
	["Copilot audio", "CPLT_CSC_VOLUME | VOL\nCPLT_CSC_VOX | VOX\nCPLT_CSC_NAV_A_VOLUME | NAV A\nCPLT_CSC_NAV_B_VOLUME | NAV B"],
];
