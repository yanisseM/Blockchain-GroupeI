/**
 * Configuration Truffle pour Ganache
 */

module.exports = {
  // Configuration des compilateurs
  compilers: {
    solc: {
      version: "0.8.21",   // version de Solidity que tu as mise dans Voting.sol
      settings: {
        optimizer: {
          enabled: true,
          runs: 200
        }
      }
    }
  },

  // Réseaux
  networks: {
    ganache: {
      host: "127.0.0.1",   // localhost
      port: 8545,          // port par défaut Ganache
      network_id: "*",     // accepte n'importe quel network_id
    },
  },

  // Chemin par défaut pour les contrats et migrations
  contracts_directory: "./contracts",
  migrations_directory: "./migrations",
  contracts_build_directory: "./build/contracts",
};
