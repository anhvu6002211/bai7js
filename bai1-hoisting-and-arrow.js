console.log(
  "Call before declaration (Function Declaration) =>",
  tinhTheTichHinhHop(2, 3, 4)
);

try {
  console.log("Call arrow before declaration =>", tinhTheTichHinhHopArrow(2, 3, 4));
} catch (e) {
  console.log("Arrow call before declaration throws:", e && e.message ? e.message : e);
}

function tinhTheTichHinhHop(chieuDai, chieuRong, chieuCao) {
  if (
    typeof chieuDai !== "number" ||
    typeof chieuRong !== "number" ||
    typeof chieuCao !== "number" ||
    chieuDai <= 0 ||
    chieuRong <= 0 ||
    chieuCao <= 0
  ) {
    return "Vui lòng nhập lại thông số hợp lệ!";
  }
  return chieuDai * chieuRong * chieuCao;
}

const tinhTheTichHinhHopArrow = (d, r, c) =>
  d > 0 && r > 0 && c > 0 ? d * r * c : "Thông số không hợp lệ!";

const args = process.argv.slice(2).map((v) => (v === undefined ? NaN : Number(v)));
if (args.length >= 3 && args.slice(0, 3).every((n) => !Number.isNaN(n))) {
  const [d, r, c] = args;
  console.log("\nUsing command-line args:", d, r, c);
  console.log("Function Declaration =>", tinhTheTichHinhHop(d, r, c));
  console.log("Arrow function =>", tinhTheTichHinhHopArrow(d, r, c));
} else {
  const readline = require("readline");
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  const ask = (question) =>
    new Promise((resolve) => rl.question(question, (answer) => resolve(answer)));

  (async () => {
    console.log("Nhập kích thước hình hộp (số > 0). Nếu muốn, bạn có thể chạy: node bai1-hoisting-and-arrow.js 2 3 4");
    const a = Number(await ask("Chiều dài: "));
    const b = Number(await ask("Chiều rộng: "));
    const c = Number(await ask("Chiều cao: "));

    console.log("\nKết quả:");
    console.log("Function Declaration =>", tinhTheTichHinhHop(a, b, c));
    console.log("Arrow function =>", tinhTheTichHinhHopArrow(a, b, c));

    rl.close();
  })();
}
