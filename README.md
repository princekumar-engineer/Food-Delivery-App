# Food Delivery App — React Native Navigation

A food delivery application built with **React Native, Expo, and TypeScript** as part of the Mobile Development Cohort 2026 assignment.

The primary focus of this project is implementing and understanding React Navigation patterns, including nested navigators, authentication-based navigation, route parameters, drawer navigation, deep linking, and persistent application state.

---

## 1. Project Overview

The application demonstrates a food delivery experience with multiple navigation patterns:

- Authentication flow with mock login.
- Onboarding screen for first-time users.
- Bottom tab navigation.
- Nested Stack Navigator inside the Home tab.
- Restaurant details with navigation parameters.
- Cart management with global state.
- Dynamic cart badge on the Orders tab.
- Drawer navigation inside the Profile tab.
- Conditional navigation based on authentication state.
- Persistent authentication and onboarding state.
- Deep-link configuration for restaurant details.
- Type-safe navigation using TypeScript.

## 2. Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development environment |
| TypeScript | Static typing |
| React Navigation | Application navigation |
| Native Stack Navigator | Stack-based navigation |
| Bottom Tab Navigator | Main application tabs |
| Drawer Navigator | Profile menu navigation |
| React Context API | Global state management |
| useReducer | Predictable state updates |
| AsyncStorage | Persisting mock authentication state |
| Expo Vector Icons | Navigation icons |
| Expo Linking | Deep-link configuration |
| Bun | Package management and scripts |

## 3. Getting Started

### Prerequisites

Make sure the following tools are installed:

- Node.js
- Bun
- Git
- Visual Studio Code
- Expo Go on an Android or iOS device

### Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>

cd FoodDeliveryApp
```

### Install dependencies

```bash
bun install
```

### Start the Expo development server

```bash
bunx expo start
```

Scan the QR code using Expo Go to run the application.

### TypeScript validation

Run the following command to check for TypeScript errors:

```bash
bunx tsc --noEmit
```

## 4. Application Navigation Architecture

The application uses a nested navigation architecture.

```text
NavigationContainer
│
└── RootNavigator
    │
    └── RootStack
        │
        ├── Auth
        │   │
        │   └── AuthNavigator
        │       │
        │       └── Login
        │
        ├── Onboarding
        │
        └── Main
            │
            └── TabNavigator
                │
                ├── Home
                │   │
                │   └── HomeNavigator
                │       │
                │       ├── HomeFeed
                │       ├── RestaurantDetail
                │       └── Cart
                │
                ├── Search
                │
                ├── Orders
                │
                └── Profile
                    │
                    └── DrawerNavigator
                        │
                        ├── ProfileHome
                        ├── MyOrders
                        ├── Settings
                        └── Help
```

### Why nested navigators?

**Root Stack Navigator**

Controls the main application flow based on authentication and onboarding status.

**Home Stack Navigator**

Handles navigation between the restaurant listing, restaurant details, and cart screens.

**Bottom Tab Navigator**

Provides access to the four primary application sections: Home, Search, Orders, and Profile.

**Profile Drawer Navigator**

Provides additional navigation options inside the Profile tab without affecting the other tabs.

This structure keeps navigation responsibilities separated and makes the application easier to maintain.

## 5. Implementation Milestones

### Milestone 1 — Project Setup

- Created an Expo project using the Blank TypeScript template.
- Configured the development environment.
- Installed React Navigation and its required dependencies.
- Configured the application to use Bun for package management.
- Created a layer-based source folder structure.

### Milestone 2 — Navigation Foundation

- Implemented `NavigationContainer`.
- Created the Root Navigator.
- Implemented Native Stack, Bottom Tab, and Drawer navigators.
- Configured custom stack headers.
- Added header titles, back labels, and header colors.

### Milestone 3 — Home Stack Navigation

Implemented the following screens:

- HomeFeed
- RestaurantDetail
- Cart

The Home screen displays a restaurant card.

Selecting the restaurant navigates to the Restaurant Detail screen and passes the restaurant information through route parameters.

Example:

```tsx
navigation.navigate("RestaurantDetail", {
  restaurantId: "123",
  restaurantName: "Burger House",
  price: 249,
});
```

The Restaurant Detail screen receives the information using:

```tsx
const { restaurantId, restaurantName, price } = route.params;
```

This demonstrates passing data between screens using React Navigation parameters.

### Milestone 4 — Bottom Tab Navigation

Implemented four primary tabs:

- Home
- Search
- Orders
- Profile

Added vector icons using Expo Vector Icons.

The Orders tab displays a dynamic badge based on the total quantity of products in the cart.

```tsx
tabBarBadge: cartCount > 0 ? cartCount : undefined
```

The badge updates automatically when the cart state changes.

### Milestone 5 — Nested Drawer Navigation

Implemented a Drawer Navigator inside the Profile tab.

Drawer destinations:

- Profile
- My Orders
- Settings
- Help
- Logout

Created custom drawer content containing:

- User avatar
- User name
- Email address
- Drawer navigation items
- Logout action

The Profile screen provides a button to open the drawer programmatically.

```tsx
navigation.openDrawer();
```

Logout updates the authentication state and returns the user to the Login screen.

### Milestone 6 — Cart State Management

Implemented global cart state using:

- React Context API
- useReducer

The cart supports multiple restaurants.

Each cart item contains:

```tsx
type CartItem = {
  id: string;
  restaurantId: string;
  restaurantName: string;
  name: string;
  price: number;
  quantity: number;
};
```

Implemented cart actions:

| Action | Description |
|---|---|
| ADD_ITEM | Adds an item or increases its quantity |
| UPDATE_QUANTITY | Updates the quantity of an item |
| REMOVE_ITEM | Removes an item from the cart |
| CLEAR_CART | Clears all cart items |

Additional derived values:

- `cartCount`: Total quantity of all cart items.
- `cartTotal`: Total price of all cart items.

The cart badge subscribes to the Cart Context, so changes are reflected automatically across the application.

### Milestone 7 — Authentication and Persistence

Implemented mock authentication using React Context, useReducer, and AsyncStorage.

For this assignment, any non-empty email and password are accepted.

The authentication state contains:

```tsx
type AuthState = {
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  isLoading: boolean;
};
```

Authentication and onboarding completion are maintained as separate states.

This allows the application to distinguish between:

1. A user who has not logged in.
2. A user who has logged in but has not completed onboarding.
3. A user who has completed onboarding and can access the main application.

The authentication state is restored from AsyncStorage when the application starts.

A loading screen is displayed while the stored state is being restored. This prevents the application from briefly rendering the wrong navigation flow.

**Authentication flow:**

```text
Application Launch
       |
       v
Restore State from AsyncStorage
       |
       v
Is Loading Complete?
       |
       v
Is Authenticated?
       |
       ├── No
       │    |
       │    v
       │   Login
       │
       └── Yes
            |
            v
      Has Completed Onboarding?
            |
            ├── No
            │    |
            │    v
            │   Onboarding
            │
            └── Yes
                 |
                 v
              Main App
```

### Milestone 8 — Navigation Methods

Implemented and explored the four important React Navigation methods.

**navigate()**

Navigates to another screen.

```tsx
navigation.navigate("RestaurantDetail", {
  restaurantId: "123",
  restaurantName: "Burger House",
  price: 249,
});
```

**goBack()**

Returns to the previous screen.

```tsx
navigation.goBack();
```

**replace()**

Replaces the current screen with another screen.

```tsx
navigation.replace("Cart");
```

**reset()**

Resets the current navigation state.

```tsx
navigation.reset({
  index: 0,
  routes: [{ name: "HomeFeed" }],
});
```

These methods demonstrate different ways of controlling navigation history and screen transitions.

### Milestone 9 — Type-Safe Navigation

Replaced untyped navigation declarations with TypeScript parameter lists.

Created navigation types for:

- `AuthStackParamList`
- `RootStackParamList`
- `HomeStackParamList`
- `ProfileDrawerParamList`
- `TabParamList`

Used `NavigatorScreenParams` to represent nested navigators.

Example:

```tsx
export type HomeStackParamList = {
  HomeFeed: undefined;

  RestaurantDetail: {
    restaurantId: string;
    restaurantName?: string;
    price?: number;
  };

  Cart: undefined;
};
```

Here, `restaurantId` is required, while `restaurantName` and `price` are optional.

This also supports opening the restaurant screen through a deep link where only the restaurant ID is provided.

TypeScript validation:

```bash
bunx tsc --noEmit
```

### Milestone 10 — Deep Linking

Configured Expo Linking and React Navigation linking configuration.

The application scheme is:

```json
{
  "expo": {
    "scheme": "foodapp"
  }
}
```

Configured restaurant deep linking:

```text
foodapp://restaurant/123
```

Expected navigation:

```text
Deep Link
   |
   v
RootNavigator
   |
   v
Main
   |
   v
Home Tab
   |
   v
HomeNavigator
   |
   v
RestaurantDetail
   |
   v
restaurantId = "123"
```

The linking configuration maps nested paths to the corresponding navigator routes.

**Testing status:** The URL structure and linking configuration have been implemented. The exact custom `foodapp://` scheme still requires runtime verification in a development build because the project is currently being tested through Expo Go.

## 6. Project Structure

```text
FoodDeliveryApp/
│
├── assets/
│   ├── images/
│   └── fonts/
│
├── src/
│   │
│   ├── screens/
│   │   ├── auth/
│   │   │   └── LoginScreen.tsx
│   │   │
│   │   ├── onboarding/
│   │   │   └── OnboardingScreen.tsx
│   │   │
│   │   ├── home/
│   │   │   └── HomeScreen.tsx
│   │   │
│   │   ├── restaurant/
│   │   │   └── RestaurantDetailScreen.tsx
│   │   │
│   │   ├── cart/
│   │   │   └── CartScreen.tsx
│   │   │
│   │   ├── search/
│   │   │   └── SearchScreen.tsx
│   │   │
│   │   ├── orders/
│   │   │   └── OrdersScreen.tsx
│   │   │
│   │   ├── profile/
│   │   │   └── ProfileScreen.tsx
│   │   │
│   │   ├── settings/
│   │   │   └── SettingsScreen.tsx
│   │   │
│   │   ├── help/
│   │   │   └── HelpScreen.tsx
│   │   │
│   │   └── common/
│   │       └── SplashScreen.tsx
│   │
│   ├── navigation/
│   │   ├── RootNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   ├── MainNavigator.tsx
│   │   ├── HomeNavigator.tsx
│   │   ├── TabNavigator.tsx
│   │   ├── DrawerNavigator.tsx
│   │   └── CustomDrawerContent.tsx
│   │
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   └── CartContext.tsx
│   │
│   ├── types/
│   │   ├── auth.types.ts
│   │   ├── cart.types.ts
│   │   └── navigation.types.ts
│   │
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── constants/
│   └── utils/
│
├── assets/
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
└── bun.lock
```

## 7. Screen Transitions and Tab Bar Behaviour

The Home tab contains a nested Stack Navigator.

The bottom tab bar is hidden when the user navigates to:

- RestaurantDetail
- Cart

This provides a more focused experience for screens that belong to the restaurant and cart flow.

The tab bar is visible again when the user returns to HomeFeed.

The implementation uses `getFocusedRouteNameFromRoute` to identify the active nested screen and conditionally configure the tab bar.

## 8. Testing and Verification

The following application flows have been tested successfully.

| Test case | Expected behaviour | Status |
|---|---|---|
| Initial application launch | Login screen appears | Passed |
| Mock login | Accepts non-empty email and password | Passed |
| Login before onboarding | Opens Onboarding | Passed |
| Complete onboarding | Opens Main application | Passed |
| Reload application | Restores authentication state | Passed |
| Persistent onboarding | Skips completed onboarding | Passed |
| Logout | Returns to Login | Passed |
| Home to Restaurant | Opens RestaurantDetail | Passed |
| Route parameters | Restaurant information is passed | Passed |
| Cart navigation | Opens Cart screen | Passed |
| Bottom tab navigation | All four tabs work | Passed |
| Drawer navigation | All drawer destinations work | Passed |
| Cart badge | Displays total item quantity | Implemented |
| Conditional tab bar | Hidden on RestaurantDetail and Cart | Implemented |
| TypeScript validation | No TypeScript errors | Passed |
| Custom deep link | `foodapp://restaurant/123` | Runtime test pending |

## 9. Design and Implementation Decisions

### Why React Context and useReducer?

The cart and authentication state are shared across multiple screens.

Context provides a way to access global state without passing props through every component.

useReducer keeps state transitions organized through explicit actions.

### Why AsyncStorage?

The assignment requires mock authentication state to persist after application reloads.

AsyncStorage provides persistent local key-value storage for this demonstration.

It should not be treated as secure storage for production authentication tokens.

### Why nested navigators?

Each navigator has a separate responsibility:

- Root Stack manages application-level flows.
- Home Stack manages restaurant-related screens.
- Bottom Tabs manage primary sections.
- Profile Drawer manages profile-related destinations.

This separation makes the navigation architecture easier to extend.

### Why TypeScript parameter lists?

TypeScript helps catch incorrect route names and missing or invalid route parameters during development rather than waiting for runtime errors.

## 10. Known Limitations and Future Improvements

This project focuses on navigation patterns rather than a complete production food delivery backend.

Possible future improvements:

- Integrate real authentication.
- Add restaurant listing and menu APIs.
- Fetch restaurant details using restaurant IDs.
- Add order placement and order history.
- Add payment gateway integration.
- Improve UI design and loading states.
- Add form validation and error handling.
- Add automated tests.
- Test the custom deep link using an Expo development build.

## 11. Submission

**GitHub Repository**

<YOUR_PUBLIC_GITHUB_REPOSITORY_URL>

**Demo Video**

<YOUR_TWO_MINUTE_DEMO_VIDEO_URL>

**TLDraw Navigation Diagram**

<YOUR_TLDRAW_DIAGRAM_URL>

### Suggested Demo Video Flow

1. Launch the application and demonstrate Login.
2. Log in and complete onboarding.
3. Navigate through Home, Search, Orders, and Profile.
4. Open a restaurant and demonstrate route parameters.
5. Add an item to the cart and demonstrate the Orders badge.
6. Open the Profile drawer and demonstrate its destinations.
7. Demonstrate logout and authentication persistence.
8. Show the deep-link configuration and, when available, test the custom URL.

---

## 12. Key Learnings

Through this project, I explored and implemented:

- React Navigation fundamentals.
- Stack, Tab, and Drawer navigation.
- Nested navigation architecture.
- Passing parameters between screens.
- Programmatic navigation methods.
- Conditional authentication flows.
- Persistent application state.
- React Context API and useReducer.
- Type-safe navigation with TypeScript.
- Deep-link configuration.
- Navigation state restoration and screen transitions.

The main objective was not just to build screens, but to understand how navigation works in a structured React Native application.