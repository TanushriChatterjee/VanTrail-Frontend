import React, {createContext, useState, useContext, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [uid, setUid] = useState(null);

  useEffect(() => {
    const loadUid = async () => {
      try {
        const storedUid = await AsyncStorage.getItem('uid');
        if (storedUid) {
          setUid(storedUid);
          setIsLoggedIn(true);
        }
      } catch (error) {
        console.log('Failed to load UID:', error);
      }
    };

    loadUid();
  }, []);

  const login = async newUid => {
    try {
      await AsyncStorage.setItem('uid', newUid);
      setUid(newUid);
      setIsLoggedIn(true);
    } catch (error) {
      console.log('Failed to save UID:', error);
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('uid');
      setUid(null);
      setIsLoggedIn(false);
    } catch (error) {
      console.log('Failed to remove UID:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{isLoggedIn, setIsLoggedIn, login, logout, uid}}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
