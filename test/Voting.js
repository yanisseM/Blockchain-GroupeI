const Voting = artifacts.require("Voting");

contract("Voting", accounts => {
    let instance;
    const candidates = [
        "Yanisse", "Lilian", "Czmil", "Aoudou", "Terence", 
        "Marwan", "Eckson", "Afi", "Moesha", "Diego", "Joyce"
    ];

    const allowedVoters = [accounts[1], accounts[2], accounts[3], accounts[4], accounts[5], accounts[6], accounts[7], accounts[8], accounts[9]];

    beforeEach(async () => {
        instance = await Voting.new(candidates, allowedVoters);
    });

    it("doit initialiser les votes à 0 pour tous les candidats", async () => {
        const result = await instance.getCandidates();
        const names = result[0];
        const votes = result[1].map(v => v.toNumber());

        for (let i = 0; i < candidates.length; i++) {
            assert.equal(names[i], candidates[i], "Nom du candidat incorrect");
            assert.equal(votes[i], 0, "Le vote initial n'est pas à 0");
        }
    });

    it("permet à un votant autorisé de voter", async () => {
        const voter = allowedVoters[0];
        await instance.vote(0, { from: voter });

        const result = await instance.getCandidates();
        const votes = result[1].map(v => v.toNumber());

        assert.equal(votes[0], 1, "Le vote n'a pas été compté correctement");
        const hasVoted = await instance.hasVoted(voter);
        assert.equal(hasVoted, true, "Le votant n'est pas marqué comme ayant voté");
    });

    it("empêche un votant de voter deux fois", async () => {
        const voter = allowedVoters[1];
        await instance.vote(1, { from: voter });

        try {
            await instance.vote(1, { from: voter });
            assert.fail("Le votant a pu voter deux fois !");
        } catch (error) {
            assert(error.message.includes("Vous avez deja vote"), "Erreur attendue pour double vote");
        }
    });

    it("empêche de voter pour un candidat invalide", async () => {
        const voter = allowedVoters[2];
        try {
            await instance.vote(999, { from: voter });
            assert.fail("Vote pour un candidat invalide accepté !");
        } catch (error) {
            assert(error.message.includes("Candidat invalide"), "Erreur attendue pour candidat invalide");
        }
    });
});
