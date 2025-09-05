let n = parseInt(prompt("Nhập số lượng phần tử (<= 50): "));
if (n > 50) {
  alert("Số phần tử không được vượt quá 50!");
} else {
  let arr = [];
  for (let i = 0; i < n; i++) {
    let x = parseInt(prompt("Nhập phần tử thứ " + (i + 1) + ": "));
    arr.push(x);
  }
  document.write("Mảng vừa nhập: " + arr.join(", ") + "<br>");

  let sum = 0,
    count = 0;
  for (let i = 0; i < n; i++) {
    if (arr[i] % 3 === 0) {
      sum += arr[i];
      count++;
    }
  }

  if (count > 0) {
    let avg = sum / count;
    document.write("Trung bình cộng các số chia hết cho 3 là: " + avg);
  } else {
    document.write("Không có số nào chia hết cho 3 trong mảng.");
  }
}
