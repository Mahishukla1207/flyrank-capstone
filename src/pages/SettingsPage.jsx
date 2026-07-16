import { useState } from "react";
import "./SettingsPage.css";

const defaultSettings = {
  displayName: "Mahi Shukla",
  email: "mahi@example.com",
  emailNotifications: true,
  pushNotifications: false,
  theme: "system",
  profileVisibility: "public",
};

function SettingsPage() {
  const [settings, setSettings] = useState(defaultSettings);
  const [savedMessage, setSavedMessage] = useState("");

  function updateField(field, value) {
    setSettings((current) => ({ ...current, [field]: value }));
    setSavedMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSavedMessage("Settings saved successfully.");
  }

  function handleReset() {
    setSettings(defaultSettings);
    setSavedMessage("");
  }

  return (
    <div className="settings">
      <header className="settings__header">
        <p className="settings__eyebrow">FlyRank Capstone</p>
        <h1>Settings</h1>
        <p className="settings__subtitle">
          Manage your account preferences and notification settings.
        </p>
      </header>

      <form className="settings__form" onSubmit={handleSubmit}>
        <section className="settings__section">
          <h2>Account</h2>
          <div className="settings__field">
            <label htmlFor="displayName">Display name</label>
            <input
              id="displayName"
              type="text"
              value={settings.displayName}
              onChange={(event) =>
                updateField("displayName", event.target.value)
              }
            />
          </div>
          <div className="settings__field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              value={settings.email}
              onChange={(event) => updateField("email", event.target.value)}
            />
          </div>
        </section>

        <section className="settings__section">
          <h2>Notifications</h2>
          <label className="settings__toggle">
            <span>
              <strong>Email notifications</strong>
              <small>Receive updates about your projects by email.</small>
            </span>
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(event) =>
                updateField("emailNotifications", event.target.checked)
              }
            />
          </label>
          <label className="settings__toggle">
            <span>
              <strong>Push notifications</strong>
              <small>Get browser alerts for important activity.</small>
            </span>
            <input
              type="checkbox"
              checked={settings.pushNotifications}
              onChange={(event) =>
                updateField("pushNotifications", event.target.checked)
              }
            />
          </label>
        </section>

        <section className="settings__section">
          <h2>Appearance & Privacy</h2>
          <div className="settings__field">
            <label htmlFor="theme">Theme</label>
            <select
              id="theme"
              value={settings.theme}
              onChange={(event) => updateField("theme", event.target.value)}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System</option>
            </select>
          </div>
          <div className="settings__field">
            <label htmlFor="profileVisibility">Profile visibility</label>
            <select
              id="profileVisibility"
              value={settings.profileVisibility}
              onChange={(event) =>
                updateField("profileVisibility", event.target.value)
              }
            >
              <option value="public">Public</option>
              <option value="team">Team only</option>
              <option value="private">Private</option>
            </select>
          </div>
        </section>

        <div className="settings__actions">
          <button type="button" className="settings__button settings__button--secondary" onClick={handleReset}>
            Reset
          </button>
          <button type="submit" className="settings__button settings__button--primary">
            Save changes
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
