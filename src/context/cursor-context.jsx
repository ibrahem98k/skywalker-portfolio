import { createContext, useContext, useState, useCallback } from 'react'

const CursorContext = createContext({ cursorState: 'default', setCursorState: () => {} })

export function CursorProvider({ children }) {
  const [cursorState, setCursorStateRaw] = useState('default')
  const setCursorState = useCallback((s) => setCursorStateRaw(s), [])

  return (
    <CursorContext.Provider value={{ cursorState, setCursorState }}>
      {children}
    </CursorContext.Provider>
  )
}

export function useCursor() {
  return useContext(CursorContext)
}
