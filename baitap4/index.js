class CongNhan {
  constructor(hoTen, ngaySinh, diaChi, luong, chucVu) {
    this.hoTen = hoTen;
    this.ngaySinh = ngaySinh;
    this.diaChi = diaChi;
    this.luong = luong;
    this.chucVu = chucVu;
  }
}
let congNhanList = [
  new CongNhan("Trương Tấn C", "11-11-1999", "Huế", 2000, "Abc"),
  new CongNhan("Trương Tấn A", "11-11-1997", "Quảng Nam", 2000, "Abc"),
  new CongNhan("Trương Tấn B", "11-11-1998", "Đà Nẵng", 2000, "Abc"),
];
congNhanList.sort((a, b) => a.hoTen.localeCompare(b.hoTen));
const tbody = document.querySelector("#congNhanTable tbody");
congNhanList.forEach((cn, index) => {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${index + 1}</td>
    <td>${cn.hoTen}</td>
    <td>${cn.ngaySinh}</td>
    <td>${cn.diaChi}</td>
    <td>${cn.luong}</td>
    <td>${cn.chucVu}</td>
  `;
  tbody.appendChild(row);
});
