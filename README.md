# Tea Roulette – MilkTea Club 🧋

Mini-game **“Hôm nay uống gì?”** cho bạn bè: vòng quay chọn đồ uống, topping, thử thách vui, combo bí ẩn và vòng quay tự tạo. Không bán hàng, không đặt hàng, không thanh toán — chỉ bán niềm vui.

**Chơi thử:** https://tuantv8.cv/tea-roulette/

## Chức năng

- **Random Drink** – vòng quay 8 loại đồ uống.
- **Topping Roulette** – vòng quay 7 loại topping.
- **Dare Roulette** – thử thách vui, có nút bỏ qua.
- **Mystery Drink** – combo ngẫu nhiên: trà + topping + mức đường + mức đá.
- **Custom Roulette** – tự tạo/sửa/xóa vòng quay, lưu bằng `localStorage`.
- **Lịch sử** – 50 lượt quay gần nhất trong `localStorage`, chia sẻ, xóa, quay lại từ lịch sử.
- Chia sẻ kết quả bằng Web Share API, tự động copy vào clipboard nếu trình duyệt không hỗ trợ.

## Công nghệ

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- Component theo pattern [shadcn/ui](https://ui.shadcn.com/)
- [Framer Motion](https://www.framer.com/motion/) cho animation vòng quay

Frontend chạy độc lập, không cần backend hay cơ sở dữ liệu. Dữ liệu của người chơi (vòng quay tự tạo, lịch sử) được lưu ngay trên trình duyệt bằng `localStorage`.

## Chạy ở máy local

Yêu cầu: [Node.js](https://nodejs.org/) 20.9 trở lên (khuyến nghị bản LTS) và npm.

```bash
git clone https://github.com/truongtuan2508/tra-sua.git
cd tra-sua
npm install
npm run dev
```

Mở http://localhost:3000 — trang chủ tự chuyển tới `/tea-roulette`.

## Các lệnh thường dùng

| Lệnh | Tác dụng |
| --- | --- |
| `npm run dev` | Chạy server phát triển |
| `npm run build` | Build bản production |
| `npm run start` | Chạy bản production sau khi build |
| `npm run typecheck` | Kiểm tra TypeScript |
| `npm run lint` | Kiểm tra ESLint |

## Cấu trúc thư mục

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

Muốn đổi menu đồ uống, topping hay thử thách, sửa các file trong `src/features/roulette/data/` — giao diện sẽ tự cập nhật theo dữ liệu.

Kết quả được chọn ngẫu nhiên trước, sau đó góc quay được tính để kim chỉ dừng đúng trong ô kết quả; nút quay bị khóa trong lúc animation chạy.

## Deploy

Trang được deploy tự động lên [GitHub Pages](https://pages.github.com/) bằng GitHub Actions (`.github/workflows/deploy.yml`): mỗi lần push lên nhánh `main`, workflow build bản static export rồi publish. Custom domain được khai báo trong `public/CNAME`.
