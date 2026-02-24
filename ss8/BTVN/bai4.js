const players = [
  "Messi - Forward - 25",
  "Ronaldo - Forward - 30",
  "Neymar - Forward - 18",
  "De Bruyne - Midfielder - 8",
  "Kante - Midfielder - 2",
  "Van Dijk - Defender - 5",
  "Alisson - Goalkeeper - 0",
];

function  getReversedNames(players) {
    const duyet = players.map((player) => { 
        const bo = player.split(" - ")[0];
        return bo;
    });
    duyet.reverse();
    return duyet;
}

const trevela = getReversedNames(players);
console.log("đảo",trevela);

