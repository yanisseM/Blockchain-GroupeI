const Voting = artifacts.require("Voting");

module.exports = function (deployer, network, accounts) {
    const candidates = [
        "Yanisse", "Lilian", "Czmil", "Aoudou", "Terence", 
        "Marwan", "Eckson", "Afi", "Moesha", "Diego", "Joyce"
    ];
    const allowedVoters = [accounts[1], accounts[2], accounts[3], accounts[4], accounts[5], accounts[6], accounts[7], accounts[8], accounts[9]]; // comptes Ganache
    deployer.deploy(Voting, candidates, allowedVoters);
};
