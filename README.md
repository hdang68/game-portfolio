# Game Systems & Multiplayer Portfolio — Hai Dang (Brynden)

Trang Web Portfolio tĩnh tổng hợp **7 dự án game hoàn thiện trọng tâm** của **Hai Dang** (`Brynden`):

1. **Catan Online** (`Node.js / Express / Socket.IO / SVG / node:test`) — Hỗ trợ Catan Classic (4–6 người), Seafarers (4 kịch bản) và Cờ Tỷ Phú (40 ô), đạt `67/67` bài test tự động.
2. **Hệ sinh thái 6 Minecraft Fabric Mods (1.21.1 / Java 21):**
   - `Birdy` — Overhaul động vật, vòng đời gia cầm, thủy sinh & nông nghiệp tuần hoàn
   - `VillagerVjp` — Hệ thống thiện cảm, tính cách, hội thoại JSON, nghề Knight & trộn thuốc
   - `Ready4War` — Vũ khí công thành, xe ngựa kéo, thuyền buồm & tương thích Valkyrien Skies 2
   - `SurvivalExtend` — Sinh tồn 4 mùa, nhiệt độ, độ khát & 6 nhóm dinh dưỡng (Cardinal Components)
   - `GuardianOfTheWorld` — 4 sinh vật thần thoại với Flight State Machine & biến hình
   - `BloodMoon` — Sự kiện Đêm Trăng Máu, shader/render Mixin & Sổ tay Quái vật

## Cách chạy cục bộ

Trang sử dụng HTML/CSS/JS thuần (tương thích cả khi mở trực tiếp `index.html` bằng trình duyệt hoặc chạy qua static HTTP server):

```bash
npx serve .
# hoặc
python -m http.server 8080
```

## Xuất bản lên GitHub Pages

```bash
git init -b main
git add .
git commit -m "feat: initial game dev portfolio"
# Sau đó push lên repo GitHub và bật Settings -> Pages -> Deploy from branch (main / root)
```
