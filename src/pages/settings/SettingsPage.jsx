import React, { useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import { useAuth } from "../../hooks/useAuth";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

const SettingsPage = ({ isDark }) => {
  const { user } = useAuth();
  const { logout } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    company: "SaaS Company",
    timezone: "UTC",
  });
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    marketingEmails: false,
    apiAccess: true,
  });
  const [saveMessage, setSaveMessage] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // ============ SAVE CHANGES ============
  const handleSaveChanges = () => {
    // Here you would normally send data to your API
    // const response = await fetch('/api/user/profile', {
    //   method: 'PUT',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData),
    // });

    console.log("Saving profile changes:", formData);
    setSaveMessage("✓ Changes saved successfully!");

    // Clear message after 3 seconds
    setTimeout(() => {
      setSaveMessage("");
    }, 3000);
  };

  // ============ TOGGLE PREFERENCES ============
  const handleTogglePreference = (key) => {
    setPreferences({
      ...preferences,
      [key]: !preferences[key],
    });

    console.log("Preference updated:", key, !preferences[key]);
    setSaveMessage("✓ Preference updated!");

    setTimeout(() => {
      setSaveMessage("");
    }, 2000);
  };

  // ============ DELETE ACCOUNT ============
  const handleDeleteAccount = () => {
    console.log("Account deletion confirmed");
    // Here you would normally call logout and redirect
    logout();
    // In a real app, you'd also call: await fetch('/api/user/delete', { method: 'DELETE' })
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          Manage your account and preferences
        </p>
      </div>

      {saveMessage && (
        <div className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-4 py-3 rounded-lg font-medium">
          {saveMessage}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Settings */}
        <Card isDark={isDark} className="lg:col-span-2">
          <h3 className="text-lg font-bold mb-6">Profile Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Full Name
              </label>
              <Input
                isDark={isDark}
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Email Address
              </label>
              <Input
                isDark={isDark}
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Company Name
              </label>
              <Input
                isDark={isDark}
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                placeholder="Enter company name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Timezone</label>
              <select
                value={formData.timezone}
                onChange={(e) =>
                  setFormData({ ...formData, timezone: e.target.value })
                }
                className={`w-full px-4 py-2.5 border rounded-lg transition-colors ${
                  isDark
                    ? "bg-gray-700 border-gray-600 text-white"
                    : "bg-white border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              >
                <option>UTC</option>
                <option>EST</option>
                <option>PST</option>
                <option>CET</option>
                <option>IST</option>
                <option>JST</option>
                <option>AEST</option>
              </select>
            </div>

            <div className="pt-4">
              <Button variant="primary" onClick={handleSaveChanges}>
                Save Changes
              </Button>
            </div>
          </div>
        </Card>

        {/* Preferences */}
        <Card isDark={isDark}>
          <h3 className="text-lg font-bold mb-4">Preferences</h3>
          <div className="space-y-4 mb-6">
            {/* Email Notifications */}
            <div className="flex justify-between items-center p-3 rounded hover:bg-gray-700 cursor-pointer transition-colors">
              <label className="font-medium cursor-pointer flex-1">
                Email Notifications
              </label>
              <input
                type="checkbox"
                checked={preferences.emailNotifications}
                onChange={() => handleTogglePreference("emailNotifications")}
                className="w-5 h-5 cursor-pointer"
              />
            </div>

            {/* Marketing Emails */}
            <div className="flex justify-between items-center p-3 rounded hover:bg-gray-700 cursor-pointer transition-colors">
              <label className="font-medium cursor-pointer flex-1">
                Marketing Emails
              </label>
              <input
                type="checkbox"
                checked={preferences.marketingEmails}
                onChange={() => handleTogglePreference("marketingEmails")}
                className="w-5 h-5 cursor-pointer"
              />
            </div>

            {/* API Access */}
            <div className="flex justify-between items-center p-3 rounded hover:bg-gray-700 cursor-pointer transition-colors">
              <label className="font-medium cursor-pointer flex-1">
                API Access
              </label>
              <input
                type="checkbox"
                checked={preferences.apiAccess}
                onChange={() => handleTogglePreference("apiAccess")}
                className="w-5 h-5 cursor-pointer"
              />
            </div>
          </div>

          {/* Delete Account */}
          <div className="pt-4 border-t border-gray-700">
            <Button
              variant="danger"
              className="w-full"
              onClick={() => setShowDeleteConfirm(true)}
            >
              Delete Account
            </Button>
          </div>
        </Card>
      </div>

      {/* ============ DELETE ACCOUNT CONFIRMATION MODAL ============ */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <Card isDark={isDark}>
            <div className="w-96 space-y-4">
              <h2 className="text-xl font-bold text-red-600">Delete Account</h2>

              <div
                className={`p-4 rounded-lg ${
                  isDark ? "bg-red-900" : "bg-red-100"
                }`}
              >
                <p className={isDark ? "text-red-200" : "text-red-800"}>
                  ⚠️ This action is permanent and cannot be undone. All your
                  data, including users, plans, and transactions will be
                  deleted.
                </p>
              </div>

              <div>
                <p className="text-sm font-medium mb-2">
                  Type your email to confirm deletion:
                </p>
                <p
                  className={`px-4 py-3 rounded-lg ${
                    isDark ? "bg-gray-700" : "bg-gray-100"
                  }`}
                >
                  {user?.email}
                </p>
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-700">
                <Button
                  variant="danger"
                  className="flex-1"
                  onClick={handleDeleteAccount}
                >
                  Yes, Delete My Account
                </Button>
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() => setShowDeleteConfirm(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
