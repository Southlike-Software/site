import { Composition, continueRender, delayRender } from "remotion";
import { fontsReady } from "./theme";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./timing";
import { Vsl } from "./Video";

const wait = delayRender("fontes");
fontsReady.then(() => continueRender(wait));

export function Root() {
  return <Composition id="VSL" component={Vsl} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />;
}
