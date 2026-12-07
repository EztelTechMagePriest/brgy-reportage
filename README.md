<div align="center">

<img src="docs/banner.svg" alt="BrgyWatch: report a problem in your purok and follow it until it is resolved" width="100%">

<br>

<img src="https://img.shields.io/badge/Expo_SDK-58-171717?logo=expo&logoColor=white" alt="Expo SDK 58">
<img src="https://img.shields.io/badge/React_Native-0.88-2563eb?logo=react&logoColor=white" alt="React Native 0.88">
<img src="https://img.shields.io/badge/React-19.3-2563eb?logo=react&logoColor=white" alt="React 19.3">
<img src="https://img.shields.io/badge/Platforms-Android_·_iOS-525252" alt="Android and iOS">
<img src="https://img.shields.io/badge/Runs_in-Expo_Go-16a34a?logo=expo&logoColor=white" alt="Runs in Expo Go">

<br><br>

**BrgyWatch** is a barangay incident reporting app. Residents report problems in their purok, such as trash, noise,<br>
broken streetlights and drainage, and follow each report until it is resolved. Barangay staff review, update and analyze<br>
every report from the same app.

[Features](#features) · [Screenshots](#screenshots) · [How it works](#how-it-works) · [Getting started](#getting-started) · [Project structure](#project-structure)

</div>

---

## At a glance

<table>
<tr>
<td width="45%" align="center">
<img src="docs/demo.gif" alt="Walkthrough: welcome, sign in, submit a report, resident dashboard, notifications, admin dashboard, report details, analytics, dark mode" width="320">
</td>
<td width="55%">

### One app, two roles

**Residents** file a report in under a minute: pick the incident type and purok, describe it, attach a photo and capture the location. Then they watch its status change from *Pending* to *Ongoing* to *Resolved*.

**Barangay admins** see a daily queue, move reports through the workflow, reply in a feedback thread, manage resident accounts and read analytics by week, month, year, status, purok and incident type.

### Status at a glance

| Status | Meaning |
| :-- | :-- |
| <img src="docs/status/pending.svg" width="10" height="10" alt=""> **Pending** | Submitted, waiting for review |
| <img src="docs/status/ongoing.svg" width="10" height="10" alt=""> **Ongoing** | The barangay is working on it |
| <img src="docs/status/confirmation.svg" width="10" height="10" alt=""> **For Confirmation** | Admin marked it fixed, resident confirms |
| <img src="docs/status/resolved.svg" width="10" height="10" alt=""> **Resolved** | Resident confirmed the fix |
| <img src="docs/status/rejected.svg" width="10" height="10" alt=""> **Rejected** | Closed without action |

</td>
</tr>
</table>

---

## Features

<table>
<tr>
<th width="50%">Resident</th>
<th width="50%">Barangay admin</th>
</tr>
<tr valign="top">
<td>

- **Submit reports** with incident type, purok, date, time and description
- **Attach a photo** from the gallery or camera
- **Capture location** with GPS and a reverse-geocoded address
- **Track reports** with search, sorting and status filters
- **Edit** a report while it is pending or rejected
- **Reply** to barangay feedback on each report
- **Confirm or dispute** a fix before it is closed
- **Notifications** for every status change
- **Profile**: edit details, change password, delete account

</td>
<td>

- **Dashboard** with today's queue and status counts
- **All reports** with search plus sort, status, incident and purok filters
- **Status workflow** with guarded transitions (see [lifecycle](#report-lifecycle))
- **Feedback thread** with replies, edits, images and files
- **Analytics**: reports over time, by status, by purok, top incident types
- **Resident accounts**: add, view and remove
- **Notifications** for new reports and resident replies
- **Settings**: light and dark theme, notification toggle

</td>
</tr>
</table>

**Also in both roles:** sign-up with a password strength meter, password reset by email and phone, remember me, help and about screens, and a full dark theme.

---

## Screenshots

### Resident

<table>
<tr>
<td align="center"><img src="docs/screenshots/light-01-welcome.png" width="200" alt="Welcome screen"><br><sub>Welcome</sub></td>
<td align="center"><img src="docs/screenshots/light-04-submit-report.png" width="200" alt="Submit report form"><br><sub>Submit a report</sub></td>
<td align="center"><img src="docs/screenshots/light-03-resident-dashboard.png" width="200" alt="Resident dashboard"><br><sub>Dashboard</sub></td>
<td align="center"><img src="docs/screenshots/light-06-resident-notifications.png" width="200" alt="Notifications"><br><sub>Notifications</sub></td>
</tr>
</table>

### Barangay admin

<table>
<tr>
<td align="center"><img src="docs/screenshots/light-07-admin-dashboard.png" width="200" alt="Admin dashboard"><br><sub>Dashboard</sub></td>
<td align="center"><img src="docs/screenshots/light-10-all-reports.png" width="200" alt="All reports with filters"><br><sub>All reports</sub></td>
<td align="center"><img src="docs/screenshots/light-11-report-details.png" width="200" alt="Report details"><br><sub>Report details</sub></td>
<td align="center"><img src="docs/screenshots/light-08-analytics.png" width="200" alt="Analytics"><br><sub>Analytics</sub></td>
</tr>
</table>

### Dark mode

<table>
<tr>
<td align="center"><img src="docs/screenshots/dark-02-login.png" width="200" alt="Sign in, dark"><br><sub>Sign in</sub></td>
<td align="center"><img src="docs/screenshots/dark-03-resident-dashboard.png" width="200" alt="Resident dashboard, dark"><br><sub>Resident dashboard</sub></td>
<td align="center"><img src="docs/screenshots/dark-07-admin-dashboard.png" width="200" alt="Admin dashboard, dark"><br><sub>Admin dashboard</sub></td>
<td align="center"><img src="docs/screenshots/dark-09-analytics-status.png" width="200" alt="Analytics by purok, dark"><br><sub>Analytics by purok</sub></td>
</tr>
</table>

<details>
<summary><b>More screens</b></summary>
<br>
<table>
<tr>
<td align="center"><img src="docs/screenshots/light-02-login.png" width="180" alt="Sign in"><br><sub>Sign in</sub></td>
<td align="center"><img src="docs/screenshots/light-05-my-reports.png" width="180" alt="My reports"><br><sub>My reports</sub></td>
<td align="center"><img src="docs/screenshots/light-09-analytics-status.png" width="180" alt="Analytics by purok"><br><sub>Analytics by purok</sub></td>
<td align="center"><img src="docs/screenshots/light-12-drawer.png" width="180" alt="Side menu"><br><sub>Side menu</sub></td>
</tr>
<tr>
<td align="center"><img src="docs/screenshots/dark-04-submit-report.png" width="180" alt="Submit report, dark"><br><sub>Submit, dark</sub></td>
<td align="center"><img src="docs/screenshots/dark-06-resident-notifications.png" width="180" alt="Notifications, dark"><br><sub>Notifications, dark</sub></td>
<td align="center"><img src="docs/screenshots/dark-10-all-reports.png" width="180" alt="All reports, dark"><br><sub>All reports, dark</sub></td>
<td align="center"><img src="docs/screenshots/dark-11-report-details.png" width="180" alt="Report details, dark"><br><sub>Report details, dark</sub></td>
</tr>
</table>
</details>

---

## How it works

### Architecture

Everything runs on the device. One React context (`AppProvider`) owns the app state and persists it to AsyncStorage, so the app works offline and needs no server.

```mermaid
flowchart LR
    subgraph Device["Phone (Expo Go)"]
        direction LR
        UI["Screens<br/>Auth · Resident · Admin · Shared"]
        NAV["React Navigation<br/>stacks + bottom tabs + side menu"]
        CTX["AppProvider<br/>state + actions"]
        STORE[("AsyncStorage<br/>accounts · reports<br/>notifications · preferences")]
        NATIVE["Expo modules<br/>Location · ImagePicker<br/>DocumentPicker · FileSystem"]
    end
    NAV --> UI
    UI -- "useApp()" --> CTX
    CTX -- "persist / bootstrap" --> STORE
    UI --> NATIVE
    NATIVE -- "photo URI · GPS · address" --> CTX
```

### Report lifecycle

The admin status menu only offers valid next steps, and the resident has the final say on whether a fix is real.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> Pending: Resident submits
    Pending --> Ongoing: Admin starts work
    Pending --> ForConfirmation: Admin marks fixed
    Pending --> Rejected: Admin rejects
    Ongoing --> ForConfirmation: Admin marks fixed
    Ongoing --> Rejected: Admin rejects
    ForConfirmation --> Resolved: Resident confirms
    ForConfirmation --> Ongoing: Resident disputes
    Resolved --> [*]
    Rejected --> [*]
    ForConfirmation: For Confirmation
```

### A report, end to end

```mermaid
sequenceDiagram
    autonumber
    actor R as Resident
    participant App as BrgyWatch
    participant DB as AsyncStorage
    actor A as Admin
    R->>App: Fill form, attach photo, capture location
    App->>DB: Save report (Pending)
    App-->>A: Notification: new report
    A->>App: Set status to Ongoing, add feedback
    App->>DB: Update report + feedback thread
    App-->>R: Notification: now Ongoing
    A->>App: Mark as fixed
    App-->>R: Notification: now For Confirmation
    R->>App: Confirm resolved
    App->>DB: Status = Resolved
```

### Data model

```mermaid
erDiagram
    ACCOUNT ||--o{ REPORT : files
    ACCOUNT ||--o{ NOTIFICATION : receives
    REPORT ||--o{ FEEDBACK : "admin feedback"
    REPORT ||--o{ REPLY : "resident replies"
    ACCOUNT {
        string id
        string role "admin | resident"
        string fullName
        string email
        string passwordHash "salted SHA-256"
        string purok
        string contactNumber
    }
    REPORT {
        string id
        string residentId
        string incidentType
        string description
        string purok
        string status
        string photoUri
        object location "lat, lng, address"
        date createdAt
    }
    NOTIFICATION {
        string id
        string userId
        string title
        string message
        bool read
    }
```

### What the codebase is made of

Lines of JavaScript by area, 15,573 in total across 84 files:

```mermaid
%%{init: {"theme": "base", "themeVariables": {"pie1": "#2563eb", "pie2": "#5b8def", "pie3": "#3f3f46", "pie4": "#52525b", "pie5": "#71717a", "pie6": "#8f8f94", "pie7": "#a1a1a6", "pie8": "#b9b9bd", "pie9": "#d0d0d3", "pie10": "#e4e4e7", "pieStrokeColor": "#ffffff", "pieOuterStrokeColor": "#d4d4d8", "pieSectionTextColor": "#ffffff", "pieTitleTextSize": "18px", "pieOpacity": "1"}}}%%
pie showData
    title Lines of code by area
    "Admin screens" : 5751
    "Resident screens" : 2634
    "Style sheets" : 1696
    "Auth screens" : 1189
    "Storage and state" : 1143
    "Utilities" : 853
    "Navigation" : 808
    "Components" : 776
    "Shared screens" : 573
    "Constants" : 150
```

| Area | Files | Lines |
| :-- | --: | --: |
| `screens/Admin` | 9 | 5,751 |
| `screens/Resident` | 7 | 2,634 |
| `styles` | 31 | 1,696 |
| `screens/Auth` | 4 | 1,189 |
| `storage` | 4 | 1,143 |
| `utils` | 8 | 853 |
| `navigation` | 1 | 808 |
| `components` | 15 | 776 |
| `screens/Shared` | 3 | 573 |
| `constants` | 2 | 150 |

---

## Getting started

### Requirements

- [Node.js](https://nodejs.org) 20 or newer
- The **Expo Go** app on your phone ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) · [iOS](https://apps.apple.com/app/expo-go/id982107779)), on a version that supports **SDK 58**

### Run it

```bash
npm install
npm start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS). The phone and the computer must be on the same Wi-Fi. If your network blocks that, use a tunnel:

```bash
npm run start:tunnel
```

### Demo accounts

| Role | Email | Password |
| :-- | :-- | :-- |
| Admin | `admin@gmail.com` | `admin123` |
| Resident | `resident@barangay.local` | `resident123` |

You can also create a new resident account from the sign-up screen.

### Checks

```bash
npm run lint          # ESLint (expo config)
npx expo-doctor       # dependency and config checks for SDK 58
```

---

## Project structure

```text
├── App.js                   # Providers, status bar, global dialog
├── navigation/
│   └── AppNavigator.jsx     # Auth stack, resident and admin tabs, side menu
├── screens/
│   ├── Auth/                # Welcome, Login, Signup, ForgotPassword
│   ├── Resident/            # Dashboard, SubmitReport, MyReports, details, edit, notifications, profile
│   ├── Admin/               # Dashboard, AllReports, details, Analytics, accounts, notifications, profile
│   └── Shared/              # Settings, Help, About
├── components/
│   ├── common/              # AppHeader, PrimaryButton, StatusBadge, AppDialog, ScreenContainer
│   ├── forms/               # FormField, AuthTextField, OptionSelector, PasswordStrengthIndicator
│   └── reports/             # ReportCard, FeedbackThread, PhotoPreview
├── storage/                 # AppProvider (state + actions), AsyncStorage helpers, seed data
├── utils/                   # Analytics, dates, passwords, files, notifications
├── constants/               # Theme (light/dark), incident types, puroks, statuses
├── styles/                  # Style sheets per screen and component
└── assets/                  # Logo, wallpaper, icons, splash
```

---

## Tech stack

| | |
| :-- | :-- |
| **Framework** | Expo SDK 58 · React Native 0.88 · React 19.3 |
| **Navigation** | React Navigation 7 (native stack, bottom tabs) |
| **Storage** | `@react-native-async-storage/async-storage` |
| **Device features** | `expo-location` · `expo-image-picker` · `expo-document-picker` · `expo-file-system` · `expo-notifications` |
| **UI** | `@expo/vector-icons` (Ionicons) · `expo-linear-gradient` · `react-native-reanimated` |
| **Tooling** | ESLint (`eslint-config-expo`) · `expo-doctor` |

---

## Notes

- **Local data.** Accounts, reports and notifications are stored on the device with AsyncStorage. Two phones do not share data, and uninstalling the app clears it.
- **Passwords** are stored as salted, multi-round SHA-256 hashes, never in plain text.
- **Notifications in Expo Go.** Expo Go cannot show local system notifications, so the app skips them there. Every notification still appears in the in-app Notifications tab. A development build shows system banners too.
- **Location** falls back to raw coordinates when reverse geocoding is unavailable, for example offline.

<div align="center">
<br>
<sub>BrgyWatch · Barangay Incident Reporting System · Final project, Group 7</sub>
</div>
