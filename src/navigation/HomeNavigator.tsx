import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/home/HomeScreen";
import RestaurantDetailScreen from "../screens/restaurant/RestaurantDetailScreen";
import CartScreen from "../screens/cart/CartScreen";
import type { HomeStackParamList } from "../types/navigation.types";

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: "#2563eb",
        },
        headerTintColor: "#ffffff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
        headerBackTitle: "Back",
      }}
    >
      <Stack.Screen
        name="HomeFeed"
        component={HomeScreen}
        options={{
          title: "Discover Restaurants",
        }}
      />

      <Stack.Screen
        name="RestaurantDetail"
        component={RestaurantDetailScreen}
        options={{
          title: "Restaurant Details",
        }}
      />

      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: "My Cart",
        }}
      />
    </Stack.Navigator>
  );
}