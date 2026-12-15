// The package entry for `import ... from "@uswds/aloud"`: the shared
// Section 508 evidence -> OpenACR engine (src/acr), the part other tools
// build on. The screen-reader drivers and the rule catalog have their own
// entries, so importing the engine never loads them:
//
//   "@uswds/aloud"                    this file (the OpenACR engine)
//   "@uswds/aloud/acr"                the same engine, by name
//   "@uswds/aloud/rules"              src/rules/catalog.mjs
//   "@uswds/aloud/web/nvda"           src/web/nvda.mjs
//   "@uswds/aloud/web/voiceover"      src/web/voiceover.mjs
//   "@uswds/aloud/web/dependencies"   src/web/dependencies.mjs
//   "@uswds/aloud/findings.schema.json"
//   "@uswds/aloud/src/...", "/bin/...", "/examples/*.json"
//                                          any shipped file path, as before 0.2.0
//
// Library only: importing it reads the findings schema and nothing else.

export * from "./acr/index.mjs";
