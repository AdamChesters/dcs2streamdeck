import type { Control, LeverEnd } from "../../core/dcsbios/controls.ts";

export const AIRCRAFT = {
	id: "f15e", module: "F-15E", dcsName: "F-15ESE", name: "F-15E", fullName: "F-15E Strike Eagle",
} as const;

// Front and rear remain separate. The module exports no player seat.
export const KNOWN_LAMPS = {
	F_MASTER_CAUTION_BTN: "F_MASTER_CAUTION_L",
	F_AMAD_FIRE_SW: "F_AMAD_FIRE_L",
	F_AMAD_L_ENG_FIRE_SW: "F_AMAD_L_ENG_FIRE_L",
	F_AMAD_R_ENG_FIRE_SW: "F_AMAD_R_ENG_FIRE_L",
	F_CAS_TO_TRIM: "F_CAS_TRIM_L",
	F_GEN_JET_START: "F_GEN_STARTER_L",
	F_HUD_MM_AA_SEL: "F_HUD_MM_AA_L",
	F_HUD_MM_AG_SEL: "F_HUD_MM_AG_L",
	F_HUD_MM_NAV_SEL: "F_HUD_MM_NAV_L",
	F_HUD_MM_INST_SEL: "F_HUD_MM_INST_L",
	F_TQ_FLAP_CONTL: "F_FLAP_G_L",
	F_LG_GEAR: "F_LG_HND_L",
};

export function prepareControl(c: Control): void {
	if (c.identifier.endsWith("_PW") && c.identifier.includes("_MP")) c.unlit = [1, 2];
	c.description = c.description.replace("Langing Gear", "Landing Gear");
	if (c.identifier === "F_AC_AUTO_MAN_OFF") c.description = "FRONT Air Conditioning Mode";
	if (c.identifier === "F_AC_MAX_NORM_MIN") c.description = "FRONT Air Conditioning Gain";
	if (c.identifier.endsWith("_CVR")) c.positions = ["CLOSED", "OPEN"];
}

// DCS bindings by device, command and value. HUD and both air conditioning
// selectors run opposite to the position lists in DCS-BIOS 0.11.9.
export const POSITION_NAMES: Record<string, string[]> = {
	CANOPY_R_EJECT_SEL: ["NORM", "SOLO", "AFT INITIATE"],
	F_HUD_D_A_N_MODE: ["NIGHT", "AUTO", "DAY"],
	F_HUD_SYM_MODE: ["REJ 2", "REJ 1", "NORM"],
	F_AC_AUTO_MAN_OFF: ["OFF", "MAN", "AUTO"],
	F_AC_MAX_NORM_MIN: ["MIN", "NORM", "MAX"],
	F_AC_SOURCE: ["OFF", "L ENG", "BOTH", "R ENG"],
	F_AICE_ENG: ["TEST", "OFF", "ON"],
	F_AMAD_FIRE_SW: ["RESET", "PUSH"],
	F_AMAD_L_ENG_FIRE_SW: ["RESET", "PUSH"],
	F_AMAD_R_ENG_FIRE_SW: ["RESET", "PUSH"],
	F_AMAD_FIRE_EXT: ["TEST", "OFF", "DISCHARGE"],
	F_ARM_JETT_SEL: ["MAN FF", "MAN RET", "ALTN REL", "OFF", "COMBAT", "A/A", "A/G"],
	F_ARM_MASTER_ARM: ["SAFE", "ARM"],
	F_B_JFS_CONT_ROT: ["VERTICAL", "45 DEG"],
	F_BH_EMERG_AR: ["NORM", "OPEN"],
	F_BH_EWWS: ["DISABLE", "ENABLE"],
	F_BH_IFF_ANT: ["LOWER", "BOTH", "UPPER"],
	F_BH_SEAT_ARM: ["SAFE", "ARMED"],
	F_BH_SEAT_ADJ: ["DOWN", "CENTRE", "UP"],
	F_BH_VMAX: ["DISABLE", "ENABLE"],
	F_ECS_ANTI_FOG: ["COLD", "NORM", "HOT"],
	F_EMERG_VENT: ["RESET", "PULL"],
	F_EXTL_LAND_TAXI: ["TAXI", "OFF", "LANDING"],
	F_EXTL_T_FLOOD: ["OFF", "DIM", "BRIGHT"],
	F_FI_PITCH_RATE: ["EMERG", "AUTO"],
	F_FUEL_AR_SLIP: ["CLOSE", "OPEN", "OVERRIDE"],
	F_FUEL_CONF_EMG_TRANS: ["L", "NORM", "R"],
	F_FUEL_DUMP: ["NORM", "DUMP"],
	F_FUEL_EXT_TRANS: ["WING CTR", "CONF TANK"],
	F_GEN_EMERG: ["AUTO", "MAN", "ISOLATE"],
	F_GEN_EXT_PW: ["OFF", "NORM", "RESET"],
	F_GP_MPDP: ["OFF", "AUTO", "ON"],
	F_GP_PACS: ["OFF", "AUTO", "ON"],
	F_GP_SW1: ["B ON", "AUTO", "A ON"],
	F_GP_SW2: ["AUTO", "ON"],
	F_GP_SW3: ["AUTO", "ON"],
	F_GP_SW4: ["AUTO", "ON"],
	F_IFF_MASTER: ["EMERG", "NORM", "LOW"],
	F_IFF_MODE: ["OUT", "A", "B"],
	F_IN_RAMP_L_SW: ["AUTO", "EMERG"],
	F_IN_RAMP_R_SW: ["AUTO", "EMERG"],
	F_LG_EMERG_GEAR_PULL: ["RESET", "PULL"],
	F_LG_EMERG_GEAR_ROT: ["CCW", "CW"],
	F_LG_GEAR: ["UP", "DOWN"],
	F_R_UHF_ANT: ["LOWER", "UPPER"],
	F_R_VHF_ANT: ["LOWER", "UPPER"],
	F_ROLL_RATE: ["EMERG", "AUTO"],
	F_S_INS: ["OFF", "STORE", "ALIGN GC", "NAV"],
	F_S_JTIDS: ["OFF", "POLL", "NORM", "SIL", "HOLD"],
	F_S_NAV_FLIR_SW: ["OFF", "STBY", "ON"],
	F_S_RDR_ALT: ["OFF", "ON", "OVERRIDE"],
	F_S_RDR_MODE: ["OFF", "STBY", "ON", "EMERG"],
	F_S_RDR_TER_FOL: ["OFF", "STBY", "ON"],
	F_SHOW_CONTRL: ["HIDE", "SHOW"],
	F_TQ_FLAP_CONTL: ["UP", "DOWN"],
	R_EMERG_GEAR: ["RESET", "PULL"],
	R_EW_ECM_PODS_MODE: ["STBY", "XMIT"],
	R_EW_RWR_ICS_MODE: ["TRNG", "COMBAT"],
	R_TEWS_EWWS_TONE: ["DEFEAT", "TONE"],
	R_TEWS_ICS_SET1: ["AUTO", "MAN"],
	R_TEWS_ICS_SET2: ["AUTO", "MAN"],
	R_TEWS_ICS_SET3: ["AUTO", "MAN"],
	R_TGP_LASER: ["SAFE", "ARM"],
	R_TQ_SEAT_ADJ: ["DOWN", "CENTRE", "UP"],
	R_TQ_SEAT_ARM: ["SAFE", "ARMED"],
};
for (const axis of ["ROLL", "PITCH", "YAW"]) POSITION_NAMES["F_CAS_" + axis] = ["OFF", "RESET", "ON"];
for (const tank of ["W", "CENT", "CONF"]) POSITION_NAMES["F_FUEL_" + tank + "_CONTL"] = ["STOP REFUEL", "NORM", "STOP TRANS"];
POSITION_NAMES.F_EXTL_FORMATION = ["OFF", "1", "2", "3", "4", "5", "BRT"];
POSITION_NAMES.F_EXTL_POS = ["OFF", "1", "2", "3", "4", "5", "FLASH BRT"];
for (const seat of ["F_", "R_"]) {
	POSITION_NAMES[seat + "HOOK"] = ["UP", "DOWN"];
	POSITION_NAMES[seat + "EMERG_BRAKE_STEER"] = ["RESET", "PULL"];
	POSITION_NAMES[seat + "INTL_DN_MODE"] = ["NIGHT", "DAY"];
	POSITION_NAMES[seat + "MIC_CRYPT"] = ["ZERO", "NORM", "HOLD"];
	POSITION_NAMES[seat + "MIC_SW"] = ["OFF", "ON", "RAD ORIDE"];
	POSITION_NAMES[seat + "NUC_N_CONS_SWITCH"] = ["JETT ENABLE", "SAFE", "ARM"];
	POSITION_NAMES[seat + "OXY_MODE"] = ["OFF", "ON", "PBG"];
	POSITION_NAMES[seat + "OXY_NORM_100"] = ["NORM", "100%"];
	POSITION_NAMES[seat + "OXY_TEST"] = ["TEST MASK", "NORM", "EMER"];
	POSITION_NAMES[seat + "R_CYP_TXT"] = ["NORM", "ONLY"];
	POSITION_NAMES[seat + "R_TONE"] = ["UHF1", "UHF2"];
	POSITION_NAMES[seat + "TQ_RDR_TRIM"] = ["LEFT", "CENTRE", "RIGHT"];
}

export const HIGH_END_OF_THREE = "up";
export const HIGH_END: Record<string, LeverEnd> = {
	F_HOOK: "down", R_HOOK: "down", F_LG_GEAR: "down", F_TQ_FLAP_CONTL: "down",
};
// The display rockers send -1 (DCS-BIOS 0) for ON or increase, +1 for OFF or decrease.
for (const display of ["F_MPD_L", "F_MPCD_C", "F_MPD_R", "R_MPCD_L", "R_MPD_L", "R_MPD_R", "R_MPCD_R"]) {
	for (const suffix of ["PW", "BRIGHT", "CONT"]) {
		const id = display + "_" + suffix;
		POSITION_NAMES[id] = suffix === "PW" ? ["ON", "CENTRE", "OFF"] : ["INC", "CENTRE", "DEC"];
		HIGH_END[id] = "down";
	}
}
export const SPRING_KEYS_ONLY = true;
export const SPRING_LOADED = {
	F_AMAD_FIRE_EXT: { from: [0, 2] },
	F_BH_SEAT_ADJ: { from: [0, 2] },
	R_TQ_SEAT_ADJ: { from: [0, 2] },
	F_TQ_RDR_TRIM: { from: [0, 2] },
	R_TQ_RDR_TRIM: { from: [0, 2] },
};
export const KNOWN_PUSH_BUTTONS = ["F_ECS_OXY_TEST", "CANOPY_F_EMRG_JETT", "CANOPY_R_EMRG_JETT"];
export const LEVER_KNOBS = { F_LG_GEAR: "wheel", F_HOOK: "hook", R_HOOK: "hook" } as const;
export const KNOWN_COLOURS = {};
export const INDICATORS = [
	{ name: "Rear landing gear", kind: "gear" as const, roles: { nose: "R_LG_NOSE_L", left: "R_LG_LEFT_L", right: "R_LG_RIGHT_L", handle: "R_LG_UNSAFE_L" } },
];
export const DIAL_PRESETS: [string, string][] = [
	["HUD and UFC", "F_HUD_BRIGHT | HUD\nF_HUD_CONT | CONTRAST\nF_HUD_VID_BRIGHT | VIDEO\nF_UFC_LCD_BRIGHT | UFC"],
	["Front lighting", "F_INTL_CONSOLE | CONSOLE\nF_INTL_INSTR | INST\nF_INTL_WARN | WARN\nF_INTL_STORM | STORM"],
	["Rear lighting", "R_INTL_CONSOLE | CONSOLE\nR_INTL_INSTR | INST\nR_INTL_WARN | WARN\nR_INTL_STORM | STORM"],
	["Front radios", "F_UFC_COM1_VOL | COM 1\nF_UFC_COM2_VOL | COM 2\nF_UFC_COM3_VOL | COM 3\nF_UFC_COM4_VOL | COM 4"],
	["Rear radios", "R_UFC_COM1_VOL | COM 1\nR_UFC_COM2_VOL | COM 2\nR_UFC_COM3_VOL | COM 3\nR_UFC_COM4_VOL | COM 4"],
];
