import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {LoginScreen, Onboarding, TarotIntroScreen} from '@/screens';
import {useAppSelector} from '@/hooks';

const Stack = createStackNavigator();

export const AuthStack = () => {
  const {isOnboardingCompleted, hasSeenTarotIntro} = useAppSelector(
    state => state.settings,
  );

  const initialRouteName = !hasSeenTarotIntro
    ? 'TarotIntroScreen'
    : isOnboardingCompleted
    ? 'Login'
    : 'OnboardingScreen';

  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={initialRouteName}>
      {!hasSeenTarotIntro && (
        <Stack.Screen
          options={{
            headerShown: false,
          }}
          name="TarotIntroScreen"
          component={TarotIntroScreen}
        />
      )}

      {!isOnboardingCompleted && (
        <Stack.Screen
          options={{
            headerShown: false,
          }}
          name="OnboardingScreen"
          component={Onboarding}
        />
      )}

      <Stack.Screen
        options={{
          headerShown: false,
        }}
        name="Login"
        component={LoginScreen}
      />
    </Stack.Navigator>
  );
};
