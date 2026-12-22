'use client';

import * as React from 'react';

import User from '@/features/authentication/types/user';
import { authenticationApi } from '@/features/authentication/api/authenticationApi';
import { logger } from '@/lib/default-logger';
import { ApiResponse } from '@/lib/apiClient';

export interface UserContextValue {
  user: User | null;
  error: string | null;
  validation: string | null;
  isLoading: boolean;
  checkSession?: () => Promise<void>;
  signOut?: () => Promise<void>;
}

export const UserContext = React.createContext<UserContextValue | undefined>(undefined);

export interface UserProviderProps {
  children: React.ReactNode;
}

export function UserProvider({ children }: UserProviderProps): React.JSX.Element {
  const [state, setState] = React.useState<UserContextValue>({
    user: null,
    error: null,
    validation: null,
    isLoading: true,
  });

  const checkSession = React.useCallback(async (): Promise<void> => {
    try {
      const response: ApiResponse<User> = await authenticationApi.getCurrentUser();
      let data: User | null = null;

      if (response.ok) {
        data = response.data;
      }

      setState((prev) => ({ ...prev, user: data, error: null, isLoading: false }));
    } catch (error) {
      logger.error(error);
      setState((prev) => ({ ...prev, user: null, error: JSON.stringify(error), isLoading: false }));
    }
  }, []);


  const signOut = React.useCallback(async (): Promise<void> => {
    try {
      await authenticationApi.signOut();
      setState({ user: null, error: null, validation: null, isLoading: false });
    } catch (error) {
      logger.error(error);
    }
  }, []);

  React.useEffect(() => {
    checkSession().catch((error) => {
      logger.error(error);
      // noop
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- Expected
  }, []);

  return <UserContext.Provider value={{ ...state, checkSession, signOut }}>{children}</UserContext.Provider>;
}

export const UserConsumer = UserContext.Consumer;
