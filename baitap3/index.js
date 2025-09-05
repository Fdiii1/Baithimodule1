function isLeapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    return true;
  }
  return false;
}
function daysInMonth(month, year) {
  if (month < 1 || month > 12) return -1;
  let days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (month === 2 && isLeapYear(year)) {
    return 29;
  }
  return days[month - 1];
}

let input = prompt("Nhập tháng/năm (định dạng MM/yyyy): ");
let parts = input.split("/");
let month = parseInt(parts[0]);
let year = parseInt(parts[1]);
if (isNaN(month) || isNaN(year) || parts.length !== 2) {
  document.write("Dữ liệu nhập không hợp lệ");
} else {
  let result = daysInMonth(month, year);
  if (result === -1) {
    document.write("Tháng không hợp lệ");
  } else {
    document.write(
      "Số ngày của tháng " + month + "/" + year + " là: " + result
    );
  }
}
