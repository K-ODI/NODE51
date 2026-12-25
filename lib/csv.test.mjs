// node --experimental-strip-types lib/csv.test.mjs
import assert from "node:assert"
import { toCsv } from "./csv.ts"

assert.equal(toCsv([["Nom", "Détails"], ["Awa \"A\"", "a;b\nc"], [null, "=1+1"], ["-2", " @x"]]),
  '\uFEFF"Nom";"Détails"\r\n"Awa ""A""";"a;b\nc"\r\n"";"\'=1+1"\r\n"\'-2";"\' @x"')
console.log("csv ok")
