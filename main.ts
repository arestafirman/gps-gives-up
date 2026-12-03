import { mkdirSync, writeFileSync } from "node:fs";

// The one line the GPS says out loud at the moment it finally gives up:
// it does not just stop navigating — it calls a tow truck on the driver.
// Beat 1: "Guidance ended." (flat device voice). Beat 2: the dispatch,
// with a numbered driver and an ETA, is the concrete punch.
const ENTRY =
  "Guidance ended. I have forwarded your location to the nearest tow truck — driver 12, ETA nine minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
