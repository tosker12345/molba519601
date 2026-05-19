
import { endpoint, internal } from "@akanjs/signal";

import * as srv from "../srv";

export class QwasdjxcInternal extends internal(srv.qwasdjxc, () => ({})) {}

export class QwasdjxcEndpoint extends endpoint(srv.qwasdjxc, () => ({})) {}
  