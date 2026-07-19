'use client'

import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import type { Wallet } from '@rainbow-me/rainbowkit';
import type { EIP1193Provider } from 'viem';
import { injected, walletConnect } from 'wagmi/connectors';
import { mainnet, polygon, optimism, arbitrum, anvil } from 'wagmi/chains';

type BrowserWalletProvider = EIP1193Provider & {
  isMetaMask?: true;
  providers?: BrowserWalletProvider[];
};

const projectId = process.env.NEXT_PUBLIC_PROJECT_ID;
const appName = 'Dpay';
const appUrl = 'http://localhost:3000';

const walletIcon =
  'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2228%22%20height=%2228%22%20viewBox=%220%200%2028%2028%22%3E%3Crect%20width=%2228%22%20height=%2228%22%20rx=%226%22%20fill=%22%23111111%22/%3E%3Cpath%20d=%22M7%208h14v12H7z%22%20fill=%22%23fff7ed%22/%3E%3Cpath%20d=%22M8%2010h12v8H8z%22%20fill=%22%23f59e0b%22/%3E%3Ccircle%20cx=%2218%22%20cy=%2214%22%20r=%222%22%20fill=%22%23111111%22/%3E%3C/svg%3E';
const metaMaskIcon =
  'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2228%22%20height=%2228%22%20viewBox=%220%200%2028%2028%22%3E%3Crect%20width=%2228%22%20height=%2228%22%20rx=%226%22%20fill=%22%23fff7ed%22/%3E%3Cpath%20d=%22M5%205l7%204h4l7-4-2%208%202%207-6-2-3%202-3-2-6%202%202-7z%22%20fill=%22%23f97316%22/%3E%3Cpath%20d=%22M7%2013l5-3-1%206zm14%200l-5-3%201%206z%22%20fill=%22%239a3412%22/%3E%3C/svg%3E';

function getEthereumProvider() {
  if (typeof window === 'undefined') {
    return undefined;
  }

  return (window as Window & { ethereum?: BrowserWalletProvider }).ethereum;
}

function getMetaMaskProvider() {
  const ethereum = getEthereumProvider();
  const providers = ethereum?.providers;

  if (providers) {
    return providers.find((provider) => provider.isMetaMask);
  }

  return ethereum?.isMetaMask ? ethereum : undefined;
}

function metaMaskBrowserWallet(): Wallet {
  return {
    id: 'metaMask',
    name: 'MetaMask',
    rdns: 'io.metamask',
    iconUrl: metaMaskIcon,
    iconAccent: '#f6851a',
    iconBackground: '#fff',
    installed: Boolean(getMetaMaskProvider()),
    downloadUrls: {
      browserExtension: 'https://metamask.io/download',
      chrome: 'https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn',
      firefox: 'https://addons.mozilla.org/firefox/addon/ether-metamask',
    },
    createConnector: (walletDetails) => (config) => ({
      ...injected({
        target: () => ({
          id: 'metaMask',
          name: 'MetaMask',
          provider: getMetaMaskProvider,
        }),
      })(config),
      ...walletDetails,
    }),
  };
}

function browserWallet(): Wallet {
  return {
    id: 'injected',
    name: 'Browser Wallet',
    iconUrl: walletIcon,
    iconAccent: '#f59e0b',
    iconBackground: '#111111',
    installed: Boolean(getEthereumProvider()),
    hidden: () => Boolean(getMetaMaskProvider()),
    createConnector: (walletDetails) => (config) => ({
      ...injected()(config),
      ...walletDetails,
    }),
  };
}

function walletConnectBrowserWallet(): Wallet {
  return {
    id: 'walletConnect',
    name: 'WalletConnect',
    iconUrl: walletIcon,
    iconAccent: '#3b99fc',
    iconBackground: '#3b99fc',
    qrCode: {
      getUri: (uri) => uri,
    },
    createConnector: (walletDetails) => (config) => ({
      ...walletConnect({
        projectId,
        showQrModal: false,
        metadata: {
          name: appName,
          description: appName,
          url: appUrl,
          icons: [],
        },
      })(config),
      ...walletDetails,
    }),
  };
}

if (!projectId) {
  throw new Error('Missing NEXT_PUBLIC_PROJECT_ID in .env.local');
}

export const config = getDefaultConfig({
  appName,
  projectId,
  chains: [mainnet, polygon, optimism, arbitrum, anvil],
  wallets: [
    {
      groupName: 'Recommended',
      wallets: [metaMaskBrowserWallet, browserWallet, walletConnectBrowserWallet],
    },
  ],
  ssr: true,
});
