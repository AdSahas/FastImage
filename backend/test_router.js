import { routeIntent } from "./orchestrator.js";

async function run() {
  const result = await routeIntent(
    "make this image more cinematic and remove rain"
  );

  console.log(result);
}

run();