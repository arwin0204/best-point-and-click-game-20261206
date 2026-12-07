// The screenshot scenes behind ?shot=start|play|end. Each one sets the real game
// state — the same flags, inventory and dialogue a player would reach by playing —
// then freezes the clock, so the frame is what the game really looks like and the
// same seed always gives the same frame. Nothing here is composited or edited.
import { LINES } from './story.js';

function freeze(world, seconds) {
  world.state.time = seconds;
}

/**
 * Stage the named scene (start, play or end; any other name is start) and return
 * the screen to draw over it.
 */
export function stageShot(name, world) {
  world.reset();
  if (name === 'play') {
    // Mid-game: Bram has given the oil, the door stands open, Mira waits by the
    // lighthouse with three items in her satchel and the Gull closing in.
    world.state.screen = 'play';
    world.state.flags.talkedBram = true;
    world.state.flags.showedLetter = true;
    world.state.flags.hasOil = true;
    world.state.flags.doorOpen = true;
    world.state.flags.chestOpened = true;
    world.state.inventory = ['key', 'letter', 'oil'];
    world.state.selected = 'oil';
    world.state.mira.x = 838;
    world.state.mira.facing = 1;
    world.state.shipProgress = 0.55;
    world.state.elapsed = 132;
    world.state.clicks = 14;
    world.state.hover = 'lamp';
    world.say(LINES.bramAfterDoor);
    freeze(world, 12.5);
    return 'play';
  }
  if (name === 'end') {
    // The lamp burns, the beam sweeps, the Gull turns away: the winning screen.
    world.state.screen = 'won';
    world.state.flags.talkedBram = true;
    world.state.flags.showedLetter = true;
    world.state.flags.hasOil = true;
    world.state.flags.doorOpen = true;
    world.state.flags.lampLit = true;
    world.state.shipTurning = true;
    world.state.inventory = ['key', 'letter', 'oil'];
    world.state.mira.x = 838;
    world.state.mira.facing = 1;
    world.state.shipProgress = 0.4;
    world.state.elapsed = 187;
    world.state.clicks = 21;
    freeze(world, 12.5);
    return 'won';
  }
  // Start: the title over the untouched scene, Mira at the cottage, the Gull far out.
  world.state.screen = 'title';
  world.state.shipProgress = 0.08;
  freeze(world, 12.5);
  return 'title';
}
