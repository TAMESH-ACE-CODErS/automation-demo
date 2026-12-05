import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react'
import { initialLedgerState, ledgerReducer, type LedgerAction, type LedgerState } from './ledgerReducer'

interface LedgerContextValue extends LedgerState {
  dispatch: Dispatch<LedgerAction>
}

const LedgerContext = createContext<LedgerContextValue | null>(null)

export function LedgerProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(ledgerReducer, initialLedgerState)

  return <LedgerContext.Provider value={{ ...state, dispatch }}>{children}</LedgerContext.Provider>
}

export function useLedger(): LedgerContextValue {
  const context = useContext(LedgerContext)
  if (!context) throw new Error('useLedger must be used inside LedgerProvider')
  return context
}
