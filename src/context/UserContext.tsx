import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface UserContextType {
  accountType: string;
  setAccountType: (type: string) => void;
  hasPurchasedPlan: boolean;
  setHasPurchasedPlan: (value: boolean) => void;
  // isSuperUser: boolean;
  // setIsSuperUser: (value: boolean) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [accountType, setAccountType] = useState('INDIVIDUAL');
  const [hasPurchasedPlan, setHasPurchasedPlan] = useState(false);
  const [isSuperUser, setIsSuperUser] = useState(false);

  // Load only static values from localStorage
  // useEffect(() => {
  //   const storedAccountType = localStorage.getItem('accountType');
  //   const storedSuperUser = localStorage.getItem('isSuperUser');

  //   if (storedAccountType) setAccountType(JSON.parse(storedAccountType));
  //   if (storedSuperUser) setIsSuperUser(JSON.parse(storedSuperUser));
  // }, []);

  // Load from localStorage initially
  useEffect(() => {
    const stored = localStorage.getItem('accountType');
    if (stored) setAccountType(JSON.parse(stored));
  }, []);

  return (
    <UserContext.Provider
      value={{
        accountType,
        setAccountType,
        hasPurchasedPlan,
        setHasPurchasedPlan,
        // isSuperUser,
        // setIsSuperUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
};
