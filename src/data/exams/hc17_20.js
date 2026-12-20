/**
 * Bộ 4 Đề Khó Chuyên Sâu UIT (HC17 – HC20):
 * - ĐỀ HC17 (QLGH): Quản lý ứng dụng giao đồ ăn trực tuyến
 * - ĐỀ HC18 (QLKHO): Quản lý kho hàng và chuỗi cung ứng
 * - ĐỀ HC19 (QLTC): Quản lý hệ thống trung tâm tiêm chủng
 * - ĐỀ HC20 (QLTS): Quản lý mạng lưới trạm sạc xe điện
 */

export const EXAMS = [
  // =========================================================================
  // ĐỀ HC17 — QLGH (Quản lý ứng dụng giao đồ ăn trực tuyến)
  // =========================================================================
  {
    id: 'HC17',
    code: 'ĐỀ HC17',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý ứng dụng giao đồ ăn trực tuyến',
    dbName: 'QLGH',
    highlights: [
      'CHECK đa bảng NHAHANG & DONGIAO (ràng buộc NOT NULL theo trạng thái Hoàn thành)',
      'Trigger INSERT/UPDATE kiểm tra MONAN.MaNH = DONGIAO.MaNH',
      'DATEDIFF(MINUTE) > 45 phút cùng quận & INTERSECT/EXCEPT 3 loại ẩm thực',
      'Phép chia tài xế giao Quận 1 >= 4.5 & Cực trị 2 tầng nhà hàng Việt Nam',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC17_QLGH.pdf',
    schema: {
      id: 'QLGH',
      name: 'Quản lý ứng dụng giao đồ ăn trực tuyến (QLGH)',
      description:
        'Lưu trữ thông tin nhà hàng đối tác, tài xế giao đồ ăn, khách hàng, thực đơn món ăn, đơn đặt/giao hàng theo mốc thời gian (giờ:phút) và chi tiết món ăn trong từng đơn.',
      leafTables: ['CT_DONGIAO', 'DONGIAO'],
      derivedColumns: ['TongTienMon', 'ThanhTien'],
      tables: [
        {
          name: 'NHAHANG',
          description: 'Lưu trữ thông tin Quán ăn / Nhà hàng đối tác',
          columns: [
            { name: 'MaNH', type: 'char(5)', pk: true, desc: 'Mã nhà hàng' },
            { name: 'TenNH', type: 'nvarchar(50)', desc: 'Tên nhà hàng' },
            { name: 'QuanHuyen', type: 'nvarchar(50)', desc: 'Quận/Huyện' },
            { name: 'LoaiAmThuc', type: 'nvarchar(30)', desc: 'Loại ẩm thực (Việt Nam, Nhật Bản, Hàn Quốc, Đồ ăn nhanh)' },
            { name: 'DiemDanhGia', type: 'float', desc: 'Điểm đánh giá (1.0 đến 5.0)' },
          ],
        },
        {
          name: 'TAIXE',
          description: 'Lưu trữ thông tin Tài xế giao đồ ăn',
          columns: [
            { name: 'MaTX', type: 'char(5)', pk: true, desc: 'Mã tài xế' },
            { name: 'HoTenTX', type: 'nvarchar(50)', desc: 'Họ tên tài xế' },
            { name: 'BienSoXe', type: 'varchar(15)', desc: 'Biển số xe máy' },
            { name: 'KhuVucHD', type: 'nvarchar(50)', desc: 'Khu vực hoạt động chính' },
            { name: 'TrangThaiTX', type: 'nvarchar(20)', desc: 'Trạng thái (Hoạt động, Tạm khóa, Nghỉ việc)' },
          ],
        },
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng đặt món',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'QuanHuyen', type: 'nvarchar(50)', desc: 'Quận/Huyện giao hàng mặc định' },
          ],
        },
        {
          name: 'MONAN',
          description: 'Lưu trữ thông tin Món ăn của từng nhà hàng',
          columns: [
            { name: 'MaMon', type: 'char(5)', pk: true, desc: 'Mã món ăn' },
            { name: 'MaNH', type: 'char(5)', fk: 'NHAHANG(MaNH)', desc: 'Mã nhà hàng bán món ăn này' },
            { name: 'TenMon', type: 'nvarchar(50)', desc: 'Tên món ăn' },
            { name: 'NhomMon', type: 'nvarchar(20)', desc: 'Nhóm món (Món chính, Đồ uống, Ăn vặt)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá bán (VNĐ)' },
          ],
        },
        {
          name: 'DONGIAO',
          description: 'Lưu trữ thông tin Đơn đặt và giao đồ ăn',
          columns: [
            { name: 'MaDG', type: 'char(6)', pk: true, desc: 'Mã đơn giao hàng' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng đặt' },
            { name: 'MaNH', type: 'char(5)', fk: 'NHAHANG(MaNH)', desc: 'Mã nhà hàng nhận đơn' },
            { name: 'MaTX', type: 'char(5)', fk: 'TAIXE(MaTX)', desc: 'Mã tài xế giao hàng (NULL nếu chưa nhận)' },
            { name: 'ThoiGianDat', type: 'smalldatetime', desc: 'Thời điểm đặt đơn' },
            { name: 'ThoiGianGiao', type: 'smalldatetime', desc: 'Thời điểm giao thành công' },
            { name: 'PhiGiaoHang', type: 'money', desc: 'Phí giao hàng (VNĐ)' },
            { name: 'TongTienMon', type: 'money', desc: 'Tổng tiền món ăn (VNĐ)' },
            { name: 'TrangThaiDG', type: 'nvarchar(20)', desc: 'Trạng thái (Đang tìm xe, Đang giao, Hoàn thành, Đã hủy)' },
          ],
        },
        {
          name: 'CT_DONGIAO',
          description: 'Lưu trữ thông tin chi tiết món ăn trong đơn giao',
          columns: [
            { name: 'MaDG', type: 'char(6)', pk: true, fk: 'DONGIAO(MaDG)', desc: 'Mã đơn giao hàng' },
            { name: 'MaMon', type: 'char(5)', pk: true, fk: 'MONAN(MaMon)', desc: 'Mã món ăn đặt' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng phần' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền món ăn' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE NHAHANG (
    MaNH char(5) PRIMARY KEY,
    TenNH nvarchar(50),
    QuanHuyen nvarchar(50),
    LoaiAmThuc nvarchar(30),
    DiemDanhGia float
);

CREATE TABLE TAIXE (
    MaTX char(5) PRIMARY KEY,
    HoTenTX nvarchar(50),
    BienSoXe varchar(15),
    KhuVucHD nvarchar(50),
    TrangThaiTX nvarchar(20)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    QuanHuyen nvarchar(50)
);

CREATE TABLE MONAN (
    MaMon char(5) PRIMARY KEY,
    MaNH char(5),
    TenMon nvarchar(50),
    NhomMon nvarchar(20),
    DonGia money,
    FOREIGN KEY (MaNH) REFERENCES NHAHANG(MaNH)
);

CREATE TABLE DONGIAO (
    MaDG char(6) PRIMARY KEY,
    MaKH char(5),
    MaNH char(5),
    MaTX char(5),
    ThoiGianDat smalldatetime,
    ThoiGianGiao smalldatetime,
    PhiGiaoHang money,
    TongTienMon money,
    TrangThaiDG nvarchar(20),
    FOREIGN KEY (MaKH) REFERENCES KHACHHANG(MaKH),
    FOREIGN KEY (MaNH) REFERENCES NHAHANG(MaNH),
    FOREIGN KEY (MaTX) REFERENCES TAIXE(MaTX)
);

CREATE TABLE CT_DONGIAO (
    MaDG char(6),
    MaMon char(5),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaDG, MaMon),
    FOREIGN KEY (MaDG) REFERENCES DONGIAO(MaDG),
    FOREIGN KEY (MaMon) REFERENCES MONAN(MaMon)
);`,
      sampleSeedSql: `INSERT INTO NHAHANG VALUES
  ('NH01', N'Phở Thìn Sài Gòn', N'Quận 1', N'Việt Nam', 4.8),
  ('NH02', N'Cơm Tấm Mộc', N'Quận 1', N'Việt Nam', 4.5),
  ('NH03', N'Sushi Hokkaido', N'Quận 1', N'Nhật Bản', 4.7),
  ('NH04', N'Gogi House', N'Quận 3', N'Hàn Quốc', 4.6),
  ('NH05', N'Gà Rán Jollibee', N'Quận 3', N'Đồ ăn nhanh', 4.2),
  ('NH06', N'Bún Bò Huế Xưa', N'Quận 1', N'Việt Nam', 4.2);

INSERT INTO TAIXE VALUES
  ('TX01', N'Nguyễn Văn Hùng', '59X1-12345', N'Quận 1', N'Hoạt động'),
  ('TX02', N'Trần Quốc Bảo', '59X2-23456', N'Quận 3', N'Hoạt động'),
  ('TX03', N'Lê Minh Tuấn', '59X3-34567', N'Quận 1', N'Hoạt động'),
  ('TX04', N'Phạm Thanh Sơn', '59X4-45678', N'Quận 1', N'Tạm khóa');

INSERT INTO KHACHHANG VALUES
  ('KH01', N'Lê Thị Mai', '0901112233', N'Quận 1'),
  ('KH02', N'Trần Minh Đức', '0902223344', N'Quận 3'),
  ('KH03', N'Nguyễn Ngọc Ánh', '0903334455', N'Quận 1'),
  ('KH04', N'Võ Hoàng Long', '0904445566', N'Quận 7'),
  ('KH05', N'Đặng Thảo Nhi', '0905556677', N'Quận 1');

INSERT INTO MONAN VALUES
  ('MA01', 'NH01', N'Phở tái lăn', N'Món chính', 85000),
  ('MA02', 'NH01', N'Trà đá chanh', N'Đồ uống', 15000),
  ('MA03', 'NH02', N'Cơm sườn bì chả', N'Món chính', 75000),
  ('MA04', 'NH03', N'Set Sashimi Cá Hồi', N'Món chính', 240000),
  ('MA05', 'NH03', N'Trà xanh Nhật', N'Đồ uống', 35000),
  ('MA06', 'NH04', N'Thịt nướng ba chỉ', N'Món chính', 180000),
  ('MA07', 'NH05', N'Combo Gà giòn', N'Món chính', 95000),
  ('MA08', 'NH06', N'Bún bò đặc biệt', N'Món chính', 70000),
  ('MA09', 'NH02', N'Chả trứng thêm', N'Ăn vặt', 25000);

INSERT INTO DONGIAO VALUES
  ('DG0001', 'KH01', 'NH01', 'TX01', '2025-03-10 11:00:00', '2025-03-10 11:55:00', 20000, 185000, N'Hoàn thành'),
  ('DG0002', 'KH01', 'NH02', 'TX01', '2025-04-12 12:00:00', '2025-04-12 12:30:00', 18000, 100000, N'Hoàn thành'),
  ('DG0003', 'KH01', 'NH03', 'TX01', '2025-05-05 18:00:00', '2025-05-05 18:50:00', 25000, 275000, N'Hoàn thành'),
  ('DG0004', 'KH01', 'NH04', 'TX02', '2025-06-15 19:00:00', '2025-06-15 19:50:00', 30000, 180000, N'Hoàn thành'),
  ('DG0005', 'KH02', 'NH03', 'TX02', '2025-05-20 12:10:00', '2025-05-20 12:40:00', 22000, 240000, N'Hoàn thành'),
  ('DG0006', 'KH02', 'NH04', 'TX02', '2025-05-25 18:15:00', '2025-05-25 19:05:00', 18000, 180000, N'Hoàn thành'),
  ('DG0007', 'KH02', 'NH05', 'TX02', '2025-06-01 15:00:00', '2025-06-01 15:25:00', 15000, 95000, N'Hoàn thành'),
  ('DG0008', 'KH03', 'NH01', 'TX02', '2025-07-01 11:30:00', '2025-07-01 12:00:00', 18000, 170000, N'Hoàn thành'),
  ('DG0009', 'KH04', 'NH06', 'TX03', '2025-07-10 12:00:00', NULL, 25000, 70000, N'Đã hủy'),
  ('DG0010', 'KH05', 'NH02', NULL, '2025-08-01 11:00:00', NULL, 18000, 75000, N'Đang tìm xe');

INSERT INTO CT_DONGIAO VALUES
  ('DG0001', 'MA01', 2, 170000),
  ('DG0001', 'MA02', 1, 15000),
  ('DG0002', 'MA03', 1, 75000),
  ('DG0002', 'MA09', 1, 25000),
  ('DG0003', 'MA04', 1, 240000),
  ('DG0003', 'MA05', 1, 35000),
  ('DG0004', 'MA06', 1, 180000),
  ('DG0005', 'MA04', 1, 240000),
  ('DG0006', 'MA06', 1, 180000),
  ('DG0007', 'MA07', 1, 95000),
  ('DG0008', 'MA01', 2, 170000),
  ('DG0009', 'MA08', 1, 70000),
  ('DG0010', 'MA03', 1, 75000);`,
      hiddenSeedSql: `INSERT INTO NHAHANG VALUES
  ('NH01', N'Phở Thìn Sài Gòn', N'Quận 1', N'Việt Nam', 4.8),
  ('NH02', N'Cơm Tấm Mộc', N'Quận 1', N'Việt Nam', 4.5),
  ('NH03', N'Sushi Hokkaido', N'Quận 1', N'Nhật Bản', 4.7),
  ('NH04', N'Gogi House', N'Quận 3', N'Hàn Quốc', 4.6),
  ('NH05', N'Gà Rán Jollibee', N'Quận 3', N'Đồ ăn nhanh', 4.1),
  ('NH06', N'Bún Bò Huế Xưa', N'Quận 1', N'Việt Nam', 4.4),
  ('NH07', N'Bếp Nhà Xứ Quảng', N'Quận 3', N'Việt Nam', 4.9),
  ('NH08', N'Ramen Ichiran', N'Quận 3', N'Nhật Bản', 4.3);

INSERT INTO TAIXE VALUES
  ('TX01', N'Nguyễn Văn Hùng', '59X1-12345', N'Quận 1', N'Hoạt động'),
  ('TX02', N'Trần Quốc Bảo', '59X2-23456', N'Quận 3', N'Hoạt động'),
  ('TX03', N'Lê Minh Tuấn', '59X3-34567', N'Quận 1', N'Hoạt động'),
  ('TX04', N'Phạm Thanh Sơn', '59X4-45678', N'Quận 1', N'Tạm khóa'),
  ('TX05', N'Hoàng Gia Kiệt', '59X5-56789', N'Quận 7', N'Hoạt động'),
  ('TX06', N'Đỗ Văn Tấn', '59X6-67890', N'Quận 3', N'Nghỉ việc');

INSERT INTO KHACHHANG VALUES
  ('KH01', N'Lê Thị Mai', '0901112233', N'Quận 1'),
  ('KH02', N'Trần Minh Đức', '0902223344', N'Quận 3'),
  ('KH03', N'Nguyễn Ngọc Ánh', '0903334455', N'Quận 1'),
  ('KH04', N'Võ Hoàng Long', '0904445566', N'Quận 3'),
  ('KH05', N'Đặng Thảo Nhi', '0905556677', N'Quận 1'),
  ('KH06', N'Bùi Quốc Khánh', '0906667788', N'Quận 7');

INSERT INTO MONAN VALUES
  ('MA01', 'NH01', N'Phở tái đặc biệt', N'Món chính', 120000),
  ('MA02', 'NH02', N'Cơm sườn nướng mật ong', N'Món chính', 100000),
  ('MA03', 'NH02', N'Canh khổ qua', N'Ăn vặt', 40000),
  ('MA04', 'NH03', N'Set Sashimi Cao Cấp', N'Món chính', 300000),
  ('MA05', 'NH04', N'Lẩu Kimchi Bò Mỹ', N'Món chính', 220000),
  ('MA06', 'NH05', N'Combo Burger Gà', N'Món chính', 95000),
  ('MA07', 'NH06', N'Bún bò giò heo', N'Món chính', 70000),
  ('MA08', 'NH07', N'Mâm đặc sản Quảng Nam', N'Món chính', 500000),
  ('MA09', 'NH08', N'Tonkotsu Ramen', N'Món chính', 150000);

INSERT INTO DONGIAO VALUES
  -- TX01 giao du 3 nha hang Q1 >= 4.5 (NH01, NH02, NH03) trong nam 2025 -> Q3.3 winner!
  ('DG0001', 'KH01', 'NH01', 'TX01', '2025-02-10 11:00:00', '2025-02-10 11:46:00', 20000, 240000, N'Hoàn thành'),
  ('DG0002', 'KH01', 'NH02', 'TX01', '2025-03-12 12:00:00', '2025-03-12 12:45:00', 18000, 200000, N'Hoàn thành'),
  ('DG0003', 'KH01', 'NH03', 'TX01', '2025-04-05 18:00:00', '2025-04-05 18:55:00', 25000, 300000, N'Hoàn thành'),
  -- KH01 dat them HQ 2025, chua tung dat Do an nhanh -> Q3.2 winner!
  ('DG0004', 'KH01', 'NH04', 'TX01', '2025-05-15 19:00:00', '2025-05-15 19:50:00', 30000, 220000, N'Hoàn thành'),
  -- TX01 co 1 don huy 2025 -> test Q3.4
  ('DG0005', 'KH05', 'NH06', 'TX01', '2025-06-01 11:30:00', NULL, 18000, 140000, N'Đã hủy'),
  -- TX02 bay phep chia Q3.3: giao NH01 hai lan va NH03 mot lan (tong 3 don Q1 >= 4.5 nhung thieu NH02!)
  ('DG0006', 'KH03', 'NH01', 'TX02', '2025-03-20 11:00:00', '2025-03-20 11:30:00', 20000, 240000, N'Hoàn thành'),
  ('DG0007', 'KH06', 'NH01', 'TX02', '2025-04-18 12:00:00', '2025-04-18 13:00:00', 35000, 240000, N'Hoàn thành'),
  ('DG0008', 'KH02', 'NH03', 'TX02', '2025-05-10 18:00:00', '2025-05-10 18:35:00', 25000, 300000, N'Hoàn thành'),
  -- KH02 dat ca NB + HQ 2025 NHUNG co dat Do an nhanh 2025 -> loai Q3.2!
  ('DG0009', 'KH02', 'NH04', 'TX02', '2025-05-22 18:30:00', '2025-05-22 19:20:00', 18000, 220000, N'Hoàn thành'),
  ('DG0010', 'KH02', 'NH05', 'TX02', '2025-06-05 15:00:00', '2025-06-05 15:25:00', 15000, 95000, N'Hoàn thành'),
  -- TX03 bay phep chia Q3.3: giao NH01 (2024), NH02 (2025), NH03 (Da huy 2025 & 2024 Hoan thanh)
  ('DG0011', 'KH03', 'NH02', 'TX03', '2025-06-12 11:00:00', '2025-06-12 11:30:00', 18000, 240000, N'Hoàn thành'),
  ('DG0012', 'KH03', 'NH03', 'TX03', '2025-06-20 18:00:00', NULL, 22000, 300000, N'Đã hủy'),
  ('DG0013', 'KH03', 'NH03', 'TX03', '2024-11-15 18:00:00', '2024-11-15 19:00:00', 22000, 300000, N'Hoàn thành'),
  -- KH03 bay Q3.2: NB (NH08 2025) + HQ (2025) nhung tung dat Do an nhanh nam 2024!
  ('DG0014', 'KH03', 'NH08', 'TX03', '2025-07-01 12:00:00', '2025-07-01 12:30:00', 20000, 150000, N'Hoàn thành'),
  ('DG0015', 'KH03', 'NH04', 'TX03', '2025-07-05 19:00:00', '2025-07-05 19:35:00', 25000, 220000, N'Hoàn thành'),
  ('DG0016', 'KH03', 'NH05', 'TX03', '2024-10-10 14:00:00', '2024-10-10 14:25:00', 15000, 95000, N'Hoàn thành'),
  -- TX04 (Tam khoa) giao du ca 3 nha hang Q1 >= 4.5 nam 2025 -> bay trang thai Q3.3!
  ('DG0017', 'KH04', 'NH02', 'TX04', '2025-07-15 11:00:00', '2025-07-15 11:30:00', 20000, 280000, N'Hoàn thành'),
  ('DG0018', 'KH04', 'NH03', 'TX04', '2025-07-18 18:00:00', '2025-07-18 18:30:00', 25000, 300000, N'Hoàn thành'),
  ('DG0019', 'KH05', 'NH03', 'TX04', '2025-08-01 18:00:00', '2025-08-01 18:30:00', 25000, 300000, N'Hoàn thành'),
  -- KH04 bay Q3.2: NB nam 2024 + HQ nam 2025
  ('DG0020', 'KH04', 'NH08', 'TX05', '2024-12-20 12:00:00', '2024-12-20 12:40:00', 18000, 150000, N'Hoàn thành'),
  ('DG0021', 'KH04', 'NH04', 'TX02', '2025-08-10 18:00:00', '2025-08-10 18:30:00', 18000, 220000, N'Hoàn thành'),
  -- KH05 bay Q3.2: NB (DG0019) Hoan thanh 2025, HQ Da huy 2025
  ('DG0022', 'KH05', 'NH04', 'TX02', '2025-08-12 19:00:00', NULL, 25000, 220000, N'Đã hủy'),
  -- NH06 (VN, 4.4) co 3 don Hoan thanh 2025 avg 140k + 1 Da huy (DG0005) + 1 nam 2024 -> bay Q3.5!
  ('DG0023', 'KH05', 'NH06', 'TX02', '2025-02-20 11:00:00', '2025-02-20 11:25:00', 18000, 140000, N'Hoàn thành'),
  ('DG0024', 'KH05', 'NH06', 'TX03', '2025-04-20 11:00:00', '2025-04-20 11:30:00', 18000, 140000, N'Hoàn thành'),
  ('DG0025', 'KH01', 'NH06', 'TX03', '2025-06-25 11:00:00', '2025-06-25 11:35:00', 18000, 140000, N'Hoàn thành'),
  ('DG0026', 'KH01', 'NH06', 'TX06', '2024-09-10 11:00:00', '2024-09-10 12:00:00', 18000, 140000, N'Hoàn thành'),
  -- NH07 (VN, 4.9) chi co 1 don Hoan thanh 2025 nhung TongTienMon = 500k -> bay Q3.5!
  ('DG0027', 'KH04', 'NH07', 'TX03', '2025-09-01 12:00:00', '2025-09-01 12:50:00', 20000, 500000, N'Hoàn thành'),
  -- Don Dang giao & Dang tim xe
  ('DG0028', 'KH05', 'NH01', 'TX04', '2025-09-05 11:00:00', '2025-09-05 11:25:00', 18000, 120000, N'Đang giao');

INSERT INTO CT_DONGIAO VALUES
  ('DG0001', 'MA01', 2, 240000),
  ('DG0002', 'MA02', 2, 200000),
  ('DG0003', 'MA04', 1, 300000),
  ('DG0004', 'MA05', 1, 220000),
  ('DG0005', 'MA07', 2, 140000),
  ('DG0006', 'MA01', 2, 240000),
  ('DG0007', 'MA01', 2, 240000),
  ('DG0008', 'MA04', 1, 300000),
  ('DG0009', 'MA05', 1, 220000),
  ('DG0010', 'MA06', 1, 95000),
  ('DG0011', 'MA02', 2, 200000),
  ('DG0011', 'MA03', 1, 40000),
  ('DG0012', 'MA04', 1, 300000),
  ('DG0013', 'MA04', 1, 300000),
  ('DG0014', 'MA09', 1, 150000),
  ('DG0015', 'MA05', 1, 220000),
  ('DG0016', 'MA06', 1, 95000),
  ('DG0017', 'MA02', 2, 200000),
  ('DG0017', 'MA03', 2, 80000),
  ('DG0018', 'MA04', 1, 300000),
  ('DG0019', 'MA04', 1, 300000),
  ('DG0020', 'MA09', 1, 150000),
  ('DG0021', 'MA05', 1, 220000),
  ('DG0022', 'MA05', 1, 220000),
  ('DG0023', 'MA07', 2, 140000),
  ('DG0024', 'MA07', 2, 140000),
  ('DG0025', 'MA07', 2, 140000),
  ('DG0026', 'MA07', 2, 140000),
  ('DG0027', 'MA08', 1, 500000),
  ('DG0028', 'MA01', 1, 120000);`,
      zeroInjectSql: `INSERT INTO NHAHANG VALUES ('NH901', N'Quán Phở Mới', N'Quận 1', N'Việt Nam', 4.2);
INSERT INTO TAIXE VALUES ('TX901', N'Lâm Minh Mới', '59X9-99999', N'Quận 1', N'Hoạt động');
INSERT INTO KHACHHANG VALUES ('KH901', N'Trần Thị Trống', NULL, N'Quận 1');`,
    },
    questions: [
      {
        id: 'HC17_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý ứng dụng giao đồ ăn trực tuyến (QLGH)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLGH gồm 6 quan hệ: NHAHANG, TAIXE, KHACHHANG, MONAN, DONGIAO và CT_DONGIAO theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính (lưu ý khóa chính tổ hợp trên CT_DONGIAO) và toàn bộ khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE NHAHANG (
    MaNH char(5) PRIMARY KEY,
    TenNH nvarchar(50),
    QuanHuyen nvarchar(50),
    LoaiAmThuc nvarchar(30),
    DiemDanhGia float
);

CREATE TABLE TAIXE (
    MaTX char(5) PRIMARY KEY,
    HoTenTX nvarchar(50),
    BienSoXe varchar(15),
    KhuVucHD nvarchar(50),
    TrangThaiTX nvarchar(20)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    QuanHuyen nvarchar(50)
);

CREATE TABLE MONAN (
    MaMon char(5) PRIMARY KEY,
    MaNH char(5) FOREIGN KEY REFERENCES NHAHANG(MaNH),
    TenMon nvarchar(50),
    NhomMon nvarchar(20),
    DonGia money
);

CREATE TABLE DONGIAO (
    MaDG char(6) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaNH char(5) FOREIGN KEY REFERENCES NHAHANG(MaNH),
    MaTX char(5) FOREIGN KEY REFERENCES TAIXE(MaTX),
    ThoiGianDat smalldatetime,
    ThoiGianGiao smalldatetime,
    PhiGiaoHang money,
    TongTienMon money,
    TrangThaiDG nvarchar(20)
);

CREATE TABLE CT_DONGIAO (
    MaDG char(6) FOREIGN KEY REFERENCES DONGIAO(MaDG),
    MaMon char(5) FOREIGN KEY REFERENCES MONAN(MaMon),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaDG, MaMon)
);`,
        hint: 'Tạo 3 bảng cha độc lập (NHAHANG, TAIXE, KHACHHANG) trước, sau đó tạo MONAN, DONGIAO (lưu ý MaTX cho phép NULL khi đơn chưa có tài xế nhận) và cuối cùng CT_DONGIAO với PRIMARY KEY (MaDG, MaMon).',
        trapWarning:
          'Không đặt NOT NULL cho DONGIAO.MaTX và DONGIAO.ThoiGianGiao vì đơn ở trạng thái Đang tìm xe/Đã hủy có thể chưa có tài xế hoặc thời điểm giao!',
      },
      {
        id: 'HC17_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK đa bảng',
        targetTables: ['NHAHANG', 'DONGIAO'],
        strictNull: true,
        title: "Ràng buộc DiemDanhGia [1.0, 5.0] và đơn 'Hoàn thành' phải có MaTX, ThoiGianGiao > ThoiGianDat",
        prompt:
          'Điểm đánh giá nhà hàng (DiemDanhGia) từ 1.0 đến 5.0; đồng thời nếu đơn ở trạng thái ‘Hoàn thành’ thì MaTX và ThoiGianGiao không được NULL và ThoiGianGiao > ThoiGianDat.',
        starterSql: '',
        solutionSql: `ALTER TABLE NHAHANG
ADD CONSTRAINT CK_NHAHANG_DiemDanhGia CHECK (DiemDanhGia >= 1.0 AND DiemDanhGia <= 5.0);

ALTER TABLE DONGIAO
ADD CONSTRAINT CK_DONGIAO_HoanThanh CHECK (
    TrangThaiDG <> N'Hoàn thành'
    OR (MaTX IS NOT NULL AND ThoiGianGiao IS NOT NULL AND ThoiGianGiao > ThoiGianDat)
);`,
        hint: "Viết 2 lệnh ALTER TABLE riêng biệt trên NHAHANG và DONGIAO. Quy tắc suy luận (P => Q) được viết trong SQL là (NOT P OR Q): TrangThaiDG <> N'Hoàn thành' OR (MaTX IS NOT NULL AND ThoiGianGiao IS NOT NULL AND ThoiGianGiao > ThoiGianDat).",
        trapWarning:
          'Cẩn thận logic 3 giá trị (NULL): Nếu quên MaTX IS NOT NULL hoặc ThoiGianGiao IS NOT NULL, phép so sánh ThoiGianGiao > ThoiGianDat khi ThoiGianGiao = NULL sẽ cho ra UNKNOWN và CHECK sẽ vô tình CHO LỌT đơn Hoàn thành bị NULL!',
        checkTests: [
          { name: 'Chấp nhận biên dưới NHAHANG.DiemDanhGia = 1.0', sql: "INSERT INTO NHAHANG VALUES ('NH911', N'Quán Biên Dưới', N'Quận 1', N'Việt Nam', 1.0);" },
          { name: 'Chấp nhận biên trên NHAHANG.DiemDanhGia = 5.0', sql: "INSERT INTO NHAHANG VALUES ('NH912', N'Quán Biên Trên', N'Quận 1', N'Việt Nam', 5.0);" },
          { name: 'Chặn NHAHANG.DiemDanhGia = 0.9 (< 1.0)', sql: "INSERT INTO NHAHANG VALUES ('NH913', N'Quán Lỗi Thấp', N'Quận 1', N'Việt Nam', 0.9);" },
          { name: 'Chặn NHAHANG.DiemDanhGia = 5.1 (> 5.0)', sql: "INSERT INTO NHAHANG VALUES ('NH914', N'Quán Lỗi Cao', N'Quận 1', N'Việt Nam', 5.1);" },
          { name: "Chấp nhận đơn 'Hoàn thành' hợp lệ (+1 phút)", sql: "INSERT INTO DONGIAO VALUES ('DG9101', 'KH01', 'NH01', 'TX01', '2025-09-01 12:00:00', '2025-09-01 12:01:00', 15000, 85000, N'Hoàn thành');" },
          { name: "Chặn đơn 'Hoàn thành' có MaTX = NULL", sql: "INSERT INTO DONGIAO VALUES ('DG9102', 'KH01', 'NH01', NULL, '2025-09-01 12:00:00', '2025-09-01 12:30:00', 15000, 85000, N'Hoàn thành');" },
          { name: "Chặn đơn 'Hoàn thành' có ThoiGianGiao = NULL", sql: "INSERT INTO DONGIAO VALUES ('DG9103', 'KH01', 'NH01', 'TX01', '2025-09-01 12:00:00', NULL, 15000, 85000, N'Hoàn thành');" },
          { name: "Chặn đơn 'Hoàn thành' có ThoiGianGiao = ThoiGianDat", sql: "INSERT INTO DONGIAO VALUES ('DG9104', 'KH01', 'NH01', 'TX01', '2025-09-01 12:00:00', '2025-09-01 12:00:00', 15000, 85000, N'Hoàn thành');" },
          { name: "Chặn đơn 'Hoàn thành' có ThoiGianGiao < ThoiGianDat", sql: "INSERT INTO DONGIAO VALUES ('DG9105', 'KH01', 'NH01', 'TX01', '2025-09-01 12:30:00', '2025-09-01 12:00:00', 15000, 85000, N'Hoàn thành');" },
          { name: "Chấp nhận đơn 'Đang tìm xe' có MaTX = NULL và ThoiGianGiao = NULL", sql: "INSERT INTO DONGIAO VALUES ('DG9106', 'KH01', 'NH01', NULL, '2025-09-01 12:00:00', NULL, 15000, 85000, N'Đang tìm xe');" },
          { name: "Chấp nhận đơn 'Đã hủy' có ThoiGianGiao = NULL", sql: "INSERT INTO DONGIAO VALUES ('DG9107', 'KH01', 'NH01', 'TX01', '2025-09-01 12:00:00', NULL, 15000, 85000, N'Đã hủy');" },
          { name: "Chặn UPDATE chuyển DG0010 (MaTX/ThoiGianGiao NULL) sang 'Hoàn thành'", sql: "UPDATE DONGIAO SET TrangThaiDG = N'Hoàn thành' WHERE MaDG = 'DG0010';" },
        ],
      },
      {
        id: 'HC17_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['DONGIAO'],
        strictNull: false,
        title: "Ràng buộc trạng thái đơn giao ('Đang tìm xe', 'Đang giao', 'Hoàn thành', 'Đã hủy')",
        prompt:
          'Trạng thái đơn giao (TrangThaiDG) chỉ nhận một trong các giá trị ‘Đang tìm xe’, ‘Đang giao’, ‘Hoàn thành’ hoặc ‘Đã hủy’.',
        starterSql: '',
        solutionSql: `ALTER TABLE DONGIAO
ADD CONSTRAINT CK_DONGIAO_TrangThaiDG CHECK (
    TrangThaiDG IN (N'Đang tìm xe', N'Đang giao', N'Hoàn thành', N'Đã hủy')
);`,
        hint: "Dùng CHECK (TrangThaiDG IN (N'Đang tìm xe', N'Đang giao', N'Hoàn thành', N'Đã hủy')) trên bảng DONGIAO.",
        trapWarning:
          'Kiểm tra kỹ dấu tiếng Việt và chữ hoa/thường cho đủ cả 4 trạng thái (nhất là N\'Đang tìm xe\' và N\'Đã hủy\').',
        checkTests: [
          { name: "Chấp nhận TrangThaiDG = 'Đang tìm xe'", sql: "INSERT INTO DONGIAO VALUES ('DG9201', 'KH01', 'NH01', NULL, '2025-09-02 10:00:00', NULL, 15000, 85000, N'Đang tìm xe');" },
          { name: "Chấp nhận TrangThaiDG = 'Đang giao'", sql: "INSERT INTO DONGIAO VALUES ('DG9202', 'KH01', 'NH01', 'TX01', '2025-09-02 10:00:00', NULL, 15000, 85000, N'Đang giao');" },
          { name: "Chấp nhận TrangThaiDG = 'Hoàn thành'", sql: "INSERT INTO DONGIAO VALUES ('DG9203', 'KH01', 'NH01', 'TX01', '2025-09-02 10:00:00', '2025-09-02 10:30:00', 15000, 85000, N'Hoàn thành');" },
          { name: "Chấp nhận TrangThaiDG = 'Đã hủy'", sql: "INSERT INTO DONGIAO VALUES ('DG9204', 'KH01', 'NH01', NULL, '2025-09-02 10:00:00', NULL, 15000, 85000, N'Đã hủy');" },
          { name: "Chặn TrangThaiDG = 'Chờ xác nhận'", sql: "INSERT INTO DONGIAO VALUES ('DG9205', 'KH01', 'NH01', NULL, '2025-09-02 10:00:00', NULL, 15000, 85000, N'Chờ xác nhận');" },
          { name: "Chặn UPDATE TrangThaiDG = 'Giao thất bại' trên DG0009", sql: "UPDATE DONGIAO SET TrangThaiDG = N'Giao thất bại' WHERE MaDG = 'DG0009';" },
        ],
      },
      {
        id: 'HC17_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger INSERT/UPDATE trên CT_DONGIAO: Món ăn phải thuộc đúng nhà hàng của đơn giao',
        prompt:
          'Mọi món ăn trong chi tiết đơn giao (CT_DONGIAO) bắt buộc phải thuộc đúng nhà hàng của đơn giao đó (MONAN.MaNH = DONGIAO.MaNH). Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới hoặc sửa một chi tiết đơn giao.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CT_DONGIAO_CheckNhaHang
ON CT_DONGIAO
FOR INSERT, UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN DONGIAO dg ON i.MaDG = dg.MaDG
        JOIN MONAN m ON i.MaMon = m.MaMon
        WHERE m.MaNH <> dg.MaNH
    )
    BEGIN
        RAISERROR(N'Món ăn trong chi tiết đơn giao phải thuộc đúng nhà hàng của đơn giao!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: 'Viết Trigger FOR INSERT, UPDATE trên CT_DONGIAO. Dùng IF EXISTS nối INSERTED với DONGIAO và MONAN, nếu tồn tại bất kỳ dòng nào có m.MaNH <> dg.MaNH thì RAISERROR và ROLLBACK TRANSACTION.',
        trapWarning:
          '1) Bắt buộc khai báo cả FOR INSERT, UPDATE (thiếu UPDATE sẽ lọt lệnh sửa MaMon hoặc MaDG sang nhà hàng khác!). 2) Dùng IF EXISTS theo tập hợp thay vì biến đơn @MaNH để không bỏ sót dòng vi phạm trong batch đa dòng!',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: thêm món MA02 (thuộc NH01) vào đơn DG0008 (của NH01)',
            category: 'Đơn dòng hợp lệ',
            actions: ["INSERT INTO CT_DONGIAO VALUES ('DG0008', 'MA02', 2, 30000);"],
          },
          {
            name: 'Đơn dòng vi phạm: thêm món MA03 (thuộc NH02) vào đơn DG0008 (của NH01) -> ROLLBACK',
            category: 'Đơn dòng vi phạm',
            actions: ["INSERT INTO CT_DONGIAO VALUES ('DG0008', 'MA03', 1, 75000);"],
          },
          {
            name: 'UPDATE hợp lệ: sửa SoLuong & ThanhTien hoặc đổi sang món cùng nhà hàng (DG0010: MA03 -> MA09 cùng NH02)',
            category: 'UPDATE hợp lệ',
            actions: ["UPDATE CT_DONGIAO SET MaMon = 'MA09', SoLuong = 2, ThanhTien = 50000 WHERE MaDG = 'DG0010' AND MaMon = 'MA03';"],
          },
          {
            name: 'UPDATE vi phạm: sửa MaMon trên DG0004 (của NH04) từ MA06 sang MA01 (của NH01) -> ROLLBACK',
            category: 'UPDATE sai nhà hàng',
            actions: ["UPDATE CT_DONGIAO SET MaMon = 'MA01' WHERE MaDG = 'DG0004' AND MaMon = 'MA06';"],
          },
          {
            name: 'UPDATE vi phạm: sửa MaDG chuyển chi tiết món MA06 (NH04) sang đơn DG0009 (NH06) -> ROLLBACK',
            category: 'UPDATE đổi đơn sai nhà hàng',
            actions: ["UPDATE CT_DONGIAO SET MaDG = 'DG0009' WHERE MaDG = 'DG0004' AND MaMon = 'MA06';"],
          },
          {
            name: 'Batch đa dòng hợp lệ: thêm đồng thời 2 món đúng nhà hàng vào 2 đơn khác nhau (DG0008-MA02 và DG0005-MA05)',
            category: 'Đa dòng hợp lệ',
            actions: [
              "INSERT INTO CT_DONGIAO VALUES ('DG0008', 'MA02', 1, 15000), ('DG0005', 'MA05', 2, 70000);",
            ],
          },
          {
            name: 'Batch đa dòng hỗn hợp: dòng 1 đúng (DG0008-MA02), dòng 2 sai nhà hàng (DG0005-MA06) -> ROLLBACK toàn batch',
            category: 'Đa dòng vi phạm',
            actions: [
              "INSERT INTO CT_DONGIAO VALUES ('DG0008', 'MA02', 1, 15000), ('DG0005', 'MA06', 1, 180000);",
            ],
          },
        ],
      },
      {
        id: 'HC17_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Đơn 'Hoàn thành' năm 2025 giao > 45 phút dù nhà hàng và khách hàng ở cùng quận/huyện",
        prompt:
          'Liệt kê các đơn giao hàng (mã đơn, tên nhà hàng, họ tên tài xế, thời gian giao tính theo phút) ‘Hoàn thành’ trong năm 2025 có thời gian giao (DATEDIFF(MINUTE, ThoiGianDat, ThoiGianGiao)) vượt quá 45 phút mặc dù nhà hàng và khách hàng ở cùng quận/huyện.',
        starterSql: '',
        solutionSql: `SELECT dg.MaDG,
       nh.TenNH,
       tx.HoTenTX,
       DATEDIFF(MINUTE, dg.ThoiGianDat, dg.ThoiGianGiao) AS ThoiGianGiaoPhut
FROM DONGIAO dg
JOIN NHAHANG nh ON dg.MaNH = nh.MaNH
JOIN TAIXE tx ON dg.MaTX = tx.MaTX
JOIN KHACHHANG kh ON dg.MaKH = kh.MaKH
WHERE dg.TrangThaiDG = N'Hoàn thành'
  AND YEAR(dg.ThoiGianDat) = 2025
  AND DATEDIFF(MINUTE, dg.ThoiGianDat, dg.ThoiGianGiao) > 45
  AND nh.QuanHuyen = kh.QuanHuyen;`,
        hint: "Kết 4 bảng DONGIAO - NHAHANG - TAIXE - KHACHHANG, lọc TrangThaiDG = N'Hoàn thành', YEAR(ThoiGianDat) = 2025, DATEDIFF(MINUTE, ThoiGianDat, ThoiGianGiao) > 45 và nh.QuanHuyen = kh.QuanHuyen.",
        trapWarning:
          '1) "Vượt quá 45 phút" là > 45 (đơn giao đúng 45 phút phải bị loại!). 2) Nhớ nối thêm KHACHHANG để so sánh nh.QuanHuyen = kh.QuanHuyen (không so sánh nh.QuanHuyen với tx.KhuVucHD!).',
      },
      {
        id: 'HC17_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP',
        ordered: false,
        title: "Khách hàng đặt đơn 'Hoàn thành' năm 2025 từ CẢ 'Nhật Bản' và 'Hàn Quốc', chưa từng đặt 'Đồ ăn nhanh'",
        prompt:
          'Tìm các khách hàng (mã, họ tên) đã đặt đơn ‘Hoàn thành’ trong năm 2025 từ cả hai loại ẩm thực ‘Nhật Bản’ và ‘Hàn Quốc’ nhưng chưa từng đặt món thuộc nhóm ‘Đồ ăn nhanh’.',
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN DONGIAO dg ON kh.MaKH = dg.MaKH
JOIN NHAHANG nh ON dg.MaNH = nh.MaNH
WHERE dg.TrangThaiDG = N'Hoàn thành'
  AND YEAR(dg.ThoiGianDat) = 2025
  AND nh.LoaiAmThuc = N'Nhật Bản'
INTERSECT
SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN DONGIAO dg ON kh.MaKH = dg.MaKH
JOIN NHAHANG nh ON dg.MaNH = nh.MaNH
WHERE dg.TrangThaiDG = N'Hoàn thành'
  AND YEAR(dg.ThoiGianDat) = 2025
  AND nh.LoaiAmThuc = N'Hàn Quốc'
EXCEPT
SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN DONGIAO dg ON kh.MaKH = dg.MaKH
JOIN NHAHANG nh ON dg.MaNH = nh.MaNH
WHERE nh.LoaiAmThuc = N'Đồ ăn nhanh';`,
        hint: "Dùng (Nhánh Nhật Bản INTERSECT Nhánh Hàn Quốc) EXCEPT Nhánh Đồ ăn nhanh. Lưu ý 'Đồ ăn nhanh' là giá trị của cột NHAHANG.LoaiAmThuc.",
        trapWarning:
          '1) Giá trị N\'Đồ ăn nhanh\' nằm ở cột NHAHANG.LoaiAmThuc (không phải MONAN.NhomMon). 2) Cụm "chưa từng đặt" ở nhánh EXCEPT áp dụng cho MỌI năm (kể cả 2024), không gắn thêm YEAR = 2025 vào nhánh EXCEPT!',
      },
      {
        id: 'HC17_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Tài xế 'Hoạt động' đã giao đơn 'Hoàn thành' cho TẤT CẢ nhà hàng Quận 1 (>= 4.5) năm 2025",
        prompt:
          'Tìm các tài xế (mã, họ tên) đang ‘Hoạt động’ đã từng giao đơn ‘Hoàn thành’ cho tất cả các nhà hàng thuộc quận ‘Quận 1’ có điểm đánh giá từ 4.5 trở lên trong năm 2025.',
        starterSql: '',
        solutionSql: `SELECT tx.MaTX, tx.HoTenTX
FROM TAIXE tx
WHERE tx.TrangThaiTX = N'Hoạt động'
  AND EXISTS (
      SELECT 1
      FROM NHAHANG nh0
      WHERE nh0.QuanHuyen = N'Quận 1'
        AND nh0.DiemDanhGia >= 4.5
  )
  AND NOT EXISTS (
      SELECT 1
      FROM NHAHANG nh
      WHERE nh.QuanHuyen = N'Quận 1'
        AND nh.DiemDanhGia >= 4.5
        AND NOT EXISTS (
            SELECT 1
            FROM DONGIAO dg
            WHERE dg.MaTX = tx.MaTX
              AND dg.MaNH = nh.MaNH
              AND dg.TrangThaiDG = N'Hoàn thành'
              AND YEAR(dg.ThoiGianDat) = 2025
        )
  );`,
        hint: "Dùng phép chia 2 lớp NOT EXISTS: Tập bị chia là TAIXE (TrangThaiTX = N'Hoạt động'), tập chia là NHAHANG (QuanHuyen = N'Quận 1' AND DiemDanhGia >= 4.5), quan hệ nối là DONGIAO (TrangThaiDG = N'Hoàn thành' AND YEAR(ThoiGianDat) = 2025).",
        trapWarning:
          'Cẩn thận 4 bẫy ẩn: 1) Mốc biên >= 4.5 (nhà hàng 4.5 có tính, 4.4 không tính). 2) Tài xế Tạm khóa giao đủ vẫn phải loại. 3) Tài xế giao 2 lần cho cùng 1 quán nên nếu đếm COUNT(MaNH) không có DISTINCT sẽ ra sai. 4) Đơn Đã hủy hoặc năm 2024 không được tính!',
      },
      {
        id: 'HC17_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY',
        ordered: false,
        title: "Thống kê mỗi tài xế 'Hoạt động': số đơn Hoàn thành, số đơn Hủy và thời gian giao TB năm 2025",
        prompt:
          'Với mỗi tài xế đang ‘Hoạt động’, hãy thống kê số đơn ‘Hoàn thành’, số đơn ‘Đã hủy’ và thời gian giao trung bình (phút, chỉ tính đơn ‘Hoàn thành’) trong năm 2025. Thông tin hiển thị: Mã tài xế, họ tên, số đơn hoàn thành, số đơn hủy, thời gian giao TB.',
        starterSql: '',
        solutionSql: `SELECT tx.MaTX,
       tx.HoTenTX,
       COUNT(CASE WHEN dg.TrangThaiDG = N'Hoàn thành' THEN 1 END) AS SoDonHoanThanh,
       COUNT(CASE WHEN dg.TrangThaiDG = N'Đã hủy' THEN 1 END) AS SoDonHuy,
       ISNULL(AVG(CASE WHEN dg.TrangThaiDG = N'Hoàn thành'
                       THEN CAST(DATEDIFF(MINUTE, dg.ThoiGianDat, dg.ThoiGianGiao) AS FLOAT) END), 0) AS ThoiGianGiaoTB
FROM TAIXE tx
LEFT JOIN DONGIAO dg
  ON tx.MaTX = dg.MaTX
  AND YEAR(dg.ThoiGianDat) = 2025
WHERE tx.TrangThaiTX = N'Hoạt động'
GROUP BY tx.MaTX, tx.HoTenTX;`,
        hint: "Dùng LEFT JOIN TAIXE với DONGIAO đặt điều kiện YEAR(dg.ThoiGianDat) = 2025 trong mệnh đề ON, lọc tx.TrangThaiTX = N'Hoạt động' ở WHERE. Dùng COUNT(CASE ...) và ISNULL(AVG(CASE ...), 0) để tài xế chưa có đơn hoàn thành năm 2025 vẫn hiện 0.",
        trapWarning:
          'Nếu đặt YEAR(dg.ThoiGianDat) = 2025 hoặc dg.TrangThaiDG IN (...) vào WHERE thay vì ON/CASE, các tài xế Hoạt động chưa có đơn năm 2025 sẽ bị biến mất khỏi kết quả!',
      },
      {
        id: 'HC17_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: "Trong các nhà hàng 'Việt Nam' có nhiều đơn Hoàn thành nhất 2025, tìm nơi có AVG(TongTienMon) cao nhất",
        prompt:
          'Trong các nhà hàng thuộc loại ẩm thực ‘Việt Nam’ có tổng số đơn ‘Hoàn thành’ trong năm 2025 nhiều nhất, tìm nhà hàng (mã, tên nhà hàng) có tổng tiền món ăn trung bình mỗi đơn (AVG(TongTienMon)) cao nhất.',
        starterSql: '',
        solutionSql: `SELECT TOP 1 WITH TIES nh.MaNH, nh.TenNH
FROM NHAHANG nh
JOIN DONGIAO dg ON nh.MaNH = dg.MaNH
WHERE nh.LoaiAmThuc = N'Việt Nam'
  AND dg.TrangThaiDG = N'Hoàn thành'
  AND YEAR(dg.ThoiGianDat) = 2025
  AND nh.MaNH IN (
      SELECT TOP 1 WITH TIES nh2.MaNH
      FROM NHAHANG nh2
      JOIN DONGIAO dg2 ON nh2.MaNH = dg2.MaNH
      WHERE nh2.LoaiAmThuc = N'Việt Nam'
        AND dg2.TrangThaiDG = N'Hoàn thành'
        AND YEAR(dg2.ThoiGianDat) = 2025
      GROUP BY nh2.MaNH
      ORDER BY COUNT(dg2.MaDG) DESC
  )
GROUP BY nh.MaNH, nh.TenNH
ORDER BY AVG(dg.TongTienMon) DESC;`,
        hint: "Dùng 2 tầng SELECT TOP 1 WITH TIES: Tầng trong tìm tất cả MaNH loại 'Việt Nam' có COUNT(MaDG) Hoàn thành năm 2025 lớn nhất; tầng ngoài chọn TOP 1 WITH TIES theo AVG(dg.TongTienMon) DESC.",
        trapWarning:
          'Bộ test ẩn có 3 nhà hàng Việt Nam ĐỒNG HẠNG số đơn hoàn thành lớn nhất (3 đơn), và 2 nhà hàng trong đó ĐỒNG HẠNG AVG(TongTienMon) = 240,000! Quên WITH TIES ở bất kỳ tầng nào hoặc quên lọc LoaiAmThuc = N\'Việt Nam\' ở tầng trong đều sẽ sai ngay!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC18 — QLKHO (Quản lý kho hàng và chuỗi cung ứng)
  // =========================================================================
  {
    id: 'HC18',
    code: 'ĐỀ HC18',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý kho hàng và chuỗi cung ứng',
    dbName: 'QLKHO',
    highlights: [
      'Self-FK NHANVIENKHO.MaTruongKho -> NHANVIENKHO(MaNV)',
      'CHECK đa bảng CHITIETPK (>0) & NHANVIENKHO (không tự quản lý mình)',
      'Trigger INSERT chặn tồn kho âm SUM(Xuất) > SUM(Nhập) theo (MaKho, MaHH)',
      'Tổng nhập / Tổng xuất / Tồn kho Linh kiện & Top-1 Kho xuất cao nhất mỗi KhuVuc',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC18_QLKHO.pdf',
    schema: {
      id: 'QLKHO',
      name: 'Quản lý kho hàng và chuỗi cung ứng (QLKHO)',
      description:
        'Lưu trữ thông tin kho bãi, nhà cung cấp, nhân viên kho (có phân cấp trưởng kho tự tham chiếu), danh mục hàng hóa, phiếu nhập/xuất kho và chi tiết hàng hóa trong từng phiếu.',
      leafTables: ['CHITIETPK', 'PHIEUKHO'],
      derivedColumns: ['TongGiaTri', 'ThanhTien'],
      tables: [
        {
          name: 'KHOBAI',
          description: 'Lưu trữ thông tin Kho bãi lưu trữ hàng hóa',
          columns: [
            { name: 'MaKho', type: 'char(5)', pk: true, desc: 'Mã kho' },
            { name: 'TenKho', type: 'nvarchar(50)', desc: 'Tên kho hàng' },
            { name: 'KhuVuc', type: 'nvarchar(30)', desc: 'Khu vực (Miền Bắc, Miền Trung, Miền Nam)' },
            { name: 'LoaiKho', type: 'nvarchar(20)', desc: 'Loại kho (Kho thường, Kho lạnh, Kho ngoại quan)' },
          ],
        },
        {
          name: 'NHACUNGCAP',
          description: 'Lưu trữ thông tin Nhà cung cấp hàng hóa',
          columns: [
            { name: 'MaNCC', type: 'char(5)', pk: true, desc: 'Mã nhà cung cấp' },
            { name: 'TenNCC', type: 'nvarchar(100)', desc: 'Tên nhà cung cấp' },
            { name: 'QuocGia', type: 'nvarchar(50)', desc: 'Quốc gia xuất xứ' },
            { name: 'DanhGia', type: 'char(1)', desc: 'Xếp hạng uy tín (A, B, C)' },
          ],
        },
        {
          name: 'NHANVIENKHO',
          description: 'Lưu trữ thông tin Nhân viên quản lý kho',
          columns: [
            { name: 'MaNV', type: 'char(5)', pk: true, desc: 'Mã nhân viên kho' },
            { name: 'HoTenNV', type: 'nvarchar(50)', desc: 'Họ tên nhân viên' },
            { name: 'MaKho', type: 'char(5)', fk: 'KHOBAI(MaKho)', desc: 'Mã kho công tác' },
            { name: 'MaTruongKho', type: 'char(5)', fk: 'NHANVIENKHO(MaNV)', desc: 'Mã trưởng kho quản lý trực tiếp (FK -> NHANVIENKHO)' },
          ],
        },
        {
          name: 'HANGHOA',
          description: 'Lưu trữ thông tin Danh mục hàng hóa',
          columns: [
            { name: 'MaHH', type: 'char(5)', pk: true, desc: 'Mã hàng hóa' },
            { name: 'TenHH', type: 'nvarchar(50)', desc: 'Tên hàng hóa' },
            { name: 'MaNCC', type: 'char(5)', fk: 'NHACUNGCAP(MaNCC)', desc: 'Mã nhà cung cấp chính' },
            { name: 'NhomHH', type: 'nvarchar(30)', desc: 'Nhóm hàng (Thực phẩm đông lạnh, Linh kiện, Tiêu dùng)' },
            { name: 'DonGiaNhap', type: 'money', desc: 'Đơn giá nhập chuẩn (VNĐ)' },
          ],
        },
        {
          name: 'PHIEUKHO',
          description: 'Lưu trữ thông tin Phiếu nhập kho và phiếu xuất kho',
          columns: [
            { name: 'MaPhieu', type: 'char(6)', pk: true, desc: 'Mã phiếu kho' },
            { name: 'LoaiPhieu', type: 'nvarchar(15)', desc: 'Loại phiếu (Nhập kho, Xuất kho)' },
            { name: 'MaKho', type: 'char(5)', fk: 'KHOBAI(MaKho)', desc: 'Mã kho thực hiện' },
            { name: 'MaNV', type: 'char(5)', fk: 'NHANVIENKHO(MaNV)', desc: 'Mã nhân viên lập phiếu' },
            { name: 'NgayLap', type: 'smalldatetime', desc: 'Ngày lập phiếu' },
            { name: 'TongGiaTri', type: 'money', desc: 'Tổng giá trị phiếu (VNĐ)' },
          ],
        },
        {
          name: 'CHITIETPK',
          description: 'Lưu trữ thông tin chi tiết hàng hóa trong phiếu nhập/xuất',
          columns: [
            { name: 'MaPhieu', type: 'char(6)', pk: true, fk: 'PHIEUKHO(MaPhieu)', desc: 'Mã phiếu kho' },
            { name: 'MaHH', type: 'char(5)', pk: true, fk: 'HANGHOA(MaHH)', desc: 'Mã hàng hóa' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng nhập hoặc xuất' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá thực tế trên phiếu (VNĐ)' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền = SoLuong * DonGia' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE KHOBAI (
    MaKho char(5) PRIMARY KEY,
    TenKho nvarchar(50),
    KhuVuc nvarchar(30),
    LoaiKho nvarchar(20)
);

CREATE TABLE NHACUNGCAP (
    MaNCC char(5) PRIMARY KEY,
    TenNCC nvarchar(100),
    QuocGia nvarchar(50),
    DanhGia char(1)
);

CREATE TABLE NHANVIENKHO (
    MaNV char(5) PRIMARY KEY,
    HoTenNV nvarchar(50),
    MaKho char(5),
    MaTruongKho char(5),
    FOREIGN KEY (MaKho) REFERENCES KHOBAI(MaKho),
    FOREIGN KEY (MaTruongKho) REFERENCES NHANVIENKHO(MaNV)
);

CREATE TABLE HANGHOA (
    MaHH char(5) PRIMARY KEY,
    TenHH nvarchar(50),
    MaNCC char(5),
    NhomHH nvarchar(30),
    DonGiaNhap money,
    FOREIGN KEY (MaNCC) REFERENCES NHACUNGCAP(MaNCC)
);

CREATE TABLE PHIEUKHO (
    MaPhieu char(6) PRIMARY KEY,
    LoaiPhieu nvarchar(15),
    MaKho char(5),
    MaNV char(5),
    NgayLap smalldatetime,
    TongGiaTri money,
    FOREIGN KEY (MaKho) REFERENCES KHOBAI(MaKho),
    FOREIGN KEY (MaNV) REFERENCES NHANVIENKHO(MaNV)
);

CREATE TABLE CHITIETPK (
    MaPhieu char(6),
    MaHH char(5),
    SoLuong int,
    DonGia money,
    ThanhTien money,
    PRIMARY KEY (MaPhieu, MaHH),
    FOREIGN KEY (MaPhieu) REFERENCES PHIEUKHO(MaPhieu),
    FOREIGN KEY (MaHH) REFERENCES HANGHOA(MaHH)
);`,
      sampleSeedSql: `INSERT INTO KHOBAI VALUES
  ('KH01', N'Kho Lạnh Cát Lái', N'Miền Nam', N'Kho lạnh'),
  ('KH02', N'Kho Tổng Bình Dương', N'Miền Nam', N'Kho thường'),
  ('KH03', N'Kho Lạnh Hải Phòng', N'Miền Bắc', N'Kho lạnh'),
  ('KH04', N'Kho Ngoại Quan Liên Chiểu', N'Miền Trung', N'Kho ngoại quan');

INSERT INTO NHACUNGCAP VALUES
  ('NC01', N'Nippon Cold Foods', N'Nhật Bản', 'A'),
  ('NC02', N'Samsung Electro-Mech', N'Hàn Quốc', 'A'),
  ('NC03', N'Thực Phẩm Sài Gòn', N'Việt Nam', 'A'),
  ('NC04', N'Thai Agro Supply', N'Thái Lan', 'B');

INSERT INTO NHANVIENKHO VALUES
  ('NV01', N'Nguyễn Văn Thắng', 'KH01', NULL),
  ('NV02', N'Trần Thị Hoa', 'KH01', 'NV01'),
  ('NV03', N'Lê Quang Vinh', 'KH02', NULL),
  ('NV04', N'Phạm Minh Quân', 'KH03', NULL),
  ('NV05', N'Võ Thị Ngọc', 'KH04', NULL);

INSERT INTO HANGHOA VALUES
  ('HH01', N'Cá hồi Na Uy đông lạnh', 'NC01', N'Thực phẩm đông lạnh', 250000),
  ('HH02', N'Tôm sú đông lạnh', 'NC03', N'Thực phẩm đông lạnh', 180000),
  ('HH03', N'Mực ống đông lạnh', 'NC04', N'Thực phẩm đông lạnh', 150000),
  ('HH04', N'Chip điều khiển MCU', 'NC02', N'Linh kiện', 500000),
  ('HH05', N'Cảm biến nhiệt độ', 'NC02', N'Linh kiện', 120000),
  ('HH06', N'Bản mạch nguồn công suất', 'NC03', N'Linh kiện', 200000);

INSERT INTO PHIEUKHO VALUES
  ('PK0001', N'Nhập kho', 'KH01', 'NV01', '2025-02-10', 15400000),
  ('PK0002', N'Nhập kho', 'KH02', 'NV03', '2025-03-05', 7400000),
  ('PK0003', N'Nhập kho', 'KH03', 'NV04', '2025-03-15', 6500000),
  ('PK0004', N'Nhập kho', 'KH04', 'NV05', '2025-04-01', 5000000),
  ('PK0005', N'Xuất kho', 'KH01', 'NV02', '2025-05-10', 5500000),
  ('PK0006', N'Xuất kho', 'KH02', 'NV03', '2025-06-12', 2500000),
  ('PK0007', N'Xuất kho', 'KH03', 'NV04', '2025-07-20', 3750000),
  ('PK0008', N'Xuất kho', 'KH04', 'NV05', '2025-08-05', 2000000);

INSERT INTO CHITIETPK VALUES
  ('PK0001', 'HH01', 20, 250000, 5000000),
  ('PK0001', 'HH02', 30, 180000, 5400000),
  ('PK0001', 'HH04', 10, 500000, 5000000),
  ('PK0002', 'HH04', 10, 500000, 5000000),
  ('PK0002', 'HH05', 20, 120000, 2400000),
  ('PK0003', 'HH01', 20, 250000, 5000000),
  ('PK0003', 'HH03', 10, 150000, 1500000),
  ('PK0004', 'HH04', 10, 500000, 5000000),
  ('PK0005', 'HH01', 10, 250000, 2500000),
  ('PK0005', 'HH04', 6, 500000, 3000000),
  ('PK0006', 'HH04', 5, 500000, 2500000),
  ('PK0007', 'HH01', 15, 250000, 3750000),
  ('PK0008', 'HH04', 4, 500000, 2000000);`,
      hiddenSeedSql: `INSERT INTO KHOBAI VALUES
  ('KH01', N'Kho Lạnh Cát Lái', N'Miền Nam', N'Kho lạnh'),
  ('KH02', N'Kho Lạnh Long An', N'Miền Nam', N'Kho lạnh'),
  ('KH03', N'Kho Tổng Bình Dương', N'Miền Nam', N'Kho thường'),
  ('KH04', N'Kho Lạnh Hải Phòng', N'Miền Bắc', N'Kho lạnh'),
  ('KH05', N'Kho Thường Bắc Ninh', N'Miền Bắc', N'Kho thường'),
  ('KH06', N'Kho Ngoại Quan Đà Nẵng', N'Miền Trung', N'Kho ngoại quan');

INSERT INTO NHACUNGCAP VALUES
  ('NC01', N'Nippon Cold Foods', N'Nhật Bản', 'A'),
  ('NC02', N'Samsung Electro-Mech', N'Hàn Quốc', 'A'),
  ('NC03', N'Thực Phẩm Sài Gòn', N'Việt Nam', 'A'),
  ('NC04', N'Thai Agro Supply', N'Thái Lan', 'B'),
  ('NC05', N'Siemens Industrial', N'Đức', 'A');

INSERT INTO NHANVIENKHO VALUES
  ('NV01', N'Nguyễn Văn Thắng', 'KH01', NULL),
  ('NV02', N'Trần Thị Hoa', 'KH01', 'NV01'),
  ('NV03', N'Lê Quang Vinh', 'KH02', NULL),
  ('NV04', N'Phạm Minh Quân', 'KH03', NULL),
  ('NV05', N'Võ Thị Ngọc', 'KH04', NULL),
  ('NV06', N'Hoàng Đức Anh', 'KH05', NULL),
  ('NV07', N'Đặng Thị Hương', 'KH06', NULL);

INSERT INTO HANGHOA VALUES
  ('HH01', N'Cá hồi Na Uy đông lạnh', 'NC01', N'Thực phẩm đông lạnh', 250000),
  ('HH02', N'Tôm sú đông lạnh', 'NC03', N'Thực phẩm đông lạnh', 180000),
  ('HH03', N'Bò Wagyu đông lạnh', 'NC05', N'Thực phẩm đông lạnh', 400000),
  ('HH04', N'Mực ống đông lạnh', 'NC04', N'Thực phẩm đông lạnh', 150000),
  ('HH05', N'Chip điều khiển MCU', 'NC02', N'Linh kiện', 500000),
  ('HH06', N'Cảm biến công nghiệp', 'NC05', N'Linh kiện', 300000),
  ('HH07', N'Bản mạch nguồn', 'NC03', N'Linh kiện', 200000),
  ('HH08', N'Nước giải khát hộp', 'NC04', N'Tiêu dùng', 100000);

INSERT INTO PHIEUKHO VALUES
  -- Nam 2024: Nhap va xuat de bay Q3.2 (HH06 xuat 2024 nhung khong xuat 2025!), Q3.3 (KH06 nhap HH03 nam 2024), Q3.5 (KH05 xuat lon nam 2024)
  ('PK0001', N'Nhập kho', 'KH05', 'NV06', '2024-06-10', 18000000),
  ('PK0002', N'Xuất kho', 'KH05', 'NV06', '2024-09-15', 9000000),
  ('PK0003', N'Nhập kho', 'KH06', 'NV07', '2024-11-20', 8000000),
  ('PK0004', N'Nhập kho', 'KH01', 'NV01', '2024-12-01', 4000000),
  -- Nam 2025: KH01 (Kho lanh Nam) nhap DU 3 thuc pham dong lanh hang A (HH01, HH02, HH03) & chua 2 hang ngoai hang A -> Q3.1 & Q3.3 winner!
  ('PK0005', N'Nhập kho', 'KH01', 'NV01', '2025-02-10', 22600000),
  -- KH02 (Kho lanh Nam): bay Q3.3 (chi nhap 2/3 dong lanh A: HH01 hai lan, HH02 mot lan -> thieu HH03!), cung la Q3.1 hit!
  ('PK0006', N'Nhập kho', 'KH02', 'NV03', '2025-02-20', 13600000),
  ('PK0007', N'Nhập kho', 'KH02', 'NV03', '2025-04-05', 4500000),
  -- KH03 (Kho thuong Nam): bay Q3.1 (sai LoaiKho)
  ('PK0008', N'Nhập kho', 'KH03', 'NV04', '2025-03-01', 10000000),
  -- KH04 (Kho lanh Bac): bay Q3.1 (sai KhuVuc)
  ('PK0009', N'Nhập kho', 'KH04', 'NV05', '2025-03-10', 11000000),
  -- KH05 (Kho thuong Bac): nhap rat lon nam 2025 (bay Q3.5 neu quen LoaiPhieu='Xuat kho')
  ('PK0010', N'Nhập kho', 'KH05', 'NV06', '2025-03-18', 20000000),
  -- KH06 (Kho ngoai quan Trung): nhap HH01, HH02 nam 2025 (HH03 chi nhap nam 2024 -> bay Q3.3!)
  ('PK0011', N'Nhập kho', 'KH06', 'NV07', '2025-04-12', 11100000),
  -- KH01 nhap them hang VN hang A & hang Thai hang B -> bay Q3.1!
  ('PK0012', N'Nhập kho', 'KH01', 'NV02', '2025-05-01', 3300000),
  -- PHIEU XUAT KHO NAM 2025:
  -- Mien Nam: KH01 (6,000,000) DONG HANG voi KH02 (6,000,000), thang KH03 (3,000,000)!
  ('PK0013', N'Xuất kho', 'KH01', 'NV02', '2025-06-10', 6000000),
  ('PK0014', N'Xuất kho', 'KH02', 'NV03', '2025-06-15', 6000000),
  ('PK0015', N'Xuất kho', 'KH03', 'NV04', '2025-06-20', 3000000),
  -- Mien Bac: KH04 (4,500,000) thang KH05 (1,000,000)
  ('PK0016', N'Xuất kho', 'KH04', 'NV05', '2025-07-05', 4500000),
  ('PK0017', N'Xuất kho', 'KH05', 'NV06', '2025-07-10', 1000000),
  -- Mien Trung: KH06 (3,500,000)
  ('PK0018', N'Xuất kho', 'KH06', 'NV07', '2025-08-01', 3500000);

INSERT INTO CHITIETPK VALUES
  -- Nam 2024
  ('PK0001', 'HH06', 40, 300000, 12000000),
  ('PK0001', 'HH07', 20, 200000, 4000000),
  ('PK0001', 'HH08', 20, 100000, 2000000),
  ('PK0002', 'HH06', 30, 300000, 9000000),
  ('PK0003', 'HH03', 20, 400000, 8000000),
  ('PK0004', 'HH07', 20, 200000, 4000000),
  -- Nam 2025 Nhap kho
  ('PK0005', 'HH01', 20, 250000, 5000000),
  ('PK0005', 'HH02', 20, 180000, 3600000),
  ('PK0005', 'HH03', 10, 400000, 4000000),
  ('PK0005', 'HH05', 20, 500000, 10000000),
  ('PK0006', 'HH01', 20, 250000, 5000000),
  ('PK0006', 'HH02', 20, 180000, 3600000),
  ('PK0006', 'HH05', 10, 500000, 5000000),
  ('PK0007', 'HH01', 10, 250000, 2500000),
  ('PK0007', 'HH04', 10, 200000, 2000000),
  ('PK0008', 'HH05', 20, 500000, 10000000),
  ('PK0009', 'HH01', 20, 250000, 5000000),
  ('PK0009', 'HH06', 20, 300000, 6000000),
  ('PK0010', 'HH05', 40, 500000, 20000000),
  ('PK0011', 'HH01', 10, 250000, 2500000),
  ('PK0011', 'HH02', 20, 180000, 3600000),
  ('PK0011', 'HH05', 10, 500000, 5000000),
  ('PK0012', 'HH02', 10, 180000, 1800000),
  ('PK0012', 'HH04', 10, 150000, 1500000),
  -- Nam 2025 Xuat kho (toan bo <= Nhap cung kho!)
  ('PK0013', 'HH05', 12, 500000, 6000000),
  ('PK0014', 'HH01', 12, 250000, 3000000),
  ('PK0014', 'HH05', 6, 500000, 3000000),
  ('PK0015', 'HH05', 6, 500000, 3000000),
  ('PK0016', 'HH01', 18, 250000, 4500000),
  ('PK0017', 'HH05', 2, 500000, 1000000),
  ('PK0018', 'HH05', 7, 500000, 3500000);`,
      zeroInjectSql: `INSERT INTO KHOBAI VALUES ('KH901', N'Kho Mới Cần Thơ', N'Miền Nam', N'Kho thường');
INSERT INTO NHANVIENKHO VALUES ('NV901', N'Lâm Văn Mới', 'KH901', NULL);
INSERT INTO HANGHOA VALUES ('HH901', N'Tụ điện gốm chưa nhập', 'NC03', N'Linh kiện', 100000);`,
    },
    questions: [
      {
        id: 'HC18_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL + Self-FK',
        title: 'Cài đặt lược đồ CSDL Quản lý kho hàng và chuỗi cung ứng (QLKHO)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLKHO gồm 6 quan hệ: KHOBAI, NHACUNGCAP, NHANVIENKHO, HANGHOA, PHIEUKHO và CHITIETPK theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính (gồm khóa chính tổ hợp trên CHITIETPK) và toàn bộ khóa ngoại (lưu ý khóa ngoại tự tham chiếu NHANVIENKHO.MaTruongKho -> NHANVIENKHO(MaNV)).',
        starterSql: '',
        solutionSql: `CREATE TABLE KHOBAI (
    MaKho char(5) PRIMARY KEY,
    TenKho nvarchar(50),
    KhuVuc nvarchar(30),
    LoaiKho nvarchar(20)
);

CREATE TABLE NHACUNGCAP (
    MaNCC char(5) PRIMARY KEY,
    TenNCC nvarchar(100),
    QuocGia nvarchar(50),
    DanhGia char(1)
);

CREATE TABLE NHANVIENKHO (
    MaNV char(5) PRIMARY KEY,
    HoTenNV nvarchar(50),
    MaKho char(5) FOREIGN KEY REFERENCES KHOBAI(MaKho),
    MaTruongKho char(5) FOREIGN KEY REFERENCES NHANVIENKHO(MaNV)
);

CREATE TABLE HANGHOA (
    MaHH char(5) PRIMARY KEY,
    TenHH nvarchar(50),
    MaNCC char(5) FOREIGN KEY REFERENCES NHACUNGCAP(MaNCC),
    NhomHH nvarchar(30),
    DonGiaNhap money
);

CREATE TABLE PHIEUKHO (
    MaPhieu char(6) PRIMARY KEY,
    LoaiPhieu nvarchar(15),
    MaKho char(5) FOREIGN KEY REFERENCES KHOBAI(MaKho),
    MaNV char(5) FOREIGN KEY REFERENCES NHANVIENKHO(MaNV),
    NgayLap smalldatetime,
    TongGiaTri money
);

CREATE TABLE CHITIETPK (
    MaPhieu char(6) FOREIGN KEY REFERENCES PHIEUKHO(MaPhieu),
    MaHH char(5) FOREIGN KEY REFERENCES HANGHOA(MaHH),
    SoLuong int,
    DonGia money,
    ThanhTien money,
    PRIMARY KEY (MaPhieu, MaHH)
);`,
        hint: 'Tạo KHOBAI và NHACUNGCAP trước; trong NHANVIENKHO khai báo khóa ngoại tự tham chiếu MaTruongKho REFERENCES NHANVIENKHO(MaNV) (cho phép NULL cho trưởng kho cấp cao nhất); cuối cùng tạo HANGHOA, PHIEUKHO và CHITIETPK.',
        trapWarning:
          'Không đặt NOT NULL cho cột tự tham chiếu MaTruongKho, vì trưởng kho cao nhất không có cấp trên nên bắt buộc phải lưu NULL!',
      },
      {
        id: 'HC18_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK đa bảng',
        targetTables: ['CHITIETPK', 'NHANVIENKHO'],
        strictNull: false,
        title: 'Ràng buộc CHITIETPK (SoLuong > 0, DonGia > 0) và NHANVIENKHO không tự làm trưởng kho',
        prompt:
          'Số lượng (SoLuong) trong chi tiết phiếu kho phải lớn hơn 0, đơn giá (DonGia) lớn hơn 0; đồng thời nhân viên kho không được tự làm trưởng kho của chính mình.',
        starterSql: '',
        solutionSql: `ALTER TABLE CHITIETPK
ADD CONSTRAINT CK_CHITIETPK_SL_DG CHECK (SoLuong > 0 AND DonGia > 0);

ALTER TABLE NHANVIENKHO
ADD CONSTRAINT CK_NHANVIENKHO_TruongKho CHECK (MaTruongKho IS NULL OR MaTruongKho <> MaNV);`,
        hint: 'Viết 2 lệnh ALTER TABLE: trên CHITIETPK kiểm tra SoLuong > 0 AND DonGia > 0; trên NHANVIENKHO kiểm tra MaTruongKho IS NULL OR MaTruongKho <> MaNV (hoặc MaNV <> MaTruongKho).',
        trapWarning:
          '1) "Lớn hơn 0" là > 0 (không phải >= 0). 2) Đừng quên cho phép MaTruongKho = NULL đối với chính vị trưởng kho đầu bảng!',
        checkTests: [
          { name: 'Chấp nhận biên hợp lệ CHITIETPK: SoLuong = 1, DonGia = 1', sql: "INSERT INTO CHITIETPK VALUES ('PK0005', 'HH02', 1, 1, 1);" },
          { name: 'Chặn CHITIETPK: SoLuong = 0', sql: "INSERT INTO CHITIETPK VALUES ('PK0005', 'HH03', 0, 150000, 0);" },
          { name: 'Chặn CHITIETPK: SoLuong âm (-5)', sql: "INSERT INTO CHITIETPK VALUES ('PK0005', 'HH05', -5, 120000, -600000);" },
          { name: 'Chặn CHITIETPK: DonGia = 0', sql: "INSERT INTO CHITIETPK VALUES ('PK0005', 'HH06', 2, 0, 0);" },
          { name: 'Chặn CHITIETPK: DonGia âm (-1000)', sql: "INSERT INTO CHITIETPK VALUES ('PK0006', 'HH05', 2, -1000, -2000);" },
          { name: 'Chấp nhận NHANVIENKHO có MaTruongKho = NULL', sql: "INSERT INTO NHANVIENKHO VALUES ('NV911', N'Trưởng Kho Mới', 'KH01', NULL);" },
          { name: "Chấp nhận NHANVIENKHO có MaTruongKho = 'NV01' (<> MaNV)", sql: "INSERT INTO NHANVIENKHO VALUES ('NV912', N'Nhân Viên Mới', 'KH01', 'NV01');" },
          { name: "Chặn INSERT NHANVIENKHO tự làm trưởng kho (MaNV = MaTruongKho = 'NV913')", sql: "INSERT INTO NHANVIENKHO VALUES ('NV913', N'Tự Quản Lý', 'KH01', 'NV913');" },
          { name: "Chặn UPDATE NHANVIENKHO tự gán MaTruongKho = MaNV ('NV01')", sql: "UPDATE NHANVIENKHO SET MaTruongKho = 'NV01' WHERE MaNV = 'NV01';" },
          { name: 'Chặn UPDATE CHITIETPK đặt SoLuong = 0', sql: "UPDATE CHITIETPK SET SoLuong = 0 WHERE MaPhieu = 'PK0001' AND MaHH = 'HH01';" },
        ],
      },
      {
        id: 'HC18_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['PHIEUKHO'],
        strictNull: false,
        title: "Ràng buộc loại phiếu kho ('Nhập kho', 'Xuất kho')",
        prompt: 'Loại phiếu kho (LoaiPhieu) chỉ nhận một trong hai giá trị ‘Nhập kho’ hoặc ‘Xuất kho’.',
        starterSql: '',
        solutionSql: `ALTER TABLE PHIEUKHO
ADD CONSTRAINT CK_PHIEUKHO_LoaiPhieu CHECK (LoaiPhieu IN (N'Nhập kho', N'Xuất kho'));`,
        hint: "Dùng ALTER TABLE PHIEUKHO ADD CONSTRAINT ... CHECK (LoaiPhieu IN (N'Nhập kho', N'Xuất kho')).",
        trapWarning:
          'Nhớ có tiền tố N cho chuỗi tiếng Việt có dấu và viết chính xác chữ "Nhập kho", "Xuất kho" (không viết tắt "Nhập", "Xuất").',
        checkTests: [
          { name: "Chấp nhận LoaiPhieu = 'Nhập kho'", sql: "INSERT INTO PHIEUKHO VALUES ('PK9201', N'Nhập kho', 'KH01', 'NV01', '2025-09-01', 1000000);" },
          { name: "Chấp nhận LoaiPhieu = 'Xuất kho'", sql: "INSERT INTO PHIEUKHO VALUES ('PK9202', N'Xuất kho', 'KH01', 'NV02', '2025-09-02', 500000);" },
          { name: "Chặn LoaiPhieu = 'Chuyển kho'", sql: "INSERT INTO PHIEUKHO VALUES ('PK9203', N'Chuyển kho', 'KH01', 'NV01', '2025-09-03', 500000);" },
          { name: "Chặn LoaiPhieu = 'Kiểm kê'", sql: "INSERT INTO PHIEUKHO VALUES ('PK9204', N'Kiểm kê', 'KH01', 'NV01', '2025-09-04', 0);" },
          { name: "Chặn UPDATE LoaiPhieu = 'Trả hàng' trên PK0001", sql: "UPDATE PHIEUKHO SET LoaiPhieu = N'Trả hàng' WHERE MaPhieu = 'PK0001';" },
        ],
      },
      {
        id: 'HC18_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: "Trigger INSERT trên CHITIETPK: Không cho phép tồn kho âm khi lập chi tiết phiếu 'Xuất kho'",
        prompt:
          'Đối với phiếu ‘Xuất kho’, tại thời điểm xuất, tổng số lượng đã xuất của một mặt hàng tại một kho không được vượt quá tổng số lượng đã nhập của mặt hàng đó tại chính kho đó (không cho phép tồn kho âm). Hãy viết trigger cho thao tác thêm mới một chi tiết phiếu kho.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETPK_CheckTonKho
ON CHITIETPK
FOR INSERT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM (
            SELECT DISTINCT pk_i.MaKho, i.MaHH
            FROM INSERTED i
            JOIN PHIEUKHO pk_i ON i.MaPhieu = pk_i.MaPhieu
            WHERE pk_i.LoaiPhieu = N'Xuất kho'
        ) t
        WHERE (
            SELECT ISNULL(SUM(ct.SoLuong), 0)
            FROM CHITIETPK ct
            JOIN PHIEUKHO pk ON ct.MaPhieu = pk.MaPhieu
            WHERE pk.MaKho = t.MaKho
              AND ct.MaHH = t.MaHH
              AND pk.LoaiPhieu = N'Xuất kho'
        ) > (
            SELECT ISNULL(SUM(ct.SoLuong), 0)
            FROM CHITIETPK ct
            JOIN PHIEUKHO pk ON ct.MaPhieu = pk.MaPhieu
            WHERE pk.MaKho = t.MaKho
              AND ct.MaHH = t.MaHH
              AND pk.LoaiPhieu = N'Nhập kho'
        )
    )
    BEGIN
        RAISERROR(N'Tổng số lượng xuất vượt quá tổng số lượng nhập tại kho này (tồn kho âm)!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: "Trong Trigger FOR INSERT trên CHITIETPK, lấy tất cả cặp (MaKho, MaHH) thuộc các phiếu 'Xuất kho' vừa thêm trong INSERTED. Với mỗi cặp (MaKho, MaHH), kiểm tra tổng SUM(SoLuong) của tất cả phiếu 'Xuất kho' > tổng SUM(SoLuong) của tất cả phiếu 'Nhập kho' tại đúng kho đó thì ROLLBACK.",
        trapWarning:
          '1) Bắt buộc nhóm kiểm tra theo CẢ MaKho và MaHH (hàng tồn ở KH02 không được tính cho KH01!). 2) Phải xử lý được batch INSERT nhiều dòng vào cùng 1 (MaKho, MaHH) mà từng dòng lẻ <= tồn nhưng tổng 2 dòng > tồn!',
        triggerTests: [
          {
            name: "Phiếu 'Nhập kho' luôn được phép thêm chi tiết (nhập thêm HH06 vào KH01)",
            category: 'Phiếu nhập kho hợp lệ',
            actions: [
              "INSERT INTO PHIEUKHO VALUES ('PK9001', N'Nhập kho', 'KH01', 'NV01', '2025-09-01', 2000000);",
              "INSERT INTO CHITIETPK VALUES ('PK9001', 'HH06', 10, 200000, 2000000);",
            ],
          },
          {
            name: 'Xuất kho hợp lệ còn dư tồn: KH01 có HH01 nhập 20 đã xuất 10 (tồn 10), xuất thêm 6 -> ACCEPTED',
            category: 'Xuất hợp lệ',
            actions: [
              "INSERT INTO PHIEUKHO VALUES ('PK9002', N'Xuất kho', 'KH01', 'NV02', '2025-09-05', 1500000);",
              "INSERT INTO CHITIETPK VALUES ('PK9002', 'HH01', 6, 250000, 1500000);",
            ],
          },
          {
            name: 'Xuất kho đúng mốc biên tồn = 0: KH01 có HH04 nhập 10 đã xuất 6 (tồn 4), xuất đúng 4 -> ACCEPTED',
            category: 'Biên tồn kho = 0',
            actions: [
              "INSERT INTO PHIEUKHO VALUES ('PK9003', N'Xuất kho', 'KH01', 'NV02', '2025-09-06', 2000000);",
              "INSERT INTO CHITIETPK VALUES ('PK9003', 'HH04', 4, 500000, 2000000);",
            ],
          },
          {
            name: 'Xuất kho vượt biên +1: KH01 có HH04 tồn 4, xuất 5 -> ROLLBACK',
            category: 'Vượt biên +1',
            actions: [
              "INSERT INTO PHIEUKHO VALUES ('PK9004', N'Xuất kho', 'KH01', 'NV02', '2025-09-07', 2500000);",
              "INSERT INTO CHITIETPK VALUES ('PK9004', 'HH04', 5, 500000, 2500000);",
            ],
          },
          {
            name: 'Xuất hàng chưa từng nhập tại kho này (HH05 có tồn 20 ở KH02 nhưng tồn 0 ở KH01) -> ROLLBACK',
            category: 'Kiểm tra tách biệt theo kho',
            actions: [
              "INSERT INTO PHIEUKHO VALUES ('PK9005', N'Xuất kho', 'KH01', 'NV02', '2025-09-08', 120000);",
              "INSERT INTO CHITIETPK VALUES ('PK9005', 'HH05', 1, 120000, 120000);",
            ],
          },
          {
            name: 'Batch đa dòng hợp lệ: xuất đồng thời trên 2 kho khác nhau (KH01 xuất 5 HH01, KH02 xuất 5 HH04) -> ACCEPTED',
            category: 'Đa dòng hợp lệ',
            actions: [
              "INSERT INTO PHIEUKHO VALUES ('PK9006', N'Xuất kho', 'KH01', 'NV02', '2025-09-09', 1250000);",
              "INSERT INTO PHIEUKHO VALUES ('PK9007', N'Xuất kho', 'KH02', 'NV03', '2025-09-09', 2500000);",
              "INSERT INTO CHITIETPK VALUES ('PK9006', 'HH01', 5, 250000, 1250000), ('PK9007', 'HH04', 5, 500000, 2500000);",
            ],
          },
          {
            name: 'Batch đa dòng cộng dồn vượt tồn: KH01 tồn 4 HH04, chèn 2 phiếu xuất cùng lúc (mỗi phiếu 3 -> tổng 6 > 4) -> ROLLBACK',
            category: 'Đa dòng cộng dồn vượt tồn',
            actions: [
              "INSERT INTO PHIEUKHO VALUES ('PK9008', N'Xuất kho', 'KH01', 'NV02', '2025-09-10', 1500000);",
              "INSERT INTO PHIEUKHO VALUES ('PK9009', N'Xuất kho', 'KH01', 'NV02', '2025-09-10', 1500000);",
              "INSERT INTO CHITIETPK VALUES ('PK9008', 'HH04', 3, 500000, 1500000), ('PK9009', 'HH04', 3, 500000, 1500000);",
            ],
          },
        ],
      },
      {
        id: 'HC18_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Phiếu 'Nhập kho' năm 2025 tại 'Kho lạnh' 'Miền Nam' chứa hàng NCC hạng 'A' ngoài 'Việt Nam'",
        prompt:
          'Liệt kê các phiếu ‘Nhập kho’ (mã phiếu, tên kho, họ tên nhân viên lập, tổng giá trị) lập trong năm 2025 tại các ‘Kho lạnh’ thuộc ‘Miền Nam’ có chứa hàng hóa của nhà cung cấp xếp hạng ‘A’ từ quốc gia khác ‘Việt Nam’.',
        starterSql: '',
        solutionSql: `SELECT DISTINCT pk.MaPhieu, kb.TenKho, nv.HoTenNV, pk.TongGiaTri
FROM PHIEUKHO pk
JOIN KHOBAI kb ON pk.MaKho = kb.MaKho
JOIN NHANVIENKHO nv ON pk.MaNV = nv.MaNV
JOIN CHITIETPK ct ON pk.MaPhieu = ct.MaPhieu
JOIN HANGHOA hh ON ct.MaHH = hh.MaHH
JOIN NHACUNGCAP ncc ON hh.MaNCC = ncc.MaNCC
WHERE pk.LoaiPhieu = N'Nhập kho'
  AND YEAR(pk.NgayLap) = 2025
  AND kb.LoaiKho = N'Kho lạnh'
  AND kb.KhuVuc = N'Miền Nam'
  AND ncc.DanhGia = 'A'
  AND ncc.QuocGia <> N'Việt Nam';`,
        hint: "Kết đủ 6 bảng PHIEUKHO - KHOBAI - NHANVIENKHO - CHITIETPK - HANGHOA - NHACUNGCAP, lọc đủ 6 điều kiện và dùng DISTINCT để mỗi phiếu nhập chỉ hiện 1 dòng.",
        trapWarning:
          'Một phiếu nhập có thể chứa nhiều mặt hàng cùng thỏa điều kiện NCC hạng A nước ngoài -> nếu quên DISTINCT phiếu đó sẽ bị lặp dòng!',
      },
      {
        id: 'HC18_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP',
        ordered: false,
        title: "Hàng hóa đã được 'Nhập kho' năm 2025 nhưng chưa từng 'Xuất kho' trong năm 2025",
        prompt:
          'Tìm các hàng hóa (mã, tên hàng hóa) đã từng được nhập vào kho trong năm 2025 nhưng chưa từng có bất kỳ phiếu ‘Xuất kho’ nào trong năm 2025.',
        starterSql: '',
        solutionSql: `SELECT hh.MaHH, hh.TenHH
FROM HANGHOA hh
JOIN CHITIETPK ct ON hh.MaHH = ct.MaHH
JOIN PHIEUKHO pk ON ct.MaPhieu = pk.MaPhieu
WHERE pk.LoaiPhieu = N'Nhập kho'
  AND YEAR(pk.NgayLap) = 2025
EXCEPT
SELECT hh.MaHH, hh.TenHH
FROM HANGHOA hh
JOIN CHITIETPK ct ON hh.MaHH = ct.MaHH
JOIN PHIEUKHO pk ON ct.MaPhieu = pk.MaPhieu
WHERE pk.LoaiPhieu = N'Xuất kho'
  AND YEAR(pk.NgayLap) = 2025;`,
        hint: "Dùng EXCEPT (hoặc NOT IN / NOT EXISTS): lấy tập hàng hóa có phiếu 'Nhập kho' năm 2025 trừ đi tập hàng hóa có phiếu 'Xuất kho' năm 2025.",
        trapWarning:
          'Bộ test ẩn có mặt hàng được nhập năm 2025 và chỉ xuất vào năm 2024 (không xuất trong 2025) — nếu quên YEAR(pk.NgayLap) = 2025 ở nhánh EXCEPT sẽ loại nhầm mặt hàng này!',
      },
      {
        id: 'HC18_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Kho bãi đã nhập TẤT CẢ 'Thực phẩm đông lạnh' của NCC hạng 'A' trong năm 2025",
        prompt:
          'Tìm các kho bãi (mã, tên kho) đã từng nhập tất cả các mặt hàng thuộc nhóm ‘Thực phẩm đông lạnh’ do nhà cung cấp hạng ‘A’ cung cấp trong năm 2025.',
        starterSql: '',
        solutionSql: `SELECT kb.MaKho, kb.TenKho
FROM KHOBAI kb
WHERE EXISTS (
    SELECT 1
    FROM HANGHOA hh0
    JOIN NHACUNGCAP ncc0 ON hh0.MaNCC = ncc0.MaNCC
    WHERE hh0.NhomHH = N'Thực phẩm đông lạnh'
      AND ncc0.DanhGia = 'A'
)
AND NOT EXISTS (
    SELECT 1
    FROM HANGHOA hh
    JOIN NHACUNGCAP ncc ON hh.MaNCC = ncc.MaNCC
    WHERE hh.NhomHH = N'Thực phẩm đông lạnh'
      AND ncc.DanhGia = 'A'
      AND NOT EXISTS (
          SELECT 1
          FROM PHIEUKHO pk
          JOIN CHITIETPK ct ON pk.MaPhieu = ct.MaPhieu
          WHERE pk.MaKho = kb.MaKho
            AND pk.LoaiPhieu = N'Nhập kho'
            AND YEAR(pk.NgayLap) = 2025
            AND ct.MaHH = hh.MaHH
      )
);`,
        hint: "Dùng phép chia 2 tầng NOT EXISTS: Tập chia là các mặt hàng HANGHOA JOIN NHACUNGCAP có NhomHH = N'Thực phẩm đông lạnh' AND DanhGia = 'A'; quan hệ nối là PHIEUKHO JOIN CHITIETPK có LoaiPhieu = N'Nhập kho' AND YEAR(NgayLap) = 2025.",
        trapWarning:
          'Nhớ lọc DanhGia = \'A\' trên tập chia (không bắt buộc nhập hàng của NCC hạng B) và kiểm tra đúng LoaiPhieu = N\'Nhập kho\' trong năm 2025!',
      },
      {
        id: 'HC18_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY',
        ordered: false,
        title: "Với mỗi hàng hóa nhóm 'Linh kiện', tính Tổng nhập, Tổng xuất và Tồn kho năm 2025",
        prompt:
          'Với mỗi hàng hóa thuộc nhóm ‘Linh kiện’, hãy tính tổng số lượng đã nhập, tổng số lượng đã xuất và lượng tồn kho cuối năm (Tổng nhập - Tổng xuất) trong năm 2025. Thông tin hiển thị: Mã hàng hóa, tên hàng hóa, tổng nhập, tổng xuất, tồn kho.',
        starterSql: '',
        solutionSql: `SELECT hh.MaHH,
       hh.TenHH,
       ISNULL(SUM(CASE WHEN pk.LoaiPhieu = N'Nhập kho' AND YEAR(pk.NgayLap) = 2025 THEN ct.SoLuong ELSE 0 END), 0) AS TongNhap,
       ISNULL(SUM(CASE WHEN pk.LoaiPhieu = N'Xuất kho' AND YEAR(pk.NgayLap) = 2025 THEN ct.SoLuong ELSE 0 END), 0) AS TongXuat,
       ISNULL(SUM(CASE WHEN pk.LoaiPhieu = N'Nhập kho' AND YEAR(pk.NgayLap) = 2025 THEN ct.SoLuong ELSE 0 END), 0)
       - ISNULL(SUM(CASE WHEN pk.LoaiPhieu = N'Xuất kho' AND YEAR(pk.NgayLap) = 2025 THEN ct.SoLuong ELSE 0 END), 0) AS TonKho
FROM HANGHOA hh
LEFT JOIN CHITIETPK ct ON hh.MaHH = ct.MaHH
LEFT JOIN PHIEUKHO pk ON ct.MaPhieu = pk.MaPhieu
WHERE hh.NhomHH = N'Linh kiện'
GROUP BY hh.MaHH, hh.TenHH;`,
        hint: "Dùng LEFT JOIN từ HANGHOA -> CHITIETPK -> PHIEUKHO, giữ hh.NhomHH = N'Linh kiện' ở WHERE và dùng SUM(CASE WHEN ... THEN ct.SoLuong ELSE 0 END) để tính TongNhap, TongXuat và TonKho = TongNhap - TongXuat.",
        trapWarning:
          'Không đặt YEAR(pk.NgayLap) = 2025 vào mệnh đề WHERE vì sẽ làm rớt các mặt hàng Linh kiện chưa phát sinh giao dịch trong năm 2025 (phải hiện 0, 0, 0)!',
      },
      {
        id: 'HC18_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Top-1 theo Khu vực',
        ordered: false,
        title: "Với mỗi KhuVuc, tìm kho hàng có tổng giá trị phiếu 'Xuất kho' năm 2025 cao nhất",
        prompt:
          'Với mỗi khu vực (KhuVuc), tìm kho hàng (mã kho, tên kho, tổng giá trị xuất) có tổng giá trị các phiếu ‘Xuất kho’ năm 2025 cao nhất trong khu vực đó.',
        starterSql: '',
        solutionSql: `WITH ThongKeXuat AS (
    SELECT kb.KhuVuc,
           kb.MaKho,
           kb.TenKho,
           SUM(pk.TongGiaTri) AS TongGiaTriXuat,
           RANK() OVER (PARTITION BY kb.KhuVuc ORDER BY SUM(pk.TongGiaTri) DESC) AS rnk
    FROM KHOBAI kb
    JOIN PHIEUKHO pk ON kb.MaKho = pk.MaKho
    WHERE pk.LoaiPhieu = N'Xuất kho'
      AND YEAR(pk.NgayLap) = 2025
    GROUP BY kb.KhuVuc, kb.MaKho, kb.TenKho
)
SELECT MaKho, TenKho, TongGiaTriXuat
FROM ThongKeXuat
WHERE rnk = 1;`,
        hint: "Tính SUM(pk.TongGiaTri) cho phiếu 'Xuất kho' năm 2025 theo (KhuVuc, MaKho, TenKho), xếp hạng bằng RANK() OVER (PARTITION BY kb.KhuVuc ORDER BY SUM(pk.TongGiaTri) DESC) rồi chọn rnk = 1. Xuất 3 cột: MaKho, TenKho, TongGiaTriXuat.",
        trapWarning:
          'Bộ test ẩn có 2 kho tại Miền Nam đồng hạng tổng giá trị xuất cao nhất (6,000,000 VNĐ) -> không được dùng ROW_NUMBER() mà phải dùng RANK() (hoặc subquery >= ALL theo cùng KhuVuc)!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC19 — QLTC (Quản lý hệ thống trung tâm tiêm chủng)
  // =========================================================================
  {
    id: 'HC19',
    code: 'ĐỀ HC19',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý hệ thống trung tâm tiêm chủng',
    dbName: 'QLTC',
    highlights: [
      'CHECK đa bảng VACCINE (SoMuiToiDa 1–5, KhoangCachNgay >= 0) & CHITIETMUI (MuiThu >= 1)',
      'Trigger INSERT kiểm tra phác đồ MuiThu <= SoMuiToiDa & DATEDIFF >= KhoangCachNgay so với mũi k-1',
      'Trẻ dưới 12 tuổi (2025 - YEAR < 12) & INTERSECT/EXCEPT phác đồ HPV',
      'Chống Fan-trap NuocSX và chống Fan-trap SUM(TongTienTT) ở cực trị 2 tầng',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC19_QLTC.pdf',
    schema: {
      id: 'QLTC',
      name: 'Quản lý hệ thống trung tâm tiêm chủng (QLTC)',
      description:
        'Lưu trữ thông tin cơ sở tiêm chủng, bác sĩ khám sàng lọc, khách hàng, danh mục vaccine kèm phác đồ số mũi & khoảng cách ngày, phiếu đăng ký tiêm và chi tiết các mũi tiêm.',
      leafTables: ['CHITIETMUI', 'PHIEUTIEM'],
      derivedColumns: ['TongTienTT', 'ThanhTien'],
      tables: [
        {
          name: 'COSOTIEM',
          description: 'Lưu trữ thông tin Cơ sở trung tâm tiêm chủng',
          columns: [
            { name: 'MaCS', type: 'char(5)', pk: true, desc: 'Mã cơ sở tiêm chủng' },
            { name: 'TenCS', type: 'nvarchar(50)', desc: 'Tên cơ sở' },
            { name: 'TinhThanh', type: 'nvarchar(50)', desc: 'Tỉnh/Thành phố' },
            { name: 'KhuVuc', type: 'nvarchar(20)', desc: 'Khu vực (Miền Bắc, Miền Trung, Miền Nam)' },
          ],
        },
        {
          name: 'BACSI',
          description: 'Lưu trữ thông tin Bác sĩ khám sàng lọc',
          columns: [
            { name: 'MaBS', type: 'char(5)', pk: true, desc: 'Mã bác sĩ' },
            { name: 'HoTenBS', type: 'nvarchar(50)', desc: 'Họ tên bác sĩ' },
            { name: 'MaCS', type: 'char(5)', fk: 'COSOTIEM(MaCS)', desc: 'Mã cơ sở công tác' },
            { name: 'ChuyenKhoa', type: 'nvarchar(30)', desc: 'Chuyên khoa (Nhi khoa, Nội tổng quát, Truyền nhiễm)' },
          ],
        },
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng tiêm chủng',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'GioiTinh', type: 'nvarchar(10)', desc: 'Giới tính (Nam, Nữ)' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên hệ' },
          ],
        },
        {
          name: 'VACCINE',
          description: 'Lưu trữ thông tin Các loại Vaccine',
          columns: [
            { name: 'MaVC', type: 'char(5)', pk: true, desc: 'Mã vaccine' },
            { name: 'TenVC', type: 'nvarchar(50)', desc: 'Tên vaccine (6in1, Cúm mùa, HPV, Phế cầu,...)' },
            { name: 'NuocSX', type: 'nvarchar(30)', desc: 'Quốc gia sản xuất (Mỹ, Bỉ, Pháp, Việt Nam,...)' },
            { name: 'NhomBenh', type: 'nvarchar(30)', desc: 'Nhóm bệnh phòng ngừa (Hô hấp, Ung thư, Tiêu hóa, Trẻ em)' },
            { name: 'SoMuiToiDa', type: 'int', desc: 'Số mũi tối đa trong phác đồ' },
            { name: 'KhoangCachNgay', type: 'int', desc: 'Khoảng cách tối thiểu giữa 2 mũi liên tiếp (ngày)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá mỗi mũi tiêm (VNĐ)' },
          ],
        },
        {
          name: 'PHIEUTIEM',
          description: 'Lưu trữ thông tin Phiếu đăng ký tiêm chủng',
          columns: [
            { name: 'MaPT', type: 'char(6)', pk: true, desc: 'Mã phiếu tiêm' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng tiêm' },
            { name: 'MaCS', type: 'char(5)', fk: 'COSOTIEM(MaCS)', desc: 'Mã cơ sở thực hiện' },
            { name: 'MaBS', type: 'char(5)', fk: 'BACSI(MaBS)', desc: 'Mã bác sĩ khám sàng lọc' },
            { name: 'NgayTiem', type: 'smalldatetime', desc: 'Ngày tiêm chủng' },
            { name: 'TongTienTT', type: 'money', desc: 'Tổng tiền thanh toán (VNĐ)' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)' },
          ],
        },
        {
          name: 'CHITIETMUI',
          description: 'Lưu trữ thông tin chi tiết các mũi tiêm trong phiếu',
          columns: [
            { name: 'MaPT', type: 'char(6)', pk: true, fk: 'PHIEUTIEM(MaPT)', desc: 'Mã phiếu tiêm' },
            { name: 'MaVC', type: 'char(5)', pk: true, fk: 'VACCINE(MaVC)', desc: 'Mã vaccine được tiêm' },
            { name: 'MuiThu', type: 'int', desc: 'Mũi thứ mấy trong phác đồ (1, 2, 3,...)' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền mũi tiêm' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE COSOTIEM (
    MaCS char(5) PRIMARY KEY,
    TenCS nvarchar(50),
    TinhThanh nvarchar(50),
    KhuVuc nvarchar(20)
);

CREATE TABLE BACSI (
    MaBS char(5) PRIMARY KEY,
    HoTenBS nvarchar(50),
    MaCS char(5),
    ChuyenKhoa nvarchar(30),
    FOREIGN KEY (MaCS) REFERENCES COSOTIEM(MaCS)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    NgaySinh smalldatetime,
    GioiTinh nvarchar(10),
    SoDT varchar(15)
);

CREATE TABLE VACCINE (
    MaVC char(5) PRIMARY KEY,
    TenVC nvarchar(50),
    NuocSX nvarchar(30),
    NhomBenh nvarchar(30),
    SoMuiToiDa int,
    KhoangCachNgay int,
    DonGia money
);

CREATE TABLE PHIEUTIEM (
    MaPT char(6) PRIMARY KEY,
    MaKH char(5),
    MaCS char(5),
    MaBS char(5),
    NgayTiem smalldatetime,
    TongTienTT money,
    TinhTrangTT nvarchar(20),
    FOREIGN KEY (MaKH) REFERENCES KHACHHANG(MaKH),
    FOREIGN KEY (MaCS) REFERENCES COSOTIEM(MaCS),
    FOREIGN KEY (MaBS) REFERENCES BACSI(MaBS)
);

CREATE TABLE CHITIETMUI (
    MaPT char(6),
    MaVC char(5),
    MuiThu int,
    ThanhTien money,
    PRIMARY KEY (MaPT, MaVC),
    FOREIGN KEY (MaPT) REFERENCES PHIEUTIEM(MaPT),
    FOREIGN KEY (MaVC) REFERENCES VACCINE(MaVC)
);`,
      sampleSeedSql: `INSERT INTO COSOTIEM VALUES
  ('CS01', N'VNVC Hoàng Văn Thụ', N'Tp.HCM', N'Miền Nam'),
  ('CS02', N'VNVC Quận 7', N'Tp.HCM', N'Miền Nam'),
  ('CS03', N'VNVC Trường Chinh', N'Hà Nội', N'Miền Bắc'),
  ('CS04', N'VNVC Hải Châu', N'Đà Nẵng', N'Miền Trung');

INSERT INTO BACSI VALUES
  ('BS01', N'BS. Nguyễn Thanh Hà', 'CS01', N'Nhi khoa'),
  ('BS02', N'BS. Trần Văn Minh', 'CS01', N'Nội tổng quát'),
  ('BS03', N'BS. Lê Thị Lan', 'CS02', N'Truyền nhiễm'),
  ('BS04', N'BS. Phạm Quốc Huy', 'CS03', N'Nhi khoa');

INSERT INTO KHACHHANG VALUES
  ('KH01', N'Nguyễn Gia Bảo', '2018-05-10', N'Nam', '0901112233'),
  ('KH02', N'Trần Ngọc Trâm', '2000-08-20', N'Nữ', '0902223344'),
  ('KH03', N'Lê Hoàng Nam', '1995-03-15', N'Nam', '0903334455'),
  ('KH04', N'Phạm Thảo Vy', '2003-11-01', N'Nữ', '0904445566'),
  ('KH05', N'Võ Minh Khang', '2013-04-12', N'Nam', '0905556677');

INSERT INTO VACCINE VALUES
  ('VC01', N'6in1', N'Bỉ', N'Trẻ em', 3, 30, 1015000),
  ('VC02', N'HPV', N'Mỹ', N'Ung thư', 3, 60, 2950000),
  ('VC03', N'Phế cầu', N'Mỹ', N'Hô hấp', 3, 30, 1290000),
  ('VC04', N'Cúm mùa', N'Pháp', N'Hô hấp', 1, 0, 356000),
  ('VC05', N'Rota Mỹ', N'Mỹ', N'Tiêu hóa', 2, 30, 900000),
  ('VC06', N'Viêm gan B', N'Việt Nam', N'Tiêu hóa', 3, 30, 250000);

INSERT INTO PHIEUTIEM VALUES
  ('PT0001', 'KH01', 'CS01', 'BS01', '2025-02-10', 1015000, N'Đã thanh toán'),
  ('PT0002', 'KH01', 'CS01', 'BS01', '2025-03-20', 1015000, N'Đã thanh toán'),
  ('PT0003', 'KH02', 'CS01', 'BS02', '2025-01-15', 2950000, N'Đã thanh toán'),
  ('PT0004', 'KH02', 'CS01', 'BS02', '2025-03-25', 2950000, N'Đã thanh toán'),
  ('PT0005', 'KH02', 'CS01', 'BS02', '2025-06-01', 2950000, N'Đã thanh toán'),
  ('PT0006', 'KH03', 'CS01', 'BS02', '2025-02-01', 4240000, N'Đã thanh toán'),
  ('PT0007', 'KH03', 'CS02', 'BS03', '2025-04-10', 2950000, N'Đã thanh toán'),
  ('PT0008', 'KH04', 'CS03', 'BS04', '2025-05-05', 356000, N'Đã thanh toán'),
  ('PT0009', 'KH05', 'CS02', 'BS03', '2025-06-10', 250000, N'Chưa thanh toán');

INSERT INTO CHITIETMUI VALUES
  ('PT0001', 'VC01', 1, 1015000),
  ('PT0002', 'VC01', 2, 1015000),
  ('PT0003', 'VC02', 1, 2950000),
  ('PT0004', 'VC02', 2, 2950000),
  ('PT0005', 'VC02', 3, 2950000),
  ('PT0006', 'VC02', 1, 2950000),
  ('PT0006', 'VC03', 1, 1290000),
  ('PT0007', 'VC02', 2, 2950000),
  ('PT0008', 'VC04', 1, 356000),
  ('PT0009', 'VC06', 1, 250000);`,
      hiddenSeedSql: `INSERT INTO COSOTIEM VALUES
  ('CS01', N'VNVC Hoàng Văn Thụ', N'Tp.HCM', N'Miền Nam'),
  ('CS02', N'VNVC Quận 7', N'Tp.HCM', N'Miền Nam'),
  ('CS03', N'VNVC Thủ Đức', N'Tp.HCM', N'Miền Nam'),
  ('CS04', N'VNVC Trường Chinh', N'Hà Nội', N'Miền Bắc'),
  ('CS05', N'VNVC Hải Châu', N'Đà Nẵng', N'Miền Trung');

INSERT INTO BACSI VALUES
  ('BS01', N'BS. Nguyễn Thanh Hà', 'CS01', N'Nhi khoa'),
  ('BS02', N'BS. Trần Văn Minh', 'CS01', N'Nội tổng quát'),
  ('BS03', N'BS. Lê Thị Lan', 'CS02', N'Truyền nhiễm'),
  ('BS04', N'BS. Phạm Quốc Huy', 'CS03', N'Nhi khoa'),
  ('BS05', N'BS. Đỗ Hải Yến', 'CS04', N'Nhi khoa');

INSERT INTO KHACHHANG VALUES
  ('KH01', N'Nguyễn Gia Bảo', '2014-05-10', N'Nam', '0901112233'),
  ('KH02', N'Trần Minh Anh', '2013-06-15', N'Nữ', '0902223344'),
  ('KH03', N'Lê Quốc An', '2016-09-01', N'Nam', '0903334455'),
  ('KH04', N'Phạm Ngọc Trâm', '2000-01-10', N'Nữ', '0904445566'),
  ('KH05', N'Võ Thanh Mai', '1999-02-20', N'Nữ', '0905556677'),
  ('KH06', N'Hoàng Gia Huy', '1998-03-15', N'Nam', '0906667788'),
  ('KH07', N'Đặng Thùy Linh', '1997-04-20', N'Nữ', '0907778899'),
  ('KH08', N'Bùi Tuấn Kiệt', '2001-05-25', N'Nam', '0908889900');

INSERT INTO VACCINE VALUES
  ('VC01', N'6in1', N'Bỉ', N'Trẻ em', 3, 30, 1015000),
  ('VC02', N'HPV', N'Mỹ', N'Ung thư', 3, 60, 2950000),
  ('VC03', N'Phế cầu', N'Mỹ', N'Hô hấp', 3, 30, 1290000),
  ('VC04', N'Rota Mỹ Pro', N'Mỹ', N'Tiêu hóa', 2, 30, 1150000),
  ('VC05', N'Rota Chuẩn Mỹ', N'Mỹ', N'Tiêu hóa', 2, 30, 1000000),
  ('VC06', N'6in1 Pháp', N'Pháp', N'Trẻ em', 3, 30, 990000),
  ('VC07', N'Cúm mùa', N'Pháp', N'Hô hấp', 1, 0, 356000),
  ('VC08', N'Viêm gan B', N'Việt Nam', N'Tiêu hóa', 3, 30, 250000);

INSERT INTO PHIEUTIEM VALUES
  -- KH01 (sinh 2014 -> 11 tuoi < 12): tiem 2 mui VC01 (Bi, Tre em) boi BS Nhi khoa nam 2025 -> Q3.1 hit (bay DISTINCT!)
  ('PT0001', 'KH01', 'CS01', 'BS01', '2025-02-10', 1015000, N'Đã thanh toán'),
  ('PT0002', 'KH01', 'CS01', 'BS01', '2025-03-20', 1015000, N'Đã thanh toán'),
  -- KH02 (sinh 2013 -> 12 tuoi = moc bien loai!): tiem VC01 boi BS Nhi khoa -> bay bien Q3.1!
  ('PT0003', 'KH02', 'CS01', 'BS01', '2025-02-15', 1015000, N'Đã thanh toán'),
  -- KH03 (sinh 2016 -> 9 tuoi): tiem VC01 boi BS Noi tong quat (BS02) & tiem VC06 (Phap) boi BS Nhi khoa -> bay Q3.1!
  ('PT0004', 'KH03', 'CS01', 'BS02', '2025-03-01', 1015000, N'Đã thanh toán'),
  ('PT0005', 'KH03', 'CS01', 'BS01', '2025-04-01', 990000, N'Đã thanh toán'),
  -- KH04: Q3.2 winner #1 & Q3.5 DONG HANG winner #1 (3 mui da TT 2025 = 8,850,000, chua tung tiem Ho hap)
  ('PT0006', 'KH04', 'CS01', 'BS02', '2025-01-10', 2950000, N'Đã thanh toán'),
  ('PT0007', 'KH04', 'CS01', 'BS02', '2025-03-20', 2950000, N'Đã thanh toán'),
  ('PT0008', 'KH04', 'CS01', 'BS02', '2025-06-01', 2950000, N'Đã thanh toán'),
  -- KH05: Q3.2 winner #2 & Q3.5 DONG HANG winner #2 (3 mui da TT 2025 = 8,850,000, chua tung tiem Ho hap -> bay WITH TIES!)
  ('PT0009', 'KH05', 'CS04', 'BS05', '2025-01-12', 2950000, N'Đã thanh toán'),
  ('PT0010', 'KH05', 'CS04', 'BS05', '2025-03-22', 2950000, N'Đã thanh toán'),
  ('PT0011', 'KH05', 'CS04', 'BS05', '2025-06-05', 2950000, N'Đã thanh toán'),
  -- KH06: Bay Q3.2 (co Ho hap VC03 nam 2025) & BAY FAN-TRAP Q3.5 (3 mui da TT 2025 tren 2 phieu: PT0012 chua 2 mui = 4,240,000 -> tong that 7,190,000 < 8,850,000, nhung Fan-trap thanh 11,430,000!)
  ('PT0012', 'KH06', 'CS01', 'BS02', '2025-02-05', 4240000, N'Đã thanh toán'),
  ('PT0013', 'KH06', 'CS02', 'BS03', '2025-04-15', 2950000, N'Đã thanh toán'),
  -- KH07: Bay Q3.2 (HPV 1 & 2 nam 2025 nhung tung tiem Ho hap VC07 nam 2024 -> loai vi "chua tung"!)
  ('PT0014', 'KH07', 'CS02', 'BS03', '2024-11-10', 356000, N'Đã thanh toán'),
  ('PT0015', 'KH07', 'CS02', 'BS03', '2025-01-20', 4240000, N'Đã thanh toán'),
  ('PT0016', 'KH07', 'CS02', 'BS03', '2025-04-01', 2950000, N'Đã thanh toán'),
  -- KH08: Bay Q3.2 (HPV mui 1 nam 2024, mui 2 nam 2025!) & hoan thien CS01 (VC04 -> du 3 My > 1M!), CS02 (VC04 Chua TT), CS03 (VC04 nam 2024), CS04 (Ha Noi du 3 My > 1M!)
  ('PT0017', 'KH08', 'CS03', 'BS04', '2024-11-01', 4100000, N'Đã thanh toán'),
  ('PT0018', 'KH08', 'CS01', 'BS02', '2025-02-10', 4100000, N'Đã thanh toán'),
  ('PT0019', 'KH08', 'CS02', 'BS03', '2025-05-01', 1150000, N'Chưa thanh toán'),
  ('PT0020', 'KH03', 'CS03', 'BS04', '2025-05-15', 4240000, N'Đã thanh toán'),
  ('PT0021', 'KH03', 'CS04', 'BS05', '2025-06-15', 2440000, N'Đã thanh toán'),
  -- VC08 (Viet Nam): 1 phieu nam 2024 & 1 phieu Chua TT nam 2025 -> Q3.4 Viet Nam = (1 loai, 0 mui)!
  ('PT0022', 'KH02', 'CS05', 'BS04', '2024-10-05', 250000, N'Đã thanh toán'),
  ('PT0023', 'KH02', 'CS05', 'BS04', '2025-07-01', 250000, N'Chưa thanh toán');

INSERT INTO CHITIETMUI VALUES
  ('PT0001', 'VC01', 1, 1015000),
  ('PT0002', 'VC01', 2, 1015000),
  ('PT0003', 'VC01', 1, 1015000),
  ('PT0004', 'VC01', 1, 1015000),
  ('PT0005', 'VC06', 1, 990000),
  ('PT0006', 'VC02', 1, 2950000),
  ('PT0007', 'VC02', 2, 2950000),
  ('PT0008', 'VC02', 3, 2950000),
  ('PT0009', 'VC02', 1, 2950000),
  ('PT0010', 'VC02', 2, 2950000),
  ('PT0011', 'VC02', 3, 2950000),
  ('PT0012', 'VC02', 1, 2950000),
  ('PT0012', 'VC03', 1, 1290000),
  ('PT0013', 'VC02', 2, 2950000),
  ('PT0014', 'VC07', 1, 356000),
  ('PT0015', 'VC02', 1, 2950000),
  ('PT0015', 'VC03', 1, 1290000),
  ('PT0016', 'VC02', 2, 2950000),
  ('PT0017', 'VC02', 1, 2950000),
  ('PT0017', 'VC04', 1, 1150000),
  ('PT0018', 'VC02', 2, 2950000),
  ('PT0018', 'VC04', 2, 1150000),
  ('PT0019', 'VC04', 1, 1150000),
  ('PT0020', 'VC02', 1, 2950000),
  ('PT0020', 'VC03', 1, 1290000),
  ('PT0021', 'VC03', 2, 1290000),
  ('PT0021', 'VC04', 1, 1150000),
  ('PT0022', 'VC08', 1, 250000),
  ('PT0023', 'VC08', 2, 250000);`,
      zeroInjectSql: `INSERT INTO COSOTIEM VALUES ('CS901', N'VNVC Mới Bình Thạnh', N'Tp.HCM', N'Miền Nam');
INSERT INTO KHACHHANG VALUES ('KH901', N'Lâm Thị Mới', '2020-01-01', N'Nữ', NULL);
INSERT INTO VACCINE VALUES ('VC901', N'Viêm não Nhật Bản', N'Nhật Bản', N'Trẻ em', 3, 30, 500000);`,
    },
    questions: [
      {
        id: 'HC19_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý hệ thống trung tâm tiêm chủng (QLTC)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLTC gồm 6 quan hệ: COSOTIEM, BACSI, KHACHHANG, VACCINE, PHIEUTIEM và CHITIETMUI theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính (lưu ý khóa chính tổ hợp trên CHITIETMUI) và toàn bộ khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE COSOTIEM (
    MaCS char(5) PRIMARY KEY,
    TenCS nvarchar(50),
    TinhThanh nvarchar(50),
    KhuVuc nvarchar(20)
);

CREATE TABLE BACSI (
    MaBS char(5) PRIMARY KEY,
    HoTenBS nvarchar(50),
    MaCS char(5) FOREIGN KEY REFERENCES COSOTIEM(MaCS),
    ChuyenKhoa nvarchar(30)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    NgaySinh smalldatetime,
    GioiTinh nvarchar(10),
    SoDT varchar(15)
);

CREATE TABLE VACCINE (
    MaVC char(5) PRIMARY KEY,
    TenVC nvarchar(50),
    NuocSX nvarchar(30),
    NhomBenh nvarchar(30),
    SoMuiToiDa int,
    KhoangCachNgay int,
    DonGia money
);

CREATE TABLE PHIEUTIEM (
    MaPT char(6) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaCS char(5) FOREIGN KEY REFERENCES COSOTIEM(MaCS),
    MaBS char(5) FOREIGN KEY REFERENCES BACSI(MaBS),
    NgayTiem smalldatetime,
    TongTienTT money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETMUI (
    MaPT char(6) FOREIGN KEY REFERENCES PHIEUTIEM(MaPT),
    MaVC char(5) FOREIGN KEY REFERENCES VACCINE(MaVC),
    MuiThu int,
    ThanhTien money,
    PRIMARY KEY (MaPT, MaVC)
);`,
        hint: 'Tạo các bảng độc lập (COSOTIEM, KHACHHANG, VACCINE) trước, sau đó tạo BACSI -> PHIEUTIEM -> CHITIETMUI với PRIMARY KEY (MaPT, MaVC).',
        trapWarning:
          'Kiểm tra đủ 3 khóa ngoại trên PHIEUTIEM (MaKH, MaCS, MaBS) và khóa chính tổ hợp (MaPT, MaVC) trên CHITIETMUI.',
      },
      {
        id: 'HC19_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK đa bảng',
        targetTables: ['VACCINE', 'CHITIETMUI'],
        strictNull: false,
        title: 'Ràng buộc VACCINE (SoMuiToiDa 1–5, KhoangCachNgay >= 0) và CHITIETMUI (MuiThu >= 1)',
        prompt:
          'Số mũi tối đa (SoMuiToiDa) từ 1 đến 5 mũi; đồng thời khoảng cách tối thiểu giữa hai mũi (KhoangCachNgay) phải lớn hơn hoặc bằng 0 và mũi tiêm (MuiThu) phải lớn hơn hoặc bằng 1.',
        starterSql: '',
        solutionSql: `ALTER TABLE VACCINE
ADD CONSTRAINT CK_VACCINE_PhacDo CHECK (SoMuiToiDa >= 1 AND SoMuiToiDa <= 5 AND KhoangCachNgay >= 0);

ALTER TABLE CHITIETMUI
ADD CONSTRAINT CK_CHITIETMUI_MuiThu CHECK (MuiThu >= 1);`,
        hint: 'Viết 2 lệnh ALTER TABLE trên VACCINE (SoMuiToiDa BETWEEN 1 AND 5 AND KhoangCachNgay >= 0) và trên CHITIETMUI (MuiThu >= 1).',
        trapWarning:
          'Chú ý 3 mốc biên bao gồm dấu bằng: SoMuiToiDa >= 1 AND <= 5, KhoangCachNgay >= 0 (vaccine 1 mũi như Cúm mùa có KhoangCachNgay = 0!), và MuiThu >= 1.',
        checkTests: [
          { name: 'Chấp nhận biên dưới VACCINE: SoMuiToiDa = 1, KhoangCachNgay = 0', sql: "INSERT INTO VACCINE VALUES ('VC911', N'Cúm 1 mũi', N'Pháp', N'Hô hấp', 1, 0, 300000);" },
          { name: 'Chấp nhận biên trên VACCINE: SoMuiToiDa = 5, KhoangCachNgay = 30', sql: "INSERT INTO VACCINE VALUES ('VC912', N'Phác đồ 5 mũi', N'Mỹ', N'Trẻ em', 5, 30, 800000);" },
          { name: 'Chặn VACCINE: SoMuiToiDa = 0 (< 1)', sql: "INSERT INTO VACCINE VALUES ('VC913', N'Lỗi 0 mũi', N'Mỹ', N'Trẻ em', 0, 30, 500000);" },
          { name: 'Chặn VACCINE: SoMuiToiDa = 6 (> 5)', sql: "INSERT INTO VACCINE VALUES ('VC914', N'Lỗi 6 mũi', N'Mỹ', N'Trẻ em', 6, 30, 500000);" },
          { name: 'Chặn VACCINE: KhoangCachNgay = -1 (< 0)', sql: "INSERT INTO VACCINE VALUES ('VC915', N'Lỗi khoảng cách âm', N'Mỹ', N'Trẻ em', 2, -1, 500000);" },
          { name: 'Chấp nhận biên dưới CHITIETMUI: MuiThu = 1', sql: "INSERT INTO CHITIETMUI VALUES ('PT0008', 'VC05', 1, 900000);" },
          { name: 'Chặn CHITIETMUI: MuiThu = 0 (< 1)', sql: "INSERT INTO CHITIETMUI VALUES ('PT0008', 'VC06', 0, 250000);" },
          { name: 'Chặn CHITIETMUI: MuiThu = -1 (< 1)', sql: "INSERT INTO CHITIETMUI VALUES ('PT0009', 'VC05', -1, 900000);" },
          { name: 'Chặn UPDATE VACCINE đặt KhoangCachNgay = -5', sql: "UPDATE VACCINE SET KhoangCachNgay = -5 WHERE MaVC = 'VC01';" },
          { name: 'Chặn UPDATE CHITIETMUI đặt MuiThu = 0', sql: "UPDATE CHITIETMUI SET MuiThu = 0 WHERE MaPT = 'PT0001' AND MaVC = 'VC01';" },
        ],
      },
      {
        id: 'HC19_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['BACSI'],
        strictNull: false,
        title: "Ràng buộc chuyên khoa bác sĩ ('Nhi khoa', 'Nội tổng quát', 'Truyền nhiễm')",
        prompt:
          'Chuyên khoa bác sĩ (ChuyenKhoa) chỉ nhận một trong các giá trị ‘Nhi khoa’, ‘Nội tổng quát’ hoặc ‘Truyền nhiễm’.',
        starterSql: '',
        solutionSql: `ALTER TABLE BACSI
ADD CONSTRAINT CK_BACSI_ChuyenKhoa CHECK (ChuyenKhoa IN (N'Nhi khoa', N'Nội tổng quát', N'Truyền nhiễm'));`,
        hint: "Dùng CHECK (ChuyenKhoa IN (N'Nhi khoa', N'Nội tổng quát', N'Truyền nhiễm')) trên bảng BACSI.",
        trapWarning:
          'Luôn dùng tiền tố N trước chuỗi tiếng Việt Unicode và kiểm tra chính tả từng chữ trong 3 chuyên khoa.',
        checkTests: [
          { name: "Chấp nhận ChuyenKhoa = 'Nhi khoa'", sql: "INSERT INTO BACSI VALUES ('BS921', N'BS. Mới 1', 'CS01', N'Nhi khoa');" },
          { name: "Chấp nhận ChuyenKhoa = 'Nội tổng quát'", sql: "INSERT INTO BACSI VALUES ('BS922', N'BS. Mới 2', 'CS01', N'Nội tổng quát');" },
          { name: "Chấp nhận ChuyenKhoa = 'Truyền nhiễm'", sql: "INSERT INTO BACSI VALUES ('BS923', N'BS. Mới 3', 'CS01', N'Truyền nhiễm');" },
          { name: "Chặn ChuyenKhoa = 'Sản khoa'", sql: "INSERT INTO BACSI VALUES ('BS924', N'BS. Lỗi 1', 'CS01', N'Sản khoa');" },
          { name: "Chặn ChuyenKhoa = 'Da liễu'", sql: "INSERT INTO BACSI VALUES ('BS925', N'BS. Lỗi 2', 'CS01', N'Da liễu');" },
          { name: "Chặn UPDATE ChuyenKhoa = 'Ngoại khoa' trên BS01", sql: "UPDATE BACSI SET ChuyenKhoa = N'Ngoại khoa' WHERE MaBS = 'BS01';" },
        ],
      },
      {
        id: 'HC19_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger INSERT trên CHITIETMUI: Kiểm tra MuiThu <= SoMuiToiDa và khoảng cách ngày so với mũi (k-1)',
        prompt:
          'Số thứ tự mũi tiêm (MuiThu) không được vượt quá SoMuiToiDa của vaccine đó; đồng thời nếu khách hàng tiêm mũi thứ k (k >= 2) của cùng một loại vaccine thì ngày tiêm phải cách ngày tiêm mũi thứ (k - 1) trước đó của khách hàng ít nhất bằng KhoangCachNgay ngày. Hãy viết trigger cho thao tác thêm mới một chi tiết mũi tiêm.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETMUI_CheckPhacDo
ON CHITIETMUI
FOR INSERT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN VACCINE vc ON i.MaVC = vc.MaVC
        WHERE i.MuiThu > vc.SoMuiToiDa
    )
    BEGIN
        RAISERROR(N'Số thứ tự mũi tiêm vượt quá số mũi tối đa của phác đồ vaccine!', 16, 1);
        ROLLBACK TRANSACTION;
        RETURN;
    END

    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN VACCINE vc ON i.MaVC = vc.MaVC
        JOIN PHIEUTIEM pt ON i.MaPT = pt.MaPT
        WHERE i.MuiThu >= 2
          AND NOT EXISTS (
              SELECT 1
              FROM CHITIETMUI ct_prev
              JOIN PHIEUTIEM pt_prev ON ct_prev.MaPT = pt_prev.MaPT
              WHERE pt_prev.MaKH = pt.MaKH
                AND ct_prev.MaVC = i.MaVC
                AND ct_prev.MuiThu = i.MuiThu - 1
                AND DATEDIFF(DAY, pt_prev.NgayTiem, pt.NgayTiem) >= vc.KhoangCachNgay
          )
    )
    BEGIN
        RAISERROR(N'Khách hàng chưa tiêm mũi liền trước hoặc chưa đủ số ngày khoảng cách tối thiểu!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: 'Kiểm tra 2 điều kiện trong Trigger FOR INSERT trên CHITIETMUI: (1) i.MuiThu > vc.SoMuiToiDa -> ROLLBACK; (2) Với các dòng i.MuiThu >= 2, dùng NOT EXISTS tìm mũi (i.MuiThu - 1) của cùng (MaKH, MaVC) thỏa DATEDIFF(DAY, pt_prev.NgayTiem, pt.NgayTiem) >= vc.KhoangCachNgay -> nếu không tồn tại thì ROLLBACK.',
        trapWarning:
          'Nếu chỉ JOIN sang mũi (k-1) rồi kiểm tra DATEDIFF < KhoangCachNgay, trường hợp khách hàng NHẢY CÓC tiêm thẳng mũi 2 mà chưa từng tiêm mũi 1 sẽ bị lọt! Dùng NOT EXISTS sẽ chặn chuẩn xác cả nhảy cóc, tiêm quá sớm lẫn tiêm ngược ngày!',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: KH04 tiêm mũi 1 vaccine VC05 (SoMuiToiDa = 2) -> ACCEPTED',
            category: 'Mũi 1 hợp lệ',
            actions: [
              "INSERT INTO PHIEUTIEM VALUES ('PT9001', 'KH04', 'CS03', 'BS04', '2025-07-01', 900000, N'Đã thanh toán');",
              "INSERT INTO CHITIETMUI VALUES ('PT9001', 'VC05', 1, 900000);",
            ],
          },
          {
            name: 'Đúng mốc biên khoảng cách ngày: KH01 tiêm VC01 mũi 2 ngày 2025-03-20 (KhoangCachNgay = 30), tiêm mũi 3 đúng ngày 2025-04-19 (+30 ngày) -> ACCEPTED',
            category: 'Biên đúng KhoangCachNgay',
            actions: [
              "INSERT INTO PHIEUTIEM VALUES ('PT9002', 'KH01', 'CS01', 'BS01', '2025-04-19', 1015000, N'Đã thanh toán');",
              "INSERT INTO CHITIETMUI VALUES ('PT9002', 'VC01', 3, 1015000);",
            ],
          },
          {
            name: 'Vi phạm biên -1 ngày: KH01 tiêm VC01 mũi 3 ngày 2025-04-18 (chỉ cách 29 < 30 ngày) -> ROLLBACK',
            category: 'Biên thiếu 1 ngày',
            actions: [
              "INSERT INTO PHIEUTIEM VALUES ('PT9003', 'KH01', 'CS01', 'BS01', '2025-04-18', 1015000, N'Đã thanh toán');",
              "INSERT INTO CHITIETMUI VALUES ('PT9003', 'VC01', 3, 1015000);",
            ],
          },
          {
            name: 'Vi phạm vượt SoMuiToiDa: KH02 đã đủ 3 mũi VC02 (SoMuiToiDa = 3), tiêm mũi 4 sau 90 ngày -> ROLLBACK',
            category: 'Vượt SoMuiToiDa',
            actions: [
              "INSERT INTO PHIEUTIEM VALUES ('PT9004', 'KH02', 'CS01', 'BS02', '2025-09-01', 2950000, N'Đã thanh toán');",
              "INSERT INTO CHITIETMUI VALUES ('PT9004', 'VC02', 4, 2950000);",
            ],
          },
          {
            name: 'Vi phạm nhảy cóc mũi: KH04 chưa từng tiêm VC02 mũi 1 nhưng chèn thẳng MuiThu = 2 -> ROLLBACK',
            category: 'Nhảy cóc mũi 1',
            actions: [
              "INSERT INTO PHIEUTIEM VALUES ('PT9005', 'KH04', 'CS03', 'BS04', '2025-08-01', 2950000, N'Đã thanh toán');",
              "INSERT INTO CHITIETMUI VALUES ('PT9005', 'VC02', 2, 2950000);",
            ],
          },
          {
            name: 'Vi phạm ngày tiêm mũi 2 trước mũi 1: KH03 tiêm VC03 mũi 1 ngày 2025-02-01, chèn mũi 2 ngày 2025-01-15 (âm ngày) -> ROLLBACK',
            category: 'Ngược ngày tiêm',
            actions: [
              "INSERT INTO PHIEUTIEM VALUES ('PT9006', 'KH03', 'CS01', 'BS02', '2025-01-15', 1290000, N'Đã thanh toán');",
              "INSERT INTO CHITIETMUI VALUES ('PT9006', 'VC03', 2, 1290000);",
            ],
          },
          {
            name: 'Batch đa dòng hợp lệ: KH01 tiêm VC01 mũi 3 (+35 ngày) và KH03 tiêm VC03 mũi 2 (+40 ngày) cùng lúc -> ACCEPTED',
            category: 'Đa dòng hợp lệ',
            actions: [
              "INSERT INTO PHIEUTIEM VALUES ('PT9007', 'KH01', 'CS01', 'BS01', '2025-04-24', 1015000, N'Đã thanh toán');",
              "INSERT INTO PHIEUTIEM VALUES ('PT9008', 'KH03', 'CS01', 'BS02', '2025-03-13', 1290000, N'Đã thanh toán');",
              "INSERT INTO CHITIETMUI VALUES ('PT9007', 'VC01', 3, 1015000), ('PT9008', 'VC03', 2, 1290000);",
            ],
          },
          {
            name: 'Batch đa dòng hỗn hợp: dòng 1 hợp lệ (KH01 VC01 mũi 3), dòng 2 quá sớm (KH03 VC02 mũi 3 cách 50 < 60 ngày) -> ROLLBACK toàn batch',
            category: 'Đa dòng vi phạm',
            actions: [
              "INSERT INTO PHIEUTIEM VALUES ('PT9009', 'KH01', 'CS01', 'BS01', '2025-04-25', 1015000, N'Đã thanh toán');",
              "INSERT INTO PHIEUTIEM VALUES ('PT9010', 'KH03', 'CS02', 'BS03', '2025-05-30', 2950000, N'Đã thanh toán');",
              "INSERT INTO CHITIETMUI VALUES ('PT9009', 'VC01', 3, 1015000), ('PT9010', 'VC02', 3, 2950000);",
            ],
          },
        ],
      },
      {
        id: 'HC19_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Khách hàng dưới 12 tuổi (tính đến 2025) tiêm vaccine 'Trẻ em' của 'Bỉ' năm 2025 do BS 'Nhi khoa' khám",
        prompt:
          'Liệt kê các khách hàng (mã, họ tên, ngày sinh) dưới 12 tuổi (tính theo năm đến năm 2025) đã tiêm vaccine nhóm bệnh ‘Trẻ em’ sản xuất tại ‘Bỉ’ trong năm 2025 do bác sĩ chuyên khoa ‘Nhi khoa’ khám sàng lọc.',
        starterSql: '',
        solutionSql: `SELECT DISTINCT kh.MaKH, kh.HoTen, kh.NgaySinh
FROM KHACHHANG kh
JOIN PHIEUTIEM pt ON kh.MaKH = pt.MaKH
JOIN BACSI bs ON pt.MaBS = bs.MaBS
JOIN CHITIETMUI ct ON pt.MaPT = ct.MaPT
JOIN VACCINE vc ON ct.MaVC = vc.MaVC
WHERE 2025 - YEAR(kh.NgaySinh) < 12
  AND vc.NhomBenh = N'Trẻ em'
  AND vc.NuocSX = N'Bỉ'
  AND YEAR(pt.NgayTiem) = 2025
  AND bs.ChuyenKhoa = N'Nhi khoa';`,
        hint: "Kết 5 bảng KHACHHANG - PHIEUTIEM - BACSI - CHITIETMUI - VACCINE, kiểm tra tuổi tính theo năm 2025 - YEAR(kh.NgaySinh) < 12 và dùng DISTINCT vì một trẻ có thể tiêm nhiều mũi 6in1 trong năm 2025.",
        trapWarning:
          '1) "Dưới 12 tuổi" là < 12 (khách sinh năm 2013 có 2025 - 2013 = 12 tuổi phải bị loại!). 2) Nhớ DISTINCT để trẻ tiêm cả mũi 1 và mũi 2 trong năm 2025 không bị lặp dòng!',
      },
      {
        id: 'HC19_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP',
        ordered: false,
        title: "Khách hàng năm 2025 tiêm đủ mũi 1 và mũi 2 vaccine 'HPV' nhưng chưa từng tiêm nhóm bệnh 'Hô hấp'",
        prompt:
          'Tìm các khách hàng (mã, họ tên) trong năm 2025 đã tiêm đủ cả mũi 1 và mũi 2 của vaccine tên ‘HPV’ nhưng chưa từng tiêm bất kỳ vaccine nào thuộc nhóm bệnh ‘Hô hấp’.',
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN PHIEUTIEM pt ON kh.MaKH = pt.MaKH
JOIN CHITIETMUI ct ON pt.MaPT = ct.MaPT
JOIN VACCINE vc ON ct.MaVC = vc.MaVC
WHERE YEAR(pt.NgayTiem) = 2025
  AND vc.TenVC = N'HPV'
  AND ct.MuiThu = 1
INTERSECT
SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN PHIEUTIEM pt ON kh.MaKH = pt.MaKH
JOIN CHITIETMUI ct ON pt.MaPT = ct.MaPT
JOIN VACCINE vc ON ct.MaVC = vc.MaVC
WHERE YEAR(pt.NgayTiem) = 2025
  AND vc.TenVC = N'HPV'
  AND ct.MuiThu = 2
EXCEPT
SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN PHIEUTIEM pt ON kh.MaKH = pt.MaKH
JOIN CHITIETMUI ct ON pt.MaPT = ct.MaPT
JOIN VACCINE vc ON ct.MaVC = vc.MaVC
WHERE vc.NhomBenh = N'Hô hấp';`,
        hint: "Dùng (Nhánh HPV mũi 1 năm 2025 INTERSECT Nhánh HPV mũi 2 năm 2025) EXCEPT Nhánh đã từng tiêm nhóm bệnh 'Hô hấp' (mọi năm).",
        trapWarning:
          'Cẩn thận 2 bẫy ẩn: 1) Khách tiêm HPV mũi 1 năm 2024 và mũi 2 năm 2025 không thỏa "trong năm 2025 đã tiêm đủ cả mũi 1 và mũi 2". 2) Khách tiêm vaccine Hô hấp từ năm 2024 vẫn phải bị loại bởi "chưa từng tiêm"!',
      },
      {
        id: 'HC19_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Cơ sở tiêm chủng tại 'Tp.HCM' đã tiêm (đã thanh toán) TẤT CẢ vaccine 'Mỹ' > 1,000,000 VNĐ năm 2025",
        prompt:
          'Tìm các cơ sở tiêm chủng (mã, tên cơ sở) tại ‘Tp.HCM’ đã thực hiện tiêm (phiếu đã thanh toán) tất cả các loại vaccine sản xuất tại ‘Mỹ’ có đơn giá trên 1,000,000 VNĐ trong năm 2025.',
        starterSql: '',
        solutionSql: `SELECT cs.MaCS, cs.TenCS
FROM COSOTIEM cs
WHERE cs.TinhThanh = N'Tp.HCM'
  AND EXISTS (
      SELECT 1
      FROM VACCINE vc0
      WHERE vc0.NuocSX = N'Mỹ'
        AND vc0.DonGia > 1000000
  )
  AND NOT EXISTS (
      SELECT 1
      FROM VACCINE vc
      WHERE vc.NuocSX = N'Mỹ'
        AND vc.DonGia > 1000000
        AND NOT EXISTS (
            SELECT 1
            FROM PHIEUTIEM pt
            JOIN CHITIETMUI ct ON pt.MaPT = ct.MaPT
            WHERE pt.MaCS = cs.MaCS
              AND pt.TinhTrangTT = N'Đã thanh toán'
              AND YEAR(pt.NgayTiem) = 2025
              AND ct.MaVC = vc.MaVC
        )
  );`,
        hint: "Dùng phép chia 2 tầng NOT EXISTS: Tập bị chia là COSOTIEM (TinhThanh = N'Tp.HCM'), tập chia là VACCINE (NuocSX = N'Mỹ' AND DonGia > 1000000), quan hệ nối là PHIEUTIEM JOIN CHITIETMUI (TinhTrangTT = N'Đã thanh toán' AND YEAR(NgayTiem) = 2025).",
        trapWarning:
          '"Trên 1,000,000 VNĐ" là DonGia > 1000000 (vaccine Mỹ có giá đúng 1,000,000 KHÔNG nằm trong tập chia)! Đồng thời phải loại các phiếu Chưa thanh toán hoặc năm 2024.',
      },
      {
        id: 'HC19_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY (Anti Fan-trap)',
        ordered: false,
        title: 'Với mỗi NuocSX, thống kê số loại vaccine và tổng số mũi tiêm đã thanh toán năm 2025 (tránh nhân bản dòng)',
        prompt:
          'Với mỗi quốc gia sản xuất vaccine (NuocSX), hãy cho biết số loại vaccine đang cung cấp và tổng số mũi tiêm đã thanh toán trong năm 2025 (tránh nhân bản dòng). Thông tin hiển thị: Quốc gia sản xuất, số loại vaccine, tổng số mũi đã tiêm.',
        starterSql: '',
        solutionSql: `SELECT vc.NuocSX,
       COUNT(DISTINCT vc.MaVC) AS SoLoaiVaccine,
       COUNT(t.MaPT) AS TongSoMuiDaTiem
FROM VACCINE vc
LEFT JOIN (
    SELECT ct.MaVC, pt.MaPT
    FROM CHITIETMUI ct
    JOIN PHIEUTIEM pt ON ct.MaPT = pt.MaPT
    WHERE pt.TinhTrangTT = N'Đã thanh toán'
      AND YEAR(pt.NgayTiem) = 2025
) t ON vc.MaVC = t.MaVC
GROUP BY vc.NuocSX;`,
        hint: "Dùng LEFT JOIN từ VACCINE sang bảng con đã lọc (CHITIETMUI JOIN PHIEUTIEM với TinhTrangTT = N'Đã thanh toán' AND YEAR(NgayTiem) = 2025). Đếm số loại vaccine bằng COUNT(DISTINCT vc.MaVC) và tổng số mũi tiêm bằng COUNT(t.MaPT) (không DISTINCT vì 1 phiếu có thể tiêm 2 mũi cùng nước SX!).",
        trapWarning:
          '2 bẫy ngược nhau rất dễ chết: 1) Đếm COUNT(vc.MaVC) thiếu DISTINCT sẽ bị nhân bản theo số mũi tiêm! 2) Đếm COUNT(DISTINCT t.MaPT) sẽ đếm thiếu khi 1 phiếu tiêm có 2 loại vaccine của cùng 1 nước sản xuất (ví dụ HPV + Phế cầu đều của Mỹ trong cùng 1 phiếu)!',
      },
      {
        id: 'HC19_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA (Anti Fan-trap)',
        ordered: false,
        title: 'Trong các khách hàng có nhiều mũi tiêm đã thanh toán nhất 2025, tìm người có SUM(TongTienTT) cao nhất',
        prompt:
          'Trong các khách hàng có số lượng mũi tiêm đã thanh toán trong năm 2025 nhiều nhất, tìm khách hàng (mã, họ tên) có tổng số tiền đã thanh toán (TongTienTT) cao nhất.',
        starterSql: '',
        solutionSql: `SELECT TOP 1 WITH TIES kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN PHIEUTIEM pt ON kh.MaKH = pt.MaKH
WHERE pt.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(pt.NgayTiem) = 2025
  AND kh.MaKH IN (
      SELECT TOP 1 WITH TIES pt2.MaKH
      FROM PHIEUTIEM pt2
      JOIN CHITIETMUI ct2 ON pt2.MaPT = ct2.MaPT
      WHERE pt2.TinhTrangTT = N'Đã thanh toán'
        AND YEAR(pt2.NgayTiem) = 2025
      GROUP BY pt2.MaKH
      ORDER BY COUNT(ct2.MaVC) DESC
  )
GROUP BY kh.MaKH, kh.HoTen
ORDER BY SUM(pt.TongTienTT) DESC;`,
        hint: 'Tách rõ 2 tầng để tránh Fan-trap: Tầng trong nối PHIEUTIEM - CHITIETMUI tìm TOP 1 WITH TIES MaKH có số mũi tiêm (COUNT(ct2.MaVC)) nhiều nhất năm 2025; tầng ngoài CHỈ nối KHACHHANG - PHIEUTIEM (không nối CHITIETMUI!) để tính chính xác SUM(pt.TongTienTT).',
        trapWarning:
          'Bẫy Fan-trap cực mạnh: Nếu ở tầng ngoài bạn nối thêm CHITIETMUI rồi lấy SUM(pt.TongTienTT), khách hàng có 1 phiếu gồm 2 mũi tiêm sẽ bị nhân đôi TongTienTT và cướp mất ngôi đầu bảng! Đồng thời nhớ dùng WITH TIES ở cả 2 tầng!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC20 — QLTS (Quản lý mạng lưới trạm sạc xe điện)
  // =========================================================================
  {
    id: 'HC20',
    code: 'ĐỀ HC20',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý mạng lưới trạm sạc xe điện',
    dbName: 'QLTS',
    highlights: [
      'CHECK đa bảng PHIENSAC (ThoiGianBD < ThoiGianKT, SoKWh > 0) & XEDIEN (Pin 20–150 kWh)',
      'Trigger INSERT/UPDATE kiểm tra SoKWh <= DungLuongPin & chống trùng lịch [ThoiGianBD, ThoiGianKT] trên cùng trụ',
      'Phép chia xe VF9 tại các trạm Cao tốc có trụ >= 150 kW & chống Fan-trap Q3.4',
      'Top-1 trạm doanh thu cao nhất mỗi ThanhPho đồng thời có AVG(SoKWh) > TB toàn hệ thống 2025',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC20_QLTS.pdf',
    schema: {
      id: 'QLTS',
      name: 'Quản lý mạng lưới trạm sạc xe điện (QLTS)',
      description:
        'Lưu trữ thông tin trạm sạc xe điện, các trụ sạc theo công suất (kW), danh mục xe điện và dung lượng pin, các loại phụ phí, phiên sạc điện theo khung giờ và chi tiết phụ phí phát sinh.',
      leafTables: ['CT_PHUPHI', 'PHIENSAC'],
      derivedColumns: ['TienDien', 'TongPhuPhi', 'TongTienTT', 'ThanhTien'],
      tables: [
        {
          name: 'TRAMSAC',
          description: 'Lưu trữ thông tin Trạm sạc xe điện',
          columns: [
            { name: 'MaTram', type: 'char(5)', pk: true, desc: 'Mã trạm sạc' },
            { name: 'TenTram', type: 'nvarchar(50)', desc: 'Tên trạm sạc' },
            { name: 'ThanhPho', type: 'nvarchar(50)', desc: 'Tỉnh/Thành phố' },
            { name: 'LoaiTram', type: 'nvarchar(30)', desc: 'Loại trạm (Công cộng, Trung tâm thương mại, Cao tốc)' },
          ],
        },
        {
          name: 'TRUSAC',
          description: 'Lưu trữ thông tin Trụ sạc điện tại trạm',
          columns: [
            { name: 'MaTru', type: 'char(5)', pk: true, desc: 'Mã trụ sạc' },
            { name: 'MaTram', type: 'char(5)', fk: 'TRAMSAC(MaTram)', desc: 'Mã trạm sạc chứa trụ' },
            { name: 'LoaiCong', type: 'varchar(15)', desc: 'Loại cổng (AC 11kW, DC 60kW, DC 150kW, DC 250kW)' },
            { name: 'CongSuatKW', type: 'float', desc: 'Công suất định mức tối đa (kW)' },
            { name: 'TrangThaiTru', type: 'nvarchar(20)', desc: 'Trạng thái (Sẵn sàng, Đang sạc, Bảo trì)' },
          ],
        },
        {
          name: 'XEDIEN',
          description: 'Lưu trữ thông tin Xe điện và chủ sở hữu',
          columns: [
            { name: 'MaXe', type: 'char(5)', pk: true, desc: 'Mã xe điện' },
            { name: 'BienSo', type: 'varchar(15)', desc: 'Biển số xe' },
            { name: 'ChuXe', type: 'nvarchar(50)', desc: 'Họ tên chủ xe' },
            { name: 'DongXe', type: 'nvarchar(30)', desc: 'Dòng xe (VF5, VF8, VF9, Ioniq5,...)' },
            { name: 'DungLuongPin', type: 'float', desc: 'Dung lượng pin tối đa (kWh)' },
            { name: 'GoiCuoc', type: 'nvarchar(20)', desc: 'Gói cước thành viên (Trả theo lượt, Tiết kiệm, Không giới hạn)' },
          ],
        },
        {
          name: 'PHUPHI',
          description: 'Lưu trữ thông tin Các loại phụ phí phát sinh tại trạm',
          columns: [
            { name: 'MaPP', type: 'char(5)', pk: true, desc: 'Mã phụ phí' },
            { name: 'TenPP', type: 'nvarchar(50)', desc: 'Tên phụ phí (Phí chiếm trụ quá giờ, Phí giờ cao điểm,...)' },
            { name: 'NhomPP', type: 'nvarchar(20)', desc: 'Nhóm phụ phí (Quá giờ, Khung giờ, Tiện ích)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá phụ phí (VNĐ)' },
          ],
        },
        {
          name: 'PHIENSAC',
          description: 'Lưu trữ thông tin Phiên sạc điện của xe tại trụ',
          columns: [
            { name: 'MaPhien', type: 'char(6)', pk: true, desc: 'Mã phiên sạc' },
            { name: 'MaXe', type: 'char(5)', fk: 'XEDIEN(MaXe)', desc: 'Mã xe điện thực hiện sạc' },
            { name: 'MaTru', type: 'char(5)', fk: 'TRUSAC(MaTru)', desc: 'Mã trụ sạc sử dụng' },
            { name: 'ThoiGianBD', type: 'smalldatetime', desc: 'Thời điểm bắt đầu sạc' },
            { name: 'ThoiGianKT', type: 'smalldatetime', desc: 'Thời điểm kết thúc sạc' },
            { name: 'SoKWh', type: 'float', desc: 'Lượng điện năng đã nạp (kWh)' },
            { name: 'TienDien', type: 'money', desc: 'Tiền điện nạp (VNĐ)' },
            { name: 'TongPhuPhi', type: 'money', desc: 'Tổng tiền phụ phí phát sinh (VNĐ)' },
            { name: 'TongTienTT', type: 'money', desc: 'Tổng thanh toán = Tiền điện + Tổng phụ phí' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)' },
          ],
        },
        {
          name: 'CT_PHUPHI',
          description: 'Lưu trữ thông tin chi tiết phụ phí của phiên sạc',
          columns: [
            { name: 'MaPhien', type: 'char(6)', pk: true, fk: 'PHIENSAC(MaPhien)', desc: 'Mã phiên sạc' },
            { name: 'MaPP', type: 'char(5)', pk: true, fk: 'PHUPHI(MaPP)', desc: 'Mã phụ phí phát sinh' },
            { name: 'SoLuong', type: 'float', desc: 'Số đơn vị phát sinh (phút/lượt)' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền phụ phí' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE TRAMSAC (
    MaTram char(5) PRIMARY KEY,
    TenTram nvarchar(50),
    ThanhPho nvarchar(50),
    LoaiTram nvarchar(30)
);

CREATE TABLE TRUSAC (
    MaTru char(5) PRIMARY KEY,
    MaTram char(5),
    LoaiCong varchar(15),
    CongSuatKW float,
    TrangThaiTru nvarchar(20),
    FOREIGN KEY (MaTram) REFERENCES TRAMSAC(MaTram)
);

CREATE TABLE XEDIEN (
    MaXe char(5) PRIMARY KEY,
    BienSo varchar(15),
    ChuXe nvarchar(50),
    DongXe nvarchar(30),
    DungLuongPin float,
    GoiCuoc nvarchar(20)
);

CREATE TABLE PHUPHI (
    MaPP char(5) PRIMARY KEY,
    TenPP nvarchar(50),
    NhomPP nvarchar(20),
    DonGia money
);

CREATE TABLE PHIENSAC (
    MaPhien char(6) PRIMARY KEY,
    MaXe char(5),
    MaTru char(5),
    ThoiGianBD smalldatetime,
    ThoiGianKT smalldatetime,
    SoKWh float,
    TienDien money,
    TongPhuPhi money,
    TongTienTT money,
    TinhTrangTT nvarchar(20),
    FOREIGN KEY (MaXe) REFERENCES XEDIEN(MaXe),
    FOREIGN KEY (MaTru) REFERENCES TRUSAC(MaTru)
);

CREATE TABLE CT_PHUPHI (
    MaPhien char(6),
    MaPP char(5),
    SoLuong float,
    ThanhTien money,
    PRIMARY KEY (MaPhien, MaPP),
    FOREIGN KEY (MaPhien) REFERENCES PHIENSAC(MaPhien),
    FOREIGN KEY (MaPP) REFERENCES PHUPHI(MaPP)
);`,
      sampleSeedSql: `INSERT INTO TRAMSAC VALUES
  ('TR01', N'Trạm Cao tốc Long Thành', N'Tp.HCM', N'Cao tốc'),
  ('TR02', N'Trạm Cao tốc Trung Lương', N'Tp.HCM', N'Cao tốc'),
  ('TR03', N'Trạm Vincom Đồng Khởi', N'Tp.HCM', N'Trung tâm thương mại'),
  ('TR04', N'Trạm Cao tốc Pháp Vân', N'Hà Nội', N'Cao tốc'),
  ('TR05', N'Trạm Công cộng Hải Châu', N'Đà Nẵng', N'Công cộng');

INSERT INTO TRUSAC VALUES
  ('TS01', 'TR01', 'DC 150kW', 150, N'Sẵn sàng'),
  ('TS02', 'TR01', 'DC 250kW', 250, N'Sẵn sàng'),
  ('TS03', 'TR02', 'DC 150kW', 150, N'Sẵn sàng'),
  ('TS04', 'TR03', 'DC 60kW', 60, N'Sẵn sàng'),
  ('TS05', 'TR04', 'DC 60kW', 60, N'Sẵn sàng'),
  ('TS06', 'TR05', 'AC 11kW', 11, N'Sẵn sàng'),
  ('TS07', 'TR03', 'AC 11kW', 11, N'Sẵn sàng');

INSERT INTO XEDIEN VALUES
  ('XE01', '51K-111.11', N'Nguyễn Minh Trí', N'VF9', 120, N'Không giới hạn'),
  ('XE02', '51K-222.22', N'Trần Thanh Thảo', N'VF9', 100, N'Tiết kiệm'),
  ('XE03', '30K-333.33', N'Lê Quốc Dũng', N'VF8', 80, N'Trả theo lượt'),
  ('XE04', '43K-444.44', N'Phạm Gia Hân', N'VF5', 40, N'Trả theo lượt');

INSERT INTO PHUPHI VALUES
  ('PP01', N'Phí chiếm trụ quá giờ', N'Quá giờ', 1000),
  ('PP02', N'Phí khung giờ cao điểm', N'Khung giờ', 50000),
  ('PP03', N'Phí rửa xe nhanh', N'Tiện ích', 40000);

INSERT INTO PHIENSAC VALUES
  ('PS0001', 'XE01', 'TS01', '2025-03-10 08:00:00', '2025-03-10 09:00:00', 100, 380000, 50000, 430000, N'Đã thanh toán'),
  ('PS0002', 'XE01', 'TS03', '2025-03-15 10:00:00', '2025-03-15 11:00:00', 90, 342000, 0, 342000, N'Đã thanh toán'),
  ('PS0003', 'XE01', 'TS04', '2025-04-02 14:00:00', '2025-04-02 15:30:00', 70, 266000, 0, 266000, N'Đã thanh toán'),
  ('PS0004', 'XE02', 'TS02', '2025-03-10 08:30:00', '2025-03-10 09:30:00', 85, 323000, 30000, 353000, N'Đã thanh toán'),
  ('PS0005', 'XE02', 'TS04', '2025-05-01 16:00:00', '2025-05-01 17:00:00', 50, 190000, 0, 190000, N'Đã thanh toán'),
  ('PS0006', 'XE03', 'TS05', '2025-06-10 09:00:00', '2025-06-10 10:30:00', 70, 266000, 50000, 316000, N'Đã thanh toán'),
  ('PS0007', 'XE04', 'TS06', '2025-07-05 18:00:00', '2025-07-05 20:00:00', 20, 76000, 40000, 116000, N'Đã thanh toán'),
  ('PS0008', 'XE04', 'TS06', '2025-07-06 18:00:00', '2025-07-06 20:00:00', 20, 76000, 0, 76000, N'Đã thanh toán'),
  ('PS0009', 'XE03', 'TS01', '2025-08-01 10:00:00', '2025-08-01 11:00:00', 60, 228000, 0, 228000, N'Chưa thanh toán');

INSERT INTO CT_PHUPHI VALUES
  ('PS0001', 'PP02', 1, 50000),
  ('PS0004', 'PP01', 30, 30000),
  ('PS0006', 'PP02', 1, 50000),
  ('PS0007', 'PP03', 1, 40000);`,
      hiddenSeedSql: `INSERT INTO TRAMSAC VALUES
  ('TR01', N'Trạm Cao tốc Long Thành', N'Tp.HCM', N'Cao tốc'),
  ('TR02', N'Trạm Cao tốc Trung Lương', N'Tp.HCM', N'Cao tốc'),
  ('TR03', N'Trạm Vincom Thảo Điền', N'Tp.HCM', N'Trung tâm thương mại'),
  ('TR04', N'Trạm Cao tốc Hà Nội - Hải Phòng', N'Hà Nội', N'Cao tốc'),
  ('TR05', N'Trạm Cao tốc Nội Bài', N'Hà Nội', N'Cao tốc'),
  ('TR06', N'Trạm Công cộng Sơn Trà', N'Đà Nẵng', N'Công cộng'),
  ('TR07', N'Trạm Công cộng Ninh Kiều', N'Cần Thơ', N'Công cộng');

INSERT INTO TRUSAC VALUES
  ('TS01', 'TR01', 'DC 150kW', 150, N'Sẵn sàng'),
  ('TS02', 'TR01', 'DC 250kW', 250, N'Sẵn sàng'),
  ('TS03', 'TR01', 'DC 60kW', 60, N'Sẵn sàng'),
  ('TS04', 'TR02', 'DC 150kW', 150, N'Sẵn sàng'),
  ('TS05', 'TR03', 'DC 60kW', 60, N'Sẵn sàng'),
  ('TS06', 'TR04', 'DC 250kW', 250, N'Sẵn sàng'),
  ('TS07', 'TR05', 'DC 60kW', 60, N'Sẵn sàng'),
  ('TS08', 'TR06', 'AC 11kW', 11, N'Sẵn sàng'),
  ('TS09', 'TR07', 'DC 150kW', 150, N'Sẵn sàng');

INSERT INTO XEDIEN VALUES
  ('XE01', '51K-111.11', N'Nguyễn Minh Trí', N'VF9', 120, N'Không giới hạn'),
  ('XE02', '51K-222.22', N'Trần Thanh Thảo', N'VF9', 100, N'Tiết kiệm'),
  ('XE03', '51K-333.33', N'Võ Hoàng Hải', N'VF9', 100, N'Tiết kiệm'),
  ('XE04', '30K-444.44', N'Lê Quốc Dũng', N'VF8', 80, N'Trả theo lượt'),
  ('XE05', '43K-555.55', N'Phạm Gia Hân', N'VF5', 40, N'Trả theo lượt'),
  ('XE06', '30K-666.66', N'Đặng Quang Minh', N'Ioniq5', 75, N'Không giới hạn');

INSERT INTO PHUPHI VALUES
  ('PP01', N'Phí chiếm trụ quá giờ', N'Quá giờ', 1000),
  ('PP02', N'Phí khung giờ cao điểm', N'Khung giờ', 50000),
  ('PP03', N'Phí rửa xe nhanh', N'Tiện ích', 40000);

INSERT INTO PHIENSAC VALUES
  -- XE01 (VF9, 120kWh): Q3.1 hit (>96, PP>0), Q3.2 winner (Cao toc + TTTM 2025, khong Qua gio), Q3.3 winner (TR01, TR02, TR04)!
  ('PS0001', 'XE01', 'TS01', '2025-02-10 08:00:00', '2025-02-10 09:00:00', 100, 400000, 50000, 450000, N'Đã thanh toán'),
  ('PS0002', 'XE01', 'TS04', '2025-03-10 10:00:00', '2025-03-10 11:00:00', 100, 400000, 50000, 450000, N'Đã thanh toán'),
  ('PS0003', 'XE01', 'TS06', '2025-04-10 12:00:00', '2025-04-10 13:00:00', 95, 380000, 0, 380000, N'Đã thanh toán'),
  ('PS0004', 'XE01', 'TS05', '2025-05-05 15:00:00', '2025-05-05 16:30:00', 60, 240000, 0, 240000, N'Đã thanh toán'),
  -- XE02 (VF9, 100kWh): Bay bien 80% Q3.1 (SoKWh = 80 = dung 80% -> loai!), bay Q3.2 (co Qua gio 2025), bay Q3.3 (TR01 hai lan, TR02 1 lan, TR04 Chua thanh toan!)
  ('PS0005', 'XE02', 'TS02', '2025-02-20 08:00:00', '2025-02-20 09:00:00', 80, 320000, 30000, 350000, N'Đã thanh toán'),
  ('PS0006', 'XE02', 'TS01', '2025-03-20 09:00:00', '2025-03-20 10:00:00', 25, 100000, 0, 100000, N'Đã thanh toán'),
  ('PS0007', 'XE02', 'TS04', '2025-04-15 10:00:00', '2025-04-15 11:00:00', 85, 340000, 0, 340000, N'Đã thanh toán'),
  ('PS0008', 'XE02', 'TS05', '2025-05-12 14:00:00', '2025-05-12 15:00:00', 50, 200000, 0, 200000, N'Đã thanh toán'),
  ('PS0009', 'XE02', 'TS06', '2025-06-01 08:00:00', '2025-06-01 09:00:00', 90, 360000, 50000, 410000, N'Chưa thanh toán'),
  -- XE03 (VF9, 100kWh): Bay Q3.2 (co Qua gio nam 2024!), bay Q3.3 (TR04 chi sac nam 2024!)
  ('PS0010', 'XE03', 'TS06', '2024-11-15 09:00:00', '2024-11-15 10:00:00', 90, 360000, 20000, 380000, N'Đã thanh toán'),
  ('PS0011', 'XE03', 'TS02', '2025-04-02 10:00:00', '2025-04-02 11:00:00', 85, 340000, 0, 340000, N'Đã thanh toán'),
  ('PS0012', 'XE03', 'TS04', '2025-05-02 10:00:00', '2025-05-02 11:00:00', 85, 340000, 0, 340000, N'Đã thanh toán'),
  ('PS0013', 'XE03', 'TS05', '2025-06-02 14:00:00', '2025-06-02 15:00:00', 40, 160000, 0, 160000, N'Đã thanh toán'),
  -- XE04 (VF8, 80kWh): Bay Q3.3 (sac du TR01, TR02, TR04 nam 2025 nhung DongXe='VF8'!), bay Q3.2 (Cao toc 2024, TTTM 2025? Khong, sac Cao toc 2025 nhung khong TTTM 2025 -> loai)
  ('PS0014', 'XE04', 'TS03', '2025-06-10 08:00:00', '2025-06-10 09:30:00', 70, 280000, 0, 280000, N'Đã thanh toán'),
  ('PS0015', 'XE04', 'TS04', '2025-06-15 08:00:00', '2025-06-15 09:30:00', 70, 280000, 110000, 390000, N'Đã thanh toán'),
  ('PS0016', 'XE04', 'TS06', '2025-06-20 08:00:00', '2025-06-20 09:30:00', 70, 280000, 0, 280000, N'Đã thanh toán'),
  -- XE06 (Ioniq5, 75kWh -> 80% = 60kWh): Q3.1 hit (61 kWh > 60 & PP>0) tai TR04 (Ha Noi)!
  ('PS0017', 'XE06', 'TS06', '2025-07-01 09:00:00', '2025-07-01 10:00:00', 61, 244000, 50000, 294000, N'Đã thanh toán'),
  -- TR05 (Ha Noi, chi 60kW -> khong thuoc tap chia Q3.3): doanh thu 2024 & Chua TT cao, nhung 2025 da TT thap (300k < TR04 954k!)
  ('PS0018', 'XE06', 'TS07', '2024-12-20 10:00:00', '2024-12-20 11:30:00', 70, 800000, 50000, 850000, N'Đã thanh toán'),
  ('PS0019', 'XE06', 'TS07', '2025-07-10 10:00:00', '2025-07-10 11:30:00', 70, 300000, 0, 300000, N'Đã thanh toán'),
  ('PS0020', 'XE06', 'TS07', '2025-07-15 10:00:00', '2025-07-15 11:30:00', 70, 900000, 0, 900000, N'Chưa thanh toán'),
  -- TR06 (Da Nang, Cong cong): Doanh thu cao nhat Da Nang (560k) nhung AVG(SoKWh) = 20 << TB he thong -> bi loai o Q3.5!
  ('PS0021', 'XE05', 'TS08', '2025-07-01 18:00:00', '2025-07-01 20:00:00', 20, 100000, 40000, 140000, N'Đã thanh toán'),
  ('PS0022', 'XE05', 'TS08', '2025-07-02 18:00:00', '2025-07-02 20:00:00', 20, 100000, 40000, 140000, N'Đã thanh toán'),
  ('PS0023', 'XE05', 'TS08', '2025-07-03 18:00:00', '2025-07-03 20:00:00', 20, 100000, 40000, 140000, N'Đã thanh toán'),
  ('PS0024', 'XE05', 'TS08', '2025-07-04 18:00:00', '2025-07-04 20:00:00', 20, 100000, 40000, 140000, N'Đã thanh toán'),
  -- TR07 (Can Tho, co 1 tru 150kW): 0 phien da TT nam 2025 (1 phien 2024, 1 phien Chua TT) -> Q3.4 hien (1, 0, 0)!
  ('PS0025', 'XE05', 'TS09', '2024-12-01 09:00:00', '2024-12-01 10:00:00', 30, 120000, 0, 120000, N'Đã thanh toán'),
  ('PS0026', 'XE05', 'TS09', '2025-08-01 09:00:00', '2025-08-01 10:00:00', 30, 120000, 0, 120000, N'Chưa thanh toán');

INSERT INTO CT_PHUPHI VALUES
  ('PS0001', 'PP02', 1, 50000),
  ('PS0002', 'PP02', 1, 50000),
  ('PS0005', 'PP01', 30, 30000),
  ('PS0009', 'PP02', 1, 50000),
  ('PS0010', 'PP01', 20, 20000),
  ('PS0015', 'PP01', 60, 60000),
  ('PS0015', 'PP02', 1, 50000),
  ('PS0017', 'PP02', 1, 50000),
  ('PS0018', 'PP02', 1, 50000),
  ('PS0021', 'PP03', 1, 40000),
  ('PS0022', 'PP03', 1, 40000),
  ('PS0023', 'PP03', 1, 40000),
  ('PS0024', 'PP03', 1, 40000);`,
      zeroInjectSql: `INSERT INTO TRAMSAC VALUES ('TR901', N'Trạm Mới Cần Thơ', N'Cần Thơ', N'Công cộng');
INSERT INTO XEDIEN VALUES ('XE901', '65K-999.99', N'Lâm Văn Mới', N'VF5', 40, NULL);`,
    },
    questions: [
      {
        id: 'HC20_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý mạng lưới trạm sạc xe điện (QLTS)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLTS gồm 6 quan hệ: TRAMSAC, TRUSAC, XEDIEN, PHUPHI, PHIENSAC và CT_PHUPHI theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính (lưu ý khóa chính tổ hợp trên CT_PHUPHI) và toàn bộ khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE TRAMSAC (
    MaTram char(5) PRIMARY KEY,
    TenTram nvarchar(50),
    ThanhPho nvarchar(50),
    LoaiTram nvarchar(30)
);

CREATE TABLE TRUSAC (
    MaTru char(5) PRIMARY KEY,
    MaTram char(5) FOREIGN KEY REFERENCES TRAMSAC(MaTram),
    LoaiCong varchar(15),
    CongSuatKW float,
    TrangThaiTru nvarchar(20)
);

CREATE TABLE XEDIEN (
    MaXe char(5) PRIMARY KEY,
    BienSo varchar(15),
    ChuXe nvarchar(50),
    DongXe nvarchar(30),
    DungLuongPin float,
    GoiCuoc nvarchar(20)
);

CREATE TABLE PHUPHI (
    MaPP char(5) PRIMARY KEY,
    TenPP nvarchar(50),
    NhomPP nvarchar(20),
    DonGia money
);

CREATE TABLE PHIENSAC (
    MaPhien char(6) PRIMARY KEY,
    MaXe char(5) FOREIGN KEY REFERENCES XEDIEN(MaXe),
    MaTru char(5) FOREIGN KEY REFERENCES TRUSAC(MaTru),
    ThoiGianBD smalldatetime,
    ThoiGianKT smalldatetime,
    SoKWh float,
    TienDien money,
    TongPhuPhi money,
    TongTienTT money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CT_PHUPHI (
    MaPhien char(6) FOREIGN KEY REFERENCES PHIENSAC(MaPhien),
    MaPP char(5) FOREIGN KEY REFERENCES PHUPHI(MaPP),
    SoLuong float,
    ThanhTien money,
    PRIMARY KEY (MaPhien, MaPP)
);`,
        hint: 'Tạo 3 bảng cha độc lập (TRAMSAC, XEDIEN, PHUPHI) trước, sau đó tạo TRUSAC -> PHIENSAC -> CT_PHUPHI với PRIMARY KEY (MaPhien, MaPP).',
        trapWarning:
          'PHIENSAC liên kết tới TRUSAC(MaTru) (không nối trực tiếp tới TRAMSAC), và CT_PHUPHI có khóa chính tổ hợp (MaPhien, MaPP) với cột SoLuong kiểu float.',
      },
      {
        id: 'HC20_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK đa bảng',
        targetTables: ['PHIENSAC', 'XEDIEN'],
        strictNull: false,
        title: 'Ràng buộc PHIENSAC (ThoiGianBD < ThoiGianKT, SoKWh > 0) và XEDIEN (DungLuongPin 20–150 kWh)',
        prompt:
          'Thời gian bắt đầu sạc (ThoiGianBD) phải nhỏ hơn thời gian kết thúc (ThoiGianKT) và lượng điện nạp (SoKWh) lớn hơn 0; đồng thời dung lượng pin (DungLuongPin) của mỗi xe điện có giá trị từ 20 đến 150 kWh.',
        starterSql: '',
        solutionSql: `ALTER TABLE PHIENSAC
ADD CONSTRAINT CK_PHIENSAC_TG_KWh CHECK (ThoiGianBD < ThoiGianKT AND SoKWh > 0);

ALTER TABLE XEDIEN
ADD CONSTRAINT CK_XEDIEN_DungLuongPin CHECK (DungLuongPin >= 20 AND DungLuongPin <= 150);`,
        hint: 'Viết 2 lệnh ALTER TABLE: trên PHIENSAC kiểm tra ThoiGianBD < ThoiGianKT AND SoKWh > 0; trên XEDIEN kiểm tra DungLuongPin >= 20 AND DungLuongPin <= 150.',
        trapWarning:
          'Phân biệt rõ dấu nghiêm ngặt (<, >) trên PHIENSAC (ThoiGianBD < ThoiGianKT, SoKWh > 0) với dấu có bằng (>=, <=) trên XEDIEN ("từ 20 đến 150 kWh").',
        checkTests: [
          { name: 'Chấp nhận PHIENSAC hợp lệ (+1 phút, SoKWh = 0.5)', sql: "INSERT INTO PHIENSAC VALUES ('PS9101', 'XE01', 'TS01', '2025-09-01 10:00:00', '2025-09-01 10:01:00', 0.5, 2000, 0, 2000, N'Đã thanh toán');" },
          { name: 'Chặn PHIENSAC có ThoiGianBD = ThoiGianKT', sql: "INSERT INTO PHIENSAC VALUES ('PS9102', 'XE01', 'TS01', '2025-09-01 10:00:00', '2025-09-01 10:00:00', 10, 40000, 0, 40000, N'Đã thanh toán');" },
          { name: 'Chặn PHIENSAC có ThoiGianBD > ThoiGianKT', sql: "INSERT INTO PHIENSAC VALUES ('PS9103', 'XE01', 'TS01', '2025-09-01 11:00:00', '2025-09-01 10:00:00', 10, 40000, 0, 40000, N'Đã thanh toán');" },
          { name: 'Chặn PHIENSAC có SoKWh = 0', sql: "INSERT INTO PHIENSAC VALUES ('PS9104', 'XE01', 'TS01', '2025-09-01 10:00:00', '2025-09-01 11:00:00', 0, 0, 0, 0, N'Đã thanh toán');" },
          { name: 'Chặn PHIENSAC có SoKWh âm (-5)', sql: "INSERT INTO PHIENSAC VALUES ('PS9105', 'XE01', 'TS01', '2025-09-01 10:00:00', '2025-09-01 11:00:00', -5, 0, 0, 0, N'Đã thanh toán');" },
          { name: 'Chấp nhận biên dưới XEDIEN.DungLuongPin = 20 kWh', sql: "INSERT INTO XEDIEN VALUES ('XE911', '51K-901.01', N'Chủ Xe Biên Dưới', N'VF3', 20, N'Trả theo lượt');" },
          { name: 'Chấp nhận biên trên XEDIEN.DungLuongPin = 150 kWh', sql: "INSERT INTO XEDIEN VALUES ('XE912', '51K-901.02', N'Chủ Xe Biên Trên', N'VF9', 150, N'Không giới hạn');" },
          { name: 'Chặn XEDIEN.DungLuongPin = 19.9 (< 20)', sql: "INSERT INTO XEDIEN VALUES ('XE913', '51K-901.03', N'Chủ Xe Lỗi Thấp', N'Mini', 19.9, N'Trả theo lượt');" },
          { name: 'Chặn XEDIEN.DungLuongPin = 150.1 (> 150)', sql: "INSERT INTO XEDIEN VALUES ('XE914', '51K-901.04', N'Chủ Xe Lỗi Cao', N'Truck', 150.1, N'Trả theo lượt');" },
          { name: 'Chặn UPDATE PHIENSAC đặt ThoiGianKT = ThoiGianBD', sql: "UPDATE PHIENSAC SET ThoiGianKT = ThoiGianBD WHERE MaPhien = 'PS0001';" },
          { name: 'Chặn UPDATE XEDIEN đặt DungLuongPin = 15', sql: "UPDATE XEDIEN SET DungLuongPin = 15 WHERE MaXe = 'XE04';" },
        ],
      },
      {
        id: 'HC20_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['TRAMSAC'],
        strictNull: false,
        title: "Ràng buộc loại trạm sạc ('Công cộng', 'Trung tâm thương mại', 'Cao tốc')",
        prompt:
          'Loại trạm sạc (LoaiTram) chỉ nhận một trong các giá trị ‘Công cộng’, ‘Trung tâm thương mại’ hoặc ‘Cao tốc’.',
        starterSql: '',
        solutionSql: `ALTER TABLE TRAMSAC
ADD CONSTRAINT CK_TRAMSAC_LoaiTram CHECK (
    LoaiTram IN (N'Công cộng', N'Trung tâm thương mại', N'Cao tốc')
);`,
        hint: "Dùng CHECK (LoaiTram IN (N'Công cộng', N'Trung tâm thương mại', N'Cao tốc')) trên bảng TRAMSAC.",
        trapWarning:
          'Ghi đầy đủ N\'Trung tâm thương mại\' (không viết tắt N\'TTTM\') và có tiền tố N trước chuỗi Unicode.',
        checkTests: [
          { name: "Chấp nhận LoaiTram = 'Công cộng'", sql: "INSERT INTO TRAMSAC VALUES ('TR921', N'Trạm Test 1', N'Tp.HCM', N'Công cộng');" },
          { name: "Chấp nhận LoaiTram = 'Trung tâm thương mại'", sql: "INSERT INTO TRAMSAC VALUES ('TR922', N'Trạm Test 2', N'Tp.HCM', N'Trung tâm thương mại');" },
          { name: "Chấp nhận LoaiTram = 'Cao tốc'", sql: "INSERT INTO TRAMSAC VALUES ('TR923', N'Trạm Test 3', N'Tp.HCM', N'Cao tốc');" },
          { name: "Chặn LoaiTram = 'TTTM' (viết tắt sai)", sql: "INSERT INTO TRAMSAC VALUES ('TR924', N'Trạm Lỗi 1', N'Tp.HCM', N'TTTM');" },
          { name: "Chặn LoaiTram = 'Tại nhà'", sql: "INSERT INTO TRAMSAC VALUES ('TR925', N'Trạm Lỗi 2', N'Tp.HCM', N'Tại nhà');" },
          { name: "Chặn UPDATE LoaiTram = 'Quốc lộ' trên TR01", sql: "UPDATE TRAMSAC SET LoaiTram = N'Quốc lộ' WHERE MaTram = 'TR01';" },
        ],
      },
      {
        id: 'HC20_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger INSERT/UPDATE trên PHIENSAC: Kiểm tra SoKWh <= DungLuongPin và không trùng lịch trụ sạc',
        prompt:
          'Lượng điện năng nạp trong một phiên sạc (SoKWh) không được vượt quá dung lượng pin tối đa (DungLuongPin) của xe đó; đồng thời tại cùng một thời điểm, một trụ sạc không thể phục vụ hai phiên sạc có khung thời gian [ThoiGianBD, ThoiGianKT] trùng nhau. Hãy viết trigger cho thao tác thêm mới hoặc sửa một phiên sạc.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_PHIENSAC_CheckPinVaTrungGio
ON PHIENSAC
FOR INSERT, UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN XEDIEN x ON i.MaXe = x.MaXe
        WHERE i.SoKWh > x.DungLuongPin
    )
    BEGIN
        RAISERROR(N'Lượng điện năng nạp vượt quá dung lượng pin tối đa của xe!', 16, 1);
        ROLLBACK TRANSACTION;
        RETURN;
    END

    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN PHIENSAC p ON i.MaTru = p.MaTru
        WHERE i.MaPhien <> p.MaPhien
          AND i.ThoiGianBD < p.ThoiGianKT
          AND p.ThoiGianBD < i.ThoiGianKT
    )
    BEGIN
        RAISERROR(N'Trụ sạc đã bị trùng khung thời gian với phiên sạc khác!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: 'Trong Trigger FOR INSERT, UPDATE trên PHIENSAC, kiểm tra 2 điều kiện: (1) i.SoKWh > x.DungLuongPin -> ROLLBACK; (2) Tồn tại phiên khác (i.MaPhien <> p.MaPhien) cùng MaTru giao nhau thời gian (i.ThoiGianBD < p.ThoiGianKT AND p.ThoiGianBD < i.ThoiGianKT) -> ROLLBACK.',
        trapWarning:
          '3 bẫy kinh điển: 1) Quên i.MaPhien <> p.MaPhien khiến chính phiên vừa thêm/sửa tự đụng độ với chính nó trong PHIENSAC! 2) Dùng <= thay vì < sẽ chặn nhầm 2 phiên nối tiếp sát giờ (xe 1 kết thúc 09:00, xe 2 bắt đầu 09:00 là HỢP LỆ!). 3) Quên UPDATE sẽ lọt lệnh dời giờ hoặc đổi trụ gây trùng lịch!',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: thêm phiên sạc mới tại TS01 không trùng giờ (10:00–11:00 ngày 2025-03-10), SoKWh = 80 <= 120 -> ACCEPTED',
            category: 'Đơn dòng hợp lệ',
            actions: [
              "INSERT INTO PHIENSAC VALUES ('PS9001', 'XE01', 'TS01', '2025-03-10 10:00:00', '2025-03-10 11:00:00', 80, 304000, 0, 304000, N'Đã thanh toán');",
            ],
          },
          {
            name: 'Đúng mốc biên: nạp đúng 100% pin (SoKWh = 120 = DungLuongPin) và bắt đầu sát giờ kết thúc phiên PS0001 (09:00:00–10:00:00 tại TS01) -> ACCEPTED',
            category: 'Biên pin 100% & sát giờ',
            actions: [
              "INSERT INTO PHIENSAC VALUES ('PS9002', 'XE01', 'TS01', '2025-03-10 09:00:00', '2025-03-10 10:00:00', 120, 456000, 0, 456000, N'Đã thanh toán');",
            ],
          },
          {
            name: 'Vi phạm vượt dung lượng pin: XE04 pin 40 kWh, nạp 40.5 kWh -> ROLLBACK',
            category: 'Vượt dung lượng pin',
            actions: [
              "INSERT INTO PHIENSAC VALUES ('PS9003', 'XE04', 'TS06', '2025-07-08 08:00:00', '2025-07-08 10:00:00', 40.5, 153900, 0, 153900, N'Đã thanh toán');",
            ],
          },
          {
            name: 'Vi phạm trùng giờ cùng trụ: thêm phiên 08:30–09:30 ngày 2025-03-10 tại TS01 (trùng với PS0001 08:00–09:00) -> ROLLBACK',
            category: 'Trùng khung giờ cùng trụ',
            actions: [
              "INSERT INTO PHIENSAC VALUES ('PS9004', 'XE02', 'TS01', '2025-03-10 08:30:00', '2025-03-10 09:30:00', 50, 190000, 0, 190000, N'Đã thanh toán');",
            ],
          },
          {
            name: 'Hợp lệ cùng khung giờ nhưng KHÁC trụ: thêm 08:00–09:00 ngày 2025-03-10 tại TS03 (PS0001 ở TS01) -> ACCEPTED',
            category: 'Cùng giờ khác trụ',
            actions: [
              "INSERT INTO PHIENSAC VALUES ('PS9005', 'XE03', 'TS03', '2025-03-10 08:00:00', '2025-03-10 09:00:00', 60, 228000, 0, 228000, N'Đã thanh toán');",
            ],
          },
          {
            name: 'UPDATE hợp lệ trên chính phiên đang tồn tại (PS0001 đổi SoKWh = 110 và dời KT sang 09:15, không trùng ai) -> ACCEPTED',
            category: 'UPDATE hợp lệ (tự loại trừ)',
            actions: [
              "UPDATE PHIENSAC SET SoKWh = 110, ThoiGianKT = '2025-03-10 09:15:00' WHERE MaPhien = 'PS0001';",
            ],
          },
          {
            name: 'UPDATE vi phạm gây trùng giờ: chuyển PS0004 sang trụ TS01 (08:30–09:30 trùng PS0001 08:00–09:00) -> ROLLBACK',
            category: 'UPDATE gây trùng giờ',
            actions: [
              "UPDATE PHIENSAC SET MaTru = 'TS01' WHERE MaPhien = 'PS0004';",
            ],
          },
          {
            name: 'Batch đa dòng tự xung đột nội bộ: chèn 2 phiên mới cùng lúc trên TS03 trùng nhau (12:00–13:00 và 12:30–13:30) -> ROLLBACK',
            category: 'Đa dòng tự trùng nhau',
            actions: [
              "INSERT INTO PHIENSAC VALUES ('PS9006', 'XE01', 'TS03', '2025-09-01 12:00:00', '2025-09-01 13:00:00', 60, 228000, 0, 228000, N'Đã thanh toán'), ('PS9007', 'XE02', 'TS03', '2025-09-01 12:30:00', '2025-09-01 13:30:00', 50, 190000, 0, 190000, N'Đã thanh toán');",
            ],
          },
          {
            name: 'Batch đa dòng hợp lệ: chèn 2 phiên nối tiếp trên TS03 (12:00–13:00 và 13:00–14:00) -> ACCEPTED',
            category: 'Đa dòng nối tiếp hợp lệ',
            actions: [
              "INSERT INTO PHIENSAC VALUES ('PS9008', 'XE01', 'TS03', '2025-09-02 12:00:00', '2025-09-02 13:00:00', 60, 228000, 0, 228000, N'Đã thanh toán'), ('PS9009', 'XE02', 'TS03', '2025-09-02 13:00:00', '2025-09-02 14:00:00', 50, 190000, 0, 190000, N'Đã thanh toán');",
            ],
          },
        ],
      },
      {
        id: 'HC20_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Phiên sạc đã thanh toán năm 2025 tại trạm 'Cao tốc' nạp > 80% dung lượng pin và có phụ phí > 0",
        prompt:
          'Liệt kê các phiên sạc (mã phiên, biển số, tên trạm, loại cổng, số kWh) đã thanh toán trong năm 2025 tại các trạm loại ‘Cao tốc’ có lượng điện nạp lớn hơn 80% dung lượng pin của xe và tổng phụ phí lớn hơn 0.',
        starterSql: '',
        solutionSql: `SELECT ps.MaPhien, x.BienSo, tr.TenTram, tru.LoaiCong, ps.SoKWh
FROM PHIENSAC ps
JOIN XEDIEN x ON ps.MaXe = x.MaXe
JOIN TRUSAC tru ON ps.MaTru = tru.MaTru
JOIN TRAMSAC tr ON tru.MaTram = tr.MaTram
WHERE ps.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(ps.ThoiGianBD) = 2025
  AND tr.LoaiTram = N'Cao tốc'
  AND ps.SoKWh > 0.8 * x.DungLuongPin
  AND ps.TongPhuPhi > 0;`,
        hint: "Kết 4 bảng PHIENSAC - XEDIEN - TRUSAC - TRAMSAC và kiểm tra đủ 5 điều kiện lọc, lưu ý ps.SoKWh > 0.8 * x.DungLuongPin và ps.TongPhuPhi > 0.",
        trapWarning:
          'Mốc biên: "Lớn hơn 80% dung lượng pin" là > 0.8 * x.DungLuongPin (xe pin 100 kWh nạp đúng 80 kWh phải bị loại!) và "tổng phụ phí lớn hơn 0" là ps.TongPhuPhi > 0.',
      },
      {
        id: 'HC20_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP',
        ordered: false,
        title: "Xe điện năm 2025 sạc tại CẢ 'Cao tốc' và 'Trung tâm thương mại' nhưng chưa từng dính phụ phí 'Quá giờ'",
        prompt:
          'Tìm các xe điện (mã xe, biển số, chủ xe) trong năm 2025 đã sạc tại cả hai loại trạm ‘Cao tốc’ và ‘Trung tâm thương mại’ nhưng chưa từng phát sinh bất kỳ phụ phí nào thuộc nhóm ‘Quá giờ’.',
        starterSql: '',
        solutionSql: `SELECT x.MaXe, x.BienSo, x.ChuXe
FROM XEDIEN x
JOIN PHIENSAC ps ON x.MaXe = ps.MaXe
JOIN TRUSAC tru ON ps.MaTru = tru.MaTru
JOIN TRAMSAC tr ON tru.MaTram = tr.MaTram
WHERE YEAR(ps.ThoiGianBD) = 2025
  AND tr.LoaiTram = N'Cao tốc'
INTERSECT
SELECT x.MaXe, x.BienSo, x.ChuXe
FROM XEDIEN x
JOIN PHIENSAC ps ON x.MaXe = ps.MaXe
JOIN TRUSAC tru ON ps.MaTru = tru.MaTru
JOIN TRAMSAC tr ON tru.MaTram = tr.MaTram
WHERE YEAR(ps.ThoiGianBD) = 2025
  AND tr.LoaiTram = N'Trung tâm thương mại'
EXCEPT
SELECT x.MaXe, x.BienSo, x.ChuXe
FROM XEDIEN x
JOIN PHIENSAC ps ON x.MaXe = ps.MaXe
JOIN CT_PHUPHI ct ON ps.MaPhien = ct.MaPhien
JOIN PHUPHI pp ON ct.MaPP = pp.MaPP
WHERE pp.NhomPP = N'Quá giờ';`,
        hint: "Dùng (Nhánh Cao tốc 2025 INTERSECT Nhánh Trung tâm thương mại 2025) EXCEPT Nhánh đã từng phát sinh phụ phí nhóm 'Quá giờ' (nối PHIENSAC -> CT_PHUPHI -> PHUPHI, không giới hạn năm).",
        trapWarning:
          'Nhánh EXCEPT là "chưa từng phát sinh" -> xe phát sinh phụ phí Quá giờ từ năm 2024 vẫn phải bị loại! Không lọc YEAR = 2025 trong nhánh EXCEPT.',
      },
      {
        id: 'HC20_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Xe 'VF9' đã sạc (đã thanh toán) tại TẤT CẢ trạm 'Cao tốc' có trụ >= 150 kW trong năm 2025",
        prompt:
          'Tìm các xe điện (mã xe, biển số) thuộc dòng xe ‘VF9’ đã từng sạc (phiếu đã thanh toán) tại tất cả các trạm sạc loại ‘Cao tốc’ có trụ sạc công suất từ 150 kW trở lên trong năm 2025.',
        starterSql: '',
        solutionSql: `SELECT x.MaXe, x.BienSo
FROM XEDIEN x
WHERE x.DongXe = N'VF9'
  AND EXISTS (
      SELECT 1
      FROM TRAMSAC tr0
      JOIN TRUSAC tru0 ON tr0.MaTram = tru0.MaTram
      WHERE tr0.LoaiTram = N'Cao tốc'
        AND tru0.CongSuatKW >= 150
  )
  AND NOT EXISTS (
      SELECT 1
      FROM TRAMSAC tr
      WHERE tr.LoaiTram = N'Cao tốc'
        AND EXISTS (
            SELECT 1
            FROM TRUSAC tru1
            WHERE tru1.MaTram = tr.MaTram
              AND tru1.CongSuatKW >= 150
        )
        AND NOT EXISTS (
            SELECT 1
            FROM PHIENSAC ps
            JOIN TRUSAC tru2 ON ps.MaTru = tru2.MaTru
            WHERE ps.MaXe = x.MaXe
              AND tru2.MaTram = tr.MaTram
              AND ps.TinhTrangTT = N'Đã thanh toán'
              AND YEAR(ps.ThoiGianBD) = 2025
        )
  );`,
        hint: "Tập bị chia là XEDIEN (DongXe = N'VF9'); tập chia là các TRAMSAC loại 'Cao tốc' có tồn tại trụ CongSuatKW >= 150; quan hệ nối là PHIENSAC JOIN TRUSAC (TinhTrangTT = N'Đã thanh toán' AND YEAR(ThoiGianBD) = 2025).",
        trapWarning:
          'Phải chia trên tập TRẠM SẠC (TRAMSAC) thỏa điều kiện có trụ >= 150 kW, KHÔNG phải chia trên từng TRỤ SẠC (1 trạm có thể có 2 trụ 150 kW & 250 kW, xe chỉ cần sạc tại trạm đó là đạt)!',
      },
      {
        id: 'HC20_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY (Anti Fan-trap)',
        ordered: false,
        title: 'Với mỗi trạm sạc, tính số trụ siêu nhanh (>= 150 kW), số phiên sạc đã thanh toán và tổng kWh năm 2025',
        prompt:
          'Với mỗi trạm sạc, hãy cho biết số lượng trụ sạc siêu nhanh (CongSuatKW >= 150), tổng số phiên sạc đã thanh toán và tổng lượng điện (kWh) đã cung cấp trong năm 2025 (tránh nhân bản dòng, hiển thị 0 nếu không có). Thông tin hiển thị: Mã trạm, tên trạm, số trụ siêu nhanh, số phiên sạc, tổng kWh.',
        starterSql: '',
        solutionSql: `SELECT tr.MaTram,
       tr.TenTram,
       ISNULL(t_tru.SoTruSieuNhanh, 0) AS SoTruSieuNhanh,
       ISNULL(t_ps.SoPhienSac, 0) AS SoPhienSac,
       ISNULL(t_ps.TongKWh, 0) AS TongKWh
FROM TRAMSAC tr
LEFT JOIN (
    SELECT MaTram,
           COUNT(CASE WHEN CongSuatKW >= 150 THEN 1 END) AS SoTruSieuNhanh
    FROM TRUSAC
    GROUP BY MaTram
) t_tru ON tr.MaTram = t_tru.MaTram
LEFT JOIN (
    SELECT tru.MaTram,
           COUNT(ps.MaPhien) AS SoPhienSac,
           SUM(ps.SoKWh) AS TongKWh
    FROM TRUSAC tru
    JOIN PHIENSAC ps ON tru.MaTru = ps.MaTru
    WHERE ps.TinhTrangTT = N'Đã thanh toán'
      AND YEAR(ps.ThoiGianBD) = 2025
    GROUP BY tru.MaTram
) t_ps ON tr.MaTram = t_ps.MaTram;`,
        hint: "Tách thành 2 bảng con gom nhóm trước theo MaTram rồi LEFT JOIN vào TRAMSAC: (1) Đếm số trụ CongSuatKW >= 150 từ TRUSAC; (2) Đếm số phiên & SUM(SoKWh) đã thanh toán năm 2025 từ TRUSAC JOIN PHIENSAC. Bọc ISNULL(..., 0) cho cả 3 cột thống kê.",
        trapWarning:
          'Nếu JOIN trực tiếp TRAMSAC -> TRUSAC -> PHIENSAC rồi dùng COUNT(CASE WHEN tru.CongSuatKW >= 150 THEN 1 END) (không DISTINCT), số trụ siêu nhanh sẽ bị nhân bản theo số phiên sạc của từng trụ!',
      },
      {
        id: 'HC20_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Top-1 theo Thành phố + AVG > TB hệ thống',
        ordered: false,
        title: 'Với mỗi ThanhPho, tìm trạm có TongTienTT 2025 cao nhất đồng thời có AVG(SoKWh) > TB toàn hệ thống 2025',
        prompt:
          'Với mỗi thành phố (ThanhPho), tìm trạm sạc (mã trạm, tên trạm, tổng doanh thu) có tổng tiền thanh toán (TongTienTT) năm 2025 cao nhất trong thành phố đó và đồng thời có lượng điện trung bình mỗi phiên sạc (AVG(SoKWh)) lớn hơn mức trung bình chung của toàn hệ thống trong năm 2025.',
        starterSql: '',
        solutionSql: `WITH ThongKeTram AS (
    SELECT tr.ThanhPho,
           tr.MaTram,
           tr.TenTram,
           SUM(ps.TongTienTT) AS TongDoanhThu,
           AVG(ps.SoKWh) AS AvgKWh,
           RANK() OVER (PARTITION BY tr.ThanhPho ORDER BY SUM(ps.TongTienTT) DESC) AS rnk
    FROM TRAMSAC tr
    JOIN TRUSAC tru ON tr.MaTram = tru.MaTram
    JOIN PHIENSAC ps ON tru.MaTru = ps.MaTru
    WHERE ps.TinhTrangTT = N'Đã thanh toán'
      AND YEAR(ps.ThoiGianBD) = 2025
    GROUP BY tr.ThanhPho, tr.MaTram, tr.TenTram
)
SELECT MaTram, TenTram, TongDoanhThu
FROM ThongKeTram
WHERE rnk = 1
  AND AvgKWh > (
      SELECT AVG(ps2.SoKWh)
      FROM PHIENSAC ps2
      WHERE ps2.TinhTrangTT = N'Đã thanh toán'
        AND YEAR(ps2.ThoiGianBD) = 2025
  );`,
        hint: "Dùng CTE tính TongDoanhThu = SUM(ps.TongTienTT), AvgKWh = AVG(ps.SoKWh) và RANK() OVER (PARTITION BY tr.ThanhPho ORDER BY SUM(ps.TongTienTT) DESC) cho các phiên Đã thanh toán năm 2025; sau đó lọc rnk = 1 AND AvgKWh > (SELECT AVG(SoKWh) ... toàn hệ thống 2025). Xuất 3 cột: MaTram, TenTram, TongDoanhThu.",
        trapWarning:
          'Cẩn thận 3 bẫy hardcore trong bộ test ẩn: 1) Tp.HCM có 2 trạm ĐỒNG HẠNG doanh thu cao nhất (phải dùng RANK(), không dùng ROW_NUMBER()!). 2) Đà Nẵng có trạm đứng #1 doanh thu nhưng AVG(SoKWh) = 20 thấp hơn TB toàn hệ thống nên phải bị loại! 3) Nhớ lọc Đã thanh toán và YEAR = 2025 ở cả CTE lẫn subquery tính TB toàn hệ thống!',
      },
    ],
  },
];
