import React, {useEffect} from 'react';
import {AppState, AppStateStatus} from 'react-native';
import {Provider} from 'react-redux';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {store} from '@redux/store';
import HomeScreen from '@screens/HomeScreen';
import DetailsScreen from '@screens/DetailsScreen';
import SearchScreen from '@screens/SearchScreen';
import {useAppDispatch, useAppSelector} from '@redux/hooks';
import {initializeApp, handleAppStateChange} from '@redux/slices/appSlice';
import {NavigationProps} from '@src/types';

const Stack = createNativeStackNavigator<NavigationProps>();

function RootNavigator() {
  const dispatch = useAppDispatch();
  const appState = useAppSelector(state => state.app.appState);

  useEffect(() => {
    // Initialize app on mount
    dispatch(initializeApp());

    // Handle app lifecycle
    const subscription = AppState.addEventListener(
      'change',
      (state: AppStateStatus) => {
        if (state !== 'unknown' && state !== 'extension') {
          dispatch(handleAppStateChange(state));
        }
      },
    );

    return () => {
      subscription.remove();
    };
  }, [dispatch]);

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTintColor: '#007AFF',
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 18,
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Posts',
          headerRight: () => null,
        }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{
          title: 'Post Details',
        }}
      />
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{
          title: 'Search Posts',
        }}
      />
    </Stack.Navigator>
  );
}

function App(): React.JSX.Element {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </Provider>
  );
}

export default App;
