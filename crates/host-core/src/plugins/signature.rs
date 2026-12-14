//! Publisher signatures for marketplace packages.
//!
//! A catalog can carry a detached Ed25519 signature over
//! `pluginId\nversion\nshasum`. The first signed install pins the publisher's
//! public key in the installed plugin record; an update signed by another key
//! is refused, so a compromised catalog cannot silently rotate a publisher key.
//! This verifies the catalog's claim about the bytes, not a real-world identity.

use base64::Engine;
use ring::signature::{UnparsedPublicKey, ED25519};

use super::*;

fn decode(what: &str, value: &str) -> Result<Vec<u8>> {
    base64::engine::general_purpose::STANDARD
        .decode(value.trim())
        .with_context(|| format!("PLUGIN_SIGNATURE_INVALID: {what} is not base64"))
}

fn signed_payload(info: &MarketDownloadInfo) -> Vec<u8> {
    format!(
        "{}\n{}\n{}",
        info.plugin_id,
        info.version,
        info.shasum.trim().to_ascii_lowercase()
    )
    .into_bytes()
}

/// Verify a catalog entry against its signature and the key pinned on a
/// previous install. Unsigned entries stay installable until a signature has
/// been pinned; after that, dropping the signature is an error too.
pub(crate) fn verify_market_signature(
    info: &MarketDownloadInfo,
    pinned: Option<&PluginMarketplaceMeta>,
) -> Result<()> {
    let signature = info
        .signature
        .as_deref()
        .map(str::trim)
        .filter(|value| !value.is_empty());
    let pinned_key = pinned
        .and_then(|meta| meta.publisher_key.as_deref())
        .map(str::trim)
        .filter(|value| !value.is_empty());

    if let Some(pinned_key) = pinned_key {
        let Some(signature) = signature else {
            bail!("PLUGIN_SIGNATURE_REQUIRED: this publisher's updates must be signed");
        };
        let Some(key) = info.publisher_public_key.as_deref() else {
            bail!("PLUGIN_SIGNATURE_INVALID: signed version is missing publisherPublicKey");
        };
        if key.trim() != pinned_key {
            bail!("PLUGIN_SIGNATURE_KEY_CHANGED: the publisher key changed");
        }
        return verify_signature(info, key, signature);
    }

    let Some(signature) = signature else {
        return Ok(());
    };
    let Some(key) = info.publisher_public_key.as_deref() else {
        bail!("PLUGIN_SIGNATURE_INVALID: signed version is missing publisherPublicKey");
    };
    verify_signature(info, key, signature)
}

fn verify_signature(info: &MarketDownloadInfo, key: &str, signature: &str) -> Result<()> {
    if info
        .publisher_id
        .as_deref()
        .map(str::trim)
        .filter(|value| !value.is_empty())
        .is_none()
    {
        bail!("PLUGIN_SIGNATURE_INVALID: signed version is missing publisherId");
    }
    if info
        .signature_alg
        .as_deref()
        .map(str::trim)
        .filter(|value| value.eq_ignore_ascii_case("ed25519"))
        .is_none()
    {
        bail!("PLUGIN_SIGNATURE_INVALID: signatureAlg must be ed25519");
    }
    let key = decode("publisherPublicKey", key)?;
    if key.len() != 32 {
        bail!("PLUGIN_SIGNATURE_INVALID: Ed25519 public key must be 32 bytes");
    }
    let signature = decode("signature", signature)?;
    if signature.len() != 64 {
        bail!("PLUGIN_SIGNATURE_INVALID: Ed25519 signature must be 64 bytes");
    }
    UnparsedPublicKey::new(&ED25519, key)
        .verify(&signed_payload(info), &signature)
        .map_err(|_| {
            anyhow!("PLUGIN_SIGNATURE_INVALID: signature does not match the package metadata")
        })
}

#[cfg(test)]
mod tests {
    use super::*;
    use ring::rand::SystemRandom;
    use ring::signature::{Ed25519KeyPair, KeyPair};

    fn signed_info() -> (MarketDownloadInfo, String) {
        let rng = SystemRandom::new();
        let pkcs8 = Ed25519KeyPair::generate_pkcs8(&rng).unwrap();
        let key_pair = Ed25519KeyPair::from_pkcs8(pkcs8.as_ref()).unwrap();
        let public_key =
            base64::engine::general_purpose::STANDARD.encode(key_pair.public_key().as_ref());
        let mut info = MarketDownloadInfo {
            plugin_id: "pi.example".into(),
            version: "1.2.3".into(),
            url: "packages/pi.example-1.2.3.piplug".into(),
            size_bytes: 10,
            shasum: "AABBCC".into(),
            signature: None,
            signature_alg: Some("ed25519".into()),
            key_id: Some("publisher-key-1".into()),
            publisher_public_key: Some(public_key),
            published_at: "2026-01-01T00:00:00Z".into(),
            permissions: Vec::new(),
            changelog: None,
            provenance: None,
            trust: None,
            publisher_id: Some("publisher.example".into()),
        };
        let signature = key_pair.sign(&signed_payload(&info));
        info.signature = Some(base64::engine::general_purpose::STANDARD.encode(signature.as_ref()));
        let public_key = info.publisher_public_key.clone().unwrap();
        (info, public_key)
    }

    #[test]
    fn accepts_a_valid_signature_and_rejects_tampering() {
        let (info, key) = signed_info();
        verify_market_signature(&info, None).unwrap();

        let mut tampered = info.clone();
        tampered.shasum = "DEADBEEF".into();
        assert!(verify_market_signature(&tampered, None).is_err());

        let pinned = PluginMarketplaceMeta {
            provider_id: "official".into(),
            shasum: None,
            publisher_id: Some("publisher.example".into()),
            trust: None,
            provenance: None,
            publisher_key: Some(key),
            key_id: Some("publisher-key-1".into()),
            signature_alg: Some("ed25519".into()),
        };
        assert!(verify_market_signature(&info, Some(&pinned)).is_ok());

        let mut rotated = info.clone();
        rotated.publisher_public_key =
            Some(base64::engine::general_purpose::STANDARD.encode([0u8; 32]));
        assert!(verify_market_signature(&rotated, Some(&pinned)).is_err());
    }

    #[test]
    fn the_catalog_parses_publisher_public_key() {
        let version: MarketVersion = serde_json::from_value(serde_json::json!({
            "version": "1.2.3",
            "publishedAt": "2026-01-01T00:00:00Z",
            "permissions": [],
            "signature": "c2ln",
            "signatureAlg": "ed25519",
            "keyId": "publisher-key-1",
            "publisherPublicKey": "a2V5"
        }))
        .unwrap();
        assert_eq!(version.signature.as_deref(), Some("c2ln"));
        assert_eq!(version.signature_alg.as_deref(), Some("ed25519"));
        assert_eq!(version.key_id.as_deref(), Some("publisher-key-1"));
        assert_eq!(version.publisher_public_key.as_deref(), Some("a2V5"));
    }

    #[test]
    fn the_pinned_key_survives_registry_serialization() {
        let (_, key) = signed_info();
        let meta = PluginMarketplaceMeta {
            provider_id: "official".into(),
            shasum: Some("aabbcc".into()),
            publisher_id: Some("publisher.example".into()),
            trust: Some("verified".into()),
            provenance: None,
            publisher_key: Some(key.clone()),
            key_id: Some("publisher-key-1".into()),
            signature_alg: Some("ed25519".into()),
        };
        let json = serde_json::to_string(&meta).unwrap();
        let restored: PluginMarketplaceMeta = serde_json::from_str(&json).unwrap();
        assert_eq!(restored.publisher_key.as_deref(), Some(key.as_str()));
        assert_eq!(restored.key_id.as_deref(), Some("publisher-key-1"));
        assert_eq!(restored.signature_alg.as_deref(), Some("ed25519"));
    }

    #[test]
    fn a_pinned_publisher_cannot_drop_the_signature() {
        let (mut info, key) = signed_info();
        info.signature = None;
        let pinned = PluginMarketplaceMeta {
            provider_id: "official".into(),
            shasum: None,
            publisher_id: Some("publisher.example".into()),
            trust: None,
            provenance: None,
            publisher_key: Some(key),
            key_id: None,
            signature_alg: None,
        };
        assert!(verify_market_signature(&info, Some(&pinned)).is_err());
    }
}
