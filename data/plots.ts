import { plotsMcu, type PlotEntry } from "./plots-mcu";
import { plotsOther } from "./plots-other";

export type { PlotEntry };
export const plots: Record<string, PlotEntry> = { ...plotsMcu, ...plotsOther };
