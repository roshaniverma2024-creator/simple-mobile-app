# Simple Mobile App

A React Native CLI app built with TypeScript, Redux Toolkit, React Navigation, AsyncStorage, and core React Native UI components.

## App Functionality

- Shows a paginated list of posts loaded from the public DummyJSON API.
- Supports infinite scrolling and pull-to-refresh on the home screen.
- Includes a search screen that searches posts from the API.
- Includes a details screen with the selected post and its comments.
- Persists fetched posts locally with AsyncStorage so content is restored after app restart.
- Tracks app lifecycle changes with React Native `AppState`.

## Screens

1. `Home`: post list, pagination, refresh, navigation to details and search.
2. `Details`: selected post content and comments.
3. `Search`: API-backed post search.

## Tech Stack

- React Native CLI, no Expo
- TypeScript
- Functional components with React Hooks
- Redux Toolkit for state management
- AsyncStorage for local persistence
- React Navigation native stack
- Core React Native components only for UI

## How To Run

Install dependencies:

```bash
npm install
```

Start Metro:

```bash
npm start
```

Run on Android:

```bash
npm run android
```

For a physical Android device, enable USB debugging and run:

```bash
adb reverse tcp:8081 tcp:8081
```

Run on iOS, macOS only:

```bash
cd ios
pod install
cd ..
npm run ios
```

## Useful Commands

```bash
npm run type-check
npm run lint
npm test
```

## Key Technical Decisions

- Redux Toolkit separates posts state and app lifecycle state while keeping async API flows predictable.
- `FlatList` is used for list performance, with pagination to avoid loading all data at once.
- AsyncStorage persists posts and pagination metadata so users can reopen the app without immediately losing content.
- Path aliases keep imports readable across screens, Redux slices, services, and types.
- No third-party UI component library is used; screens are built with React Native primitives.

## Improvements With More Time

- Add unit tests for Redux slices and API services.
- Add better offline mode with cache timestamps and offline indicators.
- Add loading skeletons and empty states with more polished UI.
- Add stricter error recovery for failed pagination requests.
- Validate iOS build on macOS and add CI checks for Android and TypeScript.
