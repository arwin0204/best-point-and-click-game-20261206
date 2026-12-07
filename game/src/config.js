// Every tuning number, colour and layout rect in one place. The scene is a fixed
// 1280x720 logical area; the renderer scales it to the window, so no rule below
// depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** Seconds the ship "Gull" needs to reach the rocks once play starts. Generous on
 *  purpose: the storm is a clock you can feel, never a race you lose by reading. */
export const SHIP_SECONDS = 240;

/** Mira's walk speed in logical pixels per second, and how close she must get to a
 *  hotspot before the queued interaction fires. */
export const WALK = { speed: 260, arrive: 14 };

/** The ground line Mira walks on, and the walkable span of the cliff path. */
export const GROUND = { y: 560, minX: 56, maxX: 1224 };

/** The inventory strip and the dialogue panel above it. */
export const UI = {
  inventoryY: 652,
  inventoryHeight: 60,
  slotSize: 48,
  slotGap: 10,
  firstSlotX: 24,
  dialogue: { x: 190, y: 556, width: 900, height: 88 },
};

/** Hotspots: what the player can click. `walkTo` is where Mira stands to use it,
 *  `rect` is what the mouse hits, `label` is the verb the cursor shows. */
export const HOTSPOTS = {
  door: {
    id: 'door', label: 'Lighthouse door', verb: 'Open the door',
    rect: { x: 862, y: 412, width: 76, height: 148 },
    walkTo: 838, tag: { x: 900, y: 400 },
  },
  lamp: {
    id: 'lamp', label: 'Lamp room', verb: 'Light the lamp',
    rect: { x: 852, y: 176, width: 96, height: 92 },
    walkTo: 838, tag: { x: 900, y: 164 },
  },
  bram: {
    id: 'bram', label: 'Old Bram', verb: 'Talk to Bram',
    rect: { x: 1032, y: 440, width: 110, height: 122 },
    walkTo: 992, tag: { x: 1087, y: 428 },
  },
  chest: {
    id: 'chest', label: 'Old chest', verb: 'Open the chest',
    rect: { x: 96, y: 476, width: 104, height: 86 },
    walkTo: 232, tag: { x: 148, y: 464 },
  },
  ship: {
    id: 'ship', label: 'The Gull', verb: 'Watch the ship',
    rect: { x: 470, y: 396, width: 150, height: 90 },
    walkTo: 640, tag: { x: 545, y: 384 },
  },
};

/** The lighthouse, cottage and pier, drawn by the renderer from these rects. */
export const SCENERY = {
  lighthouse: { x: 840, baseY: 560, topY: 176, width: 120 },
  cottage: { x: 36, y: 420, width: 150, height: 140 },
  pier: { x: 1120, y: 480, width: 160, height: 16 },
};

/** The ship's path across the sea as it closes on the rocks (progress 0..1). */
export const SHIP_PATH = { x0: 430, x1: 760, y: 452 };

export const PALETTE = {
  skyTop: '#1b2350',
  skyMid: '#4a3a6e',
  skyHorizon: '#e08a4e',
  seaDeep: '#16283f',
  seaLight: '#2c4a6b',
  cliff: '#2e2438',
  cliffTop: '#4a3560',
  grass: '#5d7a4a',
  lighthouseWhite: '#f2ead8',
  lighthouseRed: '#b23a2e',
  lampGlass: '#ffd76a',
  beam: 'rgba(255, 214, 106, 0.20)',
  cottageWall: '#6b4a35',
  cottageRoof: '#8a3b2e',
  windowWarm: '#ffca6a',
  wood: '#7a5a38',
  woodDark: '#543d24',
  miraCoat: '#c0392b',
  miraScarf: '#f2c94c',
  miraSkin: '#f0c8a0',
  miraHair: '#3a2a1c',
  bramCoat: '#3d5a80',
  bramBeard: '#d8d8d8',
  panel: 'rgba(24, 18, 34, 0.88)',
  panelEdge: '#c9a86a',
  text: '#f5eeda',
  muted: '#b8a98f',
  gold: '#f2c94c',
  danger: '#e5534b',
};

export const FONT = 'Georgia, "Times New Roman", serif';
export const FONT_UI = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Item ids, in the order they appear in the inventory strip. */
export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', blurb: 'Heavy, warm from your pocket. It fits the lighthouse door.' },
  letter: { id: 'letter', name: "Keeper's Letter", blurb: 'Grandmother Anselma wrote it the night she retired: "The light is yours now."' },
  oil: { id: 'oil', name: 'Oil Can', blurb: 'Bram’s lamp oil, sloshing full. Enough for one long night.' },
};

export const BEST_KEY = 'lantern-of-tides.best-seconds';
