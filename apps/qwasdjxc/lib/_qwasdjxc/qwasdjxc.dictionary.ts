
import { serviceDictionary } from "@akanjs/dictionary";

import type { QwasdjxcEndpoint } from "./qwasdjxc.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<QwasdjxcEndpoint>((fn) => ({}))
  .translate({});
