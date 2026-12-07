// The game state and its rules: walking, talking, and the three-step puzzle.
// Mira walks where you click; when she arrives, the queued interaction runs at
// once, so walking and using always answer together. Bram remembers what you did:
// his lines change after the letter, after the door, and after the lamp is lit.
import { FIELD, GROUND, HOTSPOTS, ITEMS, SHIP_PATH, SHIP_SECONDS, UI, WALK } from './config.js';
import { INTRO, LINES } from './story.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_WON = 'won';
export const SCREEN_LOST = 'lost';

/** Which dialogue line a use of `item` on `hotspot` earns, when it is the wrong one. */
const WRONG_USE = {
  'key:lamp': 'keyOnLamp',
  'letter:door': 'letterOnDoor',
  'oil:door': 'oilOnDoor',
  'oil:bram': 'oilOnBram',
  'key:bram': 'keyOnBram',
  'letter:lamp': 'letterOnLamp',
};

function pointInRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height;
}

export function createWorld(random) {
  const state = {
    screen: SCREEN_TITLE,
    random,
    mira: { x: 200, targetX: null, facing: 1, phase: 0 },
    flags: { talkedBram: false, showedLetter: false, hasOil: false, doorOpen: false, lampLit: false, chestOpened: false },
    inventory: [ITEMS.key.id, ITEMS.letter.id],
    selected: null,
    dialogue: null,
    dialogueIndex: 0,
    shipProgress: 0,
    shipTurning: false,
    elapsed: 0,
    clicks: 0,
    winTimer: 0,
    hover: null,
    focus: null,
    pending: null,
    time: 0,
  };

  function say(lines) {
    state.dialogue = lines;
    state.dialogueIndex = 0;
  }

  function currentLine() {
    if (!state.dialogue) return null;
    return state.dialogue[state.dialogueIndex] ?? null;
  }

  function advanceDialogue() {
    if (!state.dialogue) return false;
    state.dialogueIndex += 1;
    if (state.dialogueIndex >= state.dialogue.length) state.dialogue = null;
    return true;
  }

  function reset() {
    state.screen = SCREEN_TITLE;
    state.mira = { x: 200, targetX: null, facing: 1, phase: 0 };
    state.flags = { talkedBram: false, showedLetter: false, hasOil: false, doorOpen: false, lampLit: false, chestOpened: false };
    state.inventory = [ITEMS.key.id, ITEMS.letter.id];
    state.selected = null;
    state.dialogue = null;
    state.dialogueIndex = 0;
    state.shipProgress = 0;
    state.shipTurning = false;
    state.elapsed = 0;
    state.clicks = 0;
    state.winTimer = 0;
    state.hover = null;
    state.focus = null;
    state.pending = null;
    state.time = 0;
  }

  function startGame() {
    reset();
    state.screen = SCREEN_PLAY;
    say(INTRO);
  }

  function walkTo(x) {
    const clamped = Math.min(GROUND.maxX, Math.max(GROUND.minX, x));
    state.mira.targetX = clamped;
    if (clamped !== state.mira.x) state.mira.facing = clamped > state.mira.x ? 1 : -1;
  }

  /** The hotspot under a point, or null. Ship is clickable only while it matters. */
  function hotspotAt(x, y) {
    for (const hotspot of Object.values(HOTSPOTS)) {
      if (pointInRect(x, y, hotspot.rect)) return hotspot;
    }
    return null;
  }

  /** The inventory slot under a point, or null. */
  function slotAt(x, y) {
    if (y < UI.inventoryY || y > UI.inventoryY + UI.inventoryHeight) return null;
    for (let i = 0; i < state.inventory.length; i += 1) {
      const sx = UI.firstSlotX + i * (UI.slotSize + UI.slotGap);
      if (x >= sx && x <= sx + UI.slotSize) return state.inventory[i];
    }
    return null;
  }

  function dialogueHit(x, y) {
    if (!state.dialogue) return false;
    const d = UI.dialogue;
    return x >= d.x && x <= d.x + d.width && y >= d.y && y <= d.y + d.height;
  }

  /** Run the interaction for a hotspot, with the selected item (or none). */
  function interact(hotspotId, itemId) {
    const f = state.flags;
    if (hotspotId === 'bram') {
      if (f.lampLit) { say(LINES.bramAfterLit); return 'talk'; }
      if (itemId === 'letter') {
        if (!f.showedLetter) {
          f.showedLetter = true;
          f.hasOil = true;
          state.inventory.push(ITEMS.oil.id);
          say(LINES.bramGivesOil);
          return 'oil';
        }
        say(LINES.bramAfterOil);
        return 'talk';
      }
      if (itemId) { say(LINES[WRONG_USE[`${itemId}:bram`]] ?? LINES.wrongItem); return 'wrong'; }
      if (!f.talkedBram) { f.talkedBram = true; say(LINES.bramFirst); return 'talk'; }
      if (f.doorOpen) { say(LINES.bramAfterDoor); return 'talk'; }
      say(LINES.bramNoLetter);
      return 'talk';
    }
    if (hotspotId === 'door') {
      if (itemId === 'key') {
        if (!f.doorOpen) { f.doorOpen = true; say(LINES.doorUnlocked); return 'unlock'; }
        say(LINES.doorOpen);
        return 'talk';
      }
      if (itemId) { say(LINES[WRONG_USE[`${itemId}:door`]] ?? LINES.wrongItem); return 'wrong'; }
      say(f.doorOpen ? LINES.doorOpen : LINES.doorLocked);
      return 'talk';
    }
    if (hotspotId === 'lamp') {
      if (itemId === 'oil') {
        if (!f.doorOpen) { say(LINES.lampNoDoor); return 'wrong'; }
        if (!f.lampLit) {
          f.lampLit = true;
          state.shipTurning = true;
          state.winTimer = 2.5;
          say(LINES.lampLit);
          return 'lit';
        }
        say(LINES.shipSaved);
        return 'talk';
      }
      if (itemId) { say(LINES[WRONG_USE[`${itemId}:lamp`]] ?? LINES.wrongItem); return 'wrong'; }
      if (f.lampLit) { say(LINES.shipSaved); return 'talk'; }
      say(f.doorOpen ? LINES.lampDry : LINES.lampNoDoor);
      return 'talk';
    }
    if (hotspotId === 'chest') {
      if (itemId) { say(LINES.wrongItem); return 'wrong'; }
      if (!f.chestOpened) { f.chestOpened = true; say(LINES.chest); return 'talk'; }
      say(LINES.chestAgain);
      return 'talk';
    }
    if (hotspotId === 'ship') {
      if (itemId) { say(LINES.wrongItem); return 'wrong'; }
      if (f.lampLit) { say(LINES.shipSaved); return 'talk'; }
      say(state.shipProgress > 0.6 ? LINES.shipLate : LINES.shipEarly);
      return 'talk';
    }
    return 'none';
  }

  /** Click handling: dialogue first, then inventory, then hotspots, then walking. */
  function clickAt(x, y) {
    state.clicks += 1;
    if (state.screen === SCREEN_TITLE) { startGame(); return 'start'; }
    if (state.screen === SCREEN_WON || state.screen === SCREEN_LOST) { startGame(); return 'restart'; }
    if (dialogueHit(x, y)) { advanceDialogue(); return 'dialogue'; }
    const slot = slotAt(x, y);
    if (slot) {
      state.selected = state.selected === slot ? null : slot;
      return 'select';
    }
    const hotspot = hotspotAt(x, y);
    if (hotspot) {
      const item = state.selected;
      state.selected = null;
      walkTo(hotspot.walkTo);
      state.pending = { hotspotId: hotspot.id, itemId: item };
      return 'walk';
    }
    state.selected = null;
    state.pending = null;
    walkTo(x);
    return 'walk';
  }

  function selectItem(index) {
    if (index < 0 || index >= state.inventory.length) return;
    const id = state.inventory[index];
    state.selected = state.selected === id ? null : id;
  }

  function cycleFocus() {
    const ids = Object.keys(HOTSPOTS);
    const at = state.focus === null ? -1 : ids.indexOf(state.focus);
    state.focus = ids[(at + 1) % ids.length];
    state.hover = state.focus;
  }

  function interactFocused() {
    if (!state.focus) { cycleFocus(); return 'focus'; }
    const item = state.selected;
    state.selected = null;
    walkTo(HOTSPOTS[state.focus].walkTo);
    state.pending = { hotspotId: state.focus, itemId: item };
    return 'walk';
  }

  /** Advance the world by `dt` seconds. Returns an event word for sound cues. */
  function step(dt) {
    state.time += dt;
    if (state.screen !== SCREEN_PLAY) return null;
    state.elapsed += dt;
    // The ship closes on the rocks; lighting the lamp turns her away instead.
    if (state.flags.lampLit) {
      if (state.shipTurning) state.shipProgress = Math.max(0.25, state.shipProgress - dt * 0.08);
      // The ending waits until the player has read the lamp-lit lines: the win
      // never snatches the dialogue away mid-sentence.
      if (!state.dialogue) state.winTimer -= dt;
      if (state.winTimer <= 0) { state.screen = SCREEN_WON; state.dialogue = null; return 'won'; }
    } else {
      state.shipProgress += dt / SHIP_SECONDS;
      if (state.shipProgress >= 1) {
        state.shipProgress = 1;
        state.screen = SCREEN_LOST;
        say(LINES.tooLate);
        return 'lost';
      }
    }
    // Walk toward the target; on arrival, run the queued interaction at once.
    const mira = state.mira;
    if (mira.targetX !== null) {
      const distance = mira.targetX - mira.x;
      const stepLength = WALK.speed * dt;
      mira.phase += dt * 10;
      if (Math.abs(distance) <= Math.max(stepLength, WALK.arrive)) {
        mira.x = mira.targetX;
        mira.targetX = null;
        if (state.pending) {
          const pending = state.pending;
          state.pending = null;
          return interact(pending.hotspotId, pending.itemId);
        }
      } else {
        mira.x += Math.sign(distance) * stepLength;
        mira.facing = Math.sign(distance);
      }
    }
    return null;
  }

  function shipPosition() {
    const p = state.shipProgress;
    return { x: SHIP_PATH.x0 + (SHIP_PATH.x1 - SHIP_PATH.x0) * p, y: SHIP_PATH.y };
  }

  return {
    state, reset, startGame, say, currentLine, advanceDialogue,
    walkTo, hotspotAt, slotAt, clickAt, selectItem, cycleFocus, interactFocused,
    interact, step, shipPosition,
  };
}
