// Mouse and keyboard input: logical coordinates, hover, and the cursor that says
// what answers back. A hovered hotspot shows its verb; a selected item rides the
// cursor; the ground shows a plain arrow.
import { FIELD, HOTSPOTS, ITEMS } from './config.js';

/** Convert a client point on the canvas to logical 1280x720 scene coordinates. */
export function toLogical(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / FIELD.width, rect.height / FIELD.height);
  const offsetX = (rect.width - FIELD.width * scale) / 2;
  const offsetY = (rect.height - FIELD.height * scale) / 2;
  return {
    x: (clientX - rect.left - offsetX) / scale,
    y: (clientY - rect.top - offsetY) / scale,
  };
}

/** The verb the cursor should show at a point, or null for plain ground. */
export function cursorFor(world, x, y) {
  const state = world.state;
  if (state.screen !== 'play') return 'pointer';
  if (world.slotAt(x, y)) return 'pointer';
  const hotspot = world.hotspotAt(x, y);
  if (hotspot) {
    if (state.selected) return `Use ${ITEMS[state.selected].name} on ${hotspot.label}`;
    return hotspot.verb;
  }
  return null;
}

export function createInput(canvas, world, audio) {
  let mouse = { x: -1, y: -1 };

  function updateHover(event) {
    const point = toLogical(canvas, event.clientX, event.clientY);
    mouse = point;
    world.state.hover = world.hotspotAt(point.x, point.y)?.id ?? null;
    const verb = cursorFor(world, point.x, point.y);
    canvas.style.cursor = verb === null ? 'default' : 'pointer';
    canvas.title = verb ?? '';
  }

  canvas.addEventListener('mousemove', updateHover);

  canvas.addEventListener('click', (event) => {
    const point = toLogical(canvas, event.clientX, event.clientY);
    const result = world.clickAt(point.x, point.y);
    if (result === 'select') audio.blip();
    else if (result === 'walk') audio.step();
    else if (result === 'start' || result === 'restart') audio.chime();
    else if (result === 'dialogue') audio.blip();
  });

  canvas.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    world.state.selected = null;
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { world.state.selected = null; return; }
    if (event.key === 'Tab') { event.preventDefault(); world.cycleFocus(); return; }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (world.state.screen === 'title') { world.clickAt(FIELD.width / 2, FIELD.height / 2); return; }
      if (world.state.dialogue) { world.advanceDialogue(); return; }
      world.interactFocused();
      return;
    }
    if (event.key >= '1' && event.key <= '3') world.selectItem(Number(event.key) - 1);
    if (event.key === 'm' || event.key === 'M') audio.toggleMute();
    if (event.key === 'h' || event.key === 'H') {
      world.say([{ who: 'Mira', line: 'Talk to Bram, open the door with the brass key, and feed the lamp its oil — before the Gull reaches the rocks.' }]);
    }
  });

  return { mouse: () => mouse };
}
