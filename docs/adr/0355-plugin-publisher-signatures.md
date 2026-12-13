# ADR 0355: Publisher signatures pin on first signed install

- Status: Accepted
- Date: 2026-12-13
- Related: [Publisher-owned plugin source](0102-publisher-owned-plugin-source-and-git-hosted-artifacts.md);
  [Plugin signing and updates](../spec/07-plugins/08-plugin-signing-updates.md)

## Context

Catalog v2 already reserves `signature`, `signatureAlg`, and `keyId`, but the
host treated them as display-only. A checksum proves the bytes match the
catalog; it does not prove who signed the catalog entry, and a catalog that can
replace the checksum can replace the signature with it.

A full publisher identity system needs a key directory, revocation, and an
out-of-band root of trust. None of those exist yet. Waiting for them leaves the
reserved fields unused; trusting a key supplied by the same catalog on every
install would be a signature that verifies nothing.

## Decision

1. The signed object is UTF-8:
   `pluginId + "\n" + version + "\n" + lowercase(shasum)`.
   `signature` is standard base64 Ed25519, `signatureAlg` must be `ed25519`, and
   `publisherPublicKey` is a standard base64 32-byte Ed25519 key on the catalog
   version. `publisherId` must be present.
2. Verification happens before download. A signed entry with a bad key, bad
   signature length, unsupported algorithm, or missing publisher identity is
   rejected with `PLUGIN_SIGNATURE_INVALID`; tampering fails the Ed25519 check.
3. The first successful signed install pins the key in the installed plugin's
   marketplace metadata. Later versions from that publisher must present the
   same key and a valid signature. A changed key is
   `PLUGIN_SIGNATURE_KEY_CHANGED`; dropping the signature is
   `PLUGIN_SIGNATURE_REQUIRED`.
4. Unsigned entries remain installable while no key is pinned. That keeps the
   existing official catalog working during migration; it is not an assertion
   that unsigned bytes are verified.
5. Key rotation is deliberately not automatic. Removing and reinstalling the
   plugin clears the pin; a future key-directory design can add a signed
   rotation statement.

This is trust-on-first-use anchored by HTTPS and the configured catalog. It
detects later key substitution and package/metadata mismatch; it does not turn
a catalog claim into a real-world identity.

## Consequences

- A compromised catalog cannot silently swap a pinned publisher's key or strip
  the signature from an update.
- An unsigned publisher stays at checksum-only trust until it publishes its
  first signed version.
- The official catalog must add `publisherPublicKey` and signatures before any
  plugin gains L2 trust.
- A lost publisher key requires a reinstall, which is the honest cost of not
  having a revocation service yet.
