// The painter: one painted dusk scene on a canvas — sky, sea, cliff, lighthouse,
// cottage, pier, chest, Bram, Mira — plus the hotspot markers, the dialogue panel,
// the inventory strip, and the title and ending screens. Every asset is drawn in
// code; the game loads no image, font or sound file.
import { FIELD, FONT, FONT_UI, GROUND, HOTSPOTS, ITEMS, PALETTE, SCENERY, UI } from './config.js';
import { createRandom, scatter } from './random.js';
import { ENDING, TITLE } from './story.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_WON = 'won';
export const SCREEN_LOST = 'lost';

const STARS = scatter(createRandom(20261206), 90, 0, 0, FIELD.width, 300);
const WAVES = scatter(createRandom(77), 26, 0, 420, FIELD.width, 60);
const GULLS = scatter(createRandom(9), 5, 200, 60, 800, 120);

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function drawSky(ctx, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 430);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.55, PALETTE.skyMid);
  sky.addColorStop(1, PALETTE.skyHorizon);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, FIELD.width, 430);
  for (const star of STARS) {
    const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(time * 0.7 + star.x));
    ctx.fillStyle = `rgba(255, 244, 214, ${0.75 * twinkle})`;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Moon, low over the sea.
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath();
  ctx.arc(1060, 110, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(247, 234, 208, 0.16)';
  ctx.beginPath();
  ctx.arc(1060, 110, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e0cfa8';
  ctx.beginPath();
  ctx.arc(1046, 98, 8, 0, Math.PI * 2);
  ctx.arc(1072, 122, 6, 0, Math.PI * 2);
  ctx.fill();
  // Slow clouds.
  ctx.fillStyle = 'rgba(38, 32, 66, 0.85)';
  for (let i = 0; i < 4; i += 1) {
    const cx = ((i * 340 + time * 6) % (FIELD.width + 360)) - 180;
    ctx.beginPath();
    ctx.ellipse(cx, 84 + i * 34, 130, 22, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 70, 92 + i * 34, 90, 18, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Gulls, far off.
  ctx.strokeStyle = 'rgba(20, 20, 40, 0.8)';
  ctx.lineWidth = 2;
  for (const gull of GULLS) {
    const gx = gull.x + Math.sin(time * 0.3 + gull.y) * 12;
    const gy = gull.y + Math.cos(time * 0.5 + gull.x) * 4;
    ctx.beginPath();
    ctx.moveTo(gx - 8, gy);
    ctx.quadraticCurveTo(gx - 2, gy - 6, gx, gy);
    ctx.quadraticCurveTo(gx + 2, gy - 6, gx + 8, gy);
    ctx.stroke();
  }
}

function drawSea(ctx, time, ship, lampLit) {
  const sea = ctx.createLinearGradient(0, 400, 0, 580);
  sea.addColorStop(0, PALETTE.seaLight);
  sea.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = sea;
  ctx.fillRect(0, 400, FIELD.width, 180);
  // Moon road on the water.
  ctx.fillStyle = 'rgba(247, 234, 208, 0.12)';
  ctx.fillRect(1000, 400, 120, 180);
  // Wave crests.
  ctx.strokeStyle = 'rgba(190, 220, 240, 0.35)';
  ctx.lineWidth = 2;
  for (const wave of WAVES) {
    const wy = wave.y + Math.sin(time * 0.9 + wave.x * 0.05) * 3;
    ctx.beginPath();
    ctx.moveTo(wave.x - 22, wy);
    ctx.quadraticCurveTo(wave.x, wy - 5, wave.x + 22, wy);
    ctx.stroke();
  }
  drawShip(ctx, ship, lampLit, time);
  // The rocks the Gull must not reach.
  ctx.fillStyle = '#1c1626';
  ctx.beginPath();
  ctx.moveTo(820, 520);
  ctx.lineTo(860, 460);
  ctx.lineTo(900, 500);
  ctx.lineTo(940, 450);
  ctx.lineTo(990, 520);
  ctx.closePath();
  ctx.fill();
}

function drawShip(ctx, ship, lampLit, time) {
  ctx.save();
  ctx.translate(ship.x, ship.y);
  ctx.rotate(Math.sin(time * 0.8) * 0.02);
  // Hull.
  ctx.fillStyle = '#241a12';
  ctx.beginPath();
  ctx.moveTo(-58, 0);
  ctx.lineTo(58, 0);
  ctx.lineTo(44, 18);
  ctx.lineTo(-44, 18);
  ctx.closePath();
  ctx.fill();
  // Mast and sails: tilted back when she turns for open water.
  const tilt = lampLit ? -0.22 : 0.08;
  ctx.strokeStyle = '#241a12';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -64);
  ctx.stroke();
  ctx.fillStyle = lampLit ? '#f2ead8' : '#d8c9a8';
  ctx.save();
  ctx.translate(0, -60);
  ctx.rotate(tilt);
  ctx.beginPath();
  ctx.moveTo(2, 0);
  ctx.lineTo(2, -52);
  ctx.lineTo(44, -8);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-2, -6);
  ctx.lineTo(-2, -48);
  ctx.lineTo(-38, -10);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // Her lantern.
  ctx.fillStyle = lampLit ? '#ffd76a' : '#ffca6a';
  ctx.beginPath();
  ctx.arc(46, -8, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCliff(ctx, time) {
  ctx.fillStyle = PALETTE.cliff;
  ctx.beginPath();
  ctx.moveTo(0, 480);
  ctx.quadraticCurveTo(320, 440, 640, 476);
  ctx.quadraticCurveTo(960, 510, FIELD.width, 472);
  ctx.lineTo(FIELD.width, FIELD.height);
  ctx.lineTo(0, FIELD.height);
  ctx.closePath();
  ctx.fill();
  // Grassy top edge.
  ctx.fillStyle = PALETTE.grass;
  ctx.beginPath();
  ctx.moveTo(0, 480);
  ctx.quadraticCurveTo(320, 440, 640, 476);
  ctx.quadraticCurveTo(960, 510, FIELD.width, 472);
  ctx.lineTo(FIELD.width, 486);
  ctx.quadraticCurveTo(960, 522, 640, 488);
  ctx.quadraticCurveTo(320, 454, 0, 494);
  ctx.closePath();
  ctx.fill();
  // Grass tufts.
  ctx.strokeStyle = '#6d8f57';
  ctx.lineWidth = 2;
  for (let x = 30; x < FIELD.width; x += 90) {
    const gy = 476 + Math.sin(x * 0.01) * 8;
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x - 4, gy - 12);
    ctx.moveTo(x + 4, gy);
    ctx.lineTo(x + 8, gy - 11);
    ctx.stroke();
  }
}

function drawCottage(ctx) {
  const c = SCENERY.cottage;
  ctx.fillStyle = PALETTE.cottageWall;
  ctx.fillRect(c.x, c.y, c.width, c.height);
  ctx.fillStyle = PALETTE.cottageRoof;
  ctx.beginPath();
  ctx.moveTo(c.x - 12, c.y);
  ctx.lineTo(c.x + c.width / 2, c.y - 52);
  ctx.lineTo(c.x + c.width + 12, c.y);
  ctx.closePath();
  ctx.fill();
  // Warm window, and a door.
  ctx.fillStyle = PALETTE.windowWarm;
  ctx.fillRect(c.x + 22, c.y + 34, 30, 36);
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  ctx.strokeRect(c.x + 22, c.y + 34, 30, 36);
  ctx.beginPath();
  ctx.moveTo(c.x + 37, c.y + 34);
  ctx.lineTo(c.x + 37, c.y + 70);
  ctx.moveTo(c.x + 22, c.y + 52);
  ctx.lineTo(c.x + 52, c.y + 52);
  ctx.stroke();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(c.x + 96, c.y + 56, 36, 84);
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(c.x + 126, c.y + 100, 3, 0, Math.PI * 2);
  ctx.fill();
  // Chimney smoke.
  ctx.fillStyle = 'rgba(220, 220, 230, 0.25)';
  ctx.beginPath();
  ctx.arc(c.x + 128, c.y - 58, 10, 0, Math.PI * 2);
  ctx.arc(c.x + 136, c.y - 76, 13, 0, Math.PI * 2);
  ctx.fill();
}

function drawChest(ctx) {
  ctx.fillStyle = PALETTE.wood;
  roundRect(ctx, 100, 500, 96, 52, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(100, 516, 96, 6);
  ctx.fillRect(142, 500, 10, 52);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(138, 512, 18, 14);
  ctx.beginPath();
  ctx.arc(147, 519, 3, 0, Math.PI * 2);
  ctx.fillStyle = '#2e2438';
  ctx.fill();
}

function drawPier(ctx) {
  const p = SCENERY.pier;
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(p.x, p.y, p.width, p.height);
  ctx.strokeStyle = PALETTE.wood;
  ctx.lineWidth = 2;
  for (let x = p.x + 12; x < p.x + p.width; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, p.y);
    ctx.lineTo(x, p.y + p.height);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(p.x + 8, p.y + p.height, 10, 66);
  ctx.fillRect(p.x + p.width - 18, p.y + p.height, 10, 66);
}

function drawLighthouse(ctx, lampLit, time) {
  const l = SCENERY.lighthouse;
  const width = l.width;
  // Tower: white with red bands.
  ctx.fillStyle = PALETTE.lighthouseWhite;
  ctx.beginPath();
  ctx.moveTo(l.x, l.baseY);
  ctx.lineTo(l.x + 14, l.topY + 84);
  ctx.lineTo(l.x + width - 14, l.topY + 84);
  ctx.lineTo(l.x + width, l.baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.lighthouseRed;
  ctx.beginPath();
  ctx.moveTo(l.x + 5, 500);
  ctx.lineTo(l.x + 10, 452);
  ctx.lineTo(l.x + width - 10, 452);
  ctx.lineTo(l.x + width - 5, 500);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(l.x + 11, 360);
  ctx.lineTo(l.x + 14, 322);
  ctx.lineTo(l.x + width - 14, 322);
  ctx.lineTo(l.x + width - 11, 360);
  ctx.closePath();
  ctx.fill();
  // Gallery railing.
  ctx.strokeStyle = '#2e2438';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(l.x + 6, l.topY + 84);
  ctx.lineTo(l.x + width - 6, l.topY + 84);
  ctx.stroke();
  for (let x = l.x + 14; x < l.x + width - 8; x += 14) {
    ctx.beginPath();
    ctx.moveTo(x, l.topY + 84);
    ctx.lineTo(x, l.topY + 66);
    ctx.stroke();
  }
  // Lamp room: glass, glowing when lit.
  const glow = lampLit ? 1 : 0.25;
  ctx.fillStyle = `rgba(255, 214, 106, ${glow})`;
  ctx.fillRect(l.x + 18, l.topY + 18, width - 36, 48);
  ctx.strokeStyle = '#2e2438';
  ctx.lineWidth = 4;
  ctx.strokeRect(l.x + 18, l.topY + 18, width - 36, 48);
  ctx.beginPath();
  ctx.moveTo(l.x + 18, l.topY + 42);
  ctx.lineTo(l.x + width - 18, l.topY + 42);
  ctx.stroke();
  // Roof cap.
  ctx.fillStyle = PALETTE.lighthouseRed;
  ctx.beginPath();
  ctx.moveTo(l.x + 12, l.topY + 18);
  ctx.lineTo(l.x + width / 2, l.topY - 14);
  ctx.lineTo(l.x + width - 12, l.topY + 18);
  ctx.closePath();
  ctx.fill();
  // Door.
  ctx.fillStyle = '#3a2a1c';
  roundRect(ctx, l.x + 42, 460, 36, 100, 16);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(l.x + 70, 512, 4, 0, Math.PI * 2);
  ctx.fill();
  // The beam, sweeping when the lamp burns.
  if (lampLit) {
    const angle = Math.sin(time * 0.5) * 0.5 - 0.5;
    ctx.save();
    ctx.translate(l.x + width / 2, l.topY + 42);
    ctx.rotate(angle);
    const beam = ctx.createLinearGradient(0, 0, -560, 0);
    beam.addColorStop(0, 'rgba(255, 214, 106, 0.45)');
    beam.addColorStop(1, 'rgba(255, 214, 106, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(-560, -90);
    ctx.lineTo(-560, 60);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawBram(ctx, time) {
  // Seated on a crate by the pier, grey beard, blue coat, flat cap, pipe smoke.
  const x = 1078;
  const y = GROUND.y;
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x - 30, y - 34, 60, 34);
  ctx.fillStyle = PALETTE.bramCoat;
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 34);
  ctx.quadraticCurveTo(x - 30, y - 92, x, y - 96);
  ctx.quadraticCurveTo(x + 30, y - 92, x + 26, y - 34);
  ctx.closePath();
  ctx.fill();
  // Legs, stretched out.
  ctx.strokeStyle = '#2c3242';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 36);
  ctx.lineTo(x - 34, y - 4);
  ctx.moveTo(x + 8, y - 36);
  ctx.lineTo(x + 36, y - 4);
  ctx.stroke();
  // Head, beard, cap.
  ctx.fillStyle = PALETTE.miraSkin;
  ctx.beginPath();
  ctx.arc(x, y - 106, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.bramBeard;
  ctx.beginPath();
  ctx.moveTo(x - 14, y - 100);
  ctx.quadraticCurveTo(x, y - 78, x + 14, y - 100);
  ctx.quadraticCurveTo(x + 8, y - 92, x, y - 92);
  ctx.quadraticCurveTo(x - 8, y - 92, x - 14, y - 100);
  ctx.fill();
  ctx.fillStyle = '#4a5d23';
  ctx.beginPath();
  ctx.arc(x, y - 116, 16, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 20, y - 118, 40, 5);
  // Pipe, with a curl of smoke.
  ctx.strokeStyle = '#5a3a1a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 12, y - 96);
  ctx.lineTo(x + 30, y - 88);
  ctx.stroke();
  ctx.fillStyle = `rgba(220, 220, 230, ${0.25 + 0.15 * Math.sin(time * 1.4)})`;
  ctx.beginPath();
  ctx.arc(x + 34, y - 100, 5, 0, Math.PI * 2);
  ctx.arc(x + 38, y - 112, 7, 0, Math.PI * 2);
  ctx.fill();
}

function drawMira(ctx, mira) {
  const x = mira.x;
  const y = GROUND.y;
  const bob = mira.targetX === null ? 0 : Math.abs(Math.sin(mira.phase)) * 3;
  const legSwing = mira.targetX === null ? 0 : Math.sin(mira.phase) * 7;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(mira.facing, 1);
  // Legs.
  ctx.strokeStyle = '#2c3242';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-4, -34);
  ctx.lineTo(-4 + legSwing, 0);
  ctx.moveTo(4, -34);
  ctx.lineTo(4 - legSwing, 0);
  ctx.stroke();
  // Red coat, her silhouette.
  ctx.fillStyle = PALETTE.miraCoat;
  ctx.beginPath();
  ctx.moveTo(-16, -30);
  ctx.quadraticCurveTo(-20, -78, 0, -80);
  ctx.quadraticCurveTo(20, -78, 16, -30);
  ctx.closePath();
  ctx.fill();
  // Yellow scarf, flying a little.
  ctx.fillStyle = PALETTE.miraScarf;
  ctx.fillRect(-14, -78, 28, 8);
  ctx.beginPath();
  ctx.moveTo(-12, -72);
  ctx.lineTo(-30 - Math.sin(mira.phase * 0.5) * 3, -62);
  ctx.lineTo(-10, -66);
  ctx.closePath();
  ctx.fill();
  // Head and hair bun.
  ctx.fillStyle = PALETTE.miraSkin;
  ctx.beginPath();
  ctx.arc(2, -92, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.miraHair;
  ctx.beginPath();
  ctx.arc(0, -96, 13, Math.PI * 0.95, Math.PI * 2.05);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-10, -102, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawHotspotMarkers(ctx, state, time) {
  ctx.font = `600 13px ${FONT_UI}`;
  ctx.textAlign = 'center';
  for (const hotspot of Object.values(HOTSPOTS)) {
    const active = state.hover === hotspot.id || state.focus === hotspot.id;
    const pulse = 0.55 + 0.35 * Math.sin(time * 2.2 + hotspot.tag.x);
    ctx.save();
    ctx.globalAlpha = active ? 1 : pulse;
    ctx.strokeStyle = active ? PALETTE.gold : 'rgba(242, 201, 76, 0.85)';
    ctx.lineWidth = active ? 3 : 2;
    ctx.beginPath();
    ctx.arc(hotspot.tag.x, hotspot.tag.y - 14, active ? 13 : 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = active ? PALETTE.gold : 'rgba(242, 201, 76, 0.9)';
    ctx.beginPath();
    ctx.arc(hotspot.tag.x, hotspot.tag.y - 14, 3.5, 0, Math.PI * 2);
    ctx.fill();
    // Name tag, so every screenshot shows the hotspots are usable.
    const label = active ? hotspot.verb : hotspot.label;
    const width = ctx.measureText(label).width + 18;
    ctx.globalAlpha = active ? 1 : 0.92;
    ctx.fillStyle = active ? PALETTE.gold : 'rgba(24, 18, 34, 0.88)';
    roundRect(ctx, hotspot.tag.x - width / 2, hotspot.tag.y, width, 22, 11);
    ctx.fill();
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = active ? '#241a12' : PALETTE.text;
    ctx.fillText(label, hotspot.tag.x, hotspot.tag.y + 15);
    ctx.restore();
  }
  ctx.textAlign = 'left';
}

function drawItemIcon(ctx, itemId, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  if (itemId === 'key') {
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-4, -6, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.lineTo(16, 12);
    ctx.moveTo(10, 6);
    ctx.lineTo(14, 2);
    ctx.moveTo(14, 10);
    ctx.lineTo(18, 6);
    ctx.stroke();
  } else if (itemId === 'letter') {
    ctx.fillStyle = '#f2ead8';
    ctx.fillRect(-14, -10, 28, 20);
    ctx.strokeStyle = '#8a7a5a';
    ctx.lineWidth = 2;
    ctx.strokeRect(-14, -10, 28, 20);
    ctx.beginPath();
    ctx.moveTo(-14, -10);
    ctx.lineTo(0, 2);
    ctx.lineTo(14, -10);
    ctx.stroke();
    ctx.fillStyle = '#b23a2e';
    ctx.beginPath();
    ctx.arc(0, 4, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (itemId === 'oil') {
    ctx.fillStyle = '#5a6b7a';
    roundRect(ctx, -12, -8, 22, 20, 4);
    ctx.fill();
    ctx.fillStyle = '#3d4a58';
    ctx.fillRect(-12, -14, 10, 8);
    ctx.beginPath();
    ctx.moveTo(10, -6);
    ctx.lineTo(20, -14);
    ctx.lineTo(20, -6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    ctx.arc(20, -14, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawDialogue(ctx, state) {
  const line = state.dialogue ? state.dialogue[state.dialogueIndex] : null;
  const d = UI.dialogue;
  ctx.fillStyle = PALETTE.panel;
  roundRect(ctx, d.x, d.y, d.width, d.height, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  if (!line) {
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `italic 17px ${FONT}`;
    ctx.fillText('Click a glowing thing — or just walk the cliff and look around.', d.x + 22, d.y + 40);
    ctx.font = `13px ${FONT_UI}`;
    ctx.fillText('Tab cycles hotspots · 1–3 picks an item · H hints · M mutes', d.x + 22, d.y + 68);
    return;
  }
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `700 14px ${FONT_UI}`;
  ctx.fillText(line.who.toUpperCase(), d.x + 22, d.y + 26);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `18px ${FONT}`;
  wrapText(ctx, line.line, d.x + 22, d.y + 54, d.width - 44, 24);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `13px ${FONT_UI}`;
  ctx.textAlign = 'right';
  ctx.fillText('click to continue ▸', d.x + d.width - 16, d.y + d.height - 12);
  ctx.textAlign = 'left';
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, cy);
}

function drawInventory(ctx, state) {
  ctx.fillStyle = 'rgba(16, 12, 24, 0.92)';
  ctx.fillRect(0, UI.inventoryY, FIELD.width, UI.inventoryHeight);
  ctx.fillStyle = PALETTE.panelEdge;
  ctx.fillRect(0, UI.inventoryY, FIELD.width, 2);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `700 12px ${FONT_UI}`;
  ctx.fillText('SATCHEL', UI.firstSlotX, UI.inventoryY + 16);
  for (let i = 0; i < state.inventory.length; i += 1) {
    const id = state.inventory[i];
    const sx = UI.firstSlotX + i * (UI.slotSize + UI.slotGap);
    const sy = UI.inventoryY + 6;
    const selected = state.selected === id;
    ctx.fillStyle = selected ? 'rgba(242, 201, 76, 0.25)' : 'rgba(255, 255, 255, 0.06)';
    roundRect(ctx, sx, sy, UI.slotSize, UI.slotSize, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? PALETTE.gold : 'rgba(201, 168, 106, 0.6)';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.stroke();
    drawItemIcon(ctx, id, sx + UI.slotSize / 2, sy + UI.slotSize / 2, UI.slotSize);
  }
  const hintX = UI.firstSlotX + state.inventory.length * (UI.slotSize + UI.slotGap) + 16;
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `13px ${FONT_UI}`;
  ctx.fillText(
    state.selected ? `Using ${ITEMS[state.selected].name} — click a glowing thing, or right-click to put it away.` : 'Click an item to pick it up, then click a glowing thing to use it.',
    hintX, UI.inventoryY + 36,
  );
}

function drawShipMeter(ctx, state) {
  const width = 220;
  const x = FIELD.width - width - 20;
  const y = 18;
  ctx.fillStyle = PALETTE.panel;
  roundRect(ctx, x, y, width, 34, 8);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = PALETTE.text;
  ctx.font = `700 11px ${FONT_UI}`;
  ctx.fillText(state.flags.lampLit ? 'THE LIGHT BURNS' : 'THE GULL APPROACHES', x + 10, y + 14);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.fillRect(x + 10, y + 20, width - 20, 6);
  ctx.fillStyle = state.flags.lampLit ? PALETTE.gold : PALETTE.danger;
  ctx.fillRect(x + 10, y + 20, (width - 20) * (state.flags.lampLit ? 1 : state.shipProgress), 6);
}

function drawTitle(ctx, state) {
  ctx.fillStyle = 'rgba(10, 8, 20, 0.55)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `700 15px ${FONT_UI}`;
  ctx.fillText('A POINT AND CLICK TALE', FIELD.width / 2, 168);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `700 54px ${FONT}`;
  ctx.fillText('Mira and the', FIELD.width / 2, 236);
  ctx.fillText('Lantern of Tides', FIELD.width / 2, 296);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `italic 20px ${FONT}`;
  ctx.fillText(TITLE.tagline, FIELD.width / 2, 340);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `16px ${FONT_UI}`;
  ctx.fillText(TITLE.hint, FIELD.width / 2, 396);
  const pulse = 0.6 + 0.4 * Math.sin(state.time * 2);
  ctx.fillStyle = `rgba(242, 201, 76, ${pulse})`;
  ctx.font = `700 20px ${FONT_UI}`;
  ctx.fillText(TITLE.start, FIELD.width / 2, 452);
  ctx.textAlign = 'left';
}

function drawEnding(ctx, state) {
  const won = state.screen === SCREEN_WON;
  ctx.fillStyle = won ? 'rgba(10, 20, 12, 0.55)' : 'rgba(20, 8, 10, 0.6)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.textAlign = 'center';
  ctx.fillStyle = won ? PALETTE.gold : PALETTE.danger;
  ctx.font = `700 48px ${FONT}`;
  ctx.fillText(won ? ENDING.wonTitle : ENDING.lostTitle, FIELD.width / 2, 300);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `italic 21px ${FONT}`;
  ctx.fillText(won ? ENDING.wonLine : ENDING.lostLine, FIELD.width / 2, 344);
  if (won) {
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `16px ${FONT_UI}`;
    const minutes = Math.floor(state.elapsed / 60);
    const seconds = Math.floor(state.elapsed % 60).toString().padStart(2, '0');
    ctx.fillText(`The lamp burned in ${minutes}:${seconds} — ${state.clicks} clicks, and not one wasted.`, FIELD.width / 2, 382);
  }
  const pulse = 0.6 + 0.4 * Math.sin(state.time * 2);
  ctx.fillStyle = `rgba(242, 201, 76, ${pulse})`;
  ctx.font = `700 18px ${FONT_UI}`;
  ctx.fillText('Click anywhere to play again', FIELD.width / 2, 432);
  ctx.textAlign = 'left';
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(canvas.width / FIELD.width, 0, 0, canvas.height / FIELD.height, 0, 0);
  }

  function draw(worldState, screen) {
    resize();
    const time = worldState.time;
    const ship = worldShipPosition(worldState);
    drawSky(ctx, time);
    drawSea(ctx, time, ship, worldState.flags.lampLit);
    drawCliff(ctx, time);
    drawCottage(ctx);
    drawPier(ctx);
    drawChest(ctx);
    drawLighthouse(ctx, worldState.flags.lampLit, time);
    drawBram(ctx, time);
    drawMira(ctx, worldState.mira);
    drawHotspotMarkers(ctx, worldState, time);
    if (screen === SCREEN_PLAY || screen === 'won' || screen === 'lost') drawShipMeter(ctx, worldState);
    drawDialogue(ctx, worldState);
    drawInventory(ctx, worldState);
    if (screen === SCREEN_TITLE) drawTitle(ctx, worldState);
    if (screen === SCREEN_WON || screen === SCREEN_LOST) drawEnding(ctx, worldState);
  }

  // The ship's place comes from the world's progress; kept here so the renderer
  // needs only the state, never the world's methods.
  function worldShipPosition(worldState) {
    const p = worldState.shipProgress;
    return { x: 430 + (760 - 430) * p, y: 452 };
  }

  return { draw, resize };
}
