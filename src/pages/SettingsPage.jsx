import { useState } from "react";
import FormField from "../components/FormField";
import { isSettingsValid, validateSettings } from "../utils/validateSettings";
import "./SettingsPage.css";

const initialFormData = {
  name: "",
  email: "",
  theme: "system",
};

function SettingsPage() {
  const [formData, setFormData] = useState(initialFormData);
  const [touched, setTouched] = useState({});
  const [savedMessage, setSavedMessage] = useState("");

  const errors = validateSettings(formData);
  const isFormValid = isSettingsValid(formData);

  function updateField(field, value) {
    setFormData((current) => ({ ...current, [field]: value }));
    setSavedMessage("");
  }

  function markFieldTouched(field) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function getFieldError(field) {
    return touched[field] ? errors[field] : undefined;
  }

  function handleSubmit(event) {
    event.preventDefault();

    setTouched({
      name: true,
      email: true,
    });

    if (!isSettingsValid(formData)) {
      return;
    }

    setSavedMessage("Settings saved successfully.");
  }

  return (
    <div className="settings">
      <header className="settings__header">
        <p className="settings__eyebrow">FlyRank Capstone</p>
        <h1>Settings</h1>
        <p className="settings__subtitle">
          Update your profile details and appearance preferences.
        </p>
      </header>

      <form className="settings__form" onSubmit={handleSubmit} noValidate>
        <FormField
          id="name"
          label="Name"
          value={formData.name}
          error={getFieldError("name")}
          onChange={(event) => updateField("name", event.target.value)}
          onBlur={() => markFieldTouched("name")}
        />

        <FormField
          id="email"
          label="Email"
          type="email"
          value={formData.email}
          error={getFieldError("email")}
          onChange={(event) => updateField("email", event.target.value)}
          onBlur={() => markFieldTouched("email")}
        />

        <FormField
          id="theme"
          label="Theme"
          value={formData.theme}
          onChange={(event) => updateField("theme", event.target.value)}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="system">System</option>
        </FormField>

        <div className="settings__actions">
          <button
            type="submit"
            className="settings__button"
            disabled={!isFormValid}
          >
            Save
          </button>
        </div>

        {savedMessage && (
          <p className="settings__message" role="status">
            {savedMessage}
          </p>
        )}
      </form>
    </div>
  );
}

export default SettingsPage;
