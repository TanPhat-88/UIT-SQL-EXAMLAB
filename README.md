# UIT SQL ExamLab — Phòng Thi & Luyện 32 Bộ Đề Thực Hành CSDL (IT004)

![Zero Build](https://img.shields.io/badge/Zero--Build-HTML%20%2B%20ES%20Modules-6366f1?style=flat-square)
![SQLite WASM](https://img.shields.io/badge/Engine-SQLite%20WebAssembly%20(sql.js)-059669?style=flat-square)
![Exams](https://img.shields.io/badge/Bộ%20đề-32%20Đề%20(288%20Câu)-e11d48?style=flat-square)
![Verified](https://img.shields.io/badge/Self--Test-288%2F288%20Pass-10b981?style=flat-square)
![Theme](https://img.shields.io/badge/UI-Dark%20%2B%20Light%20Mode-0f172a?style=flat-square)

Ứng dụng web luyện đề thi thực hành và chấm chữa SQL tự động dành riêng cho môn **Cơ sở dữ liệu (IT004 — Khoa Hệ thống Thông tin, ĐH CNTT – UIT)**.

Khác với các công cụ luyện từng dạng riêng lẻ, **UIT SQL ExamLab** mô phỏng trọn vẹn trải nghiệm **phòng thi thực hành 75 phút theo từng bộ đề** (đủ 9 câu chuẩn barem 10.0 điểm), chạy hoàn toàn **100% cục bộ trên trình duyệt** bằng SQLite WebAssembly (`sql.js`) — không cần cài SQL Server hay Node.js.

---

## Tính năng nổi bật

- **32 Bộ đề thực chiến (288 câu hỏi, 32 lược đồ CSDL riêng biệt):**
  - **12 Bộ Đề Chuẩn UIT (`LT01` – `LT12`):** Bám sát 100% cấu trúc và độ khó đề thi thực hành HK1 2024–2025 của Khoa HTTT – UIT.
  - **20 Bộ Đề Nâng Cao Hardcore (`HC01` – `HC20`):** Giữ nguyên form UIT nhưng nâng cấp độ khó tối đa với **Self-FK**, **Circular-FK**, **Composite FK**, **Multi-table CHECK**, **Trigger trùng lịch (Interval Overlap)**, **Trigger cập nhật dây chuyền đa cột**, **Fan-trap `LEFT JOIN`**, **Top 1 mỗi nhóm**, và **so sánh `AVG` / tỷ lệ %**.
- **Chế độ Phòng Thi 75 phút & Chấm cả đề:**
  - Chuyển đổi tức thì giữa **Ôn luyện** (có Gợi ý, Cạm bẫy UIT, Đáp án chuẩn) và **Thi thật 75p** (tự động khóa toàn bộ gợi ý/đáp án, bật đồng hồ đếm ngược).
  - Nút **Nộp cả đề** chấm tự động toàn bộ 9 câu theo đúng barem UIT (`Câu 1: 3.0đ`, `2.1–2.2: 1.0đ`, `2.3 Trigger: 1.0đ`, `3.1–3.5: 5.0đ`) và xuất Phiếu chấm điểm tổng kết thang `10.0`.
- **Engine Chấm Chữa Differential Testing v2 (Web Worker cô lập):**
  - **T-SQL → SQLite Transpiler:** Gõ trực tiếp cú pháp SQL Server chuẩn UIT: `N'...'`, `DD/MM/YYYY`, `SET DATEFORMAT DMY`, `YEAR/MONTH/DAY`, `DATEDIFF` (năm/tháng/ngày/giờ/phút/giây), `CAST(... AS DATE)`, `ISNULL`, `WITH ... SELECT TOP 1 WITH TIES`, `>= ALL`, `ALTER TABLE ... ADD CONSTRAINT`, và `CREATE TRIGGER` với bảng ảo `inserted`/`deleted`.
  - **Chấm đối chứng 6 thế giới dữ liệu cho `SELECT`:** Sample DB, Hidden Edge-Case DB (đồng hạng `WITH TIES`, nhóm 0 phần tử, phép chia thiếu 1 phần tử, Fan-trap), Anti-Hardcode & Reverse-Order DB, Zero-Group/NULL Injection, Empty Transactions và White-Box Boundary Fuzzing.
  - **Counterexample Card:** Khi sai, máy chấm chỉ ra chính xác phản ví dụ (dòng dữ liệu / kịch bản biên) khiến truy vấn của bạn khác với đáp án chuẩn.
- **Giao diện hiện đại (Dark + Light Mode, font Be Vietnam Pro):**
  - Đồng bộ theme giữa giao diện và **Monaco SQL Editor** (kèm autocomplete theo tên bảng/cột của từng đề).
  - Bảng **Lược đồ CSDL 4 cột** đúng chuẩn Trang 1 đề thi UIT và tab **Dữ liệu mẫu** đọc trực tiếp từ SQLite.
  - Tự động lưu bản nháp & tiến độ vào `localStorage`, hỗ trợ **Xuất / Nhập tiến độ (`.json`)**.

---

## Phím tắt nhanh

| Phím tắt | Chức năng |
| :--- | :--- |
| `Ctrl + ←` / `Ctrl + →` | Chuyển nhanh tab cột trái: **Đề bài ↔ Lược đồ CSDL ↔ Dữ liệu mẫu** (dùng được ngay khi đang gõ code) |
| `Ctrl + ↑` / `Ctrl + ↓` | Chuyển **Câu trước / Câu tiếp theo** trong đề hiện tại |
| `Ctrl + Enter` | **Chạy thử** câu lệnh SQL trên Sample DB |
| `Ctrl + Shift + Enter` | **Nộp & Chấm tự động** bằng Differential Grader |

---

## Cách khởi chạy nhanh

### Windows (Khuyến nghị)
Nhấp đúp vào file **`start.bat`** — ứng dụng sẽ tự mở trình duyệt tại `http://localhost:5174`.

### Chạy thủ công qua Terminal (Windows / macOS / Linux)
```bash
python -m http.server 5174
```
Sau đó truy cập: `http://localhost:5174`

---

## Danh mục 32 Bộ đề

### Bộ Chuẩn UIT — 12 Đề (`LT01` – `LT12`)
| Mã đề | CSDL | Chủ đề | Điểm nhấn |
| :---: | :---: | :--- | :--- |
| `LT01` | `QLST` | Cho thuê sân thể thao | `CHECK` 2 cột ngày · Trigger `INSERT SUM` · `EXCEPT` · `LEFT JOIN` 2 bảng |
| `LT02` | `QLBD` | Bảo dưỡng ô tô | Trigger `UPDATE SL*DonGia` (Multi-Oracle) · `INTERSECT` · Phép chia ngược |
| `LT03` | `QLKS` | Quản lý khách sạn | Trigger `DELETE SUM` (`ISNULL`) · `INTERSECT` · `MAX` → `SUM >` |
| `LT04` | `QLRP` | Rạp chiếu phim | Trigger `INSERT` so sánh ngày 2 bảng · `EXCEPT` · `MIN` → `SUM <` |
| `LT05` | `QLCH` | Cửa hàng thiết bị công nghệ | Trigger `INSERT SL*DonGia` · Phép chia ngược `11/11/2025` · `HAVING >= 3` → `MAX` |
| `LT06` | `QLNN` | Trung tâm ngoại ngữ | `CHECK` kéo theo (`IF A THEN B`) · Trigger `DELETE SUM` · `LEFT JOIN` lọc bảng 3 |
| `LT07` | `QLNH` | Nhà hàng ẩm thực | Trigger `INSERT SUM` · `INTERSECT` 2 tháng · `HAVING >= 3` → `MIN` |
| `LT08` | `QLVT` | Vận tải hàng hóa | `CHECK` số thực · Trigger `UPDATE SL*DonGia` · Phép chia qua giao dịch |
| `LT09` | `QLTY` | Phòng khám thú y | Trigger `INSERT SUM` · Phép chia ngược `05/09/2025` · `LEFT JOIN` 2 tầng |
| `LT10` | `QLTV` | Thư viện cho thuê sách | Trigger `DELETE SUM` · `EXCEPT` · `LEFT JOIN` 3 bảng · `HAVING >= 2` → `MAX` |
| `LT11` | `QLGM` | Trung tâm thể hình (Gym) | Trigger `INSERT` so sánh ngày 2 bảng · `INTERSECT` · `MAX` → `SUM >` |
| `LT12` | `QLDL` | Quản lý tour du lịch | `CHECK` kéo theo · Trigger `UPDATE SUM` (cả `INSERTED` & `DELETED`) · `MIN` → `HAVING >= 2` |

### Bộ Nâng Cao Hardcore — 20 Đề (`HC01` – `HC20`)
- **`HC01` (`QLHK`):** Hàng không — Trigger sức chứa, `INTERSECT`+`EXCEPT`, Top 1 mỗi loại dịch vụ.
- **`HC02` (`QLNHG`):** Ngân hàng — Multi-table `CHECK`, Trigger hạn mức 50× thu nhập, Fan-trap `LEFT JOIN`, `> AVG` cùng loại.
- **`HC03` (`QLBH`):** Bảo hiểm nhân thọ — Trigger `INSERT/UPDATE/DELETE` cập nhật 2 cột, Phép chia kép, `MAX(AVG)`.
- **`HC04` (`QLCF`):** Chuỗi cà phê — Self-FK `MaNQL`, Self-JOIN, Đếm `NULL` vs `NOT NULL`, Top 1 mỗi thành phố.
- **`HC05` (`QLDA`):** Dự án phần mềm — Circular-FK + Composite FK 2 cột, Trigger trưởng phòng, So sánh 2 tổng `SUM`.
- **`HC06` (`QLTX`):** Cho thuê xe tự lái — Trigger trùng lịch `[NgayNhan, NgayTra]`, `CHECK DATEDIFF`.
- **`HC07` (`QLTM`):** Sàn TMĐT — Trigger kiểm tra & trừ tồn kho, Tỷ lệ % đơn giao thành công.
- **`HC08` (`QLSK`):** Tổ chức sự kiện — Trigger sức chứa + trùng lịch, Tổng thiết bị > 40% tổng HĐ.
- **`HC09` (`QLNK`):** Nha khoa — Self-FK Trưởng nhóm, Trigger chặn xóa chi tiết cuối cùng, Top 1 mỗi loại dịch vụ.
- **`HC10` (`QLEL`):** E-Learning — Self-FK `MaDMCha`, Trigger chống mua trùng khóa học, Phép chia 100% hoàn thành.
- **`HC11` (`QLCC`):** Chung cư cao cấp — `CHECK` 2 chiều với `NULL`, Trigger tối đa 1 Chủ hộ/căn hộ, Top 1 mỗi tòa.
- **`HC12` (`QLCB`):** Cảng biển container — Trigger mớn nước + trùng lịch tàu, Dạng "CHỈ", `> AVG` rồi `MIN`.
- **`HC13` (`QLGX`):** Bãi giữ xe thông minh — Trigger khớp `LoaiXe` 3 bảng, `MAX` lượt gửi → `MIN` tổng phút.
- **`HC14` (`QLCW`):** Co-working Space — `CHECK CAST(... AS DATE)`, Trigger trùng khung giờ, Top 1 mỗi cơ sở.
- **`HC15` (`QLNT`):** Nông trại CNC — Trigger sửa `DonGia` bảng cha cập nhật dây chuyền 2 bảng con.
- **`HC16` (`QLXN`):** Xét nghiệm y khoa — Trigger KTV đúng phòng, Phép chia của chính phòng mình, Tỷ lệ % bất thường.
- **`HC17` (`QLGH`):** Giao đồ ăn — Trigger món ăn phải cùng nhà hàng của đơn, `DATEDIFF(MINUTE)`.
- **`HC18` (`QLKHO`):** Kho hàng & chuỗi cung ứng — Self-FK Trưởng kho, Trigger chống tồn kho âm (`Nhập - Xuất`), Top 1 khu vực.
- **`HC19` (`QLTC`):** Trung tâm tiêm chủng — Trigger khoảng cách ngày giữa mũi $k$ và mũi $k-1$.
- **`HC20` (`QLTS`):** Trạm sạc xe điện — Trigger pin + trùng giờ trụ sạc, Fan-trap, Top 1 mỗi TP + `AVG > AVG` hệ thống.

---

## Cấu trúc thư mục

```text
UIT-SQL-ExamLab/
├── index.html                   # Entry HTML (Be Vietnam Pro + TailwindCSS + Monaco + sql.js)
├── start.bat                    # Script khởi chạy nhanh trên Windows (port 5174)
├── vendor/                      # Thư viện local offline (React 18, HTM, Tailwind, sql-wasm)
└── src/
    ├── main.js                  # Bootstrapping ứng dụng
    ├── App.js                   # Giao diện phòng thi, đồng hồ 75p, phím tắt Ctrl+Arrow
    ├── components/              # ExamSidebar, QuestionNavigator, SchemaAndDataTabs, MonacoSqlEditor, OutputConsole, ExamModals
    ├── engine/                  # T-SQL Transpiler v2, Differential Core, Web Worker & 4 module chấm DDL/CHECK/TRIGGER/SELECT
    ├── data/
    │   ├── exams/               # 8 module dữ liệu cho 32 bộ đề (lt01_04..hc17_20 + index.js)
    │   ├── verifyExamFile.mjs   # Automated test suite kiểm chứng 288/288 đáp án chuẩn
    │   └── deepAudit.mjs        # Deep invariant & adversarial true-negative audit
    └── utils/                   # html.js, storage.js
```

---

## Kiểm thử tự động (Yêu cầu Node.js)

```bash
# Kiểm thử toàn bộ 32 đề (288 câu hỏi) trên SQLite WebAssembly
node src/data/verifyExamFile.mjs --all

# Chạy Deep Audit (nhất quán seed/CHECK, no-op trigger & adversarial true-negatives)
node src/data/deepAudit.mjs
```

---

## Giấy phép
Phục vụ mục đích học tập & ôn thi môn Cơ sở dữ liệu (IT004 – UIT).
