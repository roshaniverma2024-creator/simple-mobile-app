# Simple Mobile App

A React Native mobile application (iOS + Android) featuring posts listing, search, and detailed views with comments. Built with TypeScript, Redux for state management, and local data persistence.

## 📱 App Functionality

### Screens

1. **Home Screen** - Posts List
   - Displays posts fetched from [JSONPlaceholder API](https://jsonplaceholder.typicode.com)
   - Infinite scrolling with pagination (10 posts per page)
   - Pull-to-refresh functionality
   - Tap a post to view detailed information
   - Search button in header to navigate to search
   - Data persists locally after app restart

2. **Details Screen** - Post & Comments
   - Shows full post content
   - Displays all comments for the selected post
   - Comments loaded asynchronously from API
   - Comment count displayed in header

3. **Search Screen** - Search Posts
   - Real-time search across post titles and content
   - Filters all posts based on query
   - Displays search results in the same list format
   - Clear search to reset results

### Features

✅ **API Integration**
- Fetches posts from JSONPlaceholder (100 posts available)
- Fetches comments per post
- Handles network timeouts and errors gracefully

✅ **Pagination & Infinite Scrolling**
- Loads 10 posts per page
- Automatically loads more when scrolling to the bottom
- Tracks pagination state in Redux

✅ **Search Functionality**
- Client-side search filtering
- Searches both title and body content
- Real-time results as user types

✅ **State Management**
- Redux with Redux Toolkit (@reduxjs/toolkit)
- Modular slices for posts and app lifecycle
- TypeScript support with proper typing
- Async thunks for API calls

✅ **Local Data Persistence**
- AsyncStorage integration
- Persists posts, current page, and pagination state
- Automatically restores data on app restart
- Smart persistence on every fetch success

✅ **App Lifecycle Handling**
- Tracks app state (active, background, inactive)
- Handles app background/foreground transitions
- Proper cleanup on component unmount
- Network status detection ready

✅ **Error Handling**
- Network timeout protection (10s)
- HTTP error handling
- User-friendly error messages
- Retry functionality

✅ **Performance Optimizations**
- Efficient list rendering with FlatList
- Memoized callbacks with useCallback
- Proper key extraction for list items
- Async/await with proper error handling
- Redux selectors optimize re-renders

✅ **No Third-Party UI Libraries**
- Uses only React Native core components
- Custom styling with StyleSheet
- Native look and feel on both platforms

## 🚀 How to Run

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Java Development Kit (JDK) for Android
- Xcode (macOS only) for iOS
- Android SDK and emulator OR physical device connected
- iOS simulator OR physical device

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd simple-mobile-app

# Install dependencies
npm install
# or
yarn install

# Install native dependencies
cd ios && pod install && cd ..
```

### Running on Android

```bash
# Start the Metro bundler
npm start

# In another terminal, run on Android
npm run android

# Or if you have an emulator/device connected
react-native run-android
```

### Running on iOS

```bash
# Start the Metro bundler
npm start

# In another terminal, run on iOS
npm run ios

# Or specify a device
react-native run-ios --device="iPhone 15"
```

### Development Commands

```bash
# Type check
npm run type-check

# Lint code
npm run lint

# Run tests
npm test

# Clear cache and reinstall
rm -rf node_modules ios/Pods && npm install && cd ios && pod install
```

## 🏗️ Project Structure

```
simple-mobile-app/
├── src/
│   ├── App.tsx                 # Main app component & navigation
│   ├── screens/
│   │   ├── HomeScreen.tsx      # Posts list with pagination
│   │   ├── DetailsScreen.tsx   # Post details & comments
│   │   └── SearchScreen.tsx    # Search functionality
│   ├── redux/
│   │   ├── store.ts            # Redux store configuration
│   │   ├── hooks.ts            # Typed Redux hooks
│   │   └── slices/
│   │       ├── postsSlice.ts   # Posts state & thunks
│   │       └── appSlice.ts     # App lifecycle state
│   ├── services/
│   │   ├── api.ts              # API integration (fetch)
│   │   └── storage.ts          # AsyncStorage persistence
│   └── types/
│       └── index.ts            # TypeScript interfaces
├── index.js                    # App entry point
├── app.json                    # React Native config
├── tsconfig.json               # TypeScript config
├── babel.config.js             # Babel configuration
├── metro.config.js             # Metro bundler config
└── package.json                # Dependencies
```

## 🔑 Key Technical Decisions

### 1. **Redux Toolkit for State Management**
- **Why**: Simplifies Redux boilerplate, includes thunks, immer for immutability
- **Benefit**: Type-safe, efficient, and maintains single source of truth
- **Usage**: Separate slices for posts and app lifecycle concerns

### 2. **Async Thunks for API Calls**
- **Why**: Built-in Redux Toolkit feature, handles pending/fulfilled/rejected states
- **Benefit**: Automatic loading states, error handling, no extra middleware needed
- **Implementation**: Typed thunks for posts fetching, search, and comments

### 3. **React Navigation (Native Stack)**
- **Why**: Standard for React Native, native performance, supports deep linking
- **Benefit**: Native navigation animations, back gesture handling
- **Stack**: Home → Details, Modal-style Search

### 4. **AsyncStorage for Persistence**
- **Why**: Standard React Native async storage, works on both platforms
- **What's Persisted**: Posts list, current page number, pagination state
- **Restoration**: Automatic on app launch, before API fetch
- **Trade-off**: Client-side only, cleared on app uninstall

### 5. **Client-Side Search**
- **Why**: Better UX (instant results), no extra API calls
- **Trade-off**: Full dataset needed for search (current API has 100 posts)
- **Optimization**: Case-insensitive substring matching on title and body

### 6. **Pagination vs Infinite Scroll**
- **Implementation**: Hybrid approach with page-based pagination
- **UX**: FlatList automatically loads more on bottom scroll
- **Performance**: Load 10 items per page to balance speed and memory
- **Tracking**: currentPage and hasMore state for determining end of data

### 7. **No Third-Party UI Libraries**
- **Why**: Reduces dependencies, faster app startup, native components
- **Implementation**: Core React Native components (View, Text, TouchableOpacity, etc.)
- **Styling**: StyleSheet for performance optimization
- **Trade-off**: More custom styling work, but cleaner bundle

### 8. **TypeScript Throughout**
- **Why**: Type safety, better IDE support, catches errors at compile time
- **Benefits**: Props typing, state typing, API response typing
- **Path Aliases**: Cleaner imports (@redux, @screens, etc.)

### 9. **Functional Components & Hooks**
- **Why**: Modern React best practice, simpler logic, easier to test
- **Hooks Used**: useState, useEffect, useCallback, useSelector, useDispatch
- **Benefit**: Reusable logic, clear dependencies

### 10. **App Lifecycle Management**
- **Why**: Proper cleanup prevents memory leaks, restores state intelligently
- **Implementation**: AppState listener, dispatch on background/foreground
- **Uses**: Could persist data when app goes to background

## ⚡ Performance Optimizations

### List Performance
```typescript
// FlatList optimizations
- keyExtractor: Unique keys for React diffing
- onEndReachedThreshold: Smart pagination trigger
- removeClippedSubviews: On Android for large lists
- maxToRenderPerBatch: Control rendering batches
```

### Redux Performance
```typescript
// Selector memoization
const {items, loading} = useAppSelector(state => state.posts);
// Only subscribes to specific slices, not entire state
```

### API Performance
```typescript
// Timeout protection
Promise.race([fetch(), timeout(10000)])
// Pagination reduces data per request
// Search is client-side (instant)
```

### Memory Management
```typescript
// Cleanup on unmount
useEffect(() => {
  return () => {
    // Cleanup subscriptions
  };
}, []);

// Proper event listener removal
const subscription = AppState.addEventListener(...);
return () => subscription.remove();
```

## 🐛 Error Handling

### Network Errors
- HTTP error detection
- Timeout handling (10s)
- User-friendly error messages
- Retry functionality

### State Errors
- Null checks for navigation params
- Fallback UI for missing data
- Redux error tracking

### Storage Errors
- Try-catch in AsyncStorage calls
- Silent failures with console warnings
- Graceful degradation

## 📈 Improvements With More Time

### Short-term (1-2 days)
1. **Offline Support**
   - Cache API responses with timestamps
   - Show "offline" indicator
   - Queue writes for later sync

2. **Advanced Search**
   - Filter by user ID
   - Sort by date, popularity
   - Advanced query syntax

3. **User Comments**
   - Add ability to write comments
   - Post validation
   - Optimistic UI updates

4. **Testing**
   - Unit tests with Jest
   - Redux state testing
   - Component snapshot tests
   - Integration tests

5. **Animations**
   - Smooth transitions between screens
   - Loading skeleton screens
   - Pull-to-refresh animation

### Medium-term (1-2 weeks)
1. **Authentication**
   - User login/signup
   - Protected routes
   - JWT token handling

2. **Real Database**
   - Replace JSONPlaceholder with real backend
   - User-specific data
   - Real comments system

3. **Push Notifications**
   - New post alerts
   - Comment notifications
   - Firebase Cloud Messaging

4. **Image Support**
   - Post thumbnails
   - Comment avatars
   - Image caching

5. **Analytics**
   - Track user behavior
   - Crash reporting
   - Performance monitoring

### Long-term (2+ weeks)
1. **Tablet Support**
   - Responsive layouts
   - Split-view navigation
   - Landscape orientation

2. **Web Version**
   - React Native Web
   - Shared navigation & state
   - Desktop-optimized UI

3. **Localization (i18n)**
   - Multi-language support
   - RTL language support
   - Region-specific formatting

4. **Advanced Caching**
   - Service Workers (web)
   - Intelligent cache invalidation
   - Delta sync (only changed data)

5. **CI/CD Pipeline**
   - Automated testing on commits
   - Beta/TestFlight builds
   - Automated Play Store releases

## 🔐 Security Considerations

- ✅ HTTPS-only API calls
- ✅ No sensitive data in AsyncStorage without encryption
- ✅ Network timeout to prevent hanging requests
- ✅ Input validation in search
- ⚠️ TODO: Implement certificate pinning for production
- ⚠️ TODO: Encrypt sensitive AsyncStorage data

## 📝 Code Quality

- **ESLint**: Enforces consistent code style
- **Prettier**: Auto-formats code
- **TypeScript**: Catches type errors at compile time
- **Path Aliases**: Cleaner, more maintainable imports
- **Comments**: Key functions documented

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for learning and development.

## 📞 Support

For issues or questions, please open a GitHub issue or contact the maintainers.

---

**Built with ❤️ using React Native**
