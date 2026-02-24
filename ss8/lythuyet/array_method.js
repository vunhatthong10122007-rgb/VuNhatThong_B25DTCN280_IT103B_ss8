const number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < number.length; i++) {
    console.log(number[i]);
}

// dùng for each
number.forEach((number, index, array) => {
console.log(number, index, array);
})
// bài toán lọc các phần tử trong mảng number có giá trị chẵn và trả về mảng chữa các pần tử chẵn
let newArray=[];
for (let i = 0; i < number.length; i++) {
    if (number[i] % 2 === 0) {
        newArray.push(number[i]);
    }
}
console.log("danh sách các phần tử chẵn: ", newArray);

const newNumber = number.filter((element) => {
    return element %2 === 0;
})

console.log("newNumber: ", newNumber);

// biến đổi mảng number thành một mảng mớI có format: ['stt1',....,'stt10'];

let converNumber = [];
for (let i = 1; i < number.length; i++) {
    converNumber.push(`stt:${i}`)
}
console.log("số:", converNumber);
// map() sử dụng để duyệt phần tử của mảng và trả về một mảng mới có số lượng phần tử bằng số lượng phần  tử ở mảng cũ tuy nhiên đã được định dạng và chinh sửa so với mảng cũ 
const mapNumber = number.map((element) => { 
    return `số thứ tự ${i}`;
})

// reduce
let total = 0;
for (let i = 0; i < number.length; i++) {
    total+=number[i];
}

console.log("total: ", total);

const newTotal = number.reduce((previousValue,currentValue) => {
    return previousValue + currentValue;
},0)
console.log("newtotal: ", newTotalotal);

