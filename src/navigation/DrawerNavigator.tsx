import { useAuth } from "../context/AuthContext";
import { Alert } from "react-native";

import { createDrawerNavigator, DrawerItem } from "@react-navigation/drawer";


import ProfileScreen from "../screens/profile/ProfileScreen";
import OrdersScreen from "../screens/orders/OrdersScreen";
import SettingsScreen from "../screens/settings/SettingsScreen";
import HelpScreen from "../screens/help/HelpScreen";

import CustomDrawerContent from "./CustomDrawerContent";

import type { ProfileDrawerParamList } from "../types/navigation.types";

const Drawer = createDrawerNavigator<ProfileDrawerParamList>();

export default function DrawerNavigator() {

  const { dispatch } = useAuth();

const handleLogout = () => {
  Alert.alert(
    "Logout",
    "Are you sure you want to logout?",
    [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => dispatch({ type: "LOGOUT" }),
      },
    ]
  );
};

  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawerContent {...props} />
      )}
      screenOptions={{
        headerStyle: {
          backgroundColor: "#2563eb",
        },
        headerTintColor: "#ffffff",
        drawerActiveTintColor: "#2563eb",
      }}
    >
      <Drawer.Screen
        name="ProfileHome"
        component={ProfileScreen}
        options={{ title: "Profile" }}
      />

      <Drawer.Screen
        name="MyOrders"
        component={OrdersScreen}
        options={{ title: "My Orders" }}
      />

      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
      />

      <Drawer.Screen
        name="Help"
        component={HelpScreen}
      />
      
    </Drawer.Navigator>
  );
}