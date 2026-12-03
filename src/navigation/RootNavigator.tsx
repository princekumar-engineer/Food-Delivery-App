import { NavigationContainer , type LinkingOptions} from "@react-navigation/native";
import * as Linking from "expo-linking";

import { useAuth } from "../context/AuthContext";

import AuthNavigator from "./AuthNavigator";
import MainNavigator from "./MainNavigator";

import OnboardingScreen from "../screens/onboarding/OnboardingScreen";
import SplashScreen from "../screens/common/SplashScreen";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../types/navigation.types";

const Stack = createNativeStackNavigator<RootStackParamList>();

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [
    Linking.createURL("/", { scheme: "foodapp" }),
    "foodapp://",
  ],
  config: {
    screens: {
      Auth: {
        screens: {
          Login: "login",
        },
      },
      Onboarding: "onboarding",
      Main: {
        screens: {
          Home: {
            screens: {
              HomeFeed: "",
              RestaurantDetail: "restaurant/:restaurantId",
              Cart: "cart",
            },
          },
          Search: "search",
          Orders: "orders",
          Profile: {
            screens: {
              ProfileHome: "profile",
              MyOrders: "my-orders",
              Settings: "settings",
              Help: "help",
            },
          },
        },
      },
    },
  },
};
export default function RootNavigator() {
  const { state } = useAuth();

  if (state.isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!state.isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : !state.hasCompletedOnboarding ? (
          <Stack.Screen
            name="Onboarding"
            component={OnboardingScreen}
          />
        ) : (
          <Stack.Screen name="Main" component={MainNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}