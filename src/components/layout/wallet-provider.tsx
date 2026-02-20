import type { ReactNode } from 'react'
import {
  ConnectionProvider,
  WalletProvider as SolanaWalletProvider,
} from '@solana/wallet-adapter-react'
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui'
import { endpoint, wallets } from '@/libs/solana'

import '@solana/wallet-adapter-react-ui/styles.css'

type WalletProviderProps = {
  children: ReactNode
}

export function WalletProvider({ children }: WalletProviderProps) {
  return (
    <ConnectionProvider endpoint={endpoint}>
      <SolanaWalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>{children}</WalletModalProvider>
      </SolanaWalletProvider>
    </ConnectionProvider>
  )
}
