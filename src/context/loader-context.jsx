import { createContext, useContext, useState } from 'react'
import { FEATURE_FLAGS } from '../config/feature-flags'

const LoaderContext = createContext(null)

export function LoaderProvider({ children }) {
  // Start complete immediately if the flag is off — no loading screen ever renders
  const [loadingComplete, setLoadingComplete] = useState(!FEATURE_FLAGS.loadingScreen)

  return (
    <LoaderContext.Provider value={{ loadingComplete, setLoadingComplete }}>
      {children}
    </LoaderContext.Provider>
  )
}

export function useLoader() {
  return useContext(LoaderContext)
}
