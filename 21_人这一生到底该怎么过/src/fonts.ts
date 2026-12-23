import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const FONT_SERIF = "NotoSerifSC";
export const FONT_SANS = "NotoSansSC";
export const FONT_MONO = "CascadiaCode";

export const fontsReady = Promise.all([
  loadFont({
    family: FONT_SERIF,
    url: staticFile("fonts/NotoSerifSC-VF.ttf"),
    weight: "200 900",
    display: "block",
  }),
  loadFont({
    family: FONT_SANS,
    url: staticFile("fonts/NotoSansSC-VF.ttf"),
    weight: "200 900",
    display: "block",
  }),
  loadFont({
    family: FONT_MONO,
    url: staticFile("fonts/CascadiaCode.ttf"),
    weight: "300 700",
    display: "block",
  }),
]);
