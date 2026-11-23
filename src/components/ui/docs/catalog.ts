import { actionDocs } from "./actions";
import { selectionDocs } from "./selection";
import { inputDocs } from "./inputs";
import { containerDocs } from "./containers";
import { navFeedbackDocs } from "./navfeedback";
import { dataLayoutDocs } from "./datalayout";
import { uiThumbs } from "./thumbs";
import type { UiDocEntry } from "./types";

export { uiDocCategories } from "./types";
export type { UiDocEntry, UiDocCategory, UiDocSection, UiDocProp } from "./types";

/** All los componentes documentados, en el orden de las categorías. */
export const uiDocCatalog: UiDocEntry[] = [
  ...actionDocs,
  ...selectionDocs,
  ...inputDocs,
  ...containerDocs,
  ...navFeedbackDocs,
  ...dataLayoutDocs,
].map((e) => ({ ...e, thumb: uiThumbs[e.id] ?? e.thumb }));
