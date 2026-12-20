/**
 * Bộ 5 Đề Luyện Tập Thực Hành CSDL UIT (IT004) — Nhóm LT18–LT22 (Tiêu chuẩn)
 * - ĐỀ LT18 (QLSTU): Quản lý studio chụp ảnh và quay phim
 * - ĐỀ LT19 (QLNS): Quản lý nhà sách và văn phòng phẩm
 * - ĐỀ LT20 (QLTN): Quản lý trung tâm tin học và chứng chỉ
 * - ĐỀ LT21 (QLPKM): Quản lý phòng khám chuyên khoa mắt
 * - ĐỀ LT22 (QLVP): Quản lý cho thuê văn phòng
 */

export const EXAMS = [
  // =========================================================================
  // ĐỀ LT18: QLSTU — QUẢN LÝ STUDIO CHỤP ẢNH VÀ QUAY PHIM
  // =========================================================================
  {
    id: 'LT18',
    code: 'ĐỀ LT18',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý studio chụp ảnh và quay phim',
    dbName: 'QLSTU',
    highlights: [
      'CHECK so sánh 2 cột ngày NgayKy <= NgayChup',
      'Trigger FOR DELETE cập nhật TienTrangPhuc = ISNULL(SUM(ThanhTien), 0)',
      "Phép chia khách hàng ký TẤT CẢ gói chụp 'Ảnh cưới' >= 10,000,000",
      'Lồng MIN số HĐ + LEFT JOIN tổng tiền đã thanh toán năm 2025 < 15 triệu',
    ],
    pdfPath: 'De_Luyen_Tap_CSDL_TH_UIT_DeLT18.pdf',
    schema: {
      id: 'QLSTU',
      name: 'Quản lý studio chụp ảnh và quay phim (QLSTU)',
      shortName: 'QL Studio ảnh',
      description:
        'Lưu trữ thông tin khách hàng, nhiếp ảnh gia, gói chụp, trang phục cho thuê, hợp đồng chụp ảnh và chi tiết thuê trang phục.',
      tables: [
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng của studio',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên lạc' },
            { name: 'DiaChi', type: 'nvarchar(100)', desc: 'Địa chỉ cư trú' },
            { name: 'Email', type: 'varchar(50)', desc: 'Địa chỉ email' },
          ],
        },
        {
          name: 'NHIEPANHGIA',
          description: 'Lưu trữ thông tin Nhiếp ảnh gia',
          columns: [
            { name: 'MaNAG', type: 'char(5)', pk: true, desc: 'Mã nhiếp ảnh gia' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên nhiếp ảnh gia' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'ChuyenMon', type: 'nvarchar(30)', desc: 'Chuyên môn (Ảnh cưới, Kỷ yếu, Chân dung, Sự kiện)' },
            { name: 'KinhNghiem', type: 'int', desc: 'Số năm kinh nghiệm' },
          ],
        },
        {
          name: 'GOICHUP',
          description: 'Lưu trữ thông tin Gói chụp ảnh và quay phim',
          columns: [
            { name: 'MaGoi', type: 'char(5)', pk: true, desc: 'Mã gói chụp' },
            { name: 'TenGoi', type: 'nvarchar(50)', desc: 'Tên gói chụp' },
            { name: 'LoaiGoi', type: 'nvarchar(30)', desc: 'Loại gói (Ảnh cưới, Kỷ yếu, Chân dung, Sự kiện)' },
            { name: 'GiaGoi', type: 'money', desc: 'Giá gói chụp (VNĐ)' },
          ],
        },
        {
          name: 'TRANGPHUC',
          description: 'Lưu trữ thông tin Trang phục cho thuê',
          columns: [
            { name: 'MaTP', type: 'char(5)', pk: true, desc: 'Mã trang phục' },
            { name: 'TenTP', type: 'nvarchar(50)', desc: 'Tên trang phục' },
            { name: 'LoaiTP', type: 'nvarchar(30)', desc: 'Loại trang phục (Váy cưới, Vest, Áo dài, Phụ kiện)' },
            { name: 'GiaThue', type: 'money', desc: 'Giá thuê 1 bộ (VNĐ)' },
          ],
        },
        {
          name: 'HOPDONGCHUP',
          description: 'Lưu trữ thông tin Hợp đồng chụp ảnh',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, desc: 'Mã hợp đồng' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng' },
            { name: 'MaNAG', type: 'char(5)', fk: 'NHIEPANHGIA(MaNAG)', desc: 'Mã nhiếp ảnh gia phụ trách' },
            { name: 'MaGoi', type: 'char(5)', fk: 'GOICHUP(MaGoi)', desc: 'Mã gói chụp' },
            { name: 'NgayKy', type: 'smalldatetime', desc: 'Ngày ký hợp đồng' },
            { name: 'NgayChup', type: 'smalldatetime', desc: 'Ngày thực hiện chụp' },
            { name: 'TienGoi', type: 'money', desc: 'Tiền gói chụp (VNĐ)' },
            { name: 'TienTrangPhuc', type: 'money', desc: 'Tổng tiền thuê trang phục (VNĐ)' },
            { name: 'TongTien', type: 'money', desc: 'Tổng tiền hợp đồng = TienGoi + TienTrangPhuc' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Đã thanh toán, Chưa thanh toán)' },
          ],
        },
        {
          name: 'CHITIETTP',
          description: 'Lưu trữ chi tiết trang phục thuê theo từng hợp đồng',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, fk: 'HOPDONGCHUP(MaHD)', desc: 'Mã hợp đồng' },
            { name: 'MaTP', type: 'char(5)', pk: true, fk: 'TRANGPHUC(MaTP)', desc: 'Mã trang phục' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng thuê' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền thuê trang phục (VNĐ)' },
          ],
        },
      ],
      ddlSql: `
CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    DiaChi nvarchar(100),
    Email varchar(50)
);

CREATE TABLE NHIEPANHGIA (
    MaNAG char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    ChuyenMon nvarchar(30),
    KinhNghiem int
);

CREATE TABLE GOICHUP (
    MaGoi char(5) PRIMARY KEY,
    TenGoi nvarchar(50),
    LoaiGoi nvarchar(30),
    GiaGoi money
);

CREATE TABLE TRANGPHUC (
    MaTP char(5) PRIMARY KEY,
    TenTP nvarchar(50),
    LoaiTP nvarchar(30),
    GiaThue money
);

CREATE TABLE HOPDONGCHUP (
    MaHD char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaNAG char(5) FOREIGN KEY REFERENCES NHIEPANHGIA(MaNAG),
    MaGoi char(5) FOREIGN KEY REFERENCES GOICHUP(MaGoi),
    NgayKy smalldatetime,
    NgayChup smalldatetime,
    TienGoi money,
    TienTrangPhuc money,
    TongTien money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETTP (
    MaHD char(5) FOREIGN KEY REFERENCES HOPDONGCHUP(MaHD),
    MaTP char(5) FOREIGN KEY REFERENCES TRANGPHUC(MaTP),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaTP)
);`,
      sampleSeedSql: `
INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Hoàng Minh', '0901112201', N'Quận 1, TP.HCM', 'minhnh@gmail.com'),
  ('KH002', N'Trần Thị Lan Anh', '0901112202', N'Quận 3, TP.HCM', 'lananh@gmail.com'),
  ('KH003', N'Lê Quốc Khánh', '0901112203', N'TP. Thủ Đức, TP.HCM', 'khanhlq@gmail.com'),
  ('KH004', N'Phạm Thảo Vy', '0901112204', N'Quận Bình Thạnh, TP.HCM', 'vypt@gmail.com'),
  ('KH005', N'Võ Thành Đạt', '0901112205', N'Quận 7, TP.HCM', 'datvt@gmail.com'),
  ('KH006', N'Đặng Ngọc Hân', '0901112206', N'Quận 10, TP.HCM', 'handn@gmail.com');

INSERT INTO NHIEPANHGIA VALUES
  ('NA001', N'Phan Văn Hùng', '0912001101', N'Ảnh cưới', 8),
  ('NA002', N'Bùi Thị Mỹ Linh', '0912001102', N'Kỷ yếu', 5),
  ('NA003', N'Ngô Gia Huy', '0912001103', N'Ảnh cưới', 6),
  ('NA004', N'Đỗ Minh Tuấn', '0912001104', N'Chân dung', 4),
  ('NA005', N'Huỳnh Bảo Trâm', '0912001105', N'Sự kiện', 7);

INSERT INTO GOICHUP VALUES
  ('GC001', N'Ảnh cưới Ngoại cảnh Đà Lạt', N'Ảnh cưới', 15000000),
  ('GC002', N'Ảnh cưới Studio Luxury', N'Ảnh cưới', 10000000),
  ('GC003', N'Ảnh cưới Tiết kiệm', N'Ảnh cưới', 7500000),
  ('GC004', N'Kỷ yếu Thanh xuân', N'Kỷ yếu', 5000000),
  ('GC005', N'Chân dung Nghệ thuật', N'Chân dung', 3000000),
  ('GC006', N'Quay chụp Sự kiện Doanh nghiệp', N'Sự kiện', 12000000);

INSERT INTO TRANGPHUC VALUES
  ('TP001', N'Váy cưới Công chúa Ren Pháp', N'Váy cưới', 2500000),
  ('TP002', N'Vest Nam Cao cấp Ý', N'Vest', 1500000),
  ('TP003', N'Áo dài Cưới Gấm Đỏ', N'Áo dài', 1200000),
  ('TP004', N'Áo dài Kỷ yếu Trắng', N'Áo dài', 300000),
  ('TP005', N'Bộ Phụ kiện Hoa cầm tay', N'Phụ kiện', 400000);

INSERT INTO HOPDONGCHUP VALUES
  ('HD001', 'KH001', 'NA001', 'GC001', '2025-02-10', '2025-02-20', 15000000, 4000000, 19000000, N'Đã thanh toán'),
  ('HD002', 'KH001', 'NA003', 'GC002', '2025-04-05', '2025-04-12', 10000000, 1200000, 11200000, N'Đã thanh toán'),
  ('HD003', 'KH002', 'NA002', 'GC004', '2025-03-15', '2025-03-25', 5000000, 900000, 5900000, N'Đã thanh toán'),
  ('HD004', 'KH002', 'NA001', 'GC001', '2025-05-01', '2025-05-15', 15000000, 2500000, 17500000, N'Đã thanh toán'),
  ('HD005', 'KH003', 'NA002', 'GC004', '2025-06-10', '2025-06-15', 5000000, 1500000, 6500000, N'Đã thanh toán'),
  ('HD006', 'KH004', 'NA004', 'GC005', '2025-07-02', '2025-07-05', 3000000, 0, 3000000, N'Đã thanh toán'),
  ('HD007', 'KH005', 'NA001', 'GC003', '2024-11-10', '2024-11-20', 7500000, 1200000, 8700000, N'Đã thanh toán'),
  ('HD008', 'KH006', 'NA003', 'GC001', '2025-08-01', '2025-08-18', 15000000, 0, 15000000, N'Chưa thanh toán');

INSERT INTO CHITIETTP VALUES
  ('HD001', 'TP001', 1, 2500000),
  ('HD001', 'TP002', 1, 1500000),
  ('HD002', 'TP003', 1, 1200000),
  ('HD003', 'TP004', 3, 900000),
  ('HD004', 'TP001', 1, 2500000),
  ('HD005', 'TP004', 5, 1500000),
  ('HD007', 'TP003', 1, 1200000);`,
      hiddenSeedSql: `
INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Hoàng Minh', '0901112201', N'Quận 1, TP.HCM', 'minhnh@gmail.com'),
  ('KH002', N'Trần Thị Lan Anh', '0901112202', N'Quận 3, TP.HCM', 'lananh@gmail.com'),
  ('KH003', N'Lê Quốc Khánh', '0901112203', N'TP. Thủ Đức, TP.HCM', 'khanhlq@gmail.com'),
  ('KH004', N'Phạm Thảo Vy', '0901112204', N'Quận Bình Thạnh, TP.HCM', 'vypt@gmail.com'),
  ('KH005', N'Võ Thành Đạt', '0901112205', N'Quận 7, TP.HCM', 'datvt@gmail.com'),
  ('KH006', N'Đặng Ngọc Hân', '0901112206', N'Quận 10, TP.HCM', 'handn@gmail.com'),
  ('KH007', N'Bùi Quang Vinh', '0901112207', N'Quận 5, TP.HCM', 'vinhbq@gmail.com'),
  ('KH008', N'Lý Thanh Trúc', '0901112208', N'Quận Tân Bình, TP.HCM', 'truclt@gmail.com'),
  ('KH009', N'Trương Minh Đức', '0901112209', N'Quận Gò Vấp, TP.HCM', 'ductm@gmail.com');

INSERT INTO NHIEPANHGIA VALUES
  ('NA001', N'Phan Văn Hùng', '0912001101', N'Ảnh cưới', 8),
  ('NA002', N'Bùi Thị Mỹ Linh', '0912001102', N'Kỷ yếu', 5),
  ('NA003', N'Ngô Gia Huy', '0912001103', N'Ảnh cưới', 6),
  ('NA004', N'Đỗ Minh Tuấn', '0912001104', N'Chân dung', 4),
  ('NA005', N'Huỳnh Bảo Trâm', '0912001105', N'Sự kiện', 7),
  ('NA006', N'Tạ Hoàng Sơn', '0912001106', N'Kỷ yếu', 3);

INSERT INTO GOICHUP VALUES
  ('GC001', N'Ảnh cưới Ngoại cảnh Đà Lạt', N'Ảnh cưới', 15000000),
  ('GC002', N'Ảnh cưới Studio Luxury', N'Ảnh cưới', 10000000),
  ('GC003', N'Ảnh cưới Biển Phú Quốc', N'Ảnh cưới', 20000000),
  ('GC004', N'Ảnh cưới Tiết kiệm', N'Ảnh cưới', 8000000),
  ('GC005', N'Kỷ yếu Thanh xuân', N'Kỷ yếu', 5000000),
  ('GC006', N'Kỷ yếu Đại học VIP', N'Kỷ yếu', 11000000),
  ('GC007', N'Chân dung Nghệ thuật', N'Chân dung', 3000000);

INSERT INTO TRANGPHUC VALUES
  ('TP001', N'Váy cưới Công chúa Ren Pháp', N'Váy cưới', 2500000),
  ('TP002', N'Vest Nam Cao cấp Ý', N'Vest', 1500000),
  ('TP003', N'Áo dài Cưới Gấm Đỏ', N'Áo dài', 1200000),
  ('TP004', N'Áo dài Kỷ yếu Trắng', N'Áo dài', 300000),
  ('TP005', N'Bộ Phụ kiện Hoa cầm tay', N'Phụ kiện', 400000);

INSERT INTO HOPDONGCHUP VALUES
  ('HD001', 'KH001', 'NA001', 'GC001', '2025-01-15', '2025-01-25', 15000000, 4000000, 19000000, N'Đã thanh toán'),
  ('HD002', 'KH001', 'NA001', 'GC002', '2025-03-10', '2025-03-20', 10000000, 1200000, 11200000, N'Đã thanh toán'),
  ('HD003', 'KH001', 'NA003', 'GC003', '2025-06-01', '2025-06-15', 20000000, 2500000, 22500000, N'Đã thanh toán'),
  ('HD004', 'KH002', 'NA001', 'GC001', '2025-02-12', '2025-02-20', 15000000, 2500000, 17500000, N'Đã thanh toán'),
  ('HD005', 'KH002', 'NA003', 'GC002', '2025-04-12', '2025-04-20', 10000000, 900000, 10900000, N'Đã thanh toán'),
  ('HD006', 'KH002', 'NA002', 'GC006', '2025-05-12', '2025-05-22', 11000000, 1200000, 12200000, N'Đã thanh toán'),
  ('HD007', 'KH003', 'NA002', 'GC005', '2025-03-20', '2025-03-28', 5000000, 600000, 5600000, N'Đã thanh toán'),
  ('HD008', 'KH003', 'NA002', 'GC006', '2025-07-05', '2025-07-15', 11000000, 900000, 11900000, N'Chưa thanh toán'),
  ('HD009', 'KH004', 'NA004', 'GC007', '2025-04-02', '2025-04-05', 3000000, 0, 3000000, N'Đã thanh toán'),
  ('HD010', 'KH005', 'NA001', 'GC003', '2025-05-10', '2025-05-25', 20000000, 0, 20000000, N'Đã thanh toán'),
  ('HD011', 'KH006', 'NA003', 'GC001', '2025-08-01', '2025-08-20', 15000000, 0, 15000000, N'Chưa thanh toán'),
  ('HD012', 'KH007', 'NA002', 'GC005', '2024-11-05', '2024-11-15', 5000000, 900000, 5900000, N'Đã thanh toán'),
  ('HD013', 'KH008', 'NA005', 'GC004', '2025-09-01', '2025-09-10', 8000000, 800000, 8800000, N'Đã thanh toán'),
  ('HD014', 'KH008', 'NA001', 'GC001', '2025-10-01', '2025-10-15', 15000000, 0, 15000000, N'Đã thanh toán'),
  ('HD015', 'KH008', 'NA003', 'GC002', '2025-10-20', '2025-10-30', 10000000, 0, 10000000, N'Đã thanh toán'),
  ('HD016', 'KH008', 'NA001', 'GC003', '2025-11-05', '2025-11-15', 20000000, 0, 20000000, N'Đã thanh toán');

INSERT INTO CHITIETTP VALUES
  ('HD001', 'TP001', 1, 2500000),
  ('HD001', 'TP002', 1, 1500000),
  ('HD002', 'TP003', 1, 1200000),
  ('HD003', 'TP001', 1, 2500000),
  ('HD004', 'TP001', 1, 2500000),
  ('HD005', 'TP004', 3, 900000),
  ('HD006', 'TP004', 4, 1200000),
  ('HD007', 'TP004', 2, 600000),
  ('HD008', 'TP004', 3, 900000),
  ('HD012', 'TP004', 3, 900000),
  ('HD013', 'TP005', 2, 800000);`,
      zeroInjectSql: `
INSERT INTO KHACHHANG VALUES
  ('Z9001', N'Trịnh Văn Rỗng', '0909990001', N'Quận 12, TP.HCM', NULL);
INSERT INTO NHIEPANHGIA VALUES
  ('Z9002', N'Phan Thị Chưa Chụp', '0909990002', N'Kỷ yếu', 2);`,
      leafTables: ['CHITIETTP', 'HOPDONGCHUP'],
      derivedColumns: ['TienGoi', 'TienTrangPhuc', 'TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT18_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Tạo CSDL QLSTU với 6 quan hệ, khóa chính và khóa ngoại',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLSTU" bao gồm 6 quan hệ: KHACHHANG, NHIEPANHGIA, GOICHUP, TRANGPHUC, HOPDONGCHUP và CHITIETTP theo đúng bảng mô tả thuộc tính. Khai báo đầy đủ khóa chính (chú ý khóa chính tổ hợp của CHITIETTP) và toàn bộ khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE DATABASE QLSTU;
GO
USE QLSTU;
GO

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    DiaChi nvarchar(100),
    Email varchar(50)
);

CREATE TABLE NHIEPANHGIA (
    MaNAG char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    ChuyenMon nvarchar(30),
    KinhNghiem int
);

CREATE TABLE GOICHUP (
    MaGoi char(5) PRIMARY KEY,
    TenGoi nvarchar(50),
    LoaiGoi nvarchar(30),
    GiaGoi money
);

CREATE TABLE TRANGPHUC (
    MaTP char(5) PRIMARY KEY,
    TenTP nvarchar(50),
    LoaiTP nvarchar(30),
    GiaThue money
);

CREATE TABLE HOPDONGCHUP (
    MaHD char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaNAG char(5) FOREIGN KEY REFERENCES NHIEPANHGIA(MaNAG),
    MaGoi char(5) FOREIGN KEY REFERENCES GOICHUP(MaGoi),
    NgayKy smalldatetime,
    NgayChup smalldatetime,
    TienGoi money,
    TienTrangPhuc money,
    TongTien money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETTP (
    MaHD char(5) FOREIGN KEY REFERENCES HOPDONGCHUP(MaHD),
    MaTP char(5) FOREIGN KEY REFERENCES TRANGPHUC(MaTP),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaTP)
);`,
        hint: 'Tạo 4 bảng cha KHACHHANG, NHIEPANHGIA, GOICHUP, TRANGPHUC trước, sau đó tạo HOPDONGCHUP (3 khóa ngoại) và cuối cùng là CHITIETTP với khóa chính tổ hợp (MaHD, MaTP).',
        trapWarning:
          'Bảng CHITIETTP có khóa chính tổ hợp (MaHD, MaTP) — không khai báo PRIMARY KEY riêng trên từng cột.',
      },
      {
        id: 'LT18_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['HOPDONGCHUP'],
        strictNull: false,
        title: 'Ràng buộc Ngày ký hợp đồng <= Ngày chụp',
        prompt:
          'Hiện thực ràng buộc toàn vẹn: Ngày ký hợp đồng (NgayKy) không được lớn hơn ngày thực hiện chụp (NgayChup).',
        starterSql: '',
        solutionSql: `ALTER TABLE HOPDONGCHUP
ADD CONSTRAINT CK_HOPDONGCHUP_NgayKy CHECK (NgayKy <= NgayChup);`,
        hint: 'Dùng ALTER TABLE HOPDONGCHUP ADD CONSTRAINT ... CHECK (NgayKy <= NgayChup).',
        trapWarning:
          '"Không được lớn hơn" cho phép ký hợp đồng và chụp ngay trong cùng ngày, nên phải dùng <= thay vì <.',
        checkTests: [
          {
            name: 'Chấp nhận NgayKy < NgayChup (ký trước 10 ngày)',
            sql: "INSERT INTO HOPDONGCHUP VALUES ('HD901', 'KH001', 'NA001', 'GC001', '2025-05-01', '2025-05-11', 15000000, 0, 15000000, N'Chưa thanh toán');",
          },
          {
            name: 'Chấp nhận biên NgayKy = NgayChup (ký và chụp cùng ngày)',
            sql: "INSERT INTO HOPDONGCHUP VALUES ('HD902', 'KH001', 'NA001', 'GC001', '2025-05-11', '2025-05-11', 15000000, 0, 15000000, N'Chưa thanh toán');",
          },
          {
            name: 'Chặn NgayKy > NgayChup lệch 1 ngày',
            sql: "INSERT INTO HOPDONGCHUP VALUES ('HD903', 'KH001', 'NA001', 'GC001', '2025-05-12', '2025-05-11', 15000000, 0, 15000000, N'Chưa thanh toán');",
          },
          {
            name: 'Chặn UPDATE làm NgayKy > NgayChup',
            sql: "UPDATE HOPDONGCHUP SET NgayKy = '2025-02-25' WHERE MaHD = 'HD001';",
          },
          {
            name: 'Chấp nhận UPDATE giữ NgayKy = NgayChup',
            sql: "UPDATE HOPDONGCHUP SET NgayKy = '2025-02-20' WHERE MaHD = 'HD001';",
          },
        ],
      },
      {
        id: 'LT18_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['GOICHUP'],
        strictNull: false,
        title: 'Ràng buộc miền giá trị Loại gói chụp',
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Loại gói chụp (LoaiGoi) chỉ nhận một trong các giá trị ‘Ảnh cưới’, ‘Kỷ yếu’, ‘Chân dung’ hoặc ‘Sự kiện’.",
        starterSql: '',
        solutionSql: `ALTER TABLE GOICHUP
ADD CONSTRAINT CK_GOICHUP_LoaiGoi
CHECK (LoaiGoi IN (N'Ảnh cưới', N'Kỷ yếu', N'Chân dung', N'Sự kiện'));`,
        hint: "Dùng CHECK (LoaiGoi IN (N'Ảnh cưới', N'Kỷ yếu', N'Chân dung', N'Sự kiện')) trên bảng GOICHUP.",
        trapWarning:
          'Luôn thêm tiền tố N trước chuỗi tiếng Việt có dấu và viết chính xác dấu câu, chữ hoa/thường.',
        checkTests: [
          {
            name: "Chấp nhận 'Ảnh cưới'",
            sql: "INSERT INTO GOICHUP VALUES ('GC901', N'Gói Test 1', N'Ảnh cưới', 12000000);",
          },
          {
            name: "Chấp nhận 'Kỷ yếu'",
            sql: "INSERT INTO GOICHUP VALUES ('GC902', N'Gói Test 2', N'Kỷ yếu', 5000000);",
          },
          {
            name: "Chấp nhận 'Chân dung'",
            sql: "INSERT INTO GOICHUP VALUES ('GC903', N'Gói Test 3', N'Chân dung', 3000000);",
          },
          {
            name: "Chấp nhận 'Sự kiện'",
            sql: "INSERT INTO GOICHUP VALUES ('GC904', N'Gói Test 4', N'Sự kiện', 9000000);",
          },
          {
            name: "Chặn giá trị ngoài danh mục 'Gia đình'",
            sql: "INSERT INTO GOICHUP VALUES ('GC905', N'Gói Test 5', N'Gia đình', 4000000);",
          },
          {
            name: "Chặn UPDATE sang chuỗi không dấu 'Anh cuoi'",
            sql: "UPDATE GOICHUP SET LoaiGoi = N'Anh cuoi' WHERE MaGoi = 'GC001';",
          },
        ],
      },
      {
        id: 'LT18_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger FOR DELETE: Cập nhật TienTrangPhuc = ISNULL(SUM(ThanhTien), 0)',
        prompt:
          'Tổng tiền thuê trang phục (TienTrangPhuc) của mỗi hợp đồng chụp bằng tổng thành tiền (ThanhTien) của các chi tiết thuê trang phục thuộc hợp đồng đó. Hãy viết trigger để tự động cập nhật lại TienTrangPhuc khi xóa chi tiết thuê trang phục (nếu hợp đồng không còn chi tiết nào thì TienTrangPhuc bằng 0).',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETTP_Delete
ON CHITIETTP
FOR DELETE
AS
BEGIN
    UPDATE HOPDONGCHUP
    SET TienTrangPhuc = (
        SELECT ISNULL(SUM(ct.ThanhTien), 0)
        FROM CHITIETTP ct
        WHERE ct.MaHD = HOPDONGCHUP.MaHD
    )
    WHERE MaHD IN (SELECT MaHD FROM deleted);
END;`,
        alternateOracleSqls: [
          `CREATE TRIGGER TRG_CHITIETTP_Delete_SyncTong
ON CHITIETTP
FOR DELETE
AS
BEGIN
    UPDATE HOPDONGCHUP
    SET TienTrangPhuc = (
            SELECT ISNULL(SUM(ct.ThanhTien), 0)
            FROM CHITIETTP ct
            WHERE ct.MaHD = HOPDONGCHUP.MaHD
        ),
        TongTien = TienGoi + (
            SELECT ISNULL(SUM(ct.ThanhTien), 0)
            FROM CHITIETTP ct
            WHERE ct.MaHD = HOPDONGCHUP.MaHD
        )
    WHERE MaHD IN (SELECT MaHD FROM deleted);
END;`,
        ],
        hint: 'Gắn Trigger FOR DELETE trên CHITIETTP, dùng ISNULL(SUM(ct.ThanhTien), 0) để tránh kết quả NULL khi xóa dòng chi tiết cuối cùng của hợp đồng.',
        trapWarning:
          'Hai bẫy lớn nhất của Trigger DELETE: (1) Quên ISNULL(..., 0) khiến TienTrangPhuc thành NULL khi xóa sạch chi tiết; (2) Dùng biến đơn @MaHD làm sót hợp đồng khi xóa nhiều dòng cùng lúc.',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: xóa TP002 (1,500,000) khỏi HD001 (4,000,000 -> 2,500,000)',
            actions: ["DELETE FROM CHITIETTP WHERE MaHD = 'HD001' AND MaTP = 'TP002';"],
          },
          {
            name: 'Xóa sạch về 0 (bẫy NULL): xóa chi tiết duy nhất TP003 khỏi HD002 -> TienTrangPhuc = 0',
            actions: ["DELETE FROM CHITIETTP WHERE MaHD = 'HD002' AND MaTP = 'TP003';"],
          },
          {
            name: 'Xóa tất cả chi tiết của cùng 1 hợp đồng HD001 trong 1 lệnh DELETE -> 0',
            actions: ["DELETE FROM CHITIETTP WHERE MaHD = 'HD001';"],
          },
          {
            name: 'Đa dòng batch trên 2 hợp đồng khác nhau (xóa TP001 của HD001 và HD004)',
            actions: ["DELETE FROM CHITIETTP WHERE MaTP = 'TP001';"],
          },
          {
            name: 'Xóa liên tiếp 2 dòng trên HD001 cho đến khi còn 0',
            actions: [
              "DELETE FROM CHITIETTP WHERE MaHD = 'HD001' AND MaTP = 'TP001';",
              "DELETE FROM CHITIETTP WHERE MaHD = 'HD001' AND MaTP = 'TP002';",
            ],
          },
          {
            name: 'Xóa điều kiện không khớp dòng nào (0 rows affected) giữ nguyên toàn bộ bảng',
            actions: ["DELETE FROM CHITIETTP WHERE MaHD = 'HD999';"],
          },
        ],
      },
      {
        id: 'LT18_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Nhiếp ảnh gia chuyên môn 'Ảnh cưới' và khách hàng ký hợp đồng năm 2025",
        prompt:
          "Liệt kê thông tin các nhiếp ảnh gia (mã, họ tên) có chuyên môn ‘Ảnh cưới’ cùng với thông tin khách hàng (mã, họ tên) đã ký hợp đồng chụp với nhiếp ảnh gia đó trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT nag.MaNAG, nag.HoTen, kh.MaKH, kh.HoTen
FROM NHIEPANHGIA nag
JOIN HOPDONGCHUP hd ON nag.MaNAG = hd.MaNAG
JOIN KHACHHANG kh ON hd.MaKH = kh.MaKH
WHERE nag.ChuyenMon = N'Ảnh cưới'
  AND YEAR(hd.NgayKy) = 2025;`,
        hint: "Kết 3 bảng NHIEPANHGIA - HOPDONGCHUP - KHACHHANG, lọc ChuyenMon = N'Ảnh cưới' và YEAR(NgayKy) = 2025, dùng DISTINCT để tránh lặp cặp (nhiếp ảnh gia, khách hàng).",
        trapWarning:
          'Một khách hàng có thể ký nhiều hợp đồng với cùng 1 nhiếp ảnh gia trong năm 2025 — quên DISTINCT sẽ bị dư dòng!',
      },
      {
        id: 'LT18_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXCEPT',
        ordered: false,
        title: 'Khách hàng ký HĐ năm 2025 nhưng không có HĐ nào thuê trang phục SL >= 3',
        prompt:
          'Tìm các khách hàng (mã, họ tên) đã ký hợp đồng chụp trong năm 2025 nhưng không có hợp đồng nào thuê trang phục với số lượng từ 3 trở lên.',
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN HOPDONGCHUP hd ON kh.MaKH = hd.MaKH
WHERE YEAR(hd.NgayKy) = 2025
EXCEPT
SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN HOPDONGCHUP hd ON kh.MaKH = hd.MaKH
JOIN CHITIETTP ct ON hd.MaHD = ct.MaHD
WHERE ct.SoLuong >= 3;`,
        hint: 'Lấy tập khách hàng có hợp đồng ký năm 2025 rồi dùng EXCEPT loại bỏ những khách hàng từng có dòng CHITIETTP với SoLuong >= 3.',
        trapWarning:
          'Không viết INNER JOIN CHITIETTP rồi lọc WHERE ct.SoLuong < 3! Làm vậy sẽ bỏ sót khách hàng không thuê trang phục nào và để lọt khách có 1 dòng SL = 1 kèm 1 dòng SL = 3.',
      },
      {
        id: 'LT18_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'PHÉP CHIA',
        ordered: false,
        title: "Phép chia: Khách hàng ký HĐ TẤT CẢ gói chụp 'Ảnh cưới' giá >= 10,000,000",
        prompt:
          "Tìm các khách hàng (mã, họ tên) đã ký hợp đồng chụp tất cả các gói chụp thuộc loại ‘Ảnh cưới’ có giá gói từ 10,000,000 VNĐ trở lên.",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
WHERE NOT EXISTS (
    SELECT 1
    FROM GOICHUP g
    WHERE g.LoaiGoi = N'Ảnh cưới'
      AND g.GiaGoi >= 10000000
      AND NOT EXISTS (
          SELECT 1
          FROM HOPDONGCHUP hd
          WHERE hd.MaKH = kh.MaKH
            AND hd.MaGoi = g.MaGoi
      )
);`,
        hint: "Dùng 2 tầng NOT EXISTS: tập bị chia là KHACHHANG, tập chia là GOICHUP (LoaiGoi = N'Ảnh cưới' AND GiaGoi >= 10000000), bảng liên kết là HOPDONGCHUP.",
        trapWarning:
          'Nếu giải bằng COUNT(DISTINCT hd.MaGoi), nhớ lọc đúng g.LoaiGoi = N\'Ảnh cưới\' AND g.GiaGoi >= 10000000 trước khi đếm, tránh đếm nhầm gói Ảnh cưới giá dưới 10 triệu hoặc gói Kỷ yếu!',
      },
      {
        id: 'LT18_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN',
        ordered: false,
        title: "Với mỗi nhiếp ảnh gia, đếm HĐ đã thanh toán năm 2025 thuộc gói 'Kỷ yếu'",
        prompt:
          "Với mỗi nhiếp ảnh gia, hãy cho biết số lượng hợp đồng đã được thanh toán ký trong năm 2025 thuộc gói chụp loại ‘Kỷ yếu’. Thông tin hiển thị: Mã nhiếp ảnh gia, họ tên, số lượng.",
        starterSql: '',
        solutionSql: `SELECT nag.MaNAG, nag.HoTen, COUNT(g.MaGoi) AS SoLuong
FROM NHIEPANHGIA nag
LEFT JOIN HOPDONGCHUP hd
  ON nag.MaNAG = hd.MaNAG
  AND hd.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(hd.NgayKy) = 2025
LEFT JOIN GOICHUP g
  ON hd.MaGoi = g.MaGoi
  AND g.LoaiGoi = N'Kỷ yếu'
GROUP BY nag.MaNAG, nag.HoTen;`,
        hint: "Dùng LEFT JOIN từ NHIEPANHGIA sang HOPDONGCHUP (đặt điều kiện Đã thanh toán và năm 2025 trong ON), tiếp tục LEFT JOIN GOICHUP (đặt LoaiGoi = N'Kỷ yếu' trong ON) rồi đếm COUNT(g.MaGoi).",
        trapWarning:
          'Không đếm COUNT(hd.MaHD) vì hd có thể là hợp đồng gói Ảnh cưới (không khớp g.LoaiGoi = Kỷ yếu). Phải đếm COUNT(g.MaGoi) để chỉ tính đúng hợp đồng Kỷ yếu!',
      },
      {
        id: 'LT18_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Trong các khách có ít HĐ nhất, tìm khách đã thanh toán < 15,000,000 năm 2025',
        prompt:
          'Trong các khách hàng đã từng ký hợp đồng chụp có số lượng hợp đồng ít nhất, tìm khách hàng (mã, họ tên) có tổng số tiền đã thanh toán cho các hợp đồng ký trong năm 2025 ít hơn 15,000,000 VNĐ (kể cả trường hợp chưa thanh toán hợp đồng nào trong năm 2025).',
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
LEFT JOIN HOPDONGCHUP hd
  ON kh.MaKH = hd.MaKH
  AND hd.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(hd.NgayKy) = 2025
WHERE kh.MaKH IN (
    SELECT TOP (1) WITH TIES MaKH
    FROM HOPDONGCHUP
    GROUP BY MaKH
    ORDER BY COUNT(MaHD) ASC
)
GROUP BY kh.MaKH, kh.HoTen
HAVING ISNULL(SUM(hd.TongTien), 0) < 15000000;`,
        hint: 'Tìm tập khách hàng có số lượng hợp đồng ít nhất bằng TOP (1) WITH TIES ... ORDER BY COUNT(MaHD) ASC, sau đó LEFT JOIN với HOPDONGCHUP (đã thanh toán năm 2025) và lọc HAVING ISNULL(SUM(hd.TongTien), 0) < 15000000.',
        trapWarning:
          'Nếu dùng INNER JOIN HOPDONGCHUP, khách hàng đồng hạng ít HĐ nhất nhưng hợp đồng đó chưa thanh toán (hoặc ký năm 2024) sẽ bị loại oan dù tổng tiền đã thanh toán năm 2025 bằng 0 < 15 triệu!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT19: QLNS — QUẢN LÝ NHÀ SÁCH VÀ VĂN PHÒNG PHẨM
  // =========================================================================
  {
    id: 'LT19',
    code: 'ĐỀ LT19',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý nhà sách và văn phòng phẩm',
    dbName: 'QLNS',
    highlights: [
      'CHECK khoảng giá bán GiaBan BETWEEN 10000 AND 2000000',
      'Trigger FOR INSERT kiểm tra NgayLap >= NHANVIEN.NgayVL',
      "INTERSECT khách hàng mua cả 'Văn học' và 'Kinh tế' năm 2025",
      "Phép chia hóa đơn 2025 đã thanh toán mua TẤT CẢ sách 'Thiếu nhi' <= 80,000",
    ],
    pdfPath: 'De_Luyen_Tap_CSDL_TH_UIT_DeLT19.pdf',
    schema: {
      id: 'QLNS',
      name: 'Quản lý nhà sách và văn phòng phẩm (QLNS)',
      shortName: 'QL Nhà sách',
      description:
        'Lưu trữ thông tin thể loại, sách, khách hàng, nhân viên bán hàng, hóa đơn sách và chi tiết hóa đơn sách.',
      tables: [
        {
          name: 'THELOAI',
          description: 'Lưu trữ thông tin Thể loại sách / văn phòng phẩm',
          columns: [
            { name: 'MaTL', type: 'char(5)', pk: true, desc: 'Mã thể loại' },
            { name: 'TenTL', type: 'nvarchar(50)', desc: 'Tên thể loại (Văn học, Kinh tế, Kỹ năng sống, Thiếu nhi,...)' },
            { name: 'MoTa', type: 'nvarchar(100)', desc: 'Mô tả thể loại' },
          ],
        },
        {
          name: 'SACH',
          description: 'Lưu trữ thông tin Sách và văn phòng phẩm',
          columns: [
            { name: 'MaSach', type: 'char(5)', pk: true, desc: 'Mã sách' },
            { name: 'TenSach', type: 'nvarchar(100)', desc: 'Tên sách' },
            { name: 'MaTL', type: 'char(5)', fk: 'THELOAI(MaTL)', desc: 'Mã thể loại' },
            { name: 'TacGia', type: 'nvarchar(50)', desc: 'Tác giả / Nhà sản xuất' },
            { name: 'GiaBan', type: 'money', desc: 'Giá bán (VNĐ)' },
          ],
        },
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'DiaChi', type: 'nvarchar(100)', desc: 'Tỉnh/Thành phố cư trú (Tp.HCM, Hà Nội, Đà Nẵng,...)' },
            { name: 'LoaiKH', type: 'nvarchar(20)', desc: 'Loại khách hàng (Thường, Thân thiết, VIP)' },
          ],
        },
        {
          name: 'NHANVIEN',
          description: 'Lưu trữ thông tin Nhân viên nhà sách',
          columns: [
            { name: 'MaNV', type: 'char(5)', pk: true, desc: 'Mã nhân viên' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên nhân viên' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'NgayVL', type: 'smalldatetime', desc: 'Ngày vào làm' },
            { name: 'ChucVu', type: 'nvarchar(30)', desc: 'Chức vụ' },
          ],
        },
        {
          name: 'HOADONSACH',
          description: 'Lưu trữ thông tin Hóa đơn mua sách',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, desc: 'Mã hóa đơn' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng' },
            { name: 'MaNV', type: 'char(5)', fk: 'NHANVIEN(MaNV)', desc: 'Mã nhân viên lập hóa đơn' },
            { name: 'NgayLap', type: 'smalldatetime', desc: 'Ngày lập hóa đơn' },
            { name: 'TongTien', type: 'money', desc: 'Tổng tiền hóa đơn (VNĐ)' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Đã thanh toán, Chưa thanh toán)' },
            { name: 'PhuongThucTT', type: 'nvarchar(20)', desc: 'Phương thức thanh toán (Tiền mặt, Chuyển khoản, Thẻ)' },
          ],
        },
        {
          name: 'CHITIETHDS',
          description: 'Lưu trữ chi tiết các sách trong hóa đơn',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, fk: 'HOADONSACH(MaHD)', desc: 'Mã hóa đơn' },
            { name: 'MaSach', type: 'char(5)', pk: true, fk: 'SACH(MaSach)', desc: 'Mã sách' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng mua' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền (VNĐ)' },
          ],
        },
      ],
      ddlSql: `
CREATE TABLE THELOAI (
    MaTL char(5) PRIMARY KEY,
    TenTL nvarchar(50),
    MoTa nvarchar(100)
);

CREATE TABLE SACH (
    MaSach char(5) PRIMARY KEY,
    TenSach nvarchar(100),
    MaTL char(5) FOREIGN KEY REFERENCES THELOAI(MaTL),
    TacGia nvarchar(50),
    GiaBan money
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    DiaChi nvarchar(100),
    LoaiKH nvarchar(20)
);

CREATE TABLE NHANVIEN (
    MaNV char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    NgayVL smalldatetime,
    ChucVu nvarchar(30)
);

CREATE TABLE HOADONSACH (
    MaHD char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaNV char(5) FOREIGN KEY REFERENCES NHANVIEN(MaNV),
    NgayLap smalldatetime,
    TongTien money,
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETHDS (
    MaHD char(5) FOREIGN KEY REFERENCES HOADONSACH(MaHD),
    MaSach char(5) FOREIGN KEY REFERENCES SACH(MaSach),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaSach)
);`,
      sampleSeedSql: `
INSERT INTO THELOAI VALUES
  ('TL001', N'Văn học', N'Tiểu thuyết, truyện ngắn Việt Nam và thế giới'),
  ('TL002', N'Kinh tế', N'Quản trị kinh doanh, tài chính, đầu tư'),
  ('TL003', N'Kỹ năng sống', N'Phát triển bản thân, giao tiếp, tư duy'),
  ('TL004', N'Thiếu nhi', N'Truyện tranh, cổ tích, kỹ năng cho trẻ'),
  ('TL005', N'Văn phòng phẩm', N'Bút, sổ tay, dụng cụ học tập');

INSERT INTO SACH VALUES
  ('SA001', N'Số Đỏ', 'TL001', N'Vũ Trọng Phụng', 95000),
  ('SA002', N'Nhà Giả Kim', 'TL001', N'Paulo Coelho', 110000),
  ('SA003', N'Cha Giàu Cha Nghèo', 'TL002', N'Robert Kiyosaki', 165000),
  ('SA004', N'Đắc Nhân Tâm', 'TL003', N'Dale Carnegie', 125000),
  ('SA005', N'Thói Quen Nguyên Tử', 'TL003', N'James Clear', 180000),
  ('SA006', N'Dế Mèn Phiêu Lưu Ký', 'TL004', N'Tô Hoài', 65000),
  ('SA007', N'Kính Vạn Hoa Tập 1', 'TL004', N'Nguyễn Nhật Ánh', 80000),
  ('SA008', N'Bách Khoa Toàn Thư Trẻ Em', 'TL004', N'DK Publishing', 150000);

INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Thanh Bình', '0902223301', N'Tp.HCM', N'VIP'),
  ('KH002', N'Trần Ngọc Diệp', '0902223302', N'Tp.HCM', N'Thân thiết'),
  ('KH003', N'Lê Minh Khôi', '0902223303', N'Hà Nội', N'VIP'),
  ('KH004', N'Phạm Hoài Nam', '0902223304', N'Tp.HCM', N'Thường'),
  ('KH005', N'Võ Thị Kim Ngân', '0902223305', N'Đà Nẵng', N'Thân thiết');

INSERT INTO NHANVIEN VALUES
  ('NV001', N'Đỗ Thị Thu Trang', '0913112201', '2022-03-01', N'Thu ngân'),
  ('NV002', N'Hoàng Văn Dũng', '0913112202', '2023-06-15', N'Bán hàng'),
  ('NV003', N'Bùi Ngọc Ánh', '0913112203', '2024-09-01', N'Bán hàng');

INSERT INTO HOADONSACH VALUES
  ('HD001', 'KH001', 'NV001', '2025-02-14', 560000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD002', 'KH001', 'NV002', '2025-04-20', 610000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD003', 'KH002', 'NV001', '2025-03-10', 290000, N'Đã thanh toán', N'Tiền mặt'),
  ('HD004', 'KH002', 'NV003', '2025-05-05', 330000, N'Đã thanh toán', N'Thẻ'),
  ('HD005', 'KH003', 'NV002', '2025-06-12', 425000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD006', 'KH005', 'NV001', '2024-12-01', 145000, N'Đã thanh toán', N'Tiền mặt');

INSERT INTO CHITIETHDS VALUES
  ('HD001', 'SA001', 2, 190000),
  ('HD001', 'SA004', 1, 125000),
  ('HD001', 'SA006', 1, 65000),
  ('HD001', 'SA007', 1, 80000),
  ('HD001', 'SA005', 1, 100000),
  ('HD002', 'SA003', 2, 330000),
  ('HD002', 'SA005', 1, 180000),
  ('HD002', 'SA002', 1, 100000),
  ('HD003', 'SA006', 2, 130000),
  ('HD003', 'SA007', 2, 160000),
  ('HD004', 'SA003', 2, 330000),
  ('HD005', 'SA001', 1, 95000),
  ('HD005', 'SA003', 2, 330000),
  ('HD006', 'SA006', 1, 65000),
  ('HD006', 'SA007', 1, 80000);`,
      hiddenSeedSql: `
INSERT INTO THELOAI VALUES
  ('TL001', N'Văn học', N'Tiểu thuyết, truyện ngắn'),
  ('TL002', N'Kinh tế', N'Quản trị kinh doanh, tài chính'),
  ('TL003', N'Kỹ năng sống', N'Phát triển bản thân'),
  ('TL004', N'Thiếu nhi', N'Truyện tranh, cổ tích'),
  ('TL005', N'Văn phòng phẩm', N'Bút, sổ tay');

INSERT INTO SACH VALUES
  ('SA001', N'Số Đỏ', 'TL001', N'Vũ Trọng Phụng', 95000),
  ('SA002', N'Nhà Giả Kim', 'TL001', N'Paulo Coelho', 110000),
  ('SA003', N'Cha Giàu Cha Nghèo', 'TL002', N'Robert Kiyosaki', 165000),
  ('SA004', N'Đắc Nhân Tâm', 'TL003', N'Dale Carnegie', 100000),
  ('SA005', N'Thói Quen Nguyên Tử', 'TL003', N'James Clear', 180000),
  ('SA006', N'Tư Duy Nhanh Và Chậm', 'TL003', N'Daniel Kahneman', 220000),
  ('SA007', N'Dế Mèn Phiêu Lưu Ký', 'TL004', N'Tô Hoài', 65000),
  ('SA008', N'Kính Vạn Hoa Tập 1', 'TL004', N'Nguyễn Nhật Ánh', 80000),
  ('SA009', N'Hoàng Tử Bé', 'TL004', N'Antoine de Saint-Exupéry', 55000),
  ('SA010', N'Bách Khoa Toàn Thư Trẻ Em', 'TL004', N'DK Publishing', 150000);

INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Thanh Bình', '0902223301', N'Tp.HCM', N'VIP'),
  ('KH002', N'Trần Ngọc Diệp', '0902223302', N'Tp.HCM', N'VIP'),
  ('KH003', N'Lê Minh Khôi', '0902223303', N'Tp.HCM', N'Thân thiết'),
  ('KH004', N'Phạm Hoài Nam', '0902223304', N'Tp.HCM', N'Thường'),
  ('KH005', N'Võ Thị Kim Ngân', '0902223305', N'Hà Nội', N'VIP'),
  ('KH006', N'Đặng Quang Hải', '0902223306', N'Đà Nẵng', N'Thân thiết'),
  ('KH007', N'Huỳnh Tấn Phát', '0902223307', N'Tp.HCM', N'VIP');

INSERT INTO NHANVIEN VALUES
  ('NV001', N'Đỗ Thị Thu Trang', '0913112201', '2022-03-01', N'Thu ngân'),
  ('NV002', N'Hoàng Văn Dũng', '0913112202', '2023-06-15', N'Bán hàng'),
  ('NV003', N'Bùi Ngọc Ánh', '0913112203', '2025-01-10', N'Bán hàng');

INSERT INTO HOADONSACH VALUES
  ('HD001', 'KH001', 'NV001', '2025-02-14', 420000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD002', 'KH001', 'NV002', '2025-04-20', 440000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD003', 'KH001', 'NV003', '2025-06-10', 360000, N'Đã thanh toán', N'Thẻ'),
  ('HD004', 'KH002', 'NV001', '2025-03-05', 330000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD005', 'KH002', 'NV002', '2025-05-15', 450000, N'Đã thanh toán', N'Tiền mặt'),
  ('HD006', 'KH002', 'NV003', '2025-08-01', 380000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD007', 'KH003', 'NV001', '2025-02-20', 200000, N'Đã thanh toán', N'Tiền mặt'),
  ('HD008', 'KH003', 'NV002', '2025-07-01', 200000, N'Chưa thanh toán', N'Chuyển khoản'),
  ('HD009', 'KH003', 'NV001', '2024-11-12', 300000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD010', 'KH005', 'NV001', '2024-10-15', 190000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD011', 'KH005', 'NV002', '2025-03-22', 330000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD012', 'KH006', 'NV003', '2025-09-10', 400000, N'Chưa thanh toán', N'Tiền mặt'),
  ('HD013', 'KH007', 'NV002', '2025-04-02', 550000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD014', 'KH007', 'NV001', '2025-06-18', 220000, N'Đã thanh toán', N'Tiền mặt');

INSERT INTO CHITIETHDS VALUES
  ('HD001', 'SA001', 2, 190000),
  ('HD001', 'SA007', 1, 65000),
  ('HD001', 'SA008', 1, 80000),
  ('HD001', 'SA009', 1, 55000),
  ('HD002', 'SA005', 1, 180000),
  ('HD002', 'SA006', 1, 220000),
  ('HD003', 'SA003', 2, 330000),
  ('HD004', 'SA002', 1, 110000),
  ('HD004', 'SA006', 1, 220000),
  ('HD005', 'SA003', 1, 165000),
  ('HD005', 'SA007', 1, 65000),
  ('HD005', 'SA008', 1, 80000),
  ('HD005', 'SA010', 1, 150000),
  ('HD006', 'SA004', 2, 200000),
  ('HD006', 'SA005', 1, 180000),
  ('HD007', 'SA007', 1, 65000),
  ('HD007', 'SA008', 1, 80000),
  ('HD007', 'SA009', 1, 55000),
  ('HD008', 'SA007', 1, 65000),
  ('HD008', 'SA008', 1, 80000),
  ('HD008', 'SA009', 1, 55000),
  ('HD009', 'SA007', 1, 65000),
  ('HD009', 'SA008', 1, 80000),
  ('HD009', 'SA009', 1, 55000),
  ('HD010', 'SA001', 2, 190000),
  ('HD011', 'SA003', 2, 330000),
  ('HD013', 'SA001', 1, 95000),
  ('HD013', 'SA003', 1, 165000),
  ('HD014', 'SA006', 1, 220000);`,
      zeroInjectSql: `
INSERT INTO KHACHHANG VALUES
  ('Z9001', N'Trịnh Văn Rỗng', '0909990011', N'Tp.HCM', N'Thường'),
  ('Z9002', N'Phan Thị Null', '0909990012', NULL, N'VIP');`,
      leafTables: ['CHITIETHDS', 'HOADONSACH'],
      derivedColumns: ['TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT19_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Tạo CSDL QLNS với 6 quan hệ, khóa chính và khóa ngoại',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLNS" bao gồm 6 quan hệ: THELOAI, SACH, KHACHHANG, NHANVIEN, HOADONSACH và CHITIETHDS theo đúng bảng mô tả thuộc tính. Khai báo đầy đủ khóa chính (chú ý khóa chính tổ hợp của CHITIETHDS) và toàn bộ khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE DATABASE QLNS;
GO
USE QLNS;
GO

CREATE TABLE THELOAI (
    MaTL char(5) PRIMARY KEY,
    TenTL nvarchar(50),
    MoTa nvarchar(100)
);

CREATE TABLE SACH (
    MaSach char(5) PRIMARY KEY,
    TenSach nvarchar(100),
    MaTL char(5) FOREIGN KEY REFERENCES THELOAI(MaTL),
    TacGia nvarchar(50),
    GiaBan money
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    DiaChi nvarchar(100),
    LoaiKH nvarchar(20)
);

CREATE TABLE NHANVIEN (
    MaNV char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    NgayVL smalldatetime,
    ChucVu nvarchar(30)
);

CREATE TABLE HOADONSACH (
    MaHD char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaNV char(5) FOREIGN KEY REFERENCES NHANVIEN(MaNV),
    NgayLap smalldatetime,
    TongTien money,
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETHDS (
    MaHD char(5) FOREIGN KEY REFERENCES HOADONSACH(MaHD),
    MaSach char(5) FOREIGN KEY REFERENCES SACH(MaSach),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaSach)
);`,
        hint: 'Tạo THELOAI, KHACHHANG, NHANVIEN trước, tiếp theo là SACH và HOADONSACH, cuối cùng là CHITIETHDS với PRIMARY KEY (MaHD, MaSach).',
        trapWarning:
          'Chú ý bảng SACH có khóa ngoại MaTL tham chiếu THELOAI(MaTL), còn CHITIETHDS có khóa chính tổ hợp (MaHD, MaSach).',
      },
      {
        id: 'LT19_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['SACH'],
        strictNull: false,
        title: 'Ràng buộc Giá bán sách từ 10,000 đến 2,000,000 VNĐ',
        prompt:
          'Hiện thực ràng buộc toàn vẹn: Giá bán (GiaBan) của mỗi quyển sách phải nằm trong khoảng từ 10,000 VNĐ đến 2,000,000 VNĐ.',
        starterSql: '',
        solutionSql: `ALTER TABLE SACH
ADD CONSTRAINT CK_SACH_GiaBan CHECK (GiaBan BETWEEN 10000 AND 2000000);`,
        hint: 'Dùng ALTER TABLE SACH ADD CONSTRAINT ... CHECK (GiaBan BETWEEN 10000 AND 2000000).',
        trapWarning:
          '"Từ ... đến ..." bao gồm cả hai đầu biên 10000 và 2000000, nên dùng BETWEEN 10000 AND 2000000 (hoặc >= 10000 AND <= 2000000).',
        checkTests: [
          {
            name: 'Chấp nhận biên dưới GiaBan = 10,000',
            sql: "INSERT INTO SACH VALUES ('SA901', N'Bút bi Thiên Long', 'TL005', N'Thiên Long', 10000);",
          },
          {
            name: 'Chấp nhận biên trên GiaBan = 2,000,000',
            sql: "INSERT INTO SACH VALUES ('SA902', N'Bộ Từ điển Bách khoa', 'TL001', N'NXB Trẻ', 2000000);",
          },
          {
            name: 'Chặn dưới biên GiaBan = 9,999',
            sql: "INSERT INTO SACH VALUES ('SA903', N'Tẩy chì', 'TL005', N'Thiên Long', 9999);",
          },
          {
            name: 'Chặn trên biên GiaBan = 2,000,001',
            sql: "INSERT INTO SACH VALUES ('SA904', N'Sách hiếm', 'TL001', N'Khuyết danh', 2000001);",
          },
          {
            name: 'Chặn UPDATE xuống giá âm -50,000',
            sql: "UPDATE SACH SET GiaBan = -50000 WHERE MaSach = 'SA001';",
          },
        ],
      },
      {
        id: 'LT19_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['HOADONSACH'],
        strictNull: false,
        title: 'Ràng buộc miền giá trị Phương thức thanh toán',
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Phương thức thanh toán (PhuongThucTT) của hóa đơn sách chỉ nhận một trong các giá trị ‘Tiền mặt’, ‘Chuyển khoản’ hoặc ‘Thẻ’.",
        starterSql: '',
        solutionSql: `ALTER TABLE HOADONSACH
ADD CONSTRAINT CK_HOADONSACH_PhuongThucTT
CHECK (PhuongThucTT IN (N'Tiền mặt', N'Chuyển khoản', N'Thẻ'));`,
        hint: "Dùng CHECK (PhuongThucTT IN (N'Tiền mặt', N'Chuyển khoản', N'Thẻ')) trên bảng HOADONSACH.",
        trapWarning:
          'Nhớ thêm tiền tố N trước các chuỗi tiếng Việt và không viết nhầm thành "Thẻ tín dụng" hay "Ví điện tử".',
        checkTests: [
          {
            name: "Chấp nhận 'Tiền mặt'",
            sql: "INSERT INTO HOADONSACH VALUES ('HD901', 'KH001', 'NV001', '2025-08-01', 100000, N'Đã thanh toán', N'Tiền mặt');",
          },
          {
            name: "Chấp nhận 'Chuyển khoản'",
            sql: "INSERT INTO HOADONSACH VALUES ('HD902', 'KH001', 'NV001', '2025-08-01', 100000, N'Đã thanh toán', N'Chuyển khoản');",
          },
          {
            name: "Chấp nhận 'Thẻ'",
            sql: "INSERT INTO HOADONSACH VALUES ('HD903', 'KH001', 'NV001', '2025-08-01', 100000, N'Đã thanh toán', N'Thẻ');",
          },
          {
            name: "Chặn giá trị ngoài danh mục 'Ví điện tử'",
            sql: "INSERT INTO HOADONSACH VALUES ('HD904', 'KH001', 'NV001', '2025-08-01', 100000, N'Đã thanh toán', N'Ví điện tử');",
          },
          {
            name: "Chặn UPDATE sang chuỗi không dấu 'The'",
            sql: "UPDATE HOADONSACH SET PhuongThucTT = N'The' WHERE MaHD = 'HD001';",
          },
        ],
      },
      {
        id: 'LT19_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger FOR INSERT: Kiểm tra NgayLap >= NHANVIEN.NgayVL',
        prompt:
          'Ngày lập hóa đơn (NgayLap) phải lớn hơn hoặc bằng ngày vào làm (NgayVL) của nhân viên lập hóa đơn đó. Hãy viết trigger kiểm tra ràng buộc trên cho thao tác thêm mới hóa đơn sách.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_HOADONSACH_Insert_NgayLap
ON HOADONSACH
FOR INSERT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM inserted i
        JOIN NHANVIEN nv ON i.MaNV = nv.MaNV
        WHERE i.NgayLap < nv.NgayVL
    )
    BEGIN
        RAISERROR(N'Ngày lập hóa đơn không được nhỏ hơn ngày vào làm của nhân viên.', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: 'Gắn Trigger FOR INSERT trên HOADONSACH, JOIN inserted với NHANVIEN theo MaNV, nếu EXISTS dòng có i.NgayLap < nv.NgayVL thì RAISERROR và ROLLBACK TRANSACTION.',
        trapWarning:
          'Không dùng biến đơn (@NgayLap, @NgayVL) để kiểm tra vì khi chèn nhiều hóa đơn cùng lúc (batch INSERT), dòng vi phạm ở vị trí bất kỳ có thể bị bỏ sót!',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: NgayLap > NgayVL (NV002 vào làm 2023-06-15, lập HĐ 2025-08-01)',
            actions: [
              "INSERT INTO HOADONSACH VALUES ('HD901', 'KH001', 'NV002', '2025-08-01', 200000, N'Đã thanh toán', N'Tiền mặt');",
            ],
          },
          {
            name: 'Biên hợp lệ: NgayLap = NgayVL (NV003 vào làm 2024-09-01, lập HĐ đúng 2024-09-01)',
            actions: [
              "INSERT INTO HOADONSACH VALUES ('HD902', 'KH001', 'NV003', '2024-09-01', 150000, N'Đã thanh toán', N'Thẻ');",
            ],
          },
          {
            name: 'Vi phạm off-by-one: NgayLap < NgayVL lệch 1 ngày (2024-08-31 < 2024-09-01) -> ROLLBACK',
            actions: [
              "INSERT INTO HOADONSACH VALUES ('HD903', 'KH001', 'NV003', '2024-08-31', 150000, N'Đã thanh toán', N'Tiền mặt');",
            ],
          },
          {
            name: 'Đa dòng batch: tất cả hợp lệ trên 2 nhân viên khác nhau',
            actions: [
              "INSERT INTO HOADONSACH VALUES ('HD904', 'KH001', 'NV001', '2025-07-01', 120000, N'Đã thanh toán', N'Chuyển khoản'), ('HD905', 'KH002', 'NV003', '2025-07-02', 250000, N'Đã thanh toán', N'Thẻ');",
            ],
          },
          {
            name: 'Đa dòng batch: 1 dòng hợp lệ + 1 dòng vi phạm -> ROLLBACK toàn bộ batch',
            actions: [
              "INSERT INTO HOADONSACH VALUES ('HD906', 'KH001', 'NV001', '2025-07-01', 120000, N'Đã thanh toán', N'Tiền mặt'), ('HD907', 'KH002', 'NV002', '2023-01-01', 250000, N'Đã thanh toán', N'Thẻ');",
            ],
          },
          {
            name: 'Vi phạm sâu: lập hóa đơn năm 2020 cho NV001 vào làm 2022 -> ROLLBACK',
            actions: [
              "INSERT INTO HOADONSACH VALUES ('HD908', 'KH003', 'NV001', '2020-05-10', 300000, N'Chưa thanh toán', N'Chuyển khoản');",
            ],
          },
        ],
      },
      {
        id: 'LT19_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Sách thể loại 'Kỹ năng sống' giá > 100,000 cùng hóa đơn năm 2025",
        prompt:
          "Liệt kê thông tin các quyển sách (mã sách, tên sách) thuộc thể loại ‘Kỹ năng sống’ có giá bán trên 100,000 VNĐ cùng với thông tin hóa đơn (mã hóa đơn, ngày lập) đã mua các quyển sách đó trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT s.MaSach, s.TenSach, hd.MaHD, hd.NgayLap
FROM SACH s
JOIN THELOAI tl ON s.MaTL = tl.MaTL
JOIN CHITIETHDS ct ON s.MaSach = ct.MaSach
JOIN HOADONSACH hd ON ct.MaHD = hd.MaHD
WHERE tl.TenTL = N'Kỹ năng sống'
  AND s.GiaBan > 100000
  AND YEAR(hd.NgayLap) = 2025;`,
        hint: "Kết 4 bảng SACH - THELOAI - CHITIETHDS - HOADONSACH, lọc TenTL = N'Kỹ năng sống', GiaBan > 100000 và YEAR(NgayLap) = 2025.",
        trapWarning:
          '"Trên 100,000 VNĐ" là dấu > 100000 (không lấy sách có giá đúng bằng 100,000 VNĐ).',
      },
      {
        id: 'LT19_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'INTERSECT',
        ordered: false,
        title: "Khách hàng mua sách cả hai thể loại 'Văn học' và 'Kinh tế' năm 2025",
        prompt:
          "Tìm các khách hàng (mã, họ tên) đã mua sách thuộc cả hai thể loại ‘Văn học’ và ‘Kinh tế’ trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN HOADONSACH hd ON kh.MaKH = hd.MaKH
JOIN CHITIETHDS ct ON hd.MaHD = ct.MaHD
JOIN SACH s ON ct.MaSach = s.MaSach
JOIN THELOAI tl ON s.MaTL = tl.MaTL
WHERE tl.TenTL = N'Văn học'
  AND YEAR(hd.NgayLap) = 2025
INTERSECT
SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN HOADONSACH hd ON kh.MaKH = hd.MaKH
JOIN CHITIETHDS ct ON hd.MaHD = ct.MaHD
JOIN SACH s ON ct.MaSach = s.MaSach
JOIN THELOAI tl ON s.MaTL = tl.MaTL
WHERE tl.TenTL = N'Kinh tế'
  AND YEAR(hd.NgayLap) = 2025;`,
        hint: "Dùng INTERSECT giao giữa tập khách mua sách 'Văn học' năm 2025 và tập khách mua sách 'Kinh tế' năm 2025.",
        trapWarning:
          'Phải đặt điều kiện YEAR(hd.NgayLap) = 2025 ở CẢ HAI vế của INTERSECT để loại khách mua Văn học năm 2024 và Kinh tế năm 2025!',
      },
      {
        id: 'LT19_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'PHÉP CHIA',
        ordered: false,
        title: "Phép chia: Hóa đơn 2025 đã thanh toán mua TẤT CẢ sách 'Thiếu nhi' <= 80,000",
        prompt:
          "Tìm các hóa đơn (mã hóa đơn, ngày lập) lập trong năm 2025 đã được thanh toán có mua tất cả các quyển sách thuộc thể loại ‘Thiếu nhi’ có giá bán từ 80,000 VNĐ trở xuống.",
        starterSql: '',
        solutionSql: `SELECT hd.MaHD, hd.NgayLap
FROM HOADONSACH hd
WHERE YEAR(hd.NgayLap) = 2025
  AND hd.TinhTrangTT = N'Đã thanh toán'
  AND NOT EXISTS (
      SELECT 1
      FROM SACH s
      JOIN THELOAI tl ON s.MaTL = tl.MaTL
      WHERE tl.TenTL = N'Thiếu nhi'
        AND s.GiaBan <= 80000
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETHDS ct
            WHERE ct.MaHD = hd.MaHD
              AND ct.MaSach = s.MaSach
        )
  );`,
        hint: "Tập bị chia là HOADONSACH (năm 2025 và Đã thanh toán), tập chia là SACH JOIN THELOAI (TenTL = N'Thiếu nhi' AND GiaBan <= 80000), bảng liên kết là CHITIETHDS.",
        trapWarning:
          'Nhớ lọc TinhTrangTT = N\'Đã thanh toán\' và YEAR(NgayLap) = 2025 trên tập bị chia; nếu giải bằng GROUP BY + HAVING COUNT, bắt buộc lọc đúng sách Thiếu nhi <= 80,000 trước khi đếm.',
      },
      {
        id: 'LT19_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN',
        ordered: false,
        title: "Với mỗi khách ở 'Tp.HCM', đếm hóa đơn đã thanh toán 'Chuyển khoản' năm 2025",
        prompt:
          "Với mỗi khách hàng có địa chỉ ở ‘Tp.HCM’, hãy cho biết số lượng hóa đơn đã được thanh toán bằng phương thức ‘Chuyển khoản’ trong năm 2025. Thông tin hiển thị: Mã khách hàng, họ tên khách hàng, số lượng.",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen, COUNT(hd.MaHD) AS SoLuong
FROM KHACHHANG kh
LEFT JOIN HOADONSACH hd
  ON kh.MaKH = hd.MaKH
  AND hd.TinhTrangTT = N'Đã thanh toán'
  AND hd.PhuongThucTT = N'Chuyển khoản'
  AND YEAR(hd.NgayLap) = 2025
WHERE kh.DiaChi = N'Tp.HCM'
GROUP BY kh.MaKH, kh.HoTen;`,
        hint: "Đặt kh.DiaChi = N'Tp.HCM' ở WHERE, còn các điều kiện lọc hóa đơn đặt trong mệnh đề ON của LEFT JOIN và đếm COUNT(hd.MaHD).",
        trapWarning:
          'Nếu đặt điều kiện của HOADONSACH trong WHERE hoặc dùng COUNT(*), khách hàng ở Tp.HCM chưa có hóa đơn phù hợp sẽ bị mất hoặc đếm sai thành 1!',
      },
      {
        id: 'LT19_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Trong các khách có nhiều hóa đơn nhất, tìm khách có SUM(TongTien) > 1,000,000 năm 2025',
        prompt:
          'Trong các khách hàng có số lượng hóa đơn mua sách nhiều nhất, tìm khách hàng (mã, họ tên) có tổng tiền (TongTien) của các hóa đơn lập trong năm 2025 lớn hơn 1,000,000 VNĐ.',
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN HOADONSACH hd ON kh.MaKH = hd.MaKH
WHERE YEAR(hd.NgayLap) = 2025
  AND kh.MaKH IN (
      SELECT TOP (1) WITH TIES MaKH
      FROM HOADONSACH
      GROUP BY MaKH
      ORDER BY COUNT(MaHD) DESC
  )
GROUP BY kh.MaKH, kh.HoTen
HAVING SUM(hd.TongTien) > 1000000;`,
        hint: 'Dùng truy vấn con TOP (1) WITH TIES ... ORDER BY COUNT(MaHD) DESC để tìm tập khách hàng đồng hạng nhiều hóa đơn nhất, sau đó lọc tổng TongTien năm 2025 > 1,000,000.',
        trapWarning:
          'Quên WITH TIES sẽ bỏ sót các khách hàng có cùng số hóa đơn nhiều nhất (tie-breaker).',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT20: QLTN — QUẢN LÝ TRUNG TÂM TIN HỌC VÀ CHỨNG CHỈ
  // =========================================================================
  {
    id: 'LT20',
    code: 'ĐỀ LT20',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý trung tâm tin học và chứng chỉ',
    dbName: 'QLTN',
    highlights: [
      'CHECK so sánh 2 cột ngày NgayBD <= NgayKT trên LOPHOC',
      'Trigger FOR UPDATE trên CHITIETLP cập nhật PHIEUTHULP.TongTien',
      "Phép chia học viên đăng ký TẤT CẢ lớp chứng chỉ 'IC3' có HocPhi <= 1,500,000",
      'HAVING COUNT >= 2 phiếu thu đã thanh toán -> MIN tổng tiền lệ phí năm 2025',
    ],
    pdfPath: 'De_Luyen_Tap_CSDL_TH_UIT_DeLT20.pdf',
    schema: {
      id: 'QLTN',
      name: 'Quản lý trung tâm tin học và chứng chỉ (QLTN)',
      shortName: 'QL Trung tâm tin học',
      description:
        'Lưu trữ thông tin học viên, giảng viên, lớp học chứng chỉ, danh mục lệ phí, phiếu thu lệ phí và chi tiết các khoản lệ phí.',
      tables: [
        {
          name: 'HOCVIEN',
          description: 'Lưu trữ thông tin Học viên',
          columns: [
            { name: 'MaHV', type: 'char(5)', pk: true, desc: 'Mã học viên' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên học viên' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày sinh' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'DiaChi', type: 'nvarchar(100)', desc: 'Tỉnh/Thành phố cư trú (Hà Nội, Tp.HCM, Đà Nẵng,...)' },
          ],
        },
        {
          name: 'GIANGVIEN',
          description: 'Lưu trữ thông tin Giảng viên',
          columns: [
            { name: 'MaGV', type: 'char(5)', pk: true, desc: 'Mã giảng viên' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên giảng viên' },
            { name: 'HocVi', type: 'nvarchar(30)', desc: 'Học vị (Cử nhân, Thạc sĩ, Tiến sĩ)' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'ChuyenMon', type: 'nvarchar(50)', desc: 'Chuyên môn giảng dạy' },
          ],
        },
        {
          name: 'LOPHOC',
          description: 'Lưu trữ thông tin Lớp học tin học và chứng chỉ',
          columns: [
            { name: 'MaLop', type: 'char(5)', pk: true, desc: 'Mã lớp học' },
            { name: 'TenLop', type: 'nvarchar(60)', desc: 'Tên lớp học' },
            { name: 'MaGV', type: 'char(5)', fk: 'GIANGVIEN(MaGV)', desc: 'Mã giảng viên phụ trách' },
            {
              name: 'LoaiChungChi',
              type: 'nvarchar(40)',
              desc: 'Loại chứng chỉ (MOS, IC3, Ứng dụng CNTT cơ bản, Ứng dụng CNTT nâng cao)',
            },
            { name: 'NgayBD', type: 'smalldatetime', desc: 'Ngày bắt đầu (khai giảng)' },
            { name: 'NgayKT', type: 'smalldatetime', desc: 'Ngày kết thúc' },
            { name: 'HocPhi', type: 'money', desc: 'Học phí khóa học (VNĐ)' },
          ],
        },
        {
          name: 'LEPHI',
          description: 'Lưu trữ danh mục các khoản Lệ phí',
          columns: [
            { name: 'MaLP', type: 'char(5)', pk: true, desc: 'Mã lệ phí' },
            { name: 'TenLP', type: 'nvarchar(60)', desc: 'Tên khoản lệ phí' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá (VNĐ)' },
          ],
        },
        {
          name: 'PHIEUTHULP',
          description: 'Lưu trữ thông tin Phiếu thu lệ phí đăng ký lớp học',
          columns: [
            { name: 'MaPT', type: 'char(5)', pk: true, desc: 'Mã phiếu thu' },
            { name: 'MaHV', type: 'char(5)', fk: 'HOCVIEN(MaHV)', desc: 'Mã học viên' },
            { name: 'MaLop', type: 'char(5)', fk: 'LOPHOC(MaLop)', desc: 'Mã lớp học đăng ký' },
            { name: 'NgayThu', type: 'smalldatetime', desc: 'Ngày thu lệ phí' },
            { name: 'TongTien', type: 'money', desc: 'Tổng tiền lệ phí (VNĐ)' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Đã thanh toán, Chưa thanh toán)' },
          ],
        },
        {
          name: 'CHITIETLP',
          description: 'Lưu trữ chi tiết các khoản lệ phí trong phiếu thu',
          columns: [
            { name: 'MaPT', type: 'char(5)', pk: true, fk: 'PHIEUTHULP(MaPT)', desc: 'Mã phiếu thu' },
            { name: 'MaLP', type: 'char(5)', pk: true, fk: 'LEPHI(MaLP)', desc: 'Mã khoản lệ phí' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền (VNĐ)' },
          ],
        },
      ],
      ddlSql: `
CREATE TABLE HOCVIEN (
    MaHV char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    NgaySinh smalldatetime,
    SoDT varchar(15),
    DiaChi nvarchar(100)
);

CREATE TABLE GIANGVIEN (
    MaGV char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    HocVi nvarchar(30),
    SoDT varchar(15),
    ChuyenMon nvarchar(50)
);

CREATE TABLE LOPHOC (
    MaLop char(5) PRIMARY KEY,
    TenLop nvarchar(60),
    MaGV char(5) FOREIGN KEY REFERENCES GIANGVIEN(MaGV),
    LoaiChungChi nvarchar(40),
    NgayBD smalldatetime,
    NgayKT smalldatetime,
    HocPhi money
);

CREATE TABLE LEPHI (
    MaLP char(5) PRIMARY KEY,
    TenLP nvarchar(60),
    DonGia money
);

CREATE TABLE PHIEUTHULP (
    MaPT char(5) PRIMARY KEY,
    MaHV char(5) FOREIGN KEY REFERENCES HOCVIEN(MaHV),
    MaLop char(5) FOREIGN KEY REFERENCES LOPHOC(MaLop),
    NgayThu smalldatetime,
    TongTien money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETLP (
    MaPT char(5) FOREIGN KEY REFERENCES PHIEUTHULP(MaPT),
    MaLP char(5) FOREIGN KEY REFERENCES LEPHI(MaLP),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaPT, MaLP)
);`,
      sampleSeedSql: `
INSERT INTO HOCVIEN VALUES
  ('HV001', N'Nguyễn Minh Anh', '2004-05-12', '0903334401', N'Hà Nội'),
  ('HV002', N'Trần Quốc Bảo', '2003-08-20', '0903334402', N'Hà Nội'),
  ('HV003', N'Lê Thị Hồng Nhung', '2005-01-15', '0903334403', N'Tp.HCM'),
  ('HV004', N'Phạm Đức Huy', '2004-11-02', '0903334404', N'Đà Nẵng'),
  ('HV005', N'Võ Ngọc Khánh', '2003-04-18', '0903334405', N'Hà Nội');

INSERT INTO GIANGVIEN VALUES
  ('GV001', N'Đặng Văn Hùng', N'Thạc sĩ', '0914223301', N'Tin học văn phòng MOS'),
  ('GV002', N'Bùi Thị Thanh Mai', N'Cử nhân', '0914223302', N'Chứng chỉ IC3'),
  ('GV003', N'Ngô Quang Minh', N'Tiến sĩ', '0914223303', N'Ứng dụng CNTT nâng cao'),
  ('GV004', N'Lý Hoàng Nam', N'Thạc sĩ', '0914223304', N'Tin học văn phòng MOS');

INSERT INTO LOPHOC VALUES
  ('LH001', N'MOS Word & Excel K01', 'GV001', N'MOS', '2025-02-10', '2025-04-10', 1800000),
  ('LH002', N'IC3 Computing Fundamentals', 'GV002', N'IC3', '2025-03-01', '2025-04-20', 1200000),
  ('LH003', N'IC3 Key Applications', 'GV002', N'IC3', '2025-05-05', '2025-06-25', 1500000),
  ('LH004', N'IC3 VIP Cấp tốc', 'GV003', N'IC3', '2025-06-01', '2025-07-01', 2200000),
  ('LH005', N'MOS PowerPoint K02', 'GV004', N'MOS', '2025-07-10', '2025-08-25', 1600000),
  ('LH006', N'Ứng dụng CNTT cơ bản K01', 'GV003', N'Ứng dụng CNTT cơ bản', '2024-10-01', '2024-12-01', 1000000);

INSERT INTO LEPHI VALUES
  ('LP001', N'Học phí khóa học', 1200000),
  ('LP002', N'Lệ phí thi chứng chỉ quốc tế', 850000),
  ('LP003', N'Giáo trình & tài khoản ôn thi', 250000);

INSERT INTO PHIEUTHULP VALUES
  ('PT001', 'HV001', 'LH001', '2025-02-01', 2050000, N'Đã thanh toán'),
  ('PT002', 'HV001', 'LH002', '2025-02-20', 1450000, N'Đã thanh toán'),
  ('PT003', 'HV001', 'LH003', '2025-04-25', 1500000, N'Đã thanh toán'),
  ('PT004', 'HV002', 'LH002', '2025-02-25', 1200000, N'Đã thanh toán'),
  ('PT005', 'HV002', 'LH003', '2025-05-01', 1500000, N'Đã thanh toán'),
  ('PT006', 'HV003', 'LH001', '2025-02-05', 1800000, N'Đã thanh toán'),
  ('PT007', 'HV004', 'LH002', '2025-02-28', 1200000, N'Đã thanh toán'),
  ('PT008', 'HV005', 'LH005', '2025-07-01', 1600000, N'Chưa thanh toán');

INSERT INTO CHITIETLP VALUES
  ('PT001', 'LP001', 1, 1800000),
  ('PT001', 'LP003', 1, 250000),
  ('PT002', 'LP001', 1, 1200000),
  ('PT002', 'LP003', 1, 250000),
  ('PT003', 'LP001', 1, 1500000),
  ('PT004', 'LP001', 1, 1200000),
  ('PT005', 'LP001', 1, 1500000),
  ('PT006', 'LP001', 1, 1800000),
  ('PT007', 'LP001', 1, 1200000),
  ('PT008', 'LP001', 1, 1600000);`,
      hiddenSeedSql: `
INSERT INTO HOCVIEN VALUES
  ('HV001', N'Nguyễn Minh Anh', '2004-05-12', '0903334401', N'Hà Nội'),
  ('HV002', N'Trần Quốc Bảo', '2003-08-20', '0903334402', N'Hà Nội'),
  ('HV003', N'Lê Thị Hồng Nhung', '2005-01-15', '0903334403', N'Tp.HCM'),
  ('HV004', N'Phạm Đức Huy', '2004-11-02', '0903334404', N'Đà Nẵng'),
  ('HV005', N'Võ Ngọc Khánh', '2003-04-18', '0903334405', N'Hà Nội'),
  ('HV006', N'Đỗ Thành Long', '2004-09-10', '0903334406', N'Tp.HCM'),
  ('HV007', N'Huỳnh Gia Hân', '2005-03-22', '0903334407', N'Hà Nội');

INSERT INTO GIANGVIEN VALUES
  ('GV001', N'Đặng Văn Hùng', N'Thạc sĩ', '0914223301', N'MOS'),
  ('GV002', N'Bùi Thị Thanh Mai', N'Cử nhân', '0914223302', N'IC3'),
  ('GV003', N'Ngô Quang Minh', N'Tiến sĩ', '0914223303', N'CNTT nâng cao'),
  ('GV004', N'Lý Hoàng Nam', N'Thạc sĩ', '0914223304', N'MOS'),
  ('GV005', N'Trương Mỹ Duyên', N'Cử nhân', '0914223305', N'CNTT cơ bản');

INSERT INTO LOPHOC VALUES
  ('LH001', N'MOS Word K01', 'GV001', N'MOS', '2025-02-10', '2025-04-10', 1800000),
  ('LH002', N'MOS Excel K02', 'GV001', N'MOS', '2025-05-10', '2025-07-10', 1800000),
  ('LH003', N'IC3 Module 1', 'GV002', N'IC3', '2025-03-01', '2025-04-15', 1200000),
  ('LH004', N'IC3 Module 2', 'GV002', N'IC3', '2025-05-01', '2025-06-15', 1500000),
  ('LH005', N'IC3 Module 3', 'GV003', N'IC3', '2025-07-01', '2025-08-15', 1400000),
  ('LH006', N'IC3 VIP Cấp tốc', 'GV003', N'IC3', '2025-08-01', '2025-09-01', 2500000),
  ('LH007', N'MOS PowerPoint 2024', 'GV004', N'MOS', '2024-11-01', '2024-12-20', 1600000),
  ('LH008', N'CNTT cơ bản K01', 'GV005', N'Ứng dụng CNTT cơ bản', '2025-03-15', '2025-05-15', 1000000);

INSERT INTO LEPHI VALUES
  ('LP001', N'Học phí khóa học', 1200000),
  ('LP002', N'Lệ phí thi chứng chỉ', 850000),
  ('LP003', N'Giáo trình ôn thi', 250000);

INSERT INTO PHIEUTHULP VALUES
  ('PT001', 'HV001', 'LH001', '2025-02-01', 1800000, N'Đã thanh toán'),
  ('PT002', 'HV001', 'LH003', '2025-02-20', 1200000, N'Đã thanh toán'),
  ('PT003', 'HV001', 'LH004', '2025-04-20', 1500000, N'Đã thanh toán'),
  ('PT004', 'HV001', 'LH005', '2025-06-20', 1400000, N'Đã thanh toán'),
  ('PT005', 'HV002', 'LH003', '2025-02-25', 1200000, N'Đã thanh toán'),
  ('PT006', 'HV002', 'LH008', '2025-03-10', 1000000, N'Đã thanh toán'),
  ('PT007', 'HV003', 'LH003', '2025-02-26', 1200000, N'Đã thanh toán'),
  ('PT008', 'HV003', 'LH008', '2025-03-12', 1000000, N'Đã thanh toán'),
  ('PT009', 'HV004', 'LH003', '2025-02-27', 1200000, N'Đã thanh toán'),
  ('PT010', 'HV004', 'LH004', '2025-04-25', 1500000, N'Đã thanh toán'),
  ('PT011', 'HV004', 'LH006', '2025-07-25', 2500000, N'Đã thanh toán'),
  ('PT012', 'HV005', 'LH008', '2025-03-14', 1000000, N'Đã thanh toán'),
  ('PT013', 'HV005', 'LH002', '2025-05-02', 1800000, N'Chưa thanh toán'),
  ('PT014', 'HV006', 'LH007', '2024-10-20', 1600000, N'Đã thanh toán'),
  ('PT015', 'HV007', 'LH001', '2025-02-05', 1800000, N'Đã thanh toán'),
  ('PT016', 'HV007', 'LH002', '2025-05-05', 1800000, N'Đã thanh toán');

INSERT INTO CHITIETLP VALUES
  ('PT001', 'LP001', 1, 1800000),
  ('PT002', 'LP001', 1, 1200000),
  ('PT003', 'LP001', 1, 1500000),
  ('PT004', 'LP001', 1, 1400000),
  ('PT005', 'LP001', 1, 1200000),
  ('PT006', 'LP001', 1, 1000000),
  ('PT007', 'LP001', 1, 1200000),
  ('PT008', 'LP001', 1, 1000000),
  ('PT009', 'LP001', 1, 1200000),
  ('PT010', 'LP001', 1, 1500000),
  ('PT011', 'LP001', 1, 2500000),
  ('PT012', 'LP001', 1, 1000000),
  ('PT013', 'LP001', 1, 1800000),
  ('PT014', 'LP001', 1, 1600000),
  ('PT015', 'LP001', 1, 1800000),
  ('PT016', 'LP001', 1, 1800000);`,
      zeroInjectSql: `
INSERT INTO GIANGVIEN VALUES
  ('Z9001', N'Trịnh Văn Rỗng', N'Thạc sĩ', '0909990021', N'MOS');
INSERT INTO HOCVIEN VALUES
  ('Z9002', N'Phan Thị Null', '2004-01-01', '0909990022', NULL);`,
      leafTables: ['CHITIETLP', 'PHIEUTHULP', 'LOPHOC'],
      derivedColumns: ['TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT20_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Tạo CSDL QLTN với 6 quan hệ, khóa chính và khóa ngoại',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLTN" bao gồm 6 quan hệ: HOCVIEN, GIANGVIEN, LOPHOC, LEPHI, PHIEUTHULP và CHITIETLP theo đúng bảng mô tả thuộc tính. Khai báo đầy đủ khóa chính (chú ý khóa chính tổ hợp của CHITIETLP) và toàn bộ khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE DATABASE QLTN;
GO
USE QLTN;
GO

CREATE TABLE HOCVIEN (
    MaHV char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    NgaySinh smalldatetime,
    SoDT varchar(15),
    DiaChi nvarchar(100)
);

CREATE TABLE GIANGVIEN (
    MaGV char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    HocVi nvarchar(30),
    SoDT varchar(15),
    ChuyenMon nvarchar(50)
);

CREATE TABLE LOPHOC (
    MaLop char(5) PRIMARY KEY,
    TenLop nvarchar(60),
    MaGV char(5) FOREIGN KEY REFERENCES GIANGVIEN(MaGV),
    LoaiChungChi nvarchar(40),
    NgayBD smalldatetime,
    NgayKT smalldatetime,
    HocPhi money
);

CREATE TABLE LEPHI (
    MaLP char(5) PRIMARY KEY,
    TenLP nvarchar(60),
    DonGia money
);

CREATE TABLE PHIEUTHULP (
    MaPT char(5) PRIMARY KEY,
    MaHV char(5) FOREIGN KEY REFERENCES HOCVIEN(MaHV),
    MaLop char(5) FOREIGN KEY REFERENCES LOPHOC(MaLop),
    NgayThu smalldatetime,
    TongTien money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETLP (
    MaPT char(5) FOREIGN KEY REFERENCES PHIEUTHULP(MaPT),
    MaLP char(5) FOREIGN KEY REFERENCES LEPHI(MaLP),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaPT, MaLP)
);`,
        hint: 'Tạo HOCVIEN, GIANGVIEN, LEPHI trước, sau đó tạo LOPHOC, PHIEUTHULP và cuối cùng CHITIETLP với khóa chính tổ hợp (MaPT, MaLP).',
        trapWarning:
          'Bảng PHIEUTHULP có hai khóa ngoại MaHV -> HOCVIEN(MaHV) và MaLop -> LOPHOC(MaLop).',
      },
      {
        id: 'LT20_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['LOPHOC'],
        strictNull: false,
        title: 'Ràng buộc Ngày bắt đầu <= Ngày kết thúc trên LOPHOC',
        prompt:
          'Hiện thực ràng buộc toàn vẹn: Ngày bắt đầu (NgayBD) của lớp học không được lớn hơn ngày kết thúc (NgayKT).',
        starterSql: '',
        solutionSql: `ALTER TABLE LOPHOC
ADD CONSTRAINT CK_LOPHOC_NgayBD CHECK (NgayBD <= NgayKT);`,
        hint: 'Dùng ALTER TABLE LOPHOC ADD CONSTRAINT ... CHECK (NgayBD <= NgayKT).',
        trapWarning:
          'Cho phép lớp học chuyên đề bắt đầu và kết thúc trong cùng một ngày nên dùng <= thay vì <.',
        checkTests: [
          {
            name: 'Chấp nhận NgayBD < NgayKT (khóa học 2 tháng)',
            sql: "INSERT INTO LOPHOC VALUES ('LH901', N'MOS Test 1', 'GV001', N'MOS', '2025-09-01', '2025-11-01', 1500000);",
          },
          {
            name: 'Chấp nhận biên NgayBD = NgayKT (học cấp tốc 1 ngày)',
            sql: "INSERT INTO LOPHOC VALUES ('LH902', N'MOS Test 2', 'GV001', N'MOS', '2025-09-01', '2025-09-01', 1500000);",
          },
          {
            name: 'Chặn NgayBD > NgayKT lệch 1 ngày',
            sql: "INSERT INTO LOPHOC VALUES ('LH903', N'MOS Test 3', 'GV001', N'MOS', '2025-09-02', '2025-09-01', 1500000);",
          },
          {
            name: 'Chặn UPDATE làm NgayBD > NgayKT',
            sql: "UPDATE LOPHOC SET NgayBD = '2025-05-01' WHERE MaLop = 'LH001';",
          },
          {
            name: 'Chấp nhận UPDATE giữ NgayBD = NgayKT',
            sql: "UPDATE LOPHOC SET NgayBD = '2025-04-10' WHERE MaLop = 'LH001';",
          },
        ],
      },
      {
        id: 'LT20_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['LOPHOC'],
        strictNull: false,
        title: 'Ràng buộc miền giá trị Loại chứng chỉ',
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Loại chứng chỉ (LoaiChungChi) của lớp học chỉ nhận một trong các giá trị ‘MOS’, ‘IC3’, ‘Ứng dụng CNTT cơ bản’ hoặc ‘Ứng dụng CNTT nâng cao’.",
        starterSql: '',
        solutionSql: `ALTER TABLE LOPHOC
ADD CONSTRAINT CK_LOPHOC_LoaiChungChi
CHECK (LoaiChungChi IN (N'MOS', N'IC3', N'Ứng dụng CNTT cơ bản', N'Ứng dụng CNTT nâng cao'));`,
        hint: "Dùng CHECK (LoaiChungChi IN (N'MOS', N'IC3', N'Ứng dụng CNTT cơ bản', N'Ứng dụng CNTT nâng cao')) trên LOPHOC.",
        trapWarning:
          'Kiểm tra chính xác chữ hoa/thường và dấu tiếng Việt của cả 4 giá trị trong danh sách.',
        checkTests: [
          {
            name: "Chấp nhận 'MOS'",
            sql: "INSERT INTO LOPHOC VALUES ('LH901', N'Test MOS', 'GV001', N'MOS', '2025-09-01', '2025-10-01', 1500000);",
          },
          {
            name: "Chấp nhận 'IC3'",
            sql: "INSERT INTO LOPHOC VALUES ('LH902', N'Test IC3', 'GV002', N'IC3', '2025-09-01', '2025-10-01', 1500000);",
          },
          {
            name: "Chấp nhận 'Ứng dụng CNTT cơ bản'",
            sql: "INSERT INTO LOPHOC VALUES ('LH903', N'Test CB', 'GV003', N'Ứng dụng CNTT cơ bản', '2025-09-01', '2025-10-01', 1000000);",
          },
          {
            name: "Chấp nhận 'Ứng dụng CNTT nâng cao'",
            sql: "INSERT INTO LOPHOC VALUES ('LH904', N'Test NC', 'GV003', N'Ứng dụng CNTT nâng cao', '2025-09-01', '2025-10-01', 2000000);",
          },
          {
            name: "Chặn giá trị ngoài danh mục 'IELTS'",
            sql: "INSERT INTO LOPHOC VALUES ('LH905', N'Test IELTS', 'GV001', N'IELTS', '2025-09-01', '2025-10-01', 3000000);",
          },
          {
            name: "Chặn UPDATE sang 'CNTT cơ bản'",
            sql: "UPDATE LOPHOC SET LoaiChungChi = N'CNTT cơ bản' WHERE MaLop = 'LH001';",
          },
        ],
      },
      {
        id: 'LT20_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger FOR UPDATE: Cập nhật PHIEUTHULP.TongTien = ISNULL(SUM(ThanhTien), 0)',
        prompt:
          'Tổng tiền (TongTien) của phiếu thu lệ phí bằng tổng thành tiền (ThanhTien) của các chi tiết lệ phí thuộc phiếu thu đó. Hãy viết trigger để tự động cập nhật lại TongTien trên bảng PHIEUTHULP cho thao tác cập nhật dữ liệu trên bảng CHITIETLP.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETLP_Update
ON CHITIETLP
FOR UPDATE
AS
BEGIN
    UPDATE PHIEUTHULP
    SET TongTien = (
        SELECT ISNULL(SUM(ct.ThanhTien), 0)
        FROM CHITIETLP ct
        WHERE ct.MaPT = PHIEUTHULP.MaPT
    )
    WHERE MaPT IN (
        SELECT MaPT FROM inserted
        UNION
        SELECT MaPT FROM deleted
    );
END;`,
        hint: 'Gắn Trigger FOR UPDATE trên CHITIETLP, tính lại ISNULL(SUM(ct.ThanhTien), 0) cho tất cả MaPT xuất hiện trong cả inserted lẫn deleted (đề phòng trường hợp cập nhật chuyển MaPT sang phiếu thu khác).',
        trapWarning:
          'Phải cập nhật theo tập hợp MaPT trong cả inserted và deleted (dùng UNION), không dùng biến đơn @MaPT và không quên ISNULL(..., 0)!',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: cập nhật ThanhTien của (PT001, LP003) từ 250,000 lên 500,000',
            actions: ["UPDATE CHITIETLP SET SoLuong = 2, ThanhTien = 500000 WHERE MaPT = 'PT001' AND MaLP = 'LP003';"],
          },
          {
            name: 'Cập nhật giảm ThanhTien về 0 (miễn giảm toàn bộ): PT004 từ 1,200,000 -> 0',
            actions: ["UPDATE CHITIETLP SET ThanhTien = 0 WHERE MaPT = 'PT004' AND MaLP = 'LP001';"],
          },
          {
            name: 'Đa dòng batch trên 2 phiếu thu khác nhau (tăng ThanhTien của LP003 ở PT001 và PT002)',
            actions: ["UPDATE CHITIETLP SET ThanhTien = ThanhTien + 100000 WHERE MaLP = 'LP003';"],
          },
          {
            name: 'Đa dòng batch trên toàn bộ chi tiết của cùng 1 phiếu thu PT001',
            actions: ["UPDATE CHITIETLP SET ThanhTien = ThanhTien + 50000 WHERE MaPT = 'PT001';"],
          },
          {
            name: 'Chuyển chi tiết (PT002, LP003) sang phiếu thu PT004 -> cập nhật CẢ PT002 (deleted) lẫn PT004 (inserted)',
            actions: ["UPDATE CHITIETLP SET MaPT = 'PT004' WHERE MaPT = 'PT002' AND MaLP = 'LP003';"],
          },
          {
            name: 'Cập nhật liên tiếp 2 lần trên PT003 rồi kiểm tra các phiếu thu khác giữ nguyên',
            actions: [
              "UPDATE CHITIETLP SET ThanhTien = 1600000 WHERE MaPT = 'PT003' AND MaLP = 'LP001';",
              "UPDATE CHITIETLP SET ThanhTien = 1750000 WHERE MaPT = 'PT003' AND MaLP = 'LP001';",
            ],
          },
        ],
      },
      {
        id: 'LT20_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Học viên ở 'Hà Nội' đăng ký lớp chứng chỉ 'MOS' khai giảng năm 2025",
        prompt:
          "Liệt kê thông tin các học viên (mã, họ tên) có địa chỉ ở ‘Hà Nội’ cùng với thông tin lớp học (mã lớp, tên lớp) thuộc loại chứng chỉ ‘MOS’ khai giảng (NgayBD) trong năm 2025 mà học viên đó đã đăng ký.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT hv.MaHV, hv.HoTen, lh.MaLop, lh.TenLop
FROM HOCVIEN hv
JOIN PHIEUTHULP pt ON hv.MaHV = pt.MaHV
JOIN LOPHOC lh ON pt.MaLop = lh.MaLop
WHERE hv.DiaChi = N'Hà Nội'
  AND lh.LoaiChungChi = N'MOS'
  AND YEAR(lh.NgayBD) = 2025;`,
        hint: "Kết 3 bảng HOCVIEN - PHIEUTHULP - LOPHOC, lọc DiaChi = N'Hà Nội', LoaiChungChi = N'MOS' và YEAR(lh.NgayBD) = 2025.",
        trapWarning:
          'Chú ý lọc năm 2025 theo ngày khai giảng lớp học YEAR(lh.NgayBD) = 2025, không phải ngày thu lệ phí!',
      },
      {
        id: 'LT20_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXCEPT',
        ordered: false,
        title: "Học viên đóng lệ phí năm 2025 nhưng chưa đăng ký lớp của GV 'Thạc sĩ'",
        prompt:
          "Tìm các học viên (mã, họ tên) đã đóng lệ phí (có phiếu thu đã thanh toán) trong năm 2025 nhưng chưa đăng ký lớp học nào của giảng viên có học vị ‘Thạc sĩ’.",
        starterSql: '',
        solutionSql: `SELECT hv.MaHV, hv.HoTen
FROM HOCVIEN hv
JOIN PHIEUTHULP pt ON hv.MaHV = pt.MaHV
WHERE pt.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(pt.NgayThu) = 2025
EXCEPT
SELECT hv.MaHV, hv.HoTen
FROM HOCVIEN hv
JOIN PHIEUTHULP pt ON hv.MaHV = pt.MaHV
JOIN LOPHOC lh ON pt.MaLop = lh.MaLop
JOIN GIANGVIEN gv ON lh.MaGV = gv.MaGV
WHERE gv.HocVi = N'Thạc sĩ';`,
        hint: "Lấy tập học viên có phiếu thu Đã thanh toán năm 2025 rồi dùng EXCEPT loại bỏ những học viên đã từng đăng ký lớp của giảng viên HocVi = N'Thạc sĩ'.",
        trapWarning:
          "Không lọc WHERE gv.HocVi <> N'Thạc sĩ'! Một học viên đăng ký cả lớp của Cử nhân lẫn lớp của Thạc sĩ sẽ bị lọt nếu không dùng EXCEPT / NOT EXISTS.",
      },
      {
        id: 'LT20_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'PHÉP CHIA',
        ordered: false,
        title: "Phép chia: Học viên đăng ký TẤT CẢ lớp chứng chỉ 'IC3' có HocPhi <= 1,500,000",
        prompt:
          "Tìm các học viên (mã, họ tên) đã đăng ký tất cả các lớp học thuộc loại chứng chỉ ‘IC3’ có học phí từ 1,500,000 VNĐ trở xuống.",
        starterSql: '',
        solutionSql: `SELECT hv.MaHV, hv.HoTen
FROM HOCVIEN hv
WHERE NOT EXISTS (
    SELECT 1
    FROM LOPHOC lh
    WHERE lh.LoaiChungChi = N'IC3'
      AND lh.HocPhi <= 1500000
      AND NOT EXISTS (
          SELECT 1
          FROM PHIEUTHULP pt
          WHERE pt.MaHV = hv.MaHV
            AND pt.MaLop = lh.MaLop
      )
);`,
        hint: "Tập bị chia là HOCVIEN, tập chia là LOPHOC (LoaiChungChi = N'IC3' AND HocPhi <= 1500000), bảng liên kết là PHIEUTHULP.",
        trapWarning:
          'Nếu đếm bằng COUNT(DISTINCT pt.MaLop), nhớ JOIN LOPHOC và lọc đúng LoaiChungChi = N\'IC3\' AND HocPhi <= 1500000 trước khi đếm!',
      },
      {
        id: 'LT20_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN',
        ordered: false,
        title: "Với mỗi giảng viên, đếm số lớp khai giảng năm 2025 thuộc chứng chỉ 'MOS'",
        prompt:
          "Với mỗi giảng viên, hãy cho biết số lượng lớp học khai giảng (NgayBD) trong năm 2025 thuộc loại chứng chỉ ‘MOS’. Thông tin hiển thị: Mã giảng viên, họ tên giảng viên, số lượng.",
        starterSql: '',
        solutionSql: `SELECT gv.MaGV, gv.HoTen, COUNT(lh.MaLop) AS SoLuong
FROM GIANGVIEN gv
LEFT JOIN LOPHOC lh
  ON gv.MaGV = lh.MaGV
  AND YEAR(lh.NgayBD) = 2025
  AND lh.LoaiChungChi = N'MOS'
GROUP BY gv.MaGV, gv.HoTen;`,
        hint: "Dùng LEFT JOIN từ GIANGVIEN sang LOPHOC với điều kiện YEAR(lh.NgayBD) = 2025 AND lh.LoaiChungChi = N'MOS' nằm trong mệnh đề ON, sau đó đếm COUNT(lh.MaLop).",
        trapWarning:
          'Không đặt điều kiện của LOPHOC trong WHERE và không dùng COUNT(*), nếu không giảng viên không dạy lớp MOS năm 2025 sẽ bị mất hoặc đếm thành 1!',
      },
      {
        id: 'LT20_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Trong các HV có >= 2 phiếu thu đã thanh toán năm 2025, tìm HV đóng ít tiền nhất',
        prompt:
          'Trong các học viên có từ 2 phiếu thu lệ phí đã thanh toán trong năm 2025 trở lên, tìm học viên (mã, họ tên) có tổng số tiền lệ phí đã thanh toán trong năm 2025 ít nhất.',
        starterSql: '',
        solutionSql: `SELECT TOP (1) WITH TIES hv.MaHV, hv.HoTen
FROM HOCVIEN hv
JOIN PHIEUTHULP pt ON hv.MaHV = pt.MaHV
WHERE pt.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(pt.NgayThu) = 2025
GROUP BY hv.MaHV, hv.HoTen
HAVING COUNT(pt.MaPT) >= 2
ORDER BY SUM(pt.TongTien) ASC;`,
        hint: "Lọc pt.TinhTrangTT = N'Đã thanh toán' AND YEAR(pt.NgayThu) = 2025, nhóm theo học viên với HAVING COUNT(pt.MaPT) >= 2 rồi lấy TOP (1) WITH TIES ... ORDER BY SUM(pt.TongTien) ASC.",
        trapWarning:
          'Quên WITH TIES sẽ bỏ sót các học viên đồng hạng tổng tiền ít nhất; quên lọc TinhTrangTT ở WHERE sẽ đếm cả phiếu chưa thanh toán!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT21: QLPKM — QUẢN LÝ PHÒNG KHÁM CHUYÊN KHOA MẮT
  // =========================================================================
  {
    id: 'LT21',
    code: 'ĐỀ LT21',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý phòng khám chuyên khoa mắt',
    dbName: 'QLPKM',
    highlights: [
      'CHECK khoảng độ cận DoCan BETWEEN 0 AND 15 trên PHIEUKHAM',
      'Trigger FOR INSERT trên CHITIETKINH: ThanhTien = SoLuong * DonGia (2 trường phái)',
      "Phép chia ngược: 'Tròng cận' có mặt trong TẤT CẢ hóa đơn ngày 01/11/2025 đã thanh toán",
      'Lồng MAX số lần khám -> tổng tiền kính đã thanh toán năm 2025 > 3,000,000',
    ],
    pdfPath: 'De_Luyen_Tap_CSDL_TH_UIT_DeLT21.pdf',
    schema: {
      id: 'QLPKM',
      name: 'Quản lý phòng khám chuyên khoa mắt (QLPKM)',
      shortName: 'QL Phòng khám mắt',
      description:
        'Lưu trữ thông tin bệnh nhân, bác sĩ nhãn khoa, phiếu khám mắt, sản phẩm kính mắt, hóa đơn bán kính và chi tiết hóa đơn kính.',
      tables: [
        {
          name: 'BENHNHAN',
          description: 'Lưu trữ thông tin Bệnh nhân',
          columns: [
            { name: 'MaBN', type: 'char(5)', pk: true, desc: 'Mã bệnh nhân' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên bệnh nhân' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày sinh' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'DiaChi', type: 'nvarchar(100)', desc: 'Địa chỉ cư trú' },
          ],
        },
        {
          name: 'BACSI',
          description: 'Lưu trữ thông tin Bác sĩ chuyên khoa mắt',
          columns: [
            { name: 'MaBS', type: 'char(5)', pk: true, desc: 'Mã bác sĩ' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên bác sĩ' },
            { name: 'ChuyenKhoa', type: 'nvarchar(40)', desc: 'Chuyên khoa (Khúc xạ, Đáy mắt, Giác mạc, Nhãn nhi)' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
          ],
        },
        {
          name: 'PHIEUKHAM',
          description: 'Lưu trữ thông tin Phiếu khám mắt',
          columns: [
            { name: 'MaPK', type: 'char(5)', pk: true, desc: 'Mã phiếu khám' },
            { name: 'MaBN', type: 'char(5)', fk: 'BENHNHAN(MaBN)', desc: 'Mã bệnh nhân' },
            { name: 'MaBS', type: 'char(5)', fk: 'BACSI(MaBS)', desc: 'Mã bác sĩ khám' },
            { name: 'NgayKham', type: 'smalldatetime', desc: 'Ngày khám' },
            { name: 'DoCan', type: 'float', desc: 'Độ cận đo được (đi-ốp, từ 0 đến 15)' },
            { name: 'ChanDoan', type: 'nvarchar(100)', desc: 'Kết luận chẩn đoán' },
          ],
        },
        {
          name: 'KINHMAT',
          description: 'Lưu trữ danh mục Sản phẩm kính mắt',
          columns: [
            { name: 'MaKM', type: 'char(5)', pk: true, desc: 'Mã kính mắt' },
            { name: 'TenKM', type: 'nvarchar(60)', desc: 'Tên sản phẩm kính mắt' },
            {
              name: 'LoaiKinh',
              type: 'nvarchar(30)',
              desc: 'Loại kính (Gọng kính, Tròng cận, Tròng chống ánh sáng xanh, Kính mát)',
            },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá bán (VNĐ)' },
          ],
        },
        {
          name: 'HOADONKINH',
          description: 'Lưu trữ thông tin Hóa đơn mua kính mắt',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, desc: 'Mã hóa đơn' },
            { name: 'MaBN', type: 'char(5)', fk: 'BENHNHAN(MaBN)', desc: 'Mã bệnh nhân mua kính' },
            { name: 'NgayLap', type: 'smalldatetime', desc: 'Ngày lập hóa đơn' },
            { name: 'TongTien', type: 'money', desc: 'Tổng tiền hóa đơn (VNĐ)' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Đã thanh toán, Chưa thanh toán)' },
          ],
        },
        {
          name: 'CHITIETKINH',
          description: 'Lưu trữ chi tiết sản phẩm kính trong hóa đơn',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, fk: 'HOADONKINH(MaHD)', desc: 'Mã hóa đơn' },
            { name: 'MaKM', type: 'char(5)', pk: true, fk: 'KINHMAT(MaKM)', desc: 'Mã kính mắt' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng mua' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền = SoLuong * KINHMAT.DonGia (VNĐ)' },
          ],
        },
      ],
      ddlSql: `
CREATE TABLE BENHNHAN (
    MaBN char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    NgaySinh smalldatetime,
    SoDT varchar(15),
    DiaChi nvarchar(100)
);

CREATE TABLE BACSI (
    MaBS char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    ChuyenKhoa nvarchar(40),
    SoDT varchar(15)
);

CREATE TABLE PHIEUKHAM (
    MaPK char(5) PRIMARY KEY,
    MaBN char(5) FOREIGN KEY REFERENCES BENHNHAN(MaBN),
    MaBS char(5) FOREIGN KEY REFERENCES BACSI(MaBS),
    NgayKham smalldatetime,
    DoCan float,
    ChanDoan nvarchar(100)
);

CREATE TABLE KINHMAT (
    MaKM char(5) PRIMARY KEY,
    TenKM nvarchar(60),
    LoaiKinh nvarchar(30),
    DonGia money
);

CREATE TABLE HOADONKINH (
    MaHD char(5) PRIMARY KEY,
    MaBN char(5) FOREIGN KEY REFERENCES BENHNHAN(MaBN),
    NgayLap smalldatetime,
    TongTien money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETKINH (
    MaHD char(5) FOREIGN KEY REFERENCES HOADONKINH(MaHD),
    MaKM char(5) FOREIGN KEY REFERENCES KINHMAT(MaKM),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaKM)
);`,
      sampleSeedSql: `
INSERT INTO BENHNHAN VALUES
  ('BN001', N'Nguyễn Văn Toàn', '1999-03-10', '0904445501', N'Quận 1, TP.HCM'),
  ('BN002', N'Trần Thị Kim Oanh', '2002-07-22', '0904445502', N'Quận 3, TP.HCM'),
  ('BN003', N'Lê Gia Thịnh', '2005-11-15', '0904445503', N'Quận 7, TP.HCM'),
  ('BN004', N'Phạm Hồng Hạnh', '1995-01-28', '0904445504', N'Quận Bình Thạnh, TP.HCM'),
  ('BN005', N'Võ Minh Khang', '2001-09-05', '0904445505', N'TP. Thủ Đức, TP.HCM');

INSERT INTO BACSI VALUES
  ('BS001', N'BS. Đỗ Hoàng Phúc', N'Khúc xạ', '0915334401'),
  ('BS002', N'BS. Nguyễn Thị Lan', N'Khúc xạ', '0915334402'),
  ('BS003', N'BS. Trần Minh Trí', N'Đáy mắt', '0915334403'),
  ('BS004', N'BS. Lê Ngọc Bích', N'Giác mạc', '0915334404');

INSERT INTO PHIEUKHAM VALUES
  ('PK001', 'BN001', 'BS001', '2025-02-15', 3.5, N'Cận thị trung bình'),
  ('PK002', 'BN001', 'BS001', '2025-06-20', 3.75, N'Tăng nhẹ độ cận'),
  ('PK003', 'BN001', 'BS002', '2025-11-01', 4.0, N'Cần đổi tròng cận'),
  ('PK004', 'BN002', 'BS002', '2025-04-10', 2.25, N'Cận nhẹ'),
  ('PK005', 'BN002', 'BS003', '2025-11-01', 2.5, N'Kiểm tra võng mạc bình thường'),
  ('PK006', 'BN003', 'BS001', '2025-05-12', 1.5, N'Cận nhẹ'),
  ('PK007', 'BN004', 'BS003', '2024-12-10', 4.5, N'Cận nặng');

INSERT INTO KINHMAT VALUES
  ('KM001', N'Gọng Titanium Siêu nhẹ', N'Gọng kính', 1500000),
  ('KM002', N'Gọng Nhựa Dẻo Hàn Quốc', N'Gọng kính', 650000),
  ('KM003', N'Tròng Cận Essilor 1.60', N'Tròng cận', 1200000),
  ('KM004', N'Tròng Cận Chemi 1.56', N'Tròng cận', 600000),
  ('KM005', N'Tròng Chống Ánh Sáng Xanh Hoya', N'Tròng chống ánh sáng xanh', 1400000),
  ('KM006', N'Kính Mát Phân Cực RayBan', N'Kính mát', 2200000);

INSERT INTO HOADONKINH VALUES
  ('HD001', 'BN001', '2025-02-15', 2900000, N'Đã thanh toán'),
  ('HD002', 'BN001', '2025-11-01', 1200000, N'Đã thanh toán'),
  ('HD003', 'BN002', '2025-11-01', 1850000, N'Đã thanh toán'),
  ('HD004', 'BN003', '2025-05-12', 2050000, N'Đã thanh toán'),
  ('HD005', 'BN004', '2025-11-01', 600000, N'Chưa thanh toán');

INSERT INTO CHITIETKINH VALUES
  ('HD001', 'KM001', 1, 1500000),
  ('HD001', 'KM005', 1, 1400000),
  ('HD002', 'KM003', 1, 1200000),
  ('HD003', 'KM002', 1, 650000),
  ('HD003', 'KM003', 1, 1200000),
  ('HD004', 'KM002', 1, 650000),
  ('HD004', 'KM005', 1, 1400000),
  ('HD005', 'KM004', 1, 600000);`,
      hiddenSeedSql: `
INSERT INTO BENHNHAN VALUES
  ('BN001', N'Nguyễn Văn Toàn', '1999-03-10', '0904445501', N'Quận 1, TP.HCM'),
  ('BN002', N'Trần Thị Kim Oanh', '2002-07-22', '0904445502', N'Quận 3, TP.HCM'),
  ('BN003', N'Lê Gia Thịnh', '2005-11-15', '0904445503', N'Quận 7, TP.HCM'),
  ('BN004', N'Phạm Hồng Hạnh', '1995-01-28', '0904445504', N'Quận Bình Thạnh, TP.HCM'),
  ('BN005', N'Võ Minh Khang', '2001-09-05', '0904445505', N'TP. Thủ Đức, TP.HCM'),
  ('BN006', N'Đặng Thu Thảo', '2000-06-14', '0904445506', N'Quận 5, TP.HCM');

INSERT INTO BACSI VALUES
  ('BS001', N'BS. Đỗ Hoàng Phúc', N'Khúc xạ', '0915334401'),
  ('BS002', N'BS. Nguyễn Thị Lan', N'Khúc xạ', '0915334402'),
  ('BS003', N'BS. Trần Minh Trí', N'Đáy mắt', '0915334403'),
  ('BS004', N'BS. Lê Ngọc Bích', N'Giác mạc', '0915334404'),
  ('BS005', N'BS. Huỳnh Văn Tám', N'Nhãn nhi', '0915334405');

INSERT INTO PHIEUKHAM VALUES
  ('PK001', 'BN001', 'BS001', '2025-02-10', 3.0, N'Cận thị'),
  ('PK002', 'BN001', 'BS001', '2025-06-10', 3.5, N'Cận thị'),
  ('PK003', 'BN001', 'BS002', '2025-11-01', 4.0, N'Cận thị'),
  ('PK004', 'BN002', 'BS002', '2025-03-15', 3.25, N'Cận thị'),
  ('PK005', 'BN002', 'BS001', '2025-07-15', 3.5, N'Cận thị'),
  ('PK006', 'BN002', 'BS003', '2025-11-01', 3.75, N'Cận thị'),
  ('PK007', 'BN003', 'BS001', '2025-01-20', 2.0, N'Cận nhẹ'),
  ('PK008', 'BN003', 'BS002', '2025-05-20', 2.5, N'Cận nhẹ'),
  ('PK009', 'BN003', 'BS003', '2025-09-20', 2.75, N'Cận nhẹ'),
  ('PK010', 'BN004', 'BS001', '2025-04-01', 1.75, N'Cận nhẹ'),
  ('PK011', 'BN004', 'BS004', '2024-11-01', 5.0, N'Cận nặng'),
  ('PK012', 'BN005', 'BS002', '2025-08-05', 2.9, N'Cận trung bình');

INSERT INTO KINHMAT VALUES
  ('KM001', N'Gọng Titanium Siêu nhẹ', N'Gọng kính', 1500000),
  ('KM002', N'Gọng Nhựa Dẻo Hàn Quốc', N'Gọng kính', 650000),
  ('KM003', N'Tròng Cận Essilor 1.60', N'Tròng cận', 1200000),
  ('KM004', N'Tròng Cận Chemi 1.56', N'Tròng cận', 600000),
  ('KM005', N'Tròng Chống Ánh Sáng Xanh Hoya', N'Tròng chống ánh sáng xanh', 1400000),
  ('KM006', N'Kính Mát Phân Cực RayBan', N'Kính mát', 2200000);

INSERT INTO HOADONKINH VALUES
  ('HD001', 'BN001', '2025-02-10', 2900000, N'Đã thanh toán'),
  ('HD002', 'BN001', '2025-11-01', 1800000, N'Đã thanh toán'),
  ('HD003', 'BN002', '2025-03-15', 2200000, N'Đã thanh toán'),
  ('HD004', 'BN002', '2025-11-01', 1200000, N'Đã thanh toán'),
  ('HD005', 'BN003', '2025-05-20', 1500000, N'Đã thanh toán'),
  ('HD006', 'BN003', '2025-11-01', 2600000, N'Chưa thanh toán'),
  ('HD007', 'BN004', '2024-11-01', 1500000, N'Đã thanh toán'),
  ('HD008', 'BN004', '2025-04-01', 1400000, N'Đã thanh toán'),
  ('HD009', 'BN005', '2025-11-01', 1850000, N'Đã thanh toán'),
  ('HD010', 'BN006', '2025-09-01', 2050000, N'Đã thanh toán');

INSERT INTO CHITIETKINH VALUES
  ('HD001', 'KM001', 1, 1500000),
  ('HD001', 'KM005', 1, 1400000),
  ('HD002', 'KM003', 1, 1200000),
  ('HD002', 'KM004', 1, 600000),
  ('HD003', 'KM006', 1, 2200000),
  ('HD004', 'KM003', 1, 1200000),
  ('HD005', 'KM001', 1, 1500000),
  ('HD006', 'KM003', 1, 1200000),
  ('HD006', 'KM005', 1, 1400000),
  ('HD007', 'KM001', 1, 1500000),
  ('HD008', 'KM005', 1, 1400000),
  ('HD009', 'KM002', 1, 650000),
  ('HD009', 'KM003', 1, 1200000),
  ('HD010', 'KM002', 1, 650000),
  ('HD010', 'KM005', 1, 1400000);`,
      zeroInjectSql: `
INSERT INTO BACSI VALUES
  ('Z9001', N'BS. Trịnh Văn Rỗng', N'Khúc xạ', '0909990031');
INSERT INTO BENHNHAN VALUES
  ('Z9002', N'Phan Thị Null', '2000-01-01', '0909990032', NULL);`,
      leafTables: ['CHITIETKINH', 'HOADONKINH', 'PHIEUKHAM'],
      derivedColumns: ['TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT21_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Tạo CSDL QLPKM với 6 quan hệ, khóa chính và khóa ngoại',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLPKM" bao gồm 6 quan hệ: BENHNHAN, BACSI, PHIEUKHAM, KINHMAT, HOADONKINH và CHITIETKINH theo đúng bảng mô tả thuộc tính. Khai báo đầy đủ khóa chính (chú ý khóa chính tổ hợp của CHITIETKINH) và toàn bộ khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE DATABASE QLPKM;
GO
USE QLPKM;
GO

CREATE TABLE BENHNHAN (
    MaBN char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    NgaySinh smalldatetime,
    SoDT varchar(15),
    DiaChi nvarchar(100)
);

CREATE TABLE BACSI (
    MaBS char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    ChuyenKhoa nvarchar(40),
    SoDT varchar(15)
);

CREATE TABLE PHIEUKHAM (
    MaPK char(5) PRIMARY KEY,
    MaBN char(5) FOREIGN KEY REFERENCES BENHNHAN(MaBN),
    MaBS char(5) FOREIGN KEY REFERENCES BACSI(MaBS),
    NgayKham smalldatetime,
    DoCan float,
    ChanDoan nvarchar(100)
);

CREATE TABLE KINHMAT (
    MaKM char(5) PRIMARY KEY,
    TenKM nvarchar(60),
    LoaiKinh nvarchar(30),
    DonGia money
);

CREATE TABLE HOADONKINH (
    MaHD char(5) PRIMARY KEY,
    MaBN char(5) FOREIGN KEY REFERENCES BENHNHAN(MaBN),
    NgayLap smalldatetime,
    TongTien money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETKINH (
    MaHD char(5) FOREIGN KEY REFERENCES HOADONKINH(MaHD),
    MaKM char(5) FOREIGN KEY REFERENCES KINHMAT(MaKM),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaKM)
);`,
        hint: 'Tạo BENHNHAN, BACSI, KINHMAT trước, rồi tạo PHIEUKHAM, HOADONKINH và cuối cùng CHITIETKINH với PRIMARY KEY (MaHD, MaKM).',
        trapWarning:
          'Bảng CHITIETKINH có khóa chính tổ hợp (MaHD, MaKM) và không chứa cột DonGia (DonGia thuộc bảng KINHMAT).',
      },
      {
        id: 'LT21_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['PHIEUKHAM'],
        strictNull: false,
        title: 'Ràng buộc Độ cận từ 0 đến 15 trên PHIEUKHAM',
        prompt:
          'Hiện thực ràng buộc toàn vẹn: Độ cận (DoCan) ghi nhận trên phiếu khám phải nằm trong khoảng từ 0 đến 15.',
        starterSql: '',
        solutionSql: `ALTER TABLE PHIEUKHAM
ADD CONSTRAINT CK_PHIEUKHAM_DoCan CHECK (DoCan BETWEEN 0 AND 15);`,
        hint: 'Dùng ALTER TABLE PHIEUKHAM ADD CONSTRAINT ... CHECK (DoCan BETWEEN 0 AND 15).',
        trapWarning:
          'Độ cận bằng 0 (không cận) và bằng 15 (biên trên) đều hợp lệ nên phải dùng BETWEEN 0 AND 15 (hoặc >= 0 AND <= 15).',
        checkTests: [
          {
            name: 'Chấp nhận biên dưới DoCan = 0',
            sql: "INSERT INTO PHIEUKHAM VALUES ('PK901', 'BN001', 'BS001', '2025-10-01', 0, N'Mắt bình thường');",
          },
          {
            name: 'Chấp nhận biên trên DoCan = 15',
            sql: "INSERT INTO PHIEUKHAM VALUES ('PK902', 'BN001', 'BS001', '2025-10-02', 15, N'Cận rất nặng');",
          },
          {
            name: 'Chặn giá trị âm DoCan = -0.25',
            sql: "INSERT INTO PHIEUKHAM VALUES ('PK903', 'BN001', 'BS001', '2025-10-03', -0.25, N'Sai số liệu');",
          },
          {
            name: 'Chặn vượt biên trên DoCan = 15.25',
            sql: "INSERT INTO PHIEUKHAM VALUES ('PK904', 'BN001', 'BS001', '2025-10-04', 15.25, N'Sai số liệu');",
          },
          {
            name: 'Chặn UPDATE sang DoCan = 16',
            sql: "UPDATE PHIEUKHAM SET DoCan = 16 WHERE MaPK = 'PK001';",
          },
        ],
      },
      {
        id: 'LT21_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['KINHMAT'],
        strictNull: false,
        title: 'Ràng buộc miền giá trị Loại kính mắt',
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Loại kính (LoaiKinh) chỉ nhận một trong các giá trị ‘Gọng kính’, ‘Tròng cận’, ‘Tròng chống ánh sáng xanh’ hoặc ‘Kính mát’.",
        starterSql: '',
        solutionSql: `ALTER TABLE KINHMAT
ADD CONSTRAINT CK_KINHMAT_LoaiKinh
CHECK (LoaiKinh IN (N'Gọng kính', N'Tròng cận', N'Tròng chống ánh sáng xanh', N'Kính mát'));`,
        hint: "Dùng CHECK (LoaiKinh IN (N'Gọng kính', N'Tròng cận', N'Tròng chống ánh sáng xanh', N'Kính mát')) trên bảng KINHMAT.",
        trapWarning:
          'Kiểm tra kỹ chính tả tiếng Việt của chuỗi dài N\'Tròng chống ánh sáng xanh\' và luôn thêm tiền tố N.',
        checkTests: [
          {
            name: "Chấp nhận 'Gọng kính'",
            sql: "INSERT INTO KINHMAT VALUES ('KM901', N'Gọng Test', N'Gọng kính', 500000);",
          },
          {
            name: "Chấp nhận 'Tròng cận'",
            sql: "INSERT INTO KINHMAT VALUES ('KM902', N'Tròng Test', N'Tròng cận', 800000);",
          },
          {
            name: "Chấp nhận 'Tròng chống ánh sáng xanh'",
            sql: "INSERT INTO KINHMAT VALUES ('KM903', N'Tròng BlueCut', N'Tròng chống ánh sáng xanh', 1200000);",
          },
          {
            name: "Chấp nhận 'Kính mát'",
            sql: "INSERT INTO KINHMAT VALUES ('KM904', N'Kính mát Test', N'Kính mát', 1500000);",
          },
          {
            name: "Chặn giá trị ngoài danh mục 'Kính áp tròng'",
            sql: "INSERT INTO KINHMAT VALUES ('KM905', N'Lens Test', N'Kính áp tròng', 400000);",
          },
          {
            name: "Chặn UPDATE sang 'Tròng viễn'",
            sql: "UPDATE KINHMAT SET LoaiKinh = N'Tròng viễn' WHERE MaKM = 'KM001';",
          },
        ],
      },
      {
        id: 'LT21_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger FOR INSERT: Ràng buộc ThanhTien = SoLuong * DonGia trên CHITIETKINH',
        prompt:
          'Thành tiền (ThanhTien) của mỗi chi tiết hóa đơn kính phải bằng số lượng mua (SoLuong) nhân với đơn giá (DonGia) của sản phẩm kính mắt tương ứng. Hãy viết trigger hiện thực ràng buộc trên cho thao tác thêm mới chi tiết hóa đơn kính.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETKINH_Insert
ON CHITIETKINH
FOR INSERT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM inserted i
        JOIN KINHMAT km ON i.MaKM = km.MaKM
        WHERE i.ThanhTien <> i.SoLuong * km.DonGia
           OR i.ThanhTien IS NULL
    )
    BEGIN
        RAISERROR(N'Thành tiền phải bằng Số lượng nhân Đơn giá kính mắt.', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        alternateOracleSqls: [
          `CREATE TRIGGER TRG_CHITIETKINH_Insert_Auto
ON CHITIETKINH
FOR INSERT
AS
BEGIN
    UPDATE CHITIETKINH
    SET ThanhTien = SoLuong * (
        SELECT km.DonGia
        FROM KINHMAT km
        WHERE km.MaKM = CHITIETKINH.MaKM
    )
    WHERE EXISTS (
        SELECT 1
        FROM inserted i
        WHERE i.MaHD = CHITIETKINH.MaHD
          AND i.MaKM = CHITIETKINH.MaKM
    );
END;`,
        ],
        hint: 'Hệ thống chấm chấp nhận cả 2 trường phái chuẩn UIT: (1) Kiểm tra IF EXISTS (... WHERE i.ThanhTien <> i.SoLuong * km.DonGia) rồi RAISERROR + ROLLBACK TRANSACTION; hoặc (2) Tự động UPDATE lại ThanhTien = SoLuong * DonGia cho các dòng vừa chèn.',
        trapWarning:
          'Phải xử lý theo tập hợp (JOIN với bảng ảo inserted) thay vì dùng biến đơn (@MaKM, @SoLuong), nếu không khi chèn nhiều dòng cùng lúc (batch INSERT) sẽ bỏ sót dòng sai!',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: thêm KM004 (600,000 x SL 2 = 1,200,000) vào HD001',
            actions: ["INSERT INTO CHITIETKINH VALUES ('HD001', 'KM004', 2, 1200000);"],
          },
          {
            name: 'Biên hợp lệ với SoLuong = 1: KM006 (2,200,000 x 1 = 2,200,000) vào HD002',
            actions: ["INSERT INTO CHITIETKINH VALUES ('HD002', 'KM006', 1, 2200000);"],
          },
          {
            name: 'Vi phạm off-by-one: KM004 (600,000 x 2 = 1,200,000) nhưng nhập ThanhTien = 1,199,999',
            actions: ["INSERT INTO CHITIETKINH VALUES ('HD001', 'KM004', 2, 1199999);"],
          },
          {
            name: 'Vi phạm nhập sai ThanhTien = 0 với SoLuong = 2',
            actions: ["INSERT INTO CHITIETKINH VALUES ('HD002', 'KM001', 2, 0);"],
          },
          {
            name: 'Đa dòng batch: cả 2 dòng đều hợp lệ trên 2 hóa đơn khác nhau',
            actions: [
              "INSERT INTO CHITIETKINH VALUES ('HD001', 'KM004', 1, 600000), ('HD002', 'KM002', 2, 1300000);",
            ],
          },
          {
            name: 'Đa dòng batch: dòng 1 đúng + dòng 2 sai ThanhTien (bẫy biến đơn @var)',
            actions: [
              "INSERT INTO CHITIETKINH VALUES ('HD001', 'KM004', 1, 600000), ('HD002', 'KM002', 2, 1000000);",
            ],
          },
        ],
      },
      {
        id: 'LT21_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Bác sĩ chuyên khoa 'Khúc xạ' và bệnh nhân khám năm 2025 có DoCan >= 3.0",
        prompt:
          "Liệt kê thông tin các bác sĩ (mã, họ tên) thuộc chuyên khoa ‘Khúc xạ’ cùng với thông tin bệnh nhân (mã, họ tên) đã khám với bác sĩ đó trong năm 2025 có độ cận từ 3.0 trở lên.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT bs.MaBS, bs.HoTen, bn.MaBN, bn.HoTen
FROM BACSI bs
JOIN PHIEUKHAM pk ON bs.MaBS = pk.MaBS
JOIN BENHNHAN bn ON pk.MaBN = bn.MaBN
WHERE bs.ChuyenKhoa = N'Khúc xạ'
  AND YEAR(pk.NgayKham) = 2025
  AND pk.DoCan >= 3.0;`,
        hint: "Kết 3 bảng BACSI - PHIEUKHAM - BENHNHAN, lọc ChuyenKhoa = N'Khúc xạ', YEAR(NgayKham) = 2025, DoCan >= 3.0 và dùng DISTINCT.",
        trapWarning:
          '"Từ 3.0 trở lên" là dấu >= 3.0. Quên DISTINCT sẽ bị trùng nếu cùng 1 bệnh nhân tái khám nhiều lần với cùng 1 bác sĩ trong năm 2025!',
      },
      {
        id: 'LT21_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'INTERSECT',
        ordered: false,
        title: "Bệnh nhân mua cả 'Gọng kính' và 'Tròng chống ánh sáng xanh' năm 2025",
        prompt:
          "Tìm các bệnh nhân (mã, họ tên) đã mua cả hai loại sản phẩm ‘Gọng kính’ và ‘Tròng chống ánh sáng xanh’ trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT bn.MaBN, bn.HoTen
FROM BENHNHAN bn
JOIN HOADONKINH hd ON bn.MaBN = hd.MaBN
JOIN CHITIETKINH ct ON hd.MaHD = ct.MaHD
JOIN KINHMAT km ON ct.MaKM = km.MaKM
WHERE km.LoaiKinh = N'Gọng kính'
  AND YEAR(hd.NgayLap) = 2025
INTERSECT
SELECT bn.MaBN, bn.HoTen
FROM BENHNHAN bn
JOIN HOADONKINH hd ON bn.MaBN = hd.MaBN
JOIN CHITIETKINH ct ON hd.MaHD = ct.MaHD
JOIN KINHMAT km ON ct.MaKM = km.MaKM
WHERE km.LoaiKinh = N'Tròng chống ánh sáng xanh'
  AND YEAR(hd.NgayLap) = 2025;`,
        hint: "Dùng INTERSECT giao giữa tập bệnh nhân mua 'Gọng kính' năm 2025 và tập bệnh nhân mua 'Tròng chống ánh sáng xanh' năm 2025.",
        trapWarning:
          'Nhớ lọc YEAR(hd.NgayLap) = 2025 ở CẢ HAI vế của INTERSECT để loại trường hợp mua Gọng kính năm 2024 và mua Tròng chống ánh sáng xanh năm 2025!',
      },
      {
        id: 'LT21_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'PHÉP CHIA',
        ordered: false,
        title: "Phép chia ngược: 'Tròng cận' có trong TẤT CẢ hóa đơn ngày 01/11/2025 đã thanh toán",
        prompt:
          "Tìm các sản phẩm kính mắt (mã, tên sản phẩm) thuộc loại ‘Tròng cận’ có xuất hiện trong tất cả các hóa đơn kính lập ngày ‘01/11/2025’ đã được thanh toán.",
        starterSql: '',
        solutionSql: `SELECT km.MaKM, km.TenKM
FROM KINHMAT km
WHERE km.LoaiKinh = N'Tròng cận'
  AND NOT EXISTS (
      SELECT 1
      FROM HOADONKINH hd
      WHERE hd.NgayLap = '2025-11-01'
        AND hd.TinhTrangTT = N'Đã thanh toán'
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETKINH ct
            WHERE ct.MaHD = hd.MaHD
              AND ct.MaKM = km.MaKM
        )
  );`,
        hint: "Đây là phép chia ngược: tập bị chia là KINHMAT (LoaiKinh = N'Tròng cận'), tập chia là HOADONKINH (ngày 01/11/2025 và Đã thanh toán), bảng liên kết là CHITIETKINH.",
        trapWarning:
          'Không nhầm lẫn giữa tập bị chia và tập chia! Đề hỏi sản phẩm kính mắt xuất hiện trong tất cả hóa đơn ngày 01/11/2025 đã thanh toán, nên vòng ngoài là KINHMAT và vòng giữa là HOADONKINH.',
      },
      {
        id: 'LT21_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN',
        ordered: false,
        title: 'Với mỗi bác sĩ, đếm số lượt khám bệnh nhân có DoCan >= 2.0 năm 2025',
        prompt:
          'Với mỗi bác sĩ, hãy cho biết số lượt khám bệnh nhân có độ cận từ 2.0 trở lên trong năm 2025. Thông tin hiển thị: Mã bác sĩ, họ tên bác sĩ, số lượt khám.',
        starterSql: '',
        solutionSql: `SELECT bs.MaBS, bs.HoTen, COUNT(pk.MaPK) AS SoLuotKham
FROM BACSI bs
LEFT JOIN PHIEUKHAM pk
  ON bs.MaBS = pk.MaBS
  AND pk.DoCan >= 2.0
  AND YEAR(pk.NgayKham) = 2025
GROUP BY bs.MaBS, bs.HoTen;`,
        hint: 'Dùng LEFT JOIN từ BACSI sang PHIEUKHAM với điều kiện pk.DoCan >= 2.0 AND YEAR(pk.NgayKham) = 2025 đặt trong ON, sau đó đếm COUNT(pk.MaPK).',
        trapWarning:
          'Nếu đặt điều kiện của PHIEUKHAM trong WHERE hoặc dùng COUNT(*), bác sĩ chưa có lượt khám phù hợp sẽ bị mất hoặc đếm sai thành 1!',
      },
      {
        id: 'LT21_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Trong các BN khám nhiều nhất, tìm BN có tổng tiền kính đã thanh toán > 3,000,000 năm 2025',
        prompt:
          'Trong các bệnh nhân có số lần khám bệnh nhiều nhất, tìm bệnh nhân (mã, họ tên) có tổng số tiền mua kính đã thanh toán trong năm 2025 lớn hơn 3,000,000 VNĐ.',
        starterSql: '',
        solutionSql: `SELECT bn.MaBN, bn.HoTen
FROM BENHNHAN bn
JOIN HOADONKINH hd ON bn.MaBN = hd.MaBN
WHERE hd.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(hd.NgayLap) = 2025
  AND bn.MaBN IN (
      SELECT TOP (1) WITH TIES MaBN
      FROM PHIEUKHAM
      GROUP BY MaBN
      ORDER BY COUNT(MaPK) DESC
  )
GROUP BY bn.MaBN, bn.HoTen
HAVING SUM(hd.TongTien) > 3000000;`,
        hint: 'Tìm tập bệnh nhân đồng hạng số lần khám nhiều nhất bằng TOP (1) WITH TIES trên PHIEUKHAM, sau đó kết với HOADONKINH (Đã thanh toán, năm 2025) và lọc HAVING SUM(hd.TongTien) > 3000000.',
        trapWarning:
          'Tuyệt đối không JOIN PHIEUKHAM trực tiếp với HOADONKINH trong cùng một câu GROUP BY — làm vậy sẽ gây fan-trap nhân bội SUM(hd.TongTien) theo số lần khám!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT22: QLVP — QUẢN LÝ CHO THUÊ VĂN PHÒNG
  // =========================================================================
  {
    id: 'LT22',
    code: 'ĐỀ LT22',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý cho thuê văn phòng',
    dbName: 'QLVP',
    highlights: [
      "CHECK kéo theo: HangVP <> N'Hạng A' OR GiaThueThang >= 30000000",
      'Trigger FOR DELETE trên CHITIETDVVP cập nhật PHIEUTHUVP.TienDichVu',
      'Phép chia phiếu thu 2025 đã thanh toán sử dụng TẤT CẢ dịch vụ <= 2,000,000',
      "Lồng HAVING COUNT >= 2 phiếu thu đã thanh toán -> MIN tổng chỉ số 'Điện' năm 2025",
    ],
    pdfPath: 'De_Luyen_Tap_CSDL_TH_UIT_DeLT22.pdf',
    schema: {
      id: 'QLVP',
      name: 'Quản lý cho thuê văn phòng (QLVP)',
      shortName: 'QL Cho thuê văn phòng',
      description:
        'Lưu trữ thông tin văn phòng cho thuê, doanh nghiệp thuê, hợp đồng thuê văn phòng, dịch vụ tòa nhà, phiếu thu tiền định kỳ và chi tiết sử dụng dịch vụ.',
      tables: [
        {
          name: 'VANPHONG',
          description: 'Lưu trữ thông tin Văn phòng cho thuê',
          columns: [
            { name: 'MaVP', type: 'char(5)', pk: true, desc: 'Mã văn phòng' },
            { name: 'TenVP', type: 'nvarchar(50)', desc: 'Tên / số phòng văn phòng' },
            { name: 'HangVP', type: 'nvarchar(20)', desc: 'Hạng văn phòng (Hạng A, Hạng B, Hạng C)' },
            { name: 'DienTich', type: 'float', desc: 'Diện tích sàn (m²)' },
            { name: 'GiaThueThang', type: 'money', desc: 'Giá thuê hàng tháng (VNĐ)' },
            { name: 'TrangThai', type: 'nvarchar(20)', desc: 'Trạng thái (Trống, Đang cho thuê, Bảo trì)' },
          ],
        },
        {
          name: 'DOANHNGHIEP',
          description: 'Lưu trữ thông tin Doanh nghiệp thuê văn phòng',
          columns: [
            { name: 'MaDN', type: 'char(5)', pk: true, desc: 'Mã doanh nghiệp' },
            { name: 'TenDN', type: 'nvarchar(80)', desc: 'Tên doanh nghiệp' },
            { name: 'MaSoThue', type: 'varchar(15)', desc: 'Mã số thuế' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên hệ' },
            { name: 'DiaChi', type: 'nvarchar(100)', desc: 'Địa chỉ trụ sở chính' },
          ],
        },
        {
          name: 'HOPDONGVP',
          description: 'Lưu trữ thông tin Hợp đồng thuê văn phòng',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, desc: 'Mã hợp đồng' },
            { name: 'MaDN', type: 'char(5)', fk: 'DOANHNGHIEP(MaDN)', desc: 'Mã doanh nghiệp thuê' },
            { name: 'MaVP', type: 'char(5)', fk: 'VANPHONG(MaVP)', desc: 'Mã văn phòng được thuê' },
            { name: 'NgayKy', type: 'smalldatetime', desc: 'Ngày ký hợp đồng' },
            { name: 'NgayHetHan', type: 'smalldatetime', desc: 'Ngày hết hạn hợp đồng' },
            { name: 'TrangThaiHD', type: 'nvarchar(20)', desc: 'Trạng thái hợp đồng (Đang hiệu lực, Đã thanh lý, Đã hủy)' },
          ],
        },
        {
          name: 'DICHVUVP',
          description: 'Lưu trữ danh mục Dịch vụ tòa nhà văn phòng',
          columns: [
            { name: 'MaDV', type: 'char(5)', pk: true, desc: 'Mã dịch vụ' },
            { name: 'TenDV', type: 'nvarchar(50)', desc: 'Tên dịch vụ (Điện, Nước, Internet cáp quang,...)' },
            { name: 'DonViTinh', type: 'nvarchar(20)', desc: 'Đơn vị tính (kWh, m3, Tháng, Chiếc)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá dịch vụ (VNĐ)' },
          ],
        },
        {
          name: 'PHIEUTHUVP',
          description: 'Lưu trữ thông tin Phiếu thu tiền thuê và dịch vụ định kỳ',
          columns: [
            { name: 'MaPT', type: 'char(5)', pk: true, desc: 'Mã phiếu thu' },
            { name: 'MaHD', type: 'char(5)', fk: 'HOPDONGVP(MaHD)', desc: 'Mã hợp đồng thuê' },
            { name: 'NgayLap', type: 'smalldatetime', desc: 'Ngày lập phiếu thu' },
            { name: 'TienThue', type: 'money', desc: 'Tiền thuê văn phòng (VNĐ)' },
            { name: 'TienDichVu', type: 'money', desc: 'Tổng tiền dịch vụ (VNĐ)' },
            { name: 'TongTien', type: 'money', desc: 'Tổng tiền thanh toán = TienThue + TienDichVu' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Đã thanh toán, Chưa thanh toán)' },
            { name: 'PhuongThucTT', type: 'nvarchar(20)', desc: 'Phương thức thanh toán (Tiền mặt, Chuyển khoản)' },
          ],
        },
        {
          name: 'CHITIETDVVP',
          description: 'Lưu trữ chi tiết sử dụng dịch vụ trong phiếu thu',
          columns: [
            { name: 'MaPT', type: 'char(5)', pk: true, fk: 'PHIEUTHUVP(MaPT)', desc: 'Mã phiếu thu' },
            { name: 'MaDV', type: 'char(5)', pk: true, fk: 'DICHVUVP(MaDV)', desc: 'Mã dịch vụ' },
            { name: 'ChiSo', type: 'int', desc: 'Chỉ số / số lượng sử dụng' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền dịch vụ (VNĐ)' },
          ],
        },
      ],
      ddlSql: `
CREATE TABLE VANPHONG (
    MaVP char(5) PRIMARY KEY,
    TenVP nvarchar(50),
    HangVP nvarchar(20),
    DienTich float,
    GiaThueThang money,
    TrangThai nvarchar(20)
);

CREATE TABLE DOANHNGHIEP (
    MaDN char(5) PRIMARY KEY,
    TenDN nvarchar(80),
    MaSoThue varchar(15),
    SoDT varchar(15),
    DiaChi nvarchar(100)
);

CREATE TABLE HOPDONGVP (
    MaHD char(5) PRIMARY KEY,
    MaDN char(5) FOREIGN KEY REFERENCES DOANHNGHIEP(MaDN),
    MaVP char(5) FOREIGN KEY REFERENCES VANPHONG(MaVP),
    NgayKy smalldatetime,
    NgayHetHan smalldatetime,
    TrangThaiHD nvarchar(20)
);

CREATE TABLE DICHVUVP (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    DonViTinh nvarchar(20),
    DonGia money
);

CREATE TABLE PHIEUTHUVP (
    MaPT char(5) PRIMARY KEY,
    MaHD char(5) FOREIGN KEY REFERENCES HOPDONGVP(MaHD),
    NgayLap smalldatetime,
    TienThue money,
    TienDichVu money,
    TongTien money,
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETDVVP (
    MaPT char(5) FOREIGN KEY REFERENCES PHIEUTHUVP(MaPT),
    MaDV char(5) FOREIGN KEY REFERENCES DICHVUVP(MaDV),
    ChiSo int,
    ThanhTien money,
    PRIMARY KEY (MaPT, MaDV)
);`,
      sampleSeedSql: `
INSERT INTO VANPHONG VALUES
  ('VP001', N'Tầng 12 - Phòng A01', N'Hạng A', 150.0, 48000000, N'Đang cho thuê'),
  ('VP002', N'Tầng 15 - Phòng A02', N'Hạng A', 120.0, 38000000, N'Đang cho thuê'),
  ('VP003', N'Tầng 10 - Phòng A03', N'Hạng A', 95.0, 32000000, N'Đang cho thuê'),
  ('VP004', N'Tầng 6 - Phòng B01', N'Hạng B', 110.0, 22000000, N'Đang cho thuê'),
  ('VP005', N'Tầng 3 - Phòng C01', N'Hạng C', 70.0, 12000000, N'Đang cho thuê');

INSERT INTO DOANHNGHIEP VALUES
  ('DN001', N'Công ty TNHH Công nghệ Sao Việt', '0312001101', '02838112201', N'Quận 1, TP.HCM'),
  ('DN002', N'Công ty CP Giải pháp Số Minh Anh', '0312001102', '02838112202', N'Quận 3, TP.HCM'),
  ('DN003', N'Công ty TNHH Thương mại Đại Phát', '0312001103', '02838112203', N'TP. Thủ Đức, TP.HCM'),
  ('DN004', N'Công ty CP Kiến trúc Hòa Bình', '0312001104', '02838112204', N'Quận Bình Thạnh, TP.HCM'),
  ('DN005', N'Công ty TNHH Logistics Phương Nam', '0312001105', '02838112205', N'Quận 7, TP.HCM');

INSERT INTO HOPDONGVP VALUES
  ('HD001', 'DN001', 'VP001', '2025-01-05', '2026-01-05', N'Đang hiệu lực'),
  ('HD002', 'DN002', 'VP002', '2025-02-01', '2026-02-01', N'Đang hiệu lực'),
  ('HD003', 'DN003', 'VP004', '2025-03-01', '2026-03-01', N'Đang hiệu lực'),
  ('HD004', 'DN004', 'VP005', '2025-04-01', '2026-04-01', N'Đang hiệu lực'),
  ('HD005', 'DN005', 'VP003', '2024-06-01', '2025-06-01', N'Đã thanh lý');

INSERT INTO DICHVUVP VALUES
  ('DV001', N'Điện', N'kWh', 4000),
  ('DV002', N'Nước', N'm3', 20000),
  ('DV003', N'Internet cáp quang', N'Tháng', 1500000),
  ('DV004', N'Vệ sinh văn phòng', N'Tháng', 2000000),
  ('DV005', N'Gửi xe ô tô VIP', N'Tháng', 3500000);

INSERT INTO PHIEUTHUVP VALUES
  ('PT001', 'HD001', '2025-02-05', 48000000, 5600000, 53600000, N'Đã thanh toán', N'Tiền mặt'),
  ('PT002', 'HD001', '2025-03-05', 48000000, 2000000, 50000000, N'Đã thanh toán', N'Chuyển khoản'),
  ('PT003', 'HD002', '2025-03-01', 38000000, 4700000, 42700000, N'Đã thanh toán', N'Chuyển khoản'),
  ('PT004', 'HD002', '2025-04-01', 38000000, 1200000, 39200000, N'Đã thanh toán', N'Chuyển khoản'),
  ('PT005', 'HD003', '2025-04-01', 22000000, 800000, 22800000, N'Đã thanh toán', N'Chuyển khoản'),
  ('PT006', 'HD003', '2025-05-01', 22000000, 1000000, 23000000, N'Đã thanh toán', N'Tiền mặt'),
  ('PT007', 'HD004', '2025-05-01', 12000000, 600000, 12600000, N'Chưa thanh toán', N'Chuyển khoản');

INSERT INTO CHITIETDVVP VALUES
  ('PT001', 'DV001', 400, 1600000),
  ('PT001', 'DV002', 25, 500000),
  ('PT001', 'DV003', 1, 1500000),
  ('PT001', 'DV004', 1, 2000000),
  ('PT002', 'DV001', 500, 2000000),
  ('PT003', 'DV001', 250, 1000000),
  ('PT003', 'DV002', 10, 200000),
  ('PT003', 'DV003', 1, 1500000),
  ('PT003', 'DV004', 1, 2000000),
  ('PT004', 'DV001', 300, 1200000),
  ('PT005', 'DV001', 200, 800000),
  ('PT006', 'DV001', 250, 1000000),
  ('PT007', 'DV001', 150, 600000);`,
      hiddenSeedSql: `
INSERT INTO VANPHONG VALUES
  ('VP001', N'Tầng 12 - Phòng A01', N'Hạng A', 150.0, 50000000, N'Đang cho thuê'),
  ('VP002', N'Tầng 15 - Phòng A02', N'Hạng A', 100.0, 35000000, N'Đang cho thuê'),
  ('VP003', N'Tầng 16 - Phòng A03', N'Hạng A', 105.0, 36000000, N'Đang cho thuê'),
  ('VP004', N'Tầng 6 - Phòng B01', N'Hạng B', 130.0, 25000000, N'Đang cho thuê'),
  ('VP005', N'Tầng 3 - Phòng C01', N'Hạng C', 80.0, 14000000, N'Đang cho thuê'),
  ('VP006', N'Tầng 4 - Phòng C02', N'Hạng C', 65.0, 12000000, N'Đang cho thuê');

INSERT INTO DOANHNGHIEP VALUES
  ('DN001', N'Công ty TNHH Công nghệ Sao Việt', '0312001101', '02838112201', N'Quận 1, TP.HCM'),
  ('DN002', N'Công ty CP Giải pháp Số Minh Anh', '0312001102', '02838112202', N'Quận 3, TP.HCM'),
  ('DN003', N'Công ty TNHH Thương mại Đại Phát', '0312001103', '02838112203', N'TP. Thủ Đức, TP.HCM'),
  ('DN004', N'Công ty CP Kiến trúc Hòa Bình', '0312001104', '02838112204', N'Quận Bình Thạnh, TP.HCM'),
  ('DN005', N'Công ty TNHH Logistics Phương Nam', '0312001105', '02838112205', N'Quận 7, TP.HCM'),
  ('DN006', N'Công ty CP Giáo dục Tương Lai', '0312001106', '02838112206', N'Quận 10, TP.HCM');

INSERT INTO HOPDONGVP VALUES
  ('HD001', 'DN001', 'VP001', '2025-01-05', '2026-01-05', N'Đang hiệu lực'),
  ('HD002', 'DN002', 'VP003', '2025-02-01', '2026-02-01', N'Đang hiệu lực'),
  ('HD003', 'DN003', 'VP002', '2025-03-01', '2026-03-01', N'Đang hiệu lực'),
  ('HD004', 'DN004', 'VP004', '2025-03-15', '2026-03-15', N'Đang hiệu lực'),
  ('HD005', 'DN005', 'VP005', '2025-04-01', '2026-04-01', N'Đang hiệu lực'),
  ('HD006', 'DN006', 'VP006', '2024-06-01', '2025-06-01', N'Đã thanh lý');

INSERT INTO DICHVUVP VALUES
  ('DV001', N'Điện', N'kWh', 4000),
  ('DV002', N'Nước', N'm3', 20000),
  ('DV003', N'Internet cáp quang', N'Tháng', 1500000),
  ('DV004', N'Vệ sinh văn phòng', N'Tháng', 2000000),
  ('DV005', N'Gửi xe ô tô VIP', N'Tháng', 3500000);

INSERT INTO PHIEUTHUVP VALUES
  ('PT001', 'HD001', '2025-02-05', 50000000, 5600000, 55600000, N'Đã thanh toán', N'Tiền mặt'),
  ('PT002', 'HD001', '2025-03-05', 50000000, 2000000, 52000000, N'Đã thanh toán', N'Chuyển khoản'),
  ('PT003', 'HD002', '2025-03-01', 36000000, 4700000, 40700000, N'Đã thanh toán', N'Chuyển khoản'),
  ('PT004', 'HD002', '2025-04-01', 36000000, 800000, 36800000, N'Đã thanh toán', N'Chuyển khoản'),
  ('PT005', 'HD003', '2025-04-01', 35000000, 5600000, 40600000, N'Chưa thanh toán', N'Chuyển khoản'),
  ('PT006', 'HD003', '2025-05-01', 35000000, 1200000, 36200000, N'Đã thanh toán', N'Tiền mặt'),
  ('PT007', 'HD004', '2025-04-15', 25000000, 1000000, 26000000, N'Đã thanh toán', N'Chuyển khoản'),
  ('PT008', 'HD004', '2025-05-15', 25000000, 800000, 25800000, N'Đã thanh toán', N'Chuyển khoản'),
  ('PT009', 'HD005', '2025-05-01', 14000000, 400000, 14400000, N'Đã thanh toán', N'Chuyển khoản'),
  ('PT010', 'HD006', '2024-11-01', 12000000, 5600000, 17600000, N'Đã thanh toán', N'Chuyển khoản'),
  ('PT011', 'HD001', '2025-04-05', 50000000, 1600000, 51600000, N'Đã thanh toán', N'Chuyển khoản');

INSERT INTO CHITIETDVVP VALUES
  ('PT001', 'DV001', 400, 1600000),
  ('PT001', 'DV002', 25, 500000),
  ('PT001', 'DV003', 1, 1500000),
  ('PT001', 'DV004', 1, 2000000),
  ('PT002', 'DV001', 500, 2000000),
  ('PT003', 'DV001', 250, 1000000),
  ('PT003', 'DV002', 10, 200000),
  ('PT003', 'DV003', 1, 1500000),
  ('PT003', 'DV004', 1, 2000000),
  ('PT004', 'DV001', 200, 800000),
  ('PT005', 'DV001', 400, 1600000),
  ('PT005', 'DV002', 25, 500000),
  ('PT005', 'DV003', 1, 1500000),
  ('PT005', 'DV004', 1, 2000000),
  ('PT006', 'DV001', 300, 1200000),
  ('PT007', 'DV001', 250, 1000000),
  ('PT008', 'DV001', 200, 800000),
  ('PT009', 'DV001', 100, 400000),
  ('PT010', 'DV001', 400, 1600000),
  ('PT010', 'DV002', 25, 500000),
  ('PT010', 'DV003', 1, 1500000),
  ('PT010', 'DV004', 1, 2000000),
  ('PT011', 'DV001', 400, 1600000);`,
      zeroInjectSql: `
INSERT INTO DOANHNGHIEP VALUES
  ('Z9001', N'Công ty TNHH Không Phiếu Thu', '0312999001', '02839990001', NULL);
INSERT INTO VANPHONG VALUES
  ('Z9002', N'Tầng 20 - Phòng A99', N'Hạng A', 140.0, 45000000, N'Trống');
INSERT INTO HOPDONGVP VALUES
  ('Z9003', 'Z9001', 'Z9002', '2025-09-01', '2026-09-01', N'Đang hiệu lực');`,
      leafTables: ['CHITIETDVVP', 'PHIEUTHUVP', 'HOPDONGVP'],
      derivedColumns: ['TienThue', 'TienDichVu', 'TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT22_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Tạo CSDL QLVP với 6 quan hệ, khóa chính và khóa ngoại',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLVP" bao gồm 6 quan hệ: VANPHONG, DOANHNGHIEP, HOPDONGVP, DICHVUVP, PHIEUTHUVP và CHITIETDVVP theo đúng bảng mô tả thuộc tính. Khai báo đầy đủ khóa chính (chú ý khóa chính tổ hợp của CHITIETDVVP) và toàn bộ khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE DATABASE QLVP;
GO
USE QLVP;
GO

CREATE TABLE VANPHONG (
    MaVP char(5) PRIMARY KEY,
    TenVP nvarchar(50),
    HangVP nvarchar(20),
    DienTich float,
    GiaThueThang money,
    TrangThai nvarchar(20)
);

CREATE TABLE DOANHNGHIEP (
    MaDN char(5) PRIMARY KEY,
    TenDN nvarchar(80),
    MaSoThue varchar(15),
    SoDT varchar(15),
    DiaChi nvarchar(100)
);

CREATE TABLE HOPDONGVP (
    MaHD char(5) PRIMARY KEY,
    MaDN char(5) FOREIGN KEY REFERENCES DOANHNGHIEP(MaDN),
    MaVP char(5) FOREIGN KEY REFERENCES VANPHONG(MaVP),
    NgayKy smalldatetime,
    NgayHetHan smalldatetime,
    TrangThaiHD nvarchar(20)
);

CREATE TABLE DICHVUVP (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    DonViTinh nvarchar(20),
    DonGia money
);

CREATE TABLE PHIEUTHUVP (
    MaPT char(5) PRIMARY KEY,
    MaHD char(5) FOREIGN KEY REFERENCES HOPDONGVP(MaHD),
    NgayLap smalldatetime,
    TienThue money,
    TienDichVu money,
    TongTien money,
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETDVVP (
    MaPT char(5) FOREIGN KEY REFERENCES PHIEUTHUVP(MaPT),
    MaDV char(5) FOREIGN KEY REFERENCES DICHVUVP(MaDV),
    ChiSo int,
    ThanhTien money,
    PRIMARY KEY (MaPT, MaDV)
);`,
        hint: 'Tạo VANPHONG, DOANHNGHIEP, DICHVUVP trước, sau đó tạo HOPDONGVP, PHIEUTHUVP và cuối cùng CHITIETDVVP với PRIMARY KEY (MaPT, MaDV).',
        trapWarning:
          'Bảng PHIEUTHUVP tham chiếu HOPDONGVP(MaHD), không tham chiếu trực tiếp DOANHNGHIEP hay VANPHONG.',
      },
      {
        id: 'LT22_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['VANPHONG'],
        strictNull: false,
        title: "Ràng buộc kéo theo: Văn phòng 'Hạng A' phải có giá thuê >= 30,000,000",
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Văn phòng thuộc ‘Hạng A’ phải có giá thuê hàng tháng (GiaThueThang) từ 30,000,000 VNĐ trở lên.",
        starterSql: '',
        solutionSql: `ALTER TABLE VANPHONG
ADD CONSTRAINT CK_VANPHONG_HangA_Gia
CHECK (HangVP <> N'Hạng A' OR GiaThueThang >= 30000000);`,
        hint: "Ràng buộc kéo theo P -> Q viết thành (NOT P) OR Q: HangVP <> N'Hạng A' OR GiaThueThang >= 30000000.",
        trapWarning:
          "Tuyệt đối không viết CHECK (HangVP = N'Hạng A' AND GiaThueThang >= 30000000) vì làm vậy sẽ cấm luôn toàn bộ văn phòng Hạng B và Hạng C!",
        checkTests: [
          {
            name: "Chấp nhận biên 'Hạng A' với GiaThueThang = 30,000,000",
            sql: "INSERT INTO VANPHONG VALUES ('VP901', N'Phòng A901', N'Hạng A', 100.0, 30000000, N'Trống');",
          },
          {
            name: "Chặn 'Hạng A' với GiaThueThang = 29,999,999",
            sql: "INSERT INTO VANPHONG VALUES ('VP902', N'Phòng A902', N'Hạng A', 100.0, 29999999, N'Trống');",
          },
          {
            name: "Chấp nhận 'Hạng B' với GiaThueThang = 18,000,000 (< 30 triệu)",
            sql: "INSERT INTO VANPHONG VALUES ('VP903', N'Phòng B903', N'Hạng B', 90.0, 18000000, N'Trống');",
          },
          {
            name: "Chấp nhận 'Hạng C' với GiaThueThang = 10,000,000 (< 30 triệu)",
            sql: "INSERT INTO VANPHONG VALUES ('VP904', N'Phòng C904', N'Hạng C', 60.0, 10000000, N'Trống');",
          },
          {
            name: "Chặn UPDATE nâng VP004 (22 triệu) lên 'Hạng A' mà không tăng giá",
            sql: "UPDATE VANPHONG SET HangVP = N'Hạng A' WHERE MaVP = 'VP004';",
          },
        ],
      },
      {
        id: 'LT22_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['VANPHONG'],
        strictNull: false,
        title: 'Ràng buộc miền giá trị Hạng văn phòng',
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Hạng văn phòng (HangVP) chỉ nhận một trong các giá trị ‘Hạng A’, ‘Hạng B’ hoặc ‘Hạng C’.",
        starterSql: '',
        solutionSql: `ALTER TABLE VANPHONG
ADD CONSTRAINT CK_VANPHONG_HangVP
CHECK (HangVP IN (N'Hạng A', N'Hạng B', N'Hạng C'));`,
        hint: "Dùng CHECK (HangVP IN (N'Hạng A', N'Hạng B', N'Hạng C')) trên bảng VANPHONG.",
        trapWarning:
          'Luôn thêm tiền tố N trước chuỗi tiếng Việt có dấu và viết chính xác "Hạng A", "Hạng B", "Hạng C".',
        checkTests: [
          {
            name: "Chấp nhận 'Hạng A'",
            sql: "INSERT INTO VANPHONG VALUES ('VP901', N'Phòng Test A', N'Hạng A', 110.0, 35000000, N'Trống');",
          },
          {
            name: "Chấp nhận 'Hạng B'",
            sql: "INSERT INTO VANPHONG VALUES ('VP902', N'Phòng Test B', N'Hạng B', 90.0, 20000000, N'Trống');",
          },
          {
            name: "Chấp nhận 'Hạng C'",
            sql: "INSERT INTO VANPHONG VALUES ('VP903', N'Phòng Test C', N'Hạng C', 60.0, 12000000, N'Trống');",
          },
          {
            name: "Chặn giá trị ngoài danh mục 'Hạng D'",
            sql: "INSERT INTO VANPHONG VALUES ('VP904', N'Phòng Test D', N'Hạng D', 50.0, 8000000, N'Trống');",
          },
          {
            name: "Chặn UPDATE sang chuỗi không dấu 'Hang A'",
            sql: "UPDATE VANPHONG SET HangVP = N'Hang A' WHERE MaVP = 'VP001';",
          },
        ],
      },
      {
        id: 'LT22_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger FOR DELETE: Cập nhật PHIEUTHUVP.TienDichVu = ISNULL(SUM(ThanhTien), 0)',
        prompt:
          'Tổng tiền dịch vụ (TienDichVu) của phiếu thu bằng tổng thành tiền (ThanhTien) của các chi tiết dịch vụ thuộc phiếu thu đó. Hãy viết trigger tự động cập nhật lại TienDichVu trên bảng PHIEUTHUVP khi xóa chi tiết dịch vụ (nếu không còn chi tiết nào thì TienDichVu bằng 0).',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETDVVP_Delete
ON CHITIETDVVP
FOR DELETE
AS
BEGIN
    UPDATE PHIEUTHUVP
    SET TienDichVu = (
        SELECT ISNULL(SUM(ct.ThanhTien), 0)
        FROM CHITIETDVVP ct
        WHERE ct.MaPT = PHIEUTHUVP.MaPT
    )
    WHERE MaPT IN (SELECT MaPT FROM deleted);
END;`,
        alternateOracleSqls: [
          `CREATE TRIGGER TRG_CHITIETDVVP_Delete_SyncTong
ON CHITIETDVVP
FOR DELETE
AS
BEGIN
    UPDATE PHIEUTHUVP
    SET TienDichVu = (
            SELECT ISNULL(SUM(ct.ThanhTien), 0)
            FROM CHITIETDVVP ct
            WHERE ct.MaPT = PHIEUTHUVP.MaPT
        ),
        TongTien = TienThue + (
            SELECT ISNULL(SUM(ct.ThanhTien), 0)
            FROM CHITIETDVVP ct
            WHERE ct.MaPT = PHIEUTHUVP.MaPT
        )
    WHERE MaPT IN (SELECT MaPT FROM deleted);
END;`,
        ],
        hint: 'Gắn Trigger FOR DELETE trên CHITIETDVVP, dùng ISNULL(SUM(ct.ThanhTien), 0) và lọc WHERE MaPT IN (SELECT MaPT FROM deleted).',
        trapWarning:
          'Quên ISNULL(..., 0) sẽ làm TienDichVu trở thành NULL khi xóa sạch toàn bộ chi tiết dịch vụ của một phiếu thu!',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: xóa DV004 (2,000,000) khỏi PT001 (5,600,000 -> 3,600,000)',
            actions: ["DELETE FROM CHITIETDVVP WHERE MaPT = 'PT001' AND MaDV = 'DV004';"],
          },
          {
            name: 'Xóa sạch về 0 (bẫy NULL): xóa chi tiết duy nhất DV001 khỏi PT002 -> TienDichVu = 0',
            actions: ["DELETE FROM CHITIETDVVP WHERE MaPT = 'PT002' AND MaDV = 'DV001';"],
          },
          {
            name: 'Xóa tất cả chi tiết của cùng 1 phiếu thu PT001 trong 1 lệnh DELETE -> 0',
            actions: ["DELETE FROM CHITIETDVVP WHERE MaPT = 'PT001';"],
          },
          {
            name: 'Đa dòng batch trên 2 phiếu thu khác nhau (xóa DV003 ở cả PT001 và PT003)',
            actions: ["DELETE FROM CHITIETDVVP WHERE MaDV = 'DV003';"],
          },
          {
            name: 'Xóa liên tiếp 2 dòng trên PT003 rồi kiểm tra các phiếu thu khác giữ nguyên',
            actions: [
              "DELETE FROM CHITIETDVVP WHERE MaPT = 'PT003' AND MaDV = 'DV002';",
              "DELETE FROM CHITIETDVVP WHERE MaPT = 'PT003' AND MaDV = 'DV004';",
            ],
          },
          {
            name: 'Xóa không khớp dòng nào (0 rows affected) giữ nguyên toàn bộ bảng',
            actions: ["DELETE FROM CHITIETDVVP WHERE MaPT = 'PT999';"],
          },
        ],
      },
      {
        id: 'LT22_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Văn phòng 'Hạng A' diện tích > 100m² và doanh nghiệp ký hợp đồng năm 2025",
        prompt:
          "Liệt kê thông tin các văn phòng (mã văn phòng, tên văn phòng) thuộc ‘Hạng A’ có diện tích lớn hơn 100 m² cùng với thông tin doanh nghiệp (mã doanh nghiệp, tên doanh nghiệp) đã ký hợp đồng thuê các văn phòng đó trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT vp.MaVP, vp.TenVP, dn.MaDN, dn.TenDN
FROM VANPHONG vp
JOIN HOPDONGVP hd ON vp.MaVP = hd.MaVP
JOIN DOANHNGHIEP dn ON hd.MaDN = dn.MaDN
WHERE vp.HangVP = N'Hạng A'
  AND vp.DienTich > 100
  AND YEAR(hd.NgayKy) = 2025;`,
        hint: "Kết 3 bảng VANPHONG - HOPDONGVP - DOANHNGHIEP, lọc HangVP = N'Hạng A', DienTich > 100 và YEAR(hd.NgayKy) = 2025.",
        trapWarning:
          '"Lớn hơn 100 m²" là dấu > 100 (không lấy văn phòng có diện tích đúng bằng 100 m²).',
      },
      {
        id: 'LT22_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXCEPT',
        ordered: false,
        title: "Doanh nghiệp ký HĐ năm 2025 nhưng chưa có phiếu thu Tiền mặt > 50,000,000 đã thanh toán",
        prompt:
          "Tìm các doanh nghiệp (mã, tên doanh nghiệp) đã ký hợp đồng thuê văn phòng trong năm 2025 nhưng chưa có phiếu thu nào đã thanh toán bằng phương thức ‘Tiền mặt’ có tổng tiền lớn hơn 50,000,000 VNĐ.",
        starterSql: '',
        solutionSql: `SELECT dn.MaDN, dn.TenDN
FROM DOANHNGHIEP dn
JOIN HOPDONGVP hd ON dn.MaDN = hd.MaDN
WHERE YEAR(hd.NgayKy) = 2025
EXCEPT
SELECT dn.MaDN, dn.TenDN
FROM DOANHNGHIEP dn
JOIN HOPDONGVP hd ON dn.MaDN = hd.MaDN
JOIN PHIEUTHUVP pt ON hd.MaHD = pt.MaHD
WHERE pt.TinhTrangTT = N'Đã thanh toán'
  AND pt.PhuongThucTT = N'Tiền mặt'
  AND pt.TongTien > 50000000;`,
        hint: "Lấy tập doanh nghiệp ký hợp đồng năm 2025 rồi dùng EXCEPT loại bỏ những doanh nghiệp có phiếu thu Đã thanh toán bằng Tiền mặt với TongTien > 50000000.",
        trapWarning:
          'Không viết INNER JOIN PHIEUTHUVP rồi lọc WHERE pt.TongTien <= 50000000! Làm vậy vừa mất doanh nghiệp chưa có phiếu thu, vừa để lọt doanh nghiệp có cả phiếu 55 triệu Tiền mặt lẫn phiếu 52 triệu Chuyển khoản.',
      },
      {
        id: 'LT22_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'PHÉP CHIA',
        ordered: false,
        title: 'Phép chia: Phiếu thu 2025 đã thanh toán sử dụng TẤT CẢ dịch vụ <= 2,000,000',
        prompt:
          'Tìm các phiếu thu (mã phiếu thu, mã hợp đồng) lập trong năm 2025 đã được thanh toán có sử dụng tất cả các dịch vụ văn phòng có đơn giá từ 2,000,000 VNĐ trở xuống.',
        starterSql: '',
        solutionSql: `SELECT pt.MaPT, pt.MaHD
FROM PHIEUTHUVP pt
WHERE YEAR(pt.NgayLap) = 2025
  AND pt.TinhTrangTT = N'Đã thanh toán'
  AND NOT EXISTS (
      SELECT 1
      FROM DICHVUVP dv
      WHERE dv.DonGia <= 2000000
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETDVVP ct
            WHERE ct.MaPT = pt.MaPT
              AND ct.MaDV = dv.MaDV
        )
  );`,
        hint: "Tập bị chia là PHIEUTHUVP (năm 2025 và Đã thanh toán), tập chia là DICHVUVP (DonGia <= 2000000), bảng liên kết là CHITIETDVVP.",
        trapWarning:
          'Nhớ lọc YEAR(pt.NgayLap) = 2025 và TinhTrangTT = N\'Đã thanh toán\' ở vòng ngoài để loại các phiếu thu năm 2024 hoặc chưa thanh toán!',
      },
      {
        id: 'LT22_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN',
        ordered: false,
        title: "Với mỗi HĐ 'Đang hiệu lực', đếm phiếu thu đã thanh toán 'Chuyển khoản' năm 2025",
        prompt:
          "Với mỗi hợp đồng thuê văn phòng đang có trạng thái ‘Đang hiệu lực’, hãy cho biết số lượng phiếu thu đã được thanh toán bằng phương thức ‘Chuyển khoản’ trong năm 2025. Thông tin hiển thị: Mã hợp đồng, mã doanh nghiệp, mã văn phòng, số lượng.",
        starterSql: '',
        solutionSql: `SELECT hd.MaHD, hd.MaDN, hd.MaVP, COUNT(pt.MaPT) AS SoLuong
FROM HOPDONGVP hd
LEFT JOIN PHIEUTHUVP pt
  ON hd.MaHD = pt.MaHD
  AND pt.TinhTrangTT = N'Đã thanh toán'
  AND pt.PhuongThucTT = N'Chuyển khoản'
  AND YEAR(pt.NgayLap) = 2025
WHERE hd.TrangThaiHD = N'Đang hiệu lực'
GROUP BY hd.MaHD, hd.MaDN, hd.MaVP;`,
        hint: "Đặt hd.TrangThaiHD = N'Đang hiệu lực' ở WHERE, còn các điều kiện lọc phiếu thu đặt trong mệnh đề ON của LEFT JOIN và đếm COUNT(pt.MaPT).",
        trapWarning:
          'Không đặt điều kiện của PHIEUTHUVP trong WHERE và không dùng COUNT(*), nếu không hợp đồng đang hiệu lực chưa có phiếu thu chuyển khoản năm 2025 sẽ bị mất hoặc đếm sai thành 1!',
      },
      {
        id: 'LT22_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: "Trong các HĐ có >= 2 phiếu thu đã thanh toán năm 2025, tìm HĐ có tổng chỉ số 'Điện' ít nhất",
        prompt:
          "Trong các hợp đồng có từ 2 phiếu thu đã thanh toán trong năm 2025 trở lên, tìm hợp đồng (mã hợp đồng, mã doanh nghiệp) có sử dụng dịch vụ ‘Điện’ với tổng chỉ số tiêu thụ ‘Điện’ trong các phiếu thu đã thanh toán năm 2025 ít nhất.",
        starterSql: '',
        solutionSql: `SELECT TOP (1) WITH TIES hd.MaHD, hd.MaDN
FROM HOPDONGVP hd
JOIN PHIEUTHUVP pt ON hd.MaHD = pt.MaHD
JOIN CHITIETDVVP ct ON pt.MaPT = ct.MaPT
JOIN DICHVUVP dv ON ct.MaDV = dv.MaDV
WHERE pt.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(pt.NgayLap) = 2025
  AND dv.TenDV = N'Điện'
  AND hd.MaHD IN (
      SELECT MaHD
      FROM PHIEUTHUVP
      WHERE TinhTrangTT = N'Đã thanh toán'
        AND YEAR(NgayLap) = 2025
      GROUP BY MaHD
      HAVING COUNT(MaPT) >= 2
  )
GROUP BY hd.MaHD, hd.MaDN
ORDER BY SUM(ct.ChiSo) ASC;`,
        hint: "Tìm tập hợp đồng có >= 2 phiếu thu đã thanh toán năm 2025 bằng HAVING COUNT(MaPT) >= 2, sau đó tính tổng SUM(ct.ChiSo) cho dịch vụ TenDV = N'Điện' và lấy TOP (1) WITH TIES ... ORDER BY SUM(ct.ChiSo) ASC.",
        trapWarning:
          'Quên WITH TIES sẽ bỏ sót các hợp đồng đồng hạng tổng chỉ số điện ít nhất; không đếm COUNT(pt.MaPT) sau khi JOIN CHITIETDVVP mà không dùng DISTINCT hoặc truy vấn con vì 1 phiếu thu có nhiều dịch vụ!',
      },
    ],
  },
];
