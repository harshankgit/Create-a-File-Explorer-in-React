import React, { createContext, useContext, useReducer } from 'react';

interface ErrorState {
  message: string | null;
  type: 'error' | 'warning' | 'info' | null;
}

interface ErrorContextType {
  error: ErrorState;
  showError: (message: string, type?: 'error' | 'warning' | 'info') => void;
  clearError: () => void;
}

const ErrorContext = createContext<ErrorContextType | undefined>(undefined);

interface ErrorProviderProps {
  children: React.ReactNode;
}

type ErrorAction =
  | { type: 'SHOW_ERROR'; payload: { message: string; type: 'error' | 'warning' | 'info' } }
  | { type: 'CLEAR_ERROR' };

const errorReducer = (state: ErrorState, action: ErrorAction): ErrorState => {
  switch (action.type) {
    case 'SHOW_ERROR':
      return {
        message: action.payload.message,
        type: action.payload.type,
      };
    case 'CLEAR_ERROR':
      return {
        message: null,
        type: null,
      };
    default:
      return state;
  }
};

export const ErrorProvider: React.FC<ErrorProviderProps> = ({ children }) => {
  const [error, dispatch] = useReducer(errorReducer, { message: null, type: null });

  const showError = (message: string, type: 'error' | 'warning' | 'info' = 'error') => {
    dispatch({ type: 'SHOW_ERROR', payload: { message, type } });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  return (
    <ErrorContext.Provider value={{ error, showError, clearError }}>
      {children}
    </ErrorContext.Provider>
  );
};

export const useError = (): ErrorContextType => {
  const context = useContext(ErrorContext);
  if (!context) {
    throw new Error('useError must be used within an ErrorProvider');
  }
  return context;
};