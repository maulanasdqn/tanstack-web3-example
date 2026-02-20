import { PhantomWalletAdapter } from '@solana/wallet-adapter-wallets'
import { clusterApiUrl } from '@solana/web3.js'

export const endpoint = clusterApiUrl('devnet')

export const wallets = [new PhantomWalletAdapter()]
