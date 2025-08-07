import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { UserProfile, DietPlan } from './src/types/diet';
import { DietAIService } from './src/services/dietAI';
import HomeScreen from './src/screens/HomeScreen';
import UserProfileForm from './src/components/UserProfileForm';
import DietPlanDisplay from './src/components/DietPlanDisplay';
import LoadingScreen from './src/components/LoadingScreen';
import BMICalculator from './src/components/BMICalculator';
import BreatheChallenge from './src/components/BreatheChallenge';
import MedicineReminderScreen from './src/screens/MedicineReminderScreen';
import WaterReminderScreen from './src/screens/WaterReminderScreen';

export type RootStackParamList = {
  Home: undefined;
  ProfileForm: undefined;
  Loading: { profile: UserProfile };
  DietPlan: { dietPlan: DietPlan };
  BMICalculator: undefined;
  BreatheChallenge: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const App = () => {
  const [dietPlan, setDietPlan] = useState<DietPlan | null>(null);

  const handleProfileSubmit = async (profile: UserProfile) => {
    try {
      const plan = await DietAIService.generateDietPlan(profile);
      setDietPlan(plan);
      return plan;
    } catch (error) {
      console.error('Error generating diet plan:', error);
      throw error;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'AI Diet Planner' }}
          />
          <Stack.Screen
            name="ProfileForm"
            options={{ title: 'Create Profile' }}
          >
            {() => <UserProfileForm onSubmit={handleProfileSubmit} />}
          </Stack.Screen>
          <Stack.Screen
            name="Loading"
            component={LoadingScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="DietPlan"
            component={DietPlanDisplay}
            options={{ title: 'Your Diet Plan' }}
          />
          <Stack.Screen
            name="BMICalculator"
            component={BMICalculator}
            options={{ title: 'BMI Calculator' }}
          />
          <Stack.Screen
            name="BreatheChallenge"
            component={BreatheChallenge}
            options={{ title: 'Breathe Challenge' }}
          />
          <Stack.Screen
            name="WaterReminderScreen"
            component={WaterReminderScreen}
            options={{ title: 'WaterRemainder' }}
          />
          <Stack.Screen
            name="MedicineReminderScreen"
            component={MedicineReminderScreen}
            options={{ title: 'MedicineRemainder' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
