import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import type { AuthState, AuthAction } from "../types/auth.types";

const AUTH_STORAGE_KEY = "@food_delivery/auth";

const initialState: AuthState = {
  isAuthenticated: false,
  hasCompletedOnboarding: false,
  isLoading: true,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "RESTORE_STATE":
      return {
        ...state,
        ...action.payload,
        isLoading: false,
      };

    case "LOGIN":
      return {
        ...state,
        isAuthenticated: true,
      };

    case "LOGOUT":
      return {
        ...state,
        isAuthenticated: false,
      };

    case "COMPLETE_ONBOARDING":
      return {
        ...state,
        hasCompletedOnboarding: true,
      };

    default:
      return state;
  }
}

type AuthContextType = {
  state: AuthState;
  dispatch: React.Dispatch<AuthAction>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Restore saved authentication state on app launch.
  useEffect(() => {
    async function restoreAuthState() {
      try {
        const savedState = await AsyncStorage.getItem(AUTH_STORAGE_KEY);

        if (savedState) {
          const parsedState = JSON.parse(savedState);

          dispatch({
            type: "RESTORE_STATE",
            payload: {
              isAuthenticated: parsedState.isAuthenticated === true,
              hasCompletedOnboarding:
                parsedState.hasCompletedOnboarding === true,
            },
          });
        } else {
          dispatch({
            type: "RESTORE_STATE",
            payload: {
              isAuthenticated: false,
              hasCompletedOnboarding: false,
            },
          });
        }
      } catch (error) {
        console.error("Failed to restore auth state:", error);

        dispatch({
          type: "RESTORE_STATE",
          payload: {
            isAuthenticated: false,
            hasCompletedOnboarding: false,
          },
        });
      }
    }

    restoreAuthState();
  }, []);

  // Persist changes after restoration.
  useEffect(() => {
    if (state.isLoading) return;

    async function saveAuthState() {
      try {
        await AsyncStorage.setItem(
          AUTH_STORAGE_KEY,
          JSON.stringify({
            isAuthenticated: state.isAuthenticated,
            hasCompletedOnboarding: state.hasCompletedOnboarding,
          })
        );
      } catch (error) {
        console.error("Failed to save auth state:", error);
      }
    }

    saveAuthState();
  }, [state.isAuthenticated, state.hasCompletedOnboarding, state.isLoading]);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
