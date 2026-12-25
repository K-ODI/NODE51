// node --experimental-strip-types lib/confirmation-limit.test.mjs
import assert from "node:assert"
import { mailbox, mayConfirm } from "./confirmation-limit.ts"

assert.equal(mailbox("A.b+1@GoogleMail.com"), "ab@gmail.com")
assert.equal(mailbox("a.b+1@node51.io"), "a.b@node51.io")
const now = Date.now()
const r = (email, about, ago = 0) => ({ email, about, at: new Date(now - ago).toISOString() })
const P = "Préinscription"
assert(mayConfirm([r("a@x.sn", P)], "a@x.sn", P, now))
assert(!mayConfirm([r("a@x.sn", P), r("a+2@x.sn", P)], "a+2@x.sn", P, now), "variante de la même boîte")
assert(mayConfirm([r("a@x.sn", P), r("a@x.sn", "Suisse")], "a@x.sn", "Suisse", now), "autre demande")
assert(!mayConfirm([P, "1", "2", "3"].map((k) => r("a@x.sn", k)), "a@x.sn", "3", now), "plafond par boîte")
const many = (ago) => [...Array(200)].map((_, i) => r(`u${i}@x.sn`, P, ago))
assert(!mayConfirm([...many(0), r("a@x.sn", P)], "a@x.sn", P, now), "plafond horaire")
assert(mayConfirm([...many(7_200_000), r("a@x.sn", P)], "a@x.sn", P, now), "plafond horaire passé")
console.log("limites ok")
