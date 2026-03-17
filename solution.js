function getTopScorers(playerList) {

    return playerList
        .filter(player => player.score > 😎
        .map(player => player.name)
        .join(", ");
}

const players = [
    { name: "Alice", score: 10 },
    { name: "Bob", score: 5 },
    { name: "Charlie", score: 9 }
];

console.log(getTopScorers(players));