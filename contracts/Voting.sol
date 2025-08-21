// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.21;

contract Voting {
    struct Candidate {
        string name;
        uint voteCount;
    }

    address public owner;
    mapping(address => bool) public voters;
    mapping(uint => Candidate) public candidates;
    uint public candidatesCount;

    constructor(string[] memory candidateNames, address[] memory allowedVoters) {
        owner = msg.sender;

        for (uint i = 0; i < candidateNames.length; i++) {
            candidates[i] = Candidate(candidateNames[i], 0);
            candidatesCount++;
        }

        for (uint j = 0; j < allowedVoters.length; j++) {
            voters[allowedVoters[j]] = false;
        }
    }

    function vote(uint candidateId) public {
        require(voters[msg.sender] == false, "Vous avez deja vote");
        require(candidateId < candidatesCount, "Candidat invalide");

        candidates[candidateId].voteCount++;
        voters[msg.sender] = true;
    }

    // Nouvelle fonction pour récupérer tous les candidats et leur nombre de votes
    function getCandidates() public view returns (string[] memory, uint[] memory) {
        string[] memory names = new string[](candidatesCount);
        uint[] memory votes = new uint[](candidatesCount);

        for (uint i = 0; i < candidatesCount; i++) {
            names[i] = candidates[i].name;
            votes[i] = candidates[i].voteCount;
        }

        return (names, votes);
    }

    // Fonction pour savoir si une adresse a déjà voté
    function hasVoted(address voter) public view returns (bool) {
        return voters[voter];
    }
}
