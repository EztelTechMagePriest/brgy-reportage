import {
  APP_PREFERENCES_KEY,
  APP_REMEMBERED_LOGIN_KEY,
  APP_SESSION_KEY,
  APP_STORAGE_KEY,
} from "../constants/appConstants";
import { getStoredJson, removeStoredJson, setStoredJson } from "./asyncStorageHelpers";
import { seedAccounts, seedNotifications, seedReports } from "./seedData";
import { migrateAccountPassword } from "../utils/passwordUtils";

const defaultPreferences = {
  themeMode: "light",
  notificationsEnabled: true,
  notificationsPermission: "undetermined",
};

function migrateAccounts(accounts = []) {
  const fallbackTimestamp = new Date().toISOString();

  return accounts.map((account) => {
    const createdAt = account.createdAt || account.updatedAt || fallbackTimestamp;

    // Hash any plain-text password left by older versions of the app.
    return migrateAccountPassword({
      ...account,
      createdAt,
      updatedAt: account.updatedAt || createdAt,
    });
  });
}

export async function bootstrapAppStorage() {
  const data = await getStoredJson(APP_STORAGE_KEY, null);

  // Demo data is only seeded on the very first launch. Once storage exists, deleted
  // accounts stay deleted instead of being re-added every time the app starts.
  if (data && Array.isArray(data.accounts)) {
    const migratedData = {
      accounts: migrateAccounts(data.accounts),
      reports: Array.isArray(data.reports) ? data.reports : [],
      notifications: Array.isArray(data.notifications) ? data.notifications : [],
    };

    await setStoredJson(APP_STORAGE_KEY, migratedData);
    return migratedData;
  }

  const seededData = {
    accounts: migrateAccounts(seedAccounts),
    reports: seedReports,
    notifications: seedNotifications,
  };

  await setStoredJson(APP_STORAGE_KEY, seededData);
  return seededData;
}

export async function saveAppStorage(value) {
  await setStoredJson(APP_STORAGE_KEY, value);
}

export async function loadSession() {
  return getStoredJson(APP_SESSION_KEY, null);
}

export async function saveSession(user) {
  await setStoredJson(APP_SESSION_KEY, user);
}

export async function clearSession() {
  await removeStoredJson(APP_SESSION_KEY);
}

export async function loadPreferences() {
  const stored = await getStoredJson(APP_PREFERENCES_KEY, null);
  return stored ? { ...defaultPreferences, ...stored } : defaultPreferences;
}

export async function savePreferences(value) {
  await setStoredJson(APP_PREFERENCES_KEY, { ...defaultPreferences, ...value });
}

export async function loadRememberedLogin() {
  return getStoredJson(APP_REMEMBERED_LOGIN_KEY, null);
}

export async function saveRememberedLogin(value) {
  await setStoredJson(APP_REMEMBERED_LOGIN_KEY, value);
}

export async function clearRememberedLogin() {
  await removeStoredJson(APP_REMEMBERED_LOGIN_KEY);
}
