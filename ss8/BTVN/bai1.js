const players = [
  "Messi - Forward",
  "Ronaldo - Forward",
  "Neymar - Forward",
  "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Alisson - Goalkeeper",
];

function displayPlayers(arr){
    arr.forEach(players => {
        console.log(players);
    });
}

displayPlayers(players);