
let bookName = prompt("Mời nhập tên sách").trim().toUpperCase();
console.log(`Tên sách: ${bookName}`);

let bookAuthor = prompt("Mời nhập tên tác giả").toUpperCase();
console.log(`Tác giả: ${bookAuthor}`);

let year = Number(prompt("Nhập năm xuất bản"));
console.log(`Năm xuất bản: ${year}`);

let price = Number(prompt("Nhập giá tiền 1 cuốn sách"));

let quantity = Number(prompt("Số lượng nhập kho"));

let authorCode = bookAuthor.trim().slice(0, 3);

let randomNumber = Math.floor(Math.random() * 1000) + 1;

let bookId = `${authorCode}${year}-${randomNumber}`;
console.log(`Mã sách: ${bookId}`);

let currentYear = new Date().getFullYear();
let bookAge = currentYear - year;
console.log(`Tuổi sách: ${bookAge} năm`);

let total = price * quantity;
console.log(`Tổng giá trị: ${total} VND`);

let drawer = Math.floor(Math.random() * 10) + 1;
console.log(`Ngăn kệ gợi ý: Kệ số ${drawer}`);

console.log(`--- PHIẾU NHẬP KHO ---`);








