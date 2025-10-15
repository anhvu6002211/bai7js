let dsSinhVien = [];

const nhapSinhVien = (ten, tuoi, diaChi, sdt) => ({ ten, tuoi, diaChi, sdt });

const xayDungChuoi = (sv) =>
  `Tên: ${sv.ten}, Tuổi: ${sv.tuoi}, Địa chỉ: ${sv.diaChi}, SĐT: ${sv.sdt}`;

const inDanhSachSV = (ds) => ds.forEach((sv) => console.log(xayDungChuoi(sv)));

const xapXepDanhSachSV = (ds) =>
  [...ds].sort((a, b) => a.ten.localeCompare(b.ten));

const timSinhVienTheoSDT = (ds, sdt) => ds.find((sv) => sv.sdt === sdt) || null;

const locSinhVienTheoTuoi = (ds, tuoiCanTim) =>
  ds.filter((sv) => sv.tuoi === tuoiCanTim);

const ds = [
  nhapSinhVien("Vũ", 18, "Huế", "0123"),
  nhapSinhVien("An", 19, "Đà Nẵng", "0456"),
  nhapSinhVien("Bình", 18, "Quảng Trị", "0789"),
];

console.log("\n-- In danh sách --");
inDanhSachSV(ds);

console.log("\n-- Sắp xếp theo tên A-Z --");
console.log(xapXepDanhSachSV(ds));

console.log("\n-- Tìm theo SĐT 0123 --");
const found = timSinhVienTheoSDT(ds, "0123");
console.log(found ? found : "Không tìm thấy sinh viên");

console.log("\n-- Lọc theo tuổi 18 --");
console.log(locSinhVienTheoTuoi(ds, 18));
