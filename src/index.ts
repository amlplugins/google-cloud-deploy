/**
 * @amlplugins/google-cloud-deploy
 *
 * Thin namespaced re-export of the native @google-cloud/deploy SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Cloud Deploy.
 */

import * as _sdk from "@google-cloud/deploy";
export * from "@google-cloud/deploy";
export { _sdk as sdk };
export default _sdk;
