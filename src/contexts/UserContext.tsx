import React, { createContext, useContext, useState, ReactNode } from 'react';

interface UserContextData {
  username: string;
  perfil: string;
  setUsername: (username: string) => void;
  setPerfil: (perfil: string) => void;
}

const UserContext = createContext<UserContextData>({} as UserContextData);

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [username, setUsername] = useState<string>('');
  const [perfil, setPerfil] = useState<string>('');

  return (
    <UserContext.Provider value={{
      username,
      perfil,
      setUsername,
      setPerfil
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextData => {
  const context = useContext(UserContext);
  
  if (!context) {
    throw new Error('useUser deve ser usado dentro de um UserProvider');
  }
  
  return context;
};
