
import React from 'react'
import MainNavigation from './app/naviagtion/MainNavigation'
import { AuthProvider } from './app/context/AuthContext'


const App = () => {
  return (
    <AuthProvider>
      <MainNavigation />
    </AuthProvider>
  )
}

export default App
