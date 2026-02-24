const players = [
  "Messi - Forward",
  "Ronaldo - Forward",
  "Neymar - Forward",
  "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Alisson - Goalkeeper",
];
// funcion tạo hàm 
function  filterPlayersByPosition(position, players) {
    // tạo tên và dùng filter lọc từng giá trị 
    const result = players.filter((player) => {
        // dùng splite để bỏ " - " và chọn [1] để truy cập vào index thứ 1(phần tử 2)
        const currentPosition = player.split(" - ")[1];
        // xét xem có trùng vị trí [1] đã chọn hay không 
        return currentPosition === position;
    });
    // trả về mảng mới tạo 
    return result;
}

const forwards = filterPlayersByPosition("Forward",players);
console.log("tiền đạo ", forwards);

