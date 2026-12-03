
export type AuthState = {
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  isLoading: boolean;
};

export type AuthAction =
  | {
      type: "RESTORE_STATE";
      payload: {
        isAuthenticated: boolean;
        hasCompletedOnboarding: boolean;
      };
    }
  | { type: "LOGIN" }
  | { type: "LOGOUT" }
  | { type: "COMPLETE_ONBOARDING" };
