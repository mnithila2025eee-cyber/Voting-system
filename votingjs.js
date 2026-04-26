let votes = {
    Alice: 0,
    Bob: 0,
    Charlie: 0
};

function vote() {
    let selected = document.querySelector('input[name="candidate"]:checked');

    // ✅ Error message if nothing selected
    if (!selected) {
        alert("Please select a candidate!");
        return;
    }

    let candidate = selected.value;

    // ✅ Increase vote
    votes[candidate]++;

    // ✅ Update UI
    document.getElementById("aliceVotes").innerText = votes.Alice;
    document.getElementById("bobVotes").innerText = votes.Bob;
    document.getElementById("charlieVotes").innerText = votes.Charlie;
}