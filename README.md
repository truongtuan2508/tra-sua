# Tea Roulette – MilkTea Club 🧋

Mini-game **“Hôm nay uống gì?”** cho bạn bè: vòng quay chọn đồ uống, topping, thử thách vui, combo bí ẩn và vòng quay tự tạo. Không bán hàng, không đặt hàng, không thanh toán — chỉ bán niềm vui.

## Chạy thử

Yêu cầu Node.js LTS (máy này đã cài Node v26.15.0 vào `~/.local`, PATH đã thêm vào `~/.zshrc`).

```bash
npm install
npm run dev
```

Mở http://localhost:3000 — trang chủ tự chuyển tới `/tea-roulette`.

## Kiểm tra

```bash
npm run typecheck
npm run lint
npm run build
```

## Chức năng

- **Random Drink** – vòng quay 8 loại đồ uống.
- **Topping Roulette** – vòng quay 7 loại topping.
- **Dare Roulette** – thử thách vui, có nút bỏ qua.
- **Mystery Drink** – combo ngẫu nhiên: trà + topping + mức đường + mức đá.
- **Custom Roulette** – tự tạo/sửa/xóa vòng quay, lưu bằng `localStorage`.
- **Lịch sử** – 50 lượt quay gần nhất trong `localStorage`, chia sẻ, xóa, quay lại từ lịch sử.
- Chia sẻ kết quả bằng Web Share API, tự động copy vào clipboard nếu trình duyệt không hỗ trợ.

## Công nghệ & cấu trúc

Next.js (App Router) + TypeScript strict + Tailwind CSS + shadcn/ui-style components + Framer Motion. Frontend chạy độc lập, chưa cần backend; NestJS/Prisma/PostgreSQL chỉ nên thêm khi cần lưu dữ liệu hoặc chơi nhóm thật.

```text
src/
  app/tea-roulette/        Route trang Tea Roulette
  components/ui/           Button, Card, Dialog (shadcn/ui pattern)
  features/roulette/
    components/            Wheel, ResultDialog, các panel chế độ chơi
    data/                  Danh sách đồ uống/topping/thử thách (không hardcode trong UI)
    hooks/                 useRoulette – trạng thái quay
    services/              localStorage, chia sẻ kết quả
    types/                 Kiểu dữ liệu dùng chung
    utils/                 Logic random + tính góc quay khớp kết quả
  lib/                     cn() helper
```

Kết quả được chọn ngẫu nhiên trước, sau đó góc quay được tính để kim chỉ dừng đúng trong ô kết quả; nút quay bị khóa trong lúc animation chạy.
