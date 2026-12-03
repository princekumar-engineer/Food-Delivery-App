import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeNavigator from "./HomeNavigator";
import SearchScreen from "../screens/search/SearchScreen";
import OrdersScreen from "../screens/orders/OrdersScreen";
// import ProfileScreen from "../screens/profile/ProfileScreen";
import DrawerNavigator from "./DrawerNavigator";
import type { TabParamList } from "../types/navigation.types";

import { useCart } from "../context/CartContext";

const Tab = createBottomTabNavigator<TabParamList>();

export default function TabNavigator() {
  const { cartCount } = useCart();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: "#2563eb",
        tabBarInactiveTintColor: "#64748b",

        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          switch (route.name) {
            case "Home":
              iconName = "home-outline";
              break;
            case "Search":
              iconName = "search-outline";
              break;
            case "Orders":
              iconName = "receipt-outline";
              break;
            default:
              iconName = "person-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeNavigator}
        options={({ route }) => {
          const routeName = getFocusedRouteNameFromRoute(route) ?? "HomeFeed";

          return {
            tabBarStyle: {
              display:
                routeName === "RestaurantDetail" || routeName === "Cart"
                  ? "none"
                  : "flex",
            },
          };
        }}
      />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
        }}
      />
      <Tab.Screen name="Profile" component={DrawerNavigator} />
    </Tab.Navigator>
  );
}
