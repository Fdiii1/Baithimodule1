function isPerfectNumber(n) {
  if (n <= 1) return false;
  let sum = 0;
  for (let i = 1; i <= n / 2; i++) {
    if (n % i === 0) {
      sum += i;
    }
  }
  return sum === n;
}
let num = parseInt(prompt("Nhập một số nguyên dương: "));
if (isPerfectNumber(num)) {
  document.write(num + " là số hoàn hảo.");
} else {
  document.write(num + " không phải là số hoàn hảo.");
}
