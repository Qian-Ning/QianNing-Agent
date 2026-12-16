use super::*;

#[cfg(test)]
mod image_generation_settings_tests {

    use super::*;
    #[test]
    fn validates_optional_image_binding() {
        for value in [
            json!({}),
            json!({"imageGeneration": null}),
            json!({"imageGeneration": {"providerId": "p", "modelId": "image"}}),
            json!({"imageGenerationModels": null}),
            json!({"imageGenerationModels": []}),
            json!({"imageGenerationModels": [
                {"providerId": "p", "modelId": "image-one"},
                {"providerId": "q", "modelId": "image-two"}
            ]}),
        ] {
            assert!(validate_settings_value(&value).is_ok());
        }
        for value in [
            json!(false),
            json!({}),
            json!({"providerId": "p", "modelId": " "}),
        ] {
            assert!(validate_settings_value(&json!({"imageGeneration": value})).is_err());
        }
        for value in [
            json!(false),
            json!({}),
            json!([{"providerId": "p", "modelId": " "}]),
        ] {
            assert!(validate_settings_value(&json!({"imageGenerationModels": value})).is_err());
        }
    }
}

#[cfg(test)]
mod update_settings_tests {
    use super::*;

    #[test]
    fn validates_update_preference_and_reminder_version() {
        for value in [
            json!({}),
            json!({"updatePreference": "automatic"}),
            json!({"updatePreference": "manual"}),
            json!({"lastNotifiedUpdateVersion": "0.15.9"}),
        ] {
            assert!(validate_settings_value(&value).is_ok(), "{value}");
        }
        for value in [
            json!({"updatePreference": "sometimes"}),
            json!({"updatePreference": null}),
            json!({"lastNotifiedUpdateVersion": "  "}),
            json!({"lastNotifiedUpdateVersion": 12}),
            json!({"lastNotifiedUpdateVersion": "x".repeat(129)}),
        ] {
            assert!(validate_settings_value(&value).is_err(), "{value}");
        }
    }
}
