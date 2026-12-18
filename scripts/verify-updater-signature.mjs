// Checks that an updater signature (.sig, as written by `tauri build` or found in
// latest.json) was made for <file> by the key whose public half is in
// app/src-tauri/tauri.conf.json. The updater in every installed copy runs the
// same check, so a release that fails here would fail to install for everyone.
//
//   node scripts/verify-updater-signature.mjs <file> <signature file>
//
// Both the public key and the signature are minisign text, base64-encoded once
// more by Tauri. The signature is Ed25519 over the file's BLAKE2b-512 hash
// (algorithm "ED"), plus a second signature over the first one and the
// trusted comment.
import { createHash, createPublicKey, verify } from 'node:crypto'
import { readFileSync } from 'node:fs'

const [file, sigFile] = process.argv.slice(2)
if (!file || !sigFile) {
  console.error('usage: node scripts/verify-updater-signature.mjs <file> <signature file>')
  process.exit(2)
}

const conf = JSON.parse(
  readFileSync(new URL('../app/src-tauri/tauri.conf.json', import.meta.url), 'utf8'),
)
const lines = (base64) => Buffer.from(base64.trim(), 'base64').toString('utf8').split(/\r?\n/)

const keyBytes = Buffer.from(lines(conf.plugins.updater.pubkey)[1], 'base64')
const [, sigLine, trusted, globalLine] = lines(readFileSync(sigFile, 'utf8'))
const sig = Buffer.from(sigLine, 'base64')
const globalSig = Buffer.from(globalLine, 'base64')
const comment = trusted.replace(/^trusted comment: /, '')

const fail = (why) => {
  console.error(`::error::${file}: ${why}`)
  process.exit(1)
}
if (keyBytes.length !== 42 || keyBytes.subarray(0, 2).toString() !== 'Ed') {
  fail('the public key in tauri.conf.json is not a minisign Ed25519 key')
}
if (sig.length !== 74 || sig.subarray(0, 2).toString() !== 'ED') {
  fail('the signature is not a prehashed minisign signature')
}
if (!sig.subarray(2, 10).equals(keyBytes.subarray(2, 10))) {
  fail(
    `signed by key ${sig.subarray(2, 10).toString('hex')}, but the app trusts key ` +
      `${keyBytes.subarray(2, 10).toString('hex')}. TAURI_SIGNING_PRIVATE_KEY is the wrong key.`,
  )
}

const publicKey = createPublicKey({
  key: { kty: 'OKP', crv: 'Ed25519', x: keyBytes.subarray(10).toString('base64url') },
  format: 'jwk',
})
const hash = createHash('blake2b512').update(readFileSync(file)).digest()
if (!verify(null, hash, publicKey, sig.subarray(10))) {
  fail('the signature does not match the file')
}
if (!verify(null, Buffer.concat([sig.subarray(10), Buffer.from(comment)]), publicKey, globalSig)) {
  fail('the trusted comment signature does not match')
}
console.log(`${file}: signature OK (key ${keyBytes.subarray(2, 10).toString('hex')}, ${comment})`)
