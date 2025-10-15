function tinhLaiKep(vonGoc, laiSuat = 0.05, soNam = 1) {
  if (
    typeof vonGoc !== "number" ||
    typeof laiSuat !== "number" ||
    typeof soNam !== "number"
  ) {
    return "Thông số không hợp lệ!";
  }
  if (vonGoc <= 0 || laiSuat < 0 || soNam < 0) {
    return "Thông số không hợp lệ!";
  }
  return vonGoc * Math.pow(1 + laiSuat, soNam);
}

console.log(
  "Function Declaration (lãi kép) =>",
  tinhLaiKep(1000000, 0.07, 5).toFixed(2)
);

const tinhLaiKepArrow = (vonGoc, laiSuat = 0.05, soNam = 1) =>
  vonGoc > 0 && laiSuat >= 0 && soNam >= 0
    ? vonGoc * (1 + laiSuat) ** soNam
    : "Thông số không hợp lệ!";

console.log(
  "Arrow function (lãi kép) =>",
  Number(tinhLaiKepArrow(1000000, 0.07, 5)).toFixed(2)
);
