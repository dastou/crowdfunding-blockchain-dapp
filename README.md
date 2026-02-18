# CrowdFund3 — Application de Crowdfunding Décentralisée

Application de financement participatif construite sur la blockchain Ethereum (Sepolia Testnet). Les utilisateurs peuvent créer des campagnes de financement et recevoir des donations en ETH, directement et sans intermédiaire, grâce à un smart contract Solidity.

## Aperçu

- Créer des campagnes de financement avec un objectif et une deadline
- Faire des donations en ETH directement au créateur de la campagne
- Consulter l'historique des donations et le suivi des fonds collectés
- Authentification décentralisée via MetaMask (pas de compte à créer)
- Toutes les données sont stockées de façon transparente et immuable sur la blockchain

## Stack technique

| Technologie | Version | Rôle |
|---|---|---|
| Solidity | 0.8.9 | Smart contract |
| Hardhat | ^2.19.1 | Compilation et déploiement |
| React | 18.2.0 | Interface utilisateur |
| Vite | ^7.2.4 | Bundler / serveur de dev |
| Tailwind CSS | ^3.4.19 | Framework CSS |
| Thirdweb SDK | ^3.16.5 | Interaction blockchain |
| ethers.js | ^5.8.0 | Conversion ETH/Wei |
| React Router DOM | ^7.13.0 | Navigation |
| MetaMask | — | Wallet / signature |

## Architecture

```
┌──────────────────────────────────────────────┐
│  Frontend (React + Vite + Tailwind CSS)      │
│  Thirdweb React SDK (hooks)                  │
└────────────────────┬─────────────────────────┘
                     │
┌────────────────────▼─────────────────────────┐
│  Wallet (MetaMask)                           │
│  Signature des transactions                  │
└────────────────────┬─────────────────────────┘
                     │
┌────────────────────▼─────────────────────────┐
│  Blockchain (Ethereum Sepolia)               │
│  Smart Contract CrowdFunding.sol             │
│  Adresse: 0x829e89d8b65637db4ae2b06df32c86d5c48ddd08 │
└──────────────────────────────────────────────┘
```

## Structure du projet

```
crowdfunding/
├── client/                     # Frontend React
│   └── src/
│       ├── components/         # Navbar, Sidebar, FundCard, Loader...
│       ├── pages/              # Home, CreateCampaign, CampaignDetails,
│       │                         Profile, PaymentHistory, Withdraw
│       ├── context/            # State global + appels blockchain
│       ├── utils/              # Fonctions utilitaires
│       ├── constants/          # Liens de navigation
│       ├── assets/             # Icônes et images
│       ├── App.jsx             # Routes
│       ├── main.jsx            # Point d'entrée + ThirdwebProvider
│       └── index.css           # Styles globaux + Tailwind
│
└── web3/                       # Smart Contract
    ├── contracts/
    │   └── CrowdFunding.sol    # Contrat principal
    ├── hardhat.config.js       # Config Hardhat + réseau Sepolia
    └── package.json
```

## Prérequis

- [Node.js](https://nodejs.org/) >= 20.19.0
- [MetaMask](https://metamask.io/) installé dans le navigateur
- ETH de test Sepolia (via [Google Cloud Faucet](https://cloud.google.com/application/web3/faucet/ethereum/sepolia))

## Installation

### 1. Cloner le projet

```bash
git clone https://github.com/votre-username/crowdfunding.git
cd crowdfunding
```

### 2. Smart Contract (web3)

```bash
cd web3
npm install
```

Créer un fichier `.env` dans `web3/` :

```
PRIVATE_KEY=votre_cle_privee_metamask_sans_0x
THIRDWEB_SECRET_KEY=votre_secret_key_thirdweb
```

Déployer le contrat :

```bash
npx thirdweb deploy -k "VOTRE_SECRET_KEY"
```

### 3. Frontend (client)

```bash
cd client
npm install --legacy-peer-deps
```

### 4. Lancer l'application

```bash
cd client
npm run dev
```

Accéder à `http://localhost:5173/`

## Smart Contract

Le contrat `CrowdFunding.sol` expose les fonctions suivantes :

| Fonction | Type | Description |
|---|---|---|
| `createCampaign()` | Write | Crée une nouvelle campagne |
| `donateToCampaign()` | Write (payable) | Envoie un don en ETH au créateur |
| `getCampaigns()` | Read | Retourne toutes les campagnes |
| `getDonators()` | Read | Retourne les donateurs d'une campagne |

Contrat déployé sur Sepolia : [`0x829e89d8b65637db4ae2b06df32c86d5c48ddd08`](https://sepolia.etherscan.io/address/0x829e89d8b65637db4ae2b06df32c86d5c48ddd08)

## Pages de l'application

| Page | Description |
|---|---|
| **Home** | Dashboard avec toutes les campagnes, recherche et tri |
| **Créer une campagne** | Formulaire de création avec validation |
| **Détails campagne** | Informations, barre de progression, liste des donateurs, donation |
| **Mes campagnes** | Campagnes créées par l'utilisateur connecté |
| **Historique paiements** | Récapitulatif de toutes les donations effectuées |
| **Retrait** | Dashboard des fonds collectés par le créateur |

## Réseau

| Paramètre | Valeur |
|---|---|
| Réseau | Ethereum Sepolia Testnet |
| Chain ID | 11155111 |
| RPC Provider | Ankr |
| Explorateur | [sepolia.etherscan.io](https://sepolia.etherscan.io/) |

## Licence

Ce projet a été réalisé dans le cadre du cursus DIC2 (Diplôme d'Ingénieur en Informatique).
