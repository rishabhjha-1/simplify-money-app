# Metal Price Tracker

Production-ready **React Native CLI** app for tracking live spot prices of Gold, Silver, Platinum, and Palladium.

## Tech Stack

| Layer | Library |
|-------|---------|
| Framework | React Native CLI 0.85 |
| Language | TypeScript (strict) |
| Navigation | React Navigation (Native Stack) |
| Data fetching | TanStack Query v5 |
| State | Zustand (+ AsyncStorage persist for theme) |
| HTTP | Axios |
| Animations | React Native Reanimated 3 |
| Gestures | React Native Gesture Handler |
| Layout | StyleSheet (finance-oriented design system) |
| Offline | `@react-native-community/netinfo` |

## Features

- **Independent loading/error per metal** — Gold can fail while Silver loads
- **Skeleton shimmer** placeholders while loading
- **Per-metal retry** — refetches only the failed query
- **Auto-refresh** every 15 minutes (live LBMA API) or 30s (mock mode)
- **Pull to refresh** on Home and Details
- **Metal details** — open/close/high/low, market status, timestamps
- **Price history chart** with 1D / 1W / 1M tabs
- **Dark / light theme** toggle (persisted)
- **Offline banner** when network is unavailable
- **Live LBMA spot API** via [Minted Metal](https://mintedmetal.com/api/) (free, no API key)
- **Mock mode** available for offline development

---

## Prerequisites (install on your machine)

### Required for everyone

1. **Node.js** ≥ 22.11 (see `package.json` engines)
2. **npm** or **yarn**
3. **Watchman** (macOS): `brew install watchman`
4. **JDK 17** (Android): `brew install --cask zulu@17`
5. **Android Studio** with:
   - Android SDK Platform 35
   - Android SDK Build-Tools
   - Android Emulator or physical device
6. **Xcode** (iOS, macOS only) with Command Line Tools
7. **CocoaPods** (iOS): `sudo gem install cocoapods` or `brew install cocoapods`

### React Native environment

Follow the official guide: [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment)

Choose **React Native CLI** (not Expo).

---

## Project Setup

### 1. Install JavaScript dependencies

```bash
cd simplify-money-gold-purchase-app
npm install
```

### 2. iOS native dependencies (macOS only)

```bash
cd ios
bundle install        # first time only
bundle exec pod install
cd ..
```

### 3. Start Metro

```bash
npm start
```

### 4. Run the app

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

---

## NPM Packages (installed via `npm install`)

These are already listed in `package.json`:

```bash
# Navigation
@react-navigation/native
@react-navigation/native-stack
react-native-screens

# Data & state
@tanstack/react-query
zustand
axios

# Animations & gestures
react-native-reanimated
react-native-gesture-handler

# Utilities
react-native-safe-area-context
@react-native-async-storage/async-storage
@react-native-community/netinfo
```

### Post-install native steps

**Reanimated** — `babel.config.js` already includes:
```js
plugins: ['react-native-reanimated/plugin'],  // must be last
```

**Gesture Handler** — `index.js` already imports:
```js
import 'react-native-gesture-handler';
```

After adding native modules, always rebuild:
```bash
# iOS
cd ios && pod install && cd ..
npm run ios

# Android
npm run android
```

---

## Folder Structure

```
src/
├── api/              # Axios client, endpoints, API facade
├── services/         # Metal price service (mock + real API hook)
├── hooks/            # useMetalPrice, useMetalDetails, useRefreshPrices
├── store/            # Zustand (theme, offline)
├── navigation/       # Native stack navigator
├── screens/          # HomeScreen, MetalDetailsScreen
├── components/       # MetalCard, SkeletonLoader, PriceChart, etc.
├── constants/        # Metals, theme, query keys, API config
├── utils/            # Error classification, formatters, dates
└── types/            # TypeScript interfaces
```

---

## Architecture Highlights

### Independent queries per metal

Each `MetalCard` calls `useMetalPrice(metal)` with its own `queryKey`:

```ts
queryKeys.metalPrice('gold')  // separate from silver, etc.
```

### Query defaults

- `refetchInterval`: 15m (live) / 30s (mock)
- `retry`: 2
- `refetchOnReconnect`: true

### Error handling

`src/utils/errorUtils.ts` classifies:
- Network / offline
- Timeout
- Empty response
- Invalid data
- API failures

### Live API (default)

Prices come from **Minted Metal** — open, CORS-enabled LBMA benchmarks:

```
GET https://mintedmetal.com/api/prices.json
```

- No API key required (CC BY 4.0 — attribution shown in app)
- Updates twice daily on weekdays
- App polls every **15 minutes** (per provider guidance)
- One HTTP request fetches all 4 metals (cached + deduped in `metalPriceService`)

### Mock mode (offline dev)

Set `useMockApi: true` in `src/constants/api.ts` for simulated prices with 30s refresh.

### Optional paid API

For intraday OHLC history, wire [metals-api.com](https://metals-api.com/) in `src/api/client.ts` using `METALS_API_KEY`.

---

## Navigation

```
HomeScreen → MetalDetailsScreen
```

```ts
navigation.navigate('MetalDetails', { metal: 'gold' });
```

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Metro cache issues | `npm start -- --reset-cache` |
| iOS build fails | `cd ios && pod deintegrate && pod install` |
| Reanimated worklet error | Ensure babel plugin is **last** in `babel.config.js` |
| Android SDK not found | Set `ANDROID_HOME` in shell profile |
| Gesture handler crash | Confirm `import 'react-native-gesture-handler'` is first in `index.js` |

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Metro bundler |
| `npm run android` | Run on Android |
| `npm run ios` | Run on iOS |
| `npm run lint` | ESLint |
| `npm test` | Jest |

---

## License

Private — Simplify Money assignment project.
