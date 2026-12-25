// node --experimental-strip-types lib/csv.test.mjs
import assert from "node:assert"
import { toCsv } from "./csv.ts"

assert.equal(toCsv([["Nom", "Détails"], ["Awa \"A\"", "a;b\nc"], [null, "=1+1"], ["-2", " @x"]]),
  '\uFEFF"Nom";"Détails"\r\n"Awa ""A""";"a;b\nc"\r\n"";"\'=1+1"\r\n"\'-2";" \'@x"')
const one = (v) => toCsv([[v]]).slice(2, -1)
assert.equal(one("x,=1+1,y"), "x,'=1+1,y")
assert.equal(one("a\n=1+1"), "a\n'=1+1")
assert.equal(one('x,"=1+1,y'), `x,""'=1+1,y`)
assert.equal(one("a;@x"), "a;'@x")
assert.equal(one("\tx"), "'\tx")
assert.equal(one("Jean-Paul, a@b.sn"), "Jean-Paul, a@b.sn")
assert.equal(one("\t-a"), "'\t'-a")
console.log("csv ok")
