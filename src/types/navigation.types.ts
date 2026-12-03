import type { NavigatorScreenParams } from "@react-navigation/native";

export type HomeStackParamList = {
  HomeFeed: undefined;

  RestaurantDetail: {
    restaurantId: string;
    restaurantName?: string;
    price?: number;
  };

  Cart: undefined;
};

// Screens inside the Profile Drawer
export type ProfileDrawerParamList = {
  ProfileHome: undefined;
  MyOrders: undefined;
  Settings: undefined;
  Help: undefined;
};

// Screens inside the Bottom Tab Navigator
export type TabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList>;
  Search: undefined;
  Orders: undefined;
  Profile: NavigatorScreenParams<ProfileDrawerParamList>;
};

export type AuthStackParamList = {
  Login: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Onboarding: undefined;
  Main: NavigatorScreenParams<TabParamList>;
};