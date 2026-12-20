/**
 * Bộ 4 Đề Luyện Tập Thực Hành CSDL UIT (IT004) — Nhóm LT01–LT04 (Tiêu chuẩn)
 * - ĐỀ LT01 (QLST): Quản lý cho thuê sân thể thao
 * - ĐỀ LT02 (QLBD): Quản lý bảo dưỡng ô tô
 * - ĐỀ LT03 (QLKS): Quản lý khách sạn
 * - ĐỀ LT04 (QLRP): Quản lý rạp chiếu phim
 */

export const EXAMS = [
  // =========================================================================
  // ĐỀ LT01: QLST — QUẢN LÝ CHO THUÊ SÂN THỂ THAO
  // =========================================================================
  {
    id: 'LT01',
    code: 'ĐỀ LT01',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý cho thuê sân thể thao',
    dbName: 'QLST',
    highlights: [
      'CHECK so sánh 2 cột ngày NgayDat <= NgaySuDung',
      'Trigger FOR INSERT cập nhật TienDichVu = SUM(ThanhTien)',
      'Phép chia hóa đơn sử dụng TẤT CẢ Đồ uống <= 30,000',
      'Lồng 2 tầng TOP WITH TIES: Đặt sân nhiều nhất & thanh toán > 3 triệu',
    ],
    pdfPath: 'De_Luyen_Tap_CSDL_TH_UIT_DeLT01.pdf',
    schema: {
      id: 'QLST',
      name: 'Quản lý cho thuê sân thể thao (QLST)',
      shortName: 'QL Sân thể thao',
      description:
        'Lưu trữ thông tin sân thể thao, khách hàng, phiếu đặt sân, dịch vụ đi kèm, hóa đơn thanh toán và chi tiết dịch vụ sử dụng.',
      tables: [
        {
          name: 'SANTHETHAO',
          description: 'Lưu trữ thông tin Sân thể thao',
          columns: [
            { name: 'MaSan', type: 'char(5)', pk: true, desc: 'Mã sân thể thao' },
            { name: 'TenSan', type: 'nvarchar(50)', desc: 'Tên sân thể thao' },
            { name: 'LoaiSan', type: 'nvarchar(20)', desc: 'Loại sân (Bóng đá, Cầu lông, Pickleball, Tennis)' },
            { name: 'DienTich', type: 'float', desc: 'Diện tích sân (m²)' },
            { name: 'GiaThueGio', type: 'money', desc: 'Giá thuê theo giờ (VNĐ)' },
            { name: 'TinhTrangSan', type: 'nvarchar(20)', desc: 'Tình trạng sân (Đang hoạt động, Đang bảo trì)' },
          ],
        },
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'CCCD', type: 'nvarchar(12)', desc: 'Số căn cước công dân' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên lạc' },
            { name: 'DiaChi', type: 'nvarchar(100)', desc: 'Địa chỉ cư trú của khách hàng' },
            { name: 'HangTV', type: 'nvarchar(20)', desc: 'Hạng thành viên (Thường, Thân thiết, VIP)' },
          ],
        },
        {
          name: 'PHIEUDATSAN',
          description: 'Lưu trữ thông tin Phiếu đặt sân của khách hàng',
          columns: [
            { name: 'MaPDS', type: 'char(5)', pk: true, desc: 'Mã phiếu đặt sân' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng đặt sân' },
            { name: 'MaSan', type: 'char(5)', fk: 'SANTHETHAO(MaSan)', desc: 'Mã sân được đặt' },
            { name: 'NgayDat', type: 'smalldatetime', desc: 'Ngày lập phiếu đặt sân' },
            { name: 'NgaySuDung', type: 'smalldatetime', desc: 'Ngày đến sử dụng sân' },
            { name: 'SoGioThue', type: 'float', desc: 'Số giờ thuê sân' },
            { name: 'TrangThaiPDS', type: 'nvarchar(20)', desc: 'Trạng thái phiếu (Đã xác nhận, Đã hoàn thành, Đã hủy)' },
          ],
        },
        {
          name: 'DICHVU',
          description: 'Lưu trữ thông tin Dịch vụ đi kèm',
          columns: [
            { name: 'MaDV', type: 'char(5)', pk: true, desc: 'Mã dịch vụ' },
            { name: 'TenDV', type: 'nvarchar(50)', desc: 'Tên dịch vụ (Nước suối, Thuê vợt, Thuê bóng,...)' },
            { name: 'LoaiDV', type: 'nvarchar(30)', desc: 'Loại dịch vụ (Đồ uống, Dụng cụ, Hỗ trợ)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá dịch vụ (VNĐ)' },
          ],
        },
        {
          name: 'HOADON',
          description: 'Lưu trữ thông tin Hóa đơn thanh toán tiền sân và dịch vụ',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, desc: 'Mã hóa đơn' },
            { name: 'MaPDS', type: 'char(5)', fk: 'PHIEUDATSAN(MaPDS)', desc: 'Mã phiếu đặt sân' },
            { name: 'TienSan', type: 'money', desc: 'Số tiền thuê sân (VNĐ)' },
            { name: 'TienDichVu', type: 'money', desc: 'Số tiền các dịch vụ đã sử dụng (VNĐ)' },
            { name: 'TongTien', type: 'money', desc: 'Tổng tiền thanh toán = Tiền sân + Tiền dịch vụ' },
            { name: 'NgayLapHD', type: 'smalldatetime', desc: 'Ngày lập hóa đơn' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)' },
            { name: 'PhuongThucTT', type: 'nvarchar(20)', desc: 'Phương thức thanh toán (Tiền mặt, Chuyển khoản, Ví điện tử)' },
          ],
        },
        {
          name: 'CHITIETDV',
          description: 'Lưu trữ thông tin chi tiết các dịch vụ đã sử dụng trong hóa đơn',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, fk: 'HOADON(MaHD)', desc: 'Mã hóa đơn' },
            { name: 'MaDV', type: 'char(5)', pk: true, fk: 'DICHVU(MaDV)', desc: 'Mã dịch vụ đã sử dụng' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng dịch vụ đã sử dụng' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền của dịch vụ đã sử dụng' },
          ],
        },
      ],
      ddlSql: `
CREATE TABLE SANTHETHAO (
    MaSan char(5) PRIMARY KEY,
    TenSan nvarchar(50),
    LoaiSan nvarchar(20),
    DienTich float,
    GiaThueGio money,
    TinhTrangSan nvarchar(20)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(12),
    SoDT varchar(15),
    DiaChi nvarchar(100),
    HangTV nvarchar(20)
);

CREATE TABLE PHIEUDATSAN (
    MaPDS char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaSan char(5) FOREIGN KEY REFERENCES SANTHETHAO(MaSan),
    NgayDat smalldatetime,
    NgaySuDung smalldatetime,
    SoGioThue float,
    TrangThaiPDS nvarchar(20)
);

CREATE TABLE DICHVU (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money
);

CREATE TABLE HOADON (
    MaHD char(5) PRIMARY KEY,
    MaPDS char(5) FOREIGN KEY REFERENCES PHIEUDATSAN(MaPDS),
    TienSan money,
    TienDichVu money,
    TongTien money,
    NgayLapHD smalldatetime,
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETDV (
    MaHD char(5) FOREIGN KEY REFERENCES HOADON(MaHD),
    MaDV char(5) FOREIGN KEY REFERENCES DICHVU(MaDV),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaDV)
);`,
      sampleSeedSql: `
INSERT INTO SANTHETHAO VALUES
  ('ST001', N'Sân Pickleball A1', N'Pickleball', 81.8, 180000, N'Đang hoạt động'),
  ('ST002', N'Sân Pickleball A2', N'Pickleball', 81.8, 150000, N'Đang hoạt động'),
  ('ST003', N'Sân Pickleball VIP', N'Pickleball', 90.0, 220000, N'Đang hoạt động'),
  ('ST004', N'Sân Bóng đá Mini 1', N'Bóng đá', 800.0, 400000, N'Đang hoạt động'),
  ('ST005', N'Sân Cầu lông C1', N'Cầu lông', 81.7, 100000, N'Đang hoạt động'),
  ('ST006', N'Sân Tennis T1', N'Tennis', 260.0, 250000, N'Đang bảo trì');

INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Minh Quân', N'079201001122', '0901234561', N'Quận 1, TP.HCM', N'VIP'),
  ('KH002', N'Trần Thị Thu Hà', N'079302002233', '0901234562', N'TP. Thủ Đức, TP.HCM', N'VIP'),
  ('KH003', N'Lê Hoàng Nam', N'079200003344', '0901234563', N'Quận 7, TP.HCM', N'Thân thiết'),
  ('KH004', N'Phạm Ngọc Mai', N'079301004455', '0901234564', N'Quận 3, TP.HCM', N'Thân thiết'),
  ('KH005', N'Võ Quốc Bảo', N'079203005566', '0901234565', N'Quận Bình Thạnh, TP.HCM', N'Thường'),
  ('KH006', N'Đặng Thanh Tùng', N'079204006677', '0901234566', N'Quận 10, TP.HCM', N'VIP');

INSERT INTO DICHVU VALUES
  ('DV001', N'Nước suối Aquafina', N'Đồ uống', 15000),
  ('DV002', N'Nước điện giải Revive', N'Đồ uống', 25000),
  ('DV003', N'Trà chanh mật ong', N'Đồ uống', 30000),
  ('DV004', N'Sinh tố bơ', N'Đồ uống', 45000),
  ('DV005', N'Thuê vợt Pickleball', N'Dụng cụ', 50000),
  ('DV006', N'Thuê bóng thi đấu', N'Dụng cụ', 20000);

INSERT INTO PHIEUDATSAN VALUES
  ('PD001', 'KH001', 'ST001', '2025-03-10', '2025-03-12', 5.0, N'Đã hoàn thành'),
  ('PD002', 'KH001', 'ST004', '2025-04-05', '2025-04-06', 3.0, N'Đã hoàn thành'),
  ('PD003', 'KH001', 'ST003', '2025-05-15', '2025-05-15', 5.0, N'Đã hoàn thành'),
  ('PD004', 'KH002', 'ST001', '2025-03-20', '2025-03-22', 2.0, N'Đã hoàn thành'),
  ('PD005', 'KH002', 'ST004', '2025-06-01', '2025-06-03', 2.0, N'Đã hoàn thành'),
  ('PD006', 'KH003', 'ST002', '2025-04-10', '2025-04-11', 2.0, N'Đã hoàn thành'),
  ('PD007', 'KH003', 'ST005', '2025-07-02', '2025-07-05', 3.0, N'Đã hoàn thành'),
  ('PD008', 'KH005', 'ST001', '2024-11-10', '2024-11-12', 2.0, N'Đã hoàn thành'),
  ('PD009', 'KH006', 'ST003', '2025-08-01', '2025-08-02', 1.5, N'Đã xác nhận');

INSERT INTO HOADON VALUES
  ('HD001', 'PD001', 900000, 150000, 1050000, '2025-03-12', N'Đã thanh toán', N'Chuyển khoản'),
  ('HD002', 'PD002', 1200000, 100000, 1300000, '2025-04-06', N'Đã thanh toán', N'Ví điện tử'),
  ('HD003', 'PD003', 1100000, 45000, 1145000, '2025-05-15', N'Đã thanh toán', N'Chuyển khoản'),
  ('HD004', 'PD004', 360000, 55000, 415000, '2025-03-22', N'Đã thanh toán', N'Tiền mặt'),
  ('HD005', 'PD005', 800000, 0, 800000, '2025-06-03', N'Đã thanh toán', N'Tiền mặt'),
  ('HD006', 'PD006', 300000, 70000, 370000, '2025-04-11', N'Đã thanh toán', N'Chuyển khoản'),
  ('HD007', 'PD007', 300000, 30000, 330000, '2025-07-05', N'Chưa thanh toán', N'Chuyển khoản');

INSERT INTO CHITIETDV VALUES
  ('HD001', 'DV001', 2, 30000),
  ('HD001', 'DV002', 2, 50000),
  ('HD001', 'DV003', 1, 30000),
  ('HD001', 'DV006', 2, 40000),
  ('HD002', 'DV005', 2, 100000),
  ('HD003', 'DV004', 1, 45000),
  ('HD004', 'DV001', 2, 30000),
  ('HD004', 'DV002', 1, 25000),
  ('HD006', 'DV001', 1, 15000),
  ('HD006', 'DV002', 1, 25000),
  ('HD006', 'DV003', 1, 30000),
  ('HD007', 'DV001', 2, 30000);`,
      hiddenSeedSql: `
INSERT INTO SANTHETHAO VALUES
  ('ST001', N'Sân Pickleball A1', N'Pickleball', 81.8, 180000, N'Đang hoạt động'),
  ('ST002', N'Sân Pickleball A2', N'Pickleball', 81.8, 150000, N'Đang hoạt động'),
  ('ST003', N'Sân Pickleball VIP', N'Pickleball', 90.0, 220000, N'Đang hoạt động'),
  ('ST004', N'Sân Bóng đá Mini 1', N'Bóng đá', 800.0, 500000, N'Đang hoạt động'),
  ('ST005', N'Sân Cầu lông C1', N'Cầu lông', 81.7, 120000, N'Đang hoạt động'),
  ('ST006', N'Sân Tennis T1', N'Tennis', 260.0, 300000, N'Đang hoạt động'),
  ('ST007', N'Sân Pickleball B1', N'Pickleball', 82.0, 151000, N'Đang hoạt động');

INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Minh Quân', N'079201001122', '0901234561', N'Quận 1, TP.HCM', N'VIP'),
  ('KH002', N'Trần Thị Thu Hà', N'079302002233', '0901234562', N'TP. Thủ Đức, TP.HCM', N'VIP'),
  ('KH003', N'Lê Hoàng Nam', N'079200003344', '0901234563', N'Quận 7, TP.HCM', N'VIP'),
  ('KH004', N'Phạm Ngọc Mai', N'079301004455', '0901234564', N'Quận 3, TP.HCM', N'VIP'),
  ('KH005', N'Võ Quốc Bảo', N'079203005566', '0901234565', N'Quận Bình Thạnh, TP.HCM', N'VIP'),
  ('KH006', N'Đặng Thanh Tùng', N'079204006677', '0901234566', N'Quận 10, TP.HCM', N'VIP'),
  ('KH007', N'Bùi Khánh Linh', N'079305007788', '0901234567', N'Quận 5, TP.HCM', N'Thân thiết'),
  ('KH008', N'Huỳnh Gia Huy', N'079206008899', '0901234568', N'Quận Tân Bình, TP.HCM', N'Thân thiết'),
  ('KH009', N'Đỗ Phương Thảo', N'079307009900', '0901234569', N'Quận Gò Vấp, TP.HCM', N'Thân thiết'),
  ('KH010', N'Ngô Đức Anh', N'079208001010', '0901234570', N'Quận Phú Nhuận, TP.HCM', N'Thường');

INSERT INTO DICHVU VALUES
  ('DV001', N'Nước suối Aquafina', N'Đồ uống', 15000),
  ('DV002', N'Nước điện giải Revive', N'Đồ uống', 25000),
  ('DV003', N'Trà chanh mật ong', N'Đồ uống', 30000),
  ('DV004', N'Sinh tố bơ', N'Đồ uống', 35000),
  ('DV005', N'Thuê bóng thi đấu', N'Dụng cụ', 20000),
  ('DV006', N'Khăn lạnh cao cấp', N'Hỗ trợ', 25000);

INSERT INTO PHIEUDATSAN VALUES
  ('PD001', 'KH001', 'ST001', '2025-02-05', '2025-02-06', 6.0, N'Đã hoàn thành'),
  ('PD002', 'KH001', 'ST004', '2025-03-10', '2025-03-11', 2.5, N'Đã hoàn thành'),
  ('PD003', 'KH001', 'ST003', '2025-05-12', '2025-05-12', 5.0, N'Đã hoàn thành'),
  ('PD004', 'KH002', 'ST001', '2025-02-15', '2025-02-16', 2.0, N'Đã hoàn thành'),
  ('PD005', 'KH002', 'ST001', '2025-04-20', '2025-04-22', 6.0, N'Đã hoàn thành'),
  ('PD006', 'KH002', 'ST004', '2025-06-18', '2025-06-20', 3.5, N'Đã hoàn thành'),
  ('PD007', 'KH003', 'ST004', '2025-02-10', '2025-02-12', 3.0, N'Đã hoàn thành'),
  ('PD008', 'KH003', 'ST004', '2025-06-10', '2025-06-12', 3.0, N'Đã hoàn thành'),
  ('PD009', 'KH003', 'ST006', '2025-12-28', '2026-01-02', 2.0, N'Đã xác nhận'),
  ('PD010', 'KH004', 'ST004', '2025-03-01', '2025-03-02', 4.0, N'Đã hoàn thành'),
  ('PD011', 'KH004', 'ST004', '2025-07-01', '2025-07-02', 4.0, N'Đã hoàn thành'),
  ('PD012', 'KH005', 'ST001', '2024-11-15', '2024-11-16', 2.0, N'Đã hoàn thành'),
  ('PD013', 'KH006', 'ST002', '2025-08-05', '2025-08-06', 2.0, N'Đã xác nhận'),
  ('PD014', 'KH007', 'ST005', '2025-03-14', '2025-03-15', 2.0, N'Đã hoàn thành'),
  ('PD015', 'KH007', 'ST006', '2025-09-14', '2025-09-15', 2.0, N'Đã hoàn thành'),
  ('PD016', 'KH008', 'ST005', '2024-10-10', '2024-10-11', 2.0, N'Đã hoàn thành'),
  ('PD017', 'KH008', 'ST002', '2025-05-10', '2025-05-11', 2.0, N'Đã hoàn thành'),
  ('PD018', 'KH010', 'ST007', '2025-08-18', '2025-08-19', 2.0, N'Đã hoàn thành');

INSERT INTO HOADON VALUES
  ('HD001', 'PD001', 1080000, 90000, 1170000, '2025-02-06', N'Đã thanh toán', N'Chuyển khoản'),
  ('HD002', 'PD002', 1250000, 120000, 1370000, '2025-03-11', N'Đã thanh toán', N'Ví điện tử'),
  ('HD003', 'PD003', 1100000, 0, 1100000, '2025-05-12', N'Đã thanh toán', N'Chuyển khoản'),
  ('HD004', 'PD004', 430000, 70000, 500000, '2025-02-16', N'Đã thanh toán', N'Tiền mặt'),
  ('HD005', 'PD005', 1080000, 20000, 1100000, '2025-04-22', N'Đã thanh toán', N'Tiền mặt'),
  ('HD006', 'PD006', 1750000, 0, 1750000, '2025-06-20', N'Đã thanh toán', N'Chuyển khoản'),
  ('HD007', 'PD007', 1500000, 0, 1500000, '2025-02-12', N'Đã thanh toán', N'Chuyển khoản'),
  ('HD008', 'PD008', 1500000, 0, 1500000, '2025-06-12', N'Đã thanh toán', N'Ví điện tử'),
  ('HD009', 'PD009', 530000, 70000, 600000, '2025-12-29', N'Chưa thanh toán', N'Tiền mặt'),
  ('HD010', 'PD009', 600000, 0, 600000, '2026-01-02', N'Đã thanh toán', N'Chuyển khoản'),
  ('HD011', 'PD010', 499000, 0, 499000, '2025-03-02', N'Đã thanh toán', N'Tiền mặt'),
  ('HD012', 'PD010', 1601000, 0, 1601000, '2025-03-02', N'Đã thanh toán', N'Chuyển khoản'),
  ('HD013', 'PD011', 2000000, 0, 2000000, '2025-07-02', N'Đã thanh toán', N'Chuyển khoản'),
  ('HD014', 'PD012', 360000, 70000, 430000, '2024-11-16', N'Đã thanh toán', N'Chuyển khoản'),
  ('HD015', 'PD014', 240000, 0, 240000, '2025-03-15', N'Đã thanh toán', N'Chuyển khoản'),
  ('HD016', 'PD015', 600000, 0, 600000, '2025-09-15', N'Đã thanh toán', N'Chuyển khoản'),
  ('HD017', 'PD016', 240000, 0, 240000, '2024-10-11', N'Đã thanh toán', N'Chuyển khoản'),
  ('HD018', 'PD017', 300000, 0, 300000, '2025-05-11', N'Đã thanh toán', N'Tiền mặt'),
  ('HD019', 'PD017', 150000, 0, 150000, '2025-05-12', N'Chưa thanh toán', N'Chuyển khoản'),
  ('HD020', 'PD018', 302000, 0, 302000, '2025-08-19', N'Đã thanh toán', N'Chuyển khoản');

INSERT INTO CHITIETDV VALUES
  ('HD001', 'DV001', 1, 15000),
  ('HD001', 'DV002', 1, 25000),
  ('HD001', 'DV003', 1, 30000),
  ('HD001', 'DV005', 1, 20000),
  ('HD002', 'DV001', 1, 15000),
  ('HD002', 'DV002', 1, 25000),
  ('HD002', 'DV004', 1, 35000),
  ('HD002', 'DV005', 1, 20000),
  ('HD002', 'DV006', 1, 25000),
  ('HD004', 'DV001', 1, 15000),
  ('HD004', 'DV002', 1, 25000),
  ('HD004', 'DV003', 1, 30000),
  ('HD005', 'DV005', 1, 20000),
  ('HD009', 'DV001', 1, 15000),
  ('HD009', 'DV002', 1, 25000),
  ('HD009', 'DV003', 1, 30000),
  ('HD014', 'DV001', 1, 15000),
  ('HD014', 'DV002', 1, 25000),
  ('HD014', 'DV003', 1, 30000);`,
      zeroInjectSql: `
INSERT INTO KHACHHANG VALUES
  ('Z9001', N'Trịnh Văn Rỗng', N'079209990001', '0909990001', N'Quận 12, TP.HCM', N'Thân thiết'),
  ('Z9002', N'Phan Thị Null', N'079309990002', '0909990002', NULL, N'VIP');
INSERT INTO SANTHETHAO VALUES
  ('Z9003', N'Sân Pickleball Mới', N'Pickleball', 85.0, 200000, N'Đang hoạt động');`,
      leafTables: ['CHITIETDV', 'HOADON', 'PHIEUDATSAN'],
      derivedColumns: ['TienSan', 'TienDichVu', 'TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT01_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Tạo CSDL QLST với 6 quan hệ, khóa chính và khóa ngoại',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLST" bao gồm 6 quan hệ: SANTHETHAO, KHACHHANG, PHIEUDATSAN, DICHVU, HOADON và CHITIETDV theo đúng bảng mô tả thuộc tính. Khai báo đầy đủ khóa chính (chú ý khóa chính tổ hợp của CHITIETDV) và toàn bộ khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE DATABASE QLST;
GO
USE QLST;
GO

CREATE TABLE SANTHETHAO (
    MaSan char(5) PRIMARY KEY,
    TenSan nvarchar(50),
    LoaiSan nvarchar(20),
    DienTich float,
    GiaThueGio money,
    TinhTrangSan nvarchar(20)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(12),
    SoDT varchar(15),
    DiaChi nvarchar(100),
    HangTV nvarchar(20)
);

CREATE TABLE PHIEUDATSAN (
    MaPDS char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaSan char(5) FOREIGN KEY REFERENCES SANTHETHAO(MaSan),
    NgayDat smalldatetime,
    NgaySuDung smalldatetime,
    SoGioThue float,
    TrangThaiPDS nvarchar(20)
);

CREATE TABLE DICHVU (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money
);

CREATE TABLE HOADON (
    MaHD char(5) PRIMARY KEY,
    MaPDS char(5) FOREIGN KEY REFERENCES PHIEUDATSAN(MaPDS),
    TienSan money,
    TienDichVu money,
    TongTien money,
    NgayLapHD smalldatetime,
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETDV (
    MaHD char(5) FOREIGN KEY REFERENCES HOADON(MaHD),
    MaDV char(5) FOREIGN KEY REFERENCES DICHVU(MaDV),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaDV)
);`,
        hint: 'Tạo các bảng cha trước (SANTHETHAO, KHACHHANG, DICHVU) rồi lần lượt đến PHIEUDATSAN, HOADON và cuối cùng là CHITIETDV với PRIMARY KEY (MaHD, MaDV).',
        trapWarning:
          'Bảng CHITIETDV có khóa chính kết hợp (MaHD, MaDV) — không được khai báo PRIMARY KEY riêng lẻ trên từng cột. Ngoài ra HOADON tham chiếu PHIEUDATSAN(MaPDS), không tham chiếu trực tiếp KHACHHANG.',
      },
      {
        id: 'LT01_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['PHIEUDATSAN'],
        strictNull: false,
        title: 'Ràng buộc Ngày lập phiếu đặt sân <= Ngày sử dụng sân',
        prompt:
          'Hiện thực ràng buộc toàn vẹn: Ngày lập phiếu đặt sân (NgayDat) không được lớn hơn ngày sử dụng sân (NgaySuDung).',
        starterSql: '',
        solutionSql: `ALTER TABLE PHIEUDATSAN
ADD CONSTRAINT CK_PHIEUDATSAN_NgayDat CHECK (NgayDat <= NgaySuDung);`,
        hint: 'Dùng ALTER TABLE PHIEUDATSAN ADD CONSTRAINT ... CHECK (NgayDat <= NgaySuDung).',
        trapWarning:
          '"Không được lớn hơn" nghĩa là cho phép bằng nhau (đặt sân và sử dụng ngay trong cùng ngày), nên bắt buộc dùng dấu <= thay vì <.',
        checkTests: [
          {
            name: 'Chấp nhận NgayDat < NgaySuDung (đặt trước 4 ngày)',
            sql: "INSERT INTO PHIEUDATSAN VALUES ('PD901', 'KH001', 'ST001', '2025-05-01', '2025-05-05', 2.0, N'Đã xác nhận');",
          },
          {
            name: 'Chấp nhận biên NgayDat = NgaySuDung (đặt và chơi cùng ngày)',
            sql: "INSERT INTO PHIEUDATSAN VALUES ('PD902', 'KH001', 'ST001', '2025-05-05', '2025-05-05', 2.0, N'Đã xác nhận');",
          },
          {
            name: 'Chặn NgayDat > NgaySuDung lệch 1 ngày',
            sql: "INSERT INTO PHIEUDATSAN VALUES ('PD903', 'KH001', 'ST001', '2025-05-06', '2025-05-05', 2.0, N'Đã xác nhận');",
          },
          {
            name: 'Chặn UPDATE làm NgayDat > NgaySuDung',
            sql: "UPDATE PHIEUDATSAN SET NgayDat = '2025-03-15' WHERE MaPDS = 'PD001';",
          },
          {
            name: 'Chấp nhận UPDATE giữ NgayDat = NgaySuDung',
            sql: "UPDATE PHIEUDATSAN SET NgayDat = '2025-03-12' WHERE MaPDS = 'PD001';",
          },
        ],
      },
      {
        id: 'LT01_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['HOADON'],
        strictNull: false,
        title: 'Ràng buộc miền giá trị Phương thức thanh toán của hóa đơn',
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Phương thức thanh toán của hóa đơn chỉ nhận một trong các giá trị ‘Tiền mặt’, ‘Chuyển khoản’ hoặc ‘Ví điện tử’.",
        starterSql: '',
        solutionSql: `ALTER TABLE HOADON
ADD CONSTRAINT CK_HOADON_PhuongThucTT
CHECK (PhuongThucTT IN (N'Tiền mặt', N'Chuyển khoản', N'Ví điện tử'));`,
        hint: "Dùng CHECK (PhuongThucTT IN (N'Tiền mặt', N'Chuyển khoản', N'Ví điện tử')) trên bảng HOADON.",
        trapWarning:
          'Luôn thêm tiền tố N trước chuỗi tiếng Việt có dấu trong SQL Server và kiểm tra chính tả từng chữ hoa/thường (Ví điện tử, Tiền mặt, Chuyển khoản).',
        checkTests: [
          {
            name: "Chấp nhận 'Tiền mặt'",
            sql: "INSERT INTO HOADON VALUES ('HD901', 'PD009', 330000, 0, 330000, '2025-08-02', N'Đã thanh toán', N'Tiền mặt');",
          },
          {
            name: "Chấp nhận 'Chuyển khoản'",
            sql: "INSERT INTO HOADON VALUES ('HD902', 'PD009', 330000, 0, 330000, '2025-08-02', N'Đã thanh toán', N'Chuyển khoản');",
          },
          {
            name: "Chấp nhận 'Ví điện tử'",
            sql: "INSERT INTO HOADON VALUES ('HD903', 'PD009', 330000, 0, 330000, '2025-08-02', N'Đã thanh toán', N'Ví điện tử');",
          },
          {
            name: "Chặn giá trị ngoài danh mục 'Thẻ tín dụng'",
            sql: "INSERT INTO HOADON VALUES ('HD904', 'PD009', 330000, 0, 330000, '2025-08-02', N'Đã thanh toán', N'Thẻ tín dụng');",
          },
          {
            name: "Chặn chuỗi sai dấu 'Chuyen khoan'",
            sql: "INSERT INTO HOADON VALUES ('HD905', 'PD009', 330000, 0, 330000, '2025-08-02', N'Đã thanh toán', N'Chuyen khoan');",
          },
          {
            name: "Chặn UPDATE sang 'Quẹt thẻ'",
            sql: "UPDATE HOADON SET PhuongThucTT = N'Quẹt thẻ' WHERE MaHD = 'HD001';",
          },
        ],
      },
      {
        id: 'LT01_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger FOR INSERT: Cập nhật TienDichVu = SUM(ThanhTien)',
        prompt:
          'Số tiền các dịch vụ đã sử dụng (TienDichVu) trong hóa đơn được tính bằng tổng thành tiền của các chi tiết dịch vụ (ThanhTien) thuộc hóa đơn đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới một chi tiết dịch vụ.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETDV_Insert
ON CHITIETDV
FOR INSERT
AS
BEGIN
    UPDATE HOADON
    SET TienDichVu = (
        SELECT ISNULL(SUM(ct.ThanhTien), 0)
        FROM CHITIETDV ct
        WHERE ct.MaHD = HOADON.MaHD
    )
    WHERE MaHD IN (SELECT MaHD FROM inserted);
END;`,
        alternateOracleSqls: [
          `CREATE TRIGGER TRG_CHITIETDV_Insert_SyncTong
ON CHITIETDV
FOR INSERT
AS
BEGIN
    UPDATE HOADON
    SET TienDichVu = (
            SELECT ISNULL(SUM(ct.ThanhTien), 0)
            FROM CHITIETDV ct
            WHERE ct.MaHD = HOADON.MaHD
        ),
        TongTien = TienSan + (
            SELECT ISNULL(SUM(ct.ThanhTien), 0)
            FROM CHITIETDV ct
            WHERE ct.MaHD = HOADON.MaHD
        )
    WHERE MaHD IN (SELECT MaHD FROM inserted);
END;`,
        ],
        hint: 'Gắn Trigger FOR INSERT trên bảng CHITIETDV, tính lại tổng SUM(ct.ThanhTien) cho mọi MaHD xuất hiện trong bảng ảo inserted để hỗ trợ cả thao tác chèn nhiều dòng một lúc.',
        trapWarning:
          'Tuyệt đối không dùng biến đơn (@MaHD, @ThanhTien) gán từ bảng inserted vì khi INSERT nhiều dòng cho nhiều hóa đơn cùng lúc, các dòng trước sẽ bị bỏ sót!',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: thêm DV005 (50,000) vào HD001 (đang có 150,000 -> 200,000)',
            actions: ["INSERT INTO CHITIETDV VALUES ('HD001', 'DV005', 1, 50000);"],
          },
          {
            name: 'Hóa đơn ban đầu 0 dịch vụ: thêm DV001 (30,000) vào HD005 (0 -> 30,000)',
            actions: ["INSERT INTO CHITIETDV VALUES ('HD005', 'DV001', 2, 30000);"],
          },
          {
            name: 'Biên thành tiền bằng 0: thêm dịch vụ khuyến mãi ThanhTien = 0 vào HD005',
            actions: ["INSERT INTO CHITIETDV VALUES ('HD005', 'DV006', 0, 0);"],
          },
          {
            name: 'Đa dòng batch trên CÙNG 1 hóa đơn (HD005 thêm cùng lúc 2 dịch vụ)',
            actions: [
              "INSERT INTO CHITIETDV VALUES ('HD005', 'DV001', 2, 30000), ('HD005', 'DV002', 2, 50000);",
            ],
          },
          {
            name: 'Đa dòng batch trên 2 HÓA ĐƠN KHÁC NHAU trong 1 lệnh INSERT (bẫy biến đơn @var)',
            actions: [
              "INSERT INTO CHITIETDV VALUES ('HD001', 'DV004', 1, 45000), ('HD005', 'DV003', 2, 60000);",
            ],
          },
          {
            name: 'Hai lệnh INSERT liên tiếp trên cùng hóa đơn HD002, giữ nguyên các hóa đơn khác',
            actions: [
              "INSERT INTO CHITIETDV VALUES ('HD002', 'DV001', 2, 30000);",
              "INSERT INTO CHITIETDV VALUES ('HD002', 'DV003', 1, 30000);",
            ],
          },
        ],
      },
      {
        id: 'LT01_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Sân 'Pickleball' giá trên 150,000 VNĐ và khách hàng đặt năm 2025",
        prompt:
          "Liệt kê thông tin các sân thể thao (mã sân, tên sân) thuộc loại ‘Pickleball’ có giá thuê theo giờ trên 150,000 VNĐ cùng với thông tin khách hàng (mã, họ tên) đã đặt các sân đó trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT s.MaSan, s.TenSan, kh.MaKH, kh.HoTen
FROM SANTHETHAO s
JOIN PHIEUDATSAN p ON s.MaSan = p.MaSan
JOIN KHACHHANG kh ON p.MaKH = kh.MaKH
WHERE s.LoaiSan = N'Pickleball'
  AND s.GiaThueGio > 150000
  AND YEAR(p.NgayDat) = 2025;`,
        hint: 'Kết 3 bảng SANTHETHAO - PHIEUDATSAN - KHACHHANG, lọc LoaiSan = N\'Pickleball\', GiaThueGio > 150000, YEAR(NgayDat) = 2025 và dùng DISTINCT để tránh lặp cặp (sân, khách).',
        trapWarning:
          '"Trên 150,000 VNĐ" là dấu > 150000 (không lấy sân đúng 150,000). Nếu một khách đặt cùng một sân nhiều lần trong năm 2025, quên DISTINCT sẽ làm trùng dòng!',
      },
      {
        id: 'LT01_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXCEPT',
        ordered: false,
        title: "Khách VIP đặt sân năm 2025 nhưng không có hóa đơn Tiền mặt >= 500,000",
        prompt:
          "Tìm các khách hàng (mã, họ tên) có hạng thành viên ‘VIP’ đã đặt sân trong năm 2025 nhưng không có hóa đơn nào đã thanh toán bằng phương thức ‘Tiền mặt’ có tổng tiền thanh toán từ 500,000 VNĐ trở lên.",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN PHIEUDATSAN p ON kh.MaKH = p.MaKH
WHERE kh.HangTV = N'VIP'
  AND YEAR(p.NgayDat) = 2025
EXCEPT
SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN PHIEUDATSAN p ON kh.MaKH = p.MaKH
JOIN HOADON hd ON p.MaPDS = hd.MaPDS
WHERE hd.TinhTrangTT = N'Đã thanh toán'
  AND hd.PhuongThucTT = N'Tiền mặt'
  AND hd.TongTien >= 500000;`,
        hint: 'Lấy tập khách hàng VIP có phiếu đặt sân năm 2025 rồi dùng EXCEPT (hoặc NOT EXISTS) loại bỏ những khách có hóa đơn Đã thanh toán bằng Tiền mặt với TongTien >= 500000.',
        trapWarning:
          'Bẫy kinh điển: Không viết INNER JOIN HOADON rồi lọc WHERE TongTien < 500000! Làm vậy vừa bỏ sót khách VIP đặt sân chưa xuất hóa đơn, vừa để lọt khách có 1 hóa đơn 300k và 1 hóa đơn 500k.',
      },
      {
        id: 'LT01_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'PHÉP CHIA',
        ordered: false,
        title: "Phép chia: Hóa đơn 2025 đã thanh toán dùng TẤT CẢ 'Đồ uống' <= 30,000",
        prompt:
          "Tìm thông tin các hóa đơn (mã hóa đơn, mã phiếu đặt sân) lập trong năm 2025 đã được thanh toán và trong chi tiết dịch vụ có sử dụng tất cả các dịch vụ thuộc loại ‘Đồ uống’ có đơn giá từ 30,000 VNĐ trở xuống.",
        starterSql: '',
        solutionSql: `SELECT hd.MaHD, hd.MaPDS
FROM HOADON hd
WHERE YEAR(hd.NgayLapHD) = 2025
  AND hd.TinhTrangTT = N'Đã thanh toán'
  AND NOT EXISTS (
      SELECT 1
      FROM DICHVU dv
      WHERE dv.LoaiDV = N'Đồ uống'
        AND dv.DonGia <= 30000
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETDV ct
            WHERE ct.MaHD = hd.MaHD
              AND ct.MaDV = dv.MaDV
        )
  );`,
        hint: 'Tập bị chia là HOADON (lập năm 2025 và Đã thanh toán), tập chia là DICHVU (LoaiDV = N\'Đồ uống\' và DonGia <= 30000), bảng liên kết là CHITIETDV.',
        trapWarning:
          'Nếu giải bằng GROUP BY + HAVING COUNT, bắt buộc phải JOIN DICHVU và lọc đúng dv.LoaiDV = N\'Đồ uống\' AND dv.DonGia <= 30000 trước khi đếm, nếu không hóa đơn dùng đồ ăn/dụng cụ sẽ bị đếm nhầm!',
      },
      {
        id: 'LT01_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN',
        ordered: false,
        title: "Với mỗi khách 'Thân thiết', đếm hóa đơn đã thanh toán 'Chuyển khoản' năm 2025",
        prompt:
          "Với mỗi khách hàng có hạng thành viên ‘Thân thiết’, hãy cho biết số lượng hóa đơn đã được thanh toán bằng phương thức ‘Chuyển khoản’ trong năm 2025. Thông tin hiển thị: Mã khách hàng, họ tên khách hàng, số lượng.",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen, COUNT(hd.MaHD) AS SoLuong
FROM KHACHHANG kh
LEFT JOIN PHIEUDATSAN p ON kh.MaKH = p.MaKH
LEFT JOIN HOADON hd
  ON p.MaPDS = hd.MaPDS
  AND hd.TinhTrangTT = N'Đã thanh toán'
  AND hd.PhuongThucTT = N'Chuyển khoản'
  AND YEAR(hd.NgayLapHD) = 2025
WHERE kh.HangTV = N'Thân thiết'
GROUP BY kh.MaKH, kh.HoTen;`,
        hint: 'Dùng chuỗi LEFT JOIN từ KHACHHANG -> PHIEUDATSAN -> HOADON. Điều kiện lọc khách hàng (HangTV = N\'Thân thiết\') đặt ở WHERE, còn điều kiện lọc hóa đơn đặt ở mệnh đề ON của LEFT JOIN và đếm COUNT(hd.MaHD).',
        trapWarning:
          'Nếu đặt điều kiện của HOADON ở WHERE hoặc dùng INNER JOIN PHIEUDATSAN hoặc COUNT(*), khách hàng Thân thiết chưa có hóa đơn phù hợp sẽ bị mất hoặc đếm sai thành 1!',
      },
      {
        id: 'LT01_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Trong các khách đặt sân nhiều nhất, tìm khách đã thanh toán > 3,000,000 năm 2025',
        prompt:
          'Trong các khách hàng có số lần đặt sân nhiều nhất, tìm khách hàng (mã, họ tên) có tổng số tiền đã thanh toán cho các hóa đơn lập trong năm 2025 nhiều hơn 3,000,000 VNĐ.',
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN PHIEUDATSAN p ON kh.MaKH = p.MaKH
JOIN HOADON hd ON p.MaPDS = hd.MaPDS
WHERE hd.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(hd.NgayLapHD) = 2025
  AND kh.MaKH IN (
      SELECT TOP 1 WITH TIES MaKH
      FROM PHIEUDATSAN
      GROUP BY MaKH
      ORDER BY COUNT(MaPDS) DESC
  )
GROUP BY kh.MaKH, kh.HoTen
HAVING SUM(hd.TongTien) > 3000000;`,
        hint: 'Tách riêng 2 tầng: Subquery đếm số lần đặt sân trực tiếp trên bảng PHIEUDATSAN với TOP 1 WITH TIES (hoặc >= ALL); truy vấn ngoài tính tổng TongTien các hóa đơn Đã thanh toán năm 2025 và lọc HAVING > 3000000.',
        trapWarning:
          'Không dùng TOP 1 thiếu WITH TIES (sẽ bỏ sót khách đồng hạng đặt sân nhiều nhất!), không gộp HOADON vào lúc đếm MaPDS (1 phiếu có thể có nhiều hóa đơn làm sai số lần đặt), và "nhiều hơn 3,000,000" là dấu > (không lấy đúng 3,000,000).',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT02: QLBD — QUẢN LÝ BẢO DƯỠNG Ô TÔ
  // =========================================================================
  {
    id: 'LT02',
    code: 'ĐỀ LT02',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý bảo dưỡng ô tô',
    dbName: 'QLBD',
    highlights: [
      'CHECK khoảng giá DonGia 20,000–50,000,000 & miền LoaiXe',
      'Trigger FOR UPDATE ThanhTien = SoLuong * DonGia (2 trường phái)',
      'Phép chia ngược: Phụ tùng có trong TẤT CẢ hóa đơn ngày 20/11/2025',
      'LEFT JOIN 3 bảng đếm lượt bảo dưỡng xe Toyota + cực tiểu WITH TIES',
    ],
    pdfPath: 'De_Luyen_Tap_CSDL_TH_UIT_DeLT02.pdf',
    schema: {
      id: 'QLBD',
      name: 'Quản lý bảo dưỡng ô tô (QLBD)',
      shortName: 'QL Bảo dưỡng ô tô',
      description:
        'Lưu trữ thông tin xe của khách hàng, kỹ thuật viên, phiếu tiếp nhận bảo dưỡng, phụ tùng thay thế, hóa đơn bảo dưỡng và chi tiết phụ tùng.',
      tables: [
        {
          name: 'XE',
          description: 'Lưu trữ thông tin Xe của khách hàng',
          columns: [
            { name: 'MaXe', type: 'char(5)', pk: true, desc: 'Mã xe' },
            { name: 'BienSo', type: 'varchar(15)', desc: 'Biển số xe' },
            { name: 'HangXe', type: 'nvarchar(30)', desc: 'Hãng xe (Toyota, Honda, Mazda, VinFast,...)' },
            { name: 'LoaiXe', type: 'nvarchar(20)', desc: 'Loại xe (Sedan, SUV, Bán tải)' },
            { name: 'NamSX', type: 'int', desc: 'Năm sản xuất' },
            { name: 'ChuXe', type: 'nvarchar(50)', desc: 'Họ tên chủ xe' },
          ],
        },
        {
          name: 'KYTHUATVIEN',
          description: 'Lưu trữ thông tin Kỹ thuật viên',
          columns: [
            { name: 'MaKTV', type: 'char(5)', pk: true, desc: 'Mã kỹ thuật viên' },
            { name: 'HoTenKTV', type: 'nvarchar(50)', desc: 'Họ tên kỹ thuật viên' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'NgayVaoLam', type: 'smalldatetime', desc: 'Ngày bắt đầu làm việc' },
            { name: 'ChuyenMon', type: 'nvarchar(50)', desc: 'Chuyên môn (Động cơ, Điện - Điện tử, Đồng sơn)' },
          ],
        },
        {
          name: 'PHIEUBAODUONG',
          description: 'Lưu trữ thông tin Phiếu tiếp nhận bảo dưỡng xe',
          columns: [
            { name: 'MaPBD', type: 'char(5)', pk: true, desc: 'Mã phiếu bảo dưỡng' },
            { name: 'MaXe', type: 'char(5)', fk: 'XE(MaXe)', desc: 'Mã xe được bảo dưỡng' },
            { name: 'MaKTV', type: 'char(5)', fk: 'KYTHUATVIEN(MaKTV)', desc: 'Mã kỹ thuật viên phụ trách' },
            { name: 'NgayTiepNhan', type: 'smalldatetime', desc: 'Ngày tiếp nhận xe' },
            { name: 'NgayHoanThanh', type: 'smalldatetime', desc: 'Ngày hoàn thành bảo dưỡng' },
            { name: 'SoKm', type: 'int', desc: 'Số km đã đi của xe' },
            { name: 'TrangThaiPBD', type: 'nvarchar(20)', desc: 'Trạng thái phiếu (Đang thực hiện, Hoàn thành, Đã hủy)' },
          ],
        },
        {
          name: 'PHUTUNG',
          description: 'Lưu trữ thông tin Phụ tùng thay thế',
          columns: [
            { name: 'MaPT', type: 'char(5)', pk: true, desc: 'Mã phụ tùng' },
            { name: 'TenPT', type: 'nvarchar(50)', desc: 'Tên phụ tùng (Nhớt máy, Lọc gió, Má phanh,...)' },
            { name: 'LoaiPT', type: 'nvarchar(30)', desc: 'Loại phụ tùng (Bảo dưỡng định kỳ, Hệ thống phanh, Điện)' },
            { name: 'DVT', type: 'nvarchar(20)', desc: 'Đơn vị tính (Cái, Bộ, Bình, Lít)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá phụ tùng (VNĐ)' },
          ],
        },
        {
          name: 'HOADONBD',
          description: 'Lưu trữ thông tin Hóa đơn thanh toán bảo dưỡng',
          columns: [
            { name: 'MaHDBD', type: 'char(5)', pk: true, desc: 'Mã hóa đơn bảo dưỡng' },
            { name: 'MaPBD', type: 'char(5)', fk: 'PHIEUBAODUONG(MaPBD)', desc: 'Mã phiếu bảo dưỡng' },
            { name: 'TienCong', type: 'money', desc: 'Tiền công bảo dưỡng (VNĐ)' },
            { name: 'TienPhuTung', type: 'money', desc: 'Tổng tiền phụ tùng thay thế (VNĐ)' },
            { name: 'TongTienTT', type: 'money', desc: 'Tổng tiền thanh toán = Tiền công + Tiền phụ tùng' },
            { name: 'NgayThanhToan', type: 'smalldatetime', desc: 'Ngày thanh toán hóa đơn' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)' },
          ],
        },
        {
          name: 'CHITIETPT',
          description: 'Lưu trữ thông tin chi tiết phụ tùng đã thay trong hóa đơn',
          columns: [
            { name: 'MaHDBD', type: 'char(5)', pk: true, fk: 'HOADONBD(MaHDBD)', desc: 'Mã hóa đơn bảo dưỡng' },
            { name: 'MaPT', type: 'char(5)', pk: true, fk: 'PHUTUNG(MaPT)', desc: 'Mã phụ tùng thay thế' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng phụ tùng sử dụng' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền phụ tùng đã sử dụng' },
          ],
        },
      ],
      ddlSql: `
CREATE TABLE XE (
    MaXe char(5) PRIMARY KEY,
    BienSo varchar(15),
    HangXe nvarchar(30),
    LoaiXe nvarchar(20),
    NamSX int,
    ChuXe nvarchar(50)
);

CREATE TABLE KYTHUATVIEN (
    MaKTV char(5) PRIMARY KEY,
    HoTenKTV nvarchar(50),
    NgaySinh smalldatetime,
    NgayVaoLam smalldatetime,
    ChuyenMon nvarchar(50)
);

CREATE TABLE PHIEUBAODUONG (
    MaPBD char(5) PRIMARY KEY,
    MaXe char(5) FOREIGN KEY REFERENCES XE(MaXe),
    MaKTV char(5) FOREIGN KEY REFERENCES KYTHUATVIEN(MaKTV),
    NgayTiepNhan smalldatetime,
    NgayHoanThanh smalldatetime,
    SoKm int,
    TrangThaiPBD nvarchar(20)
);

CREATE TABLE PHUTUNG (
    MaPT char(5) PRIMARY KEY,
    TenPT nvarchar(50),
    LoaiPT nvarchar(30),
    DVT nvarchar(20),
    DonGia money
);

CREATE TABLE HOADONBD (
    MaHDBD char(5) PRIMARY KEY,
    MaPBD char(5) FOREIGN KEY REFERENCES PHIEUBAODUONG(MaPBD),
    TienCong money,
    TienPhuTung money,
    TongTienTT money,
    NgayThanhToan smalldatetime,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETPT (
    MaHDBD char(5) FOREIGN KEY REFERENCES HOADONBD(MaHDBD),
    MaPT char(5) FOREIGN KEY REFERENCES PHUTUNG(MaPT),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHDBD, MaPT)
);`,
      sampleSeedSql: `
INSERT INTO XE VALUES
  ('XE001', '51G-123.45', N'Toyota', N'Sedan', 2020, N'Nguyễn Văn An'),
  ('XE002', '51H-234.56', N'Honda', N'SUV', 2022, N'Trần Minh Đức'),
  ('XE003', '51K-345.67', N'Toyota', N'SUV', 2023, N'Lê Thị Hương'),
  ('XE004', '51C-456.78', N'Ford', N'Bán tải', 2019, N'Phạm Quốc Hùng'),
  ('XE005', '51G-567.89', N'Mazda', N'Sedan', 2021, N'Võ Thanh Sơn'),
  ('XE006', '51F-678.90', N'VinFast', N'SUV', 2024, N'Hoàng Ngọc Lan');

INSERT INTO KYTHUATVIEN VALUES
  ('KT001', N'Nguyễn Hoàng Long', '1990-04-12', '2018-03-01', N'Động cơ'),
  ('KT002', N'Trần Quang Huy', '1992-08-20', '2019-06-15', N'Điện - Điện tử'),
  ('KT003', N'Lê Văn Tuấn', '1988-11-05', '2017-01-10', N'Động cơ'),
  ('KT004', N'Phạm Hữu Nghĩa', '1995-02-18', '2021-09-01', N'Đồng sơn'),
  ('KT005', N'Đỗ Thành Đạt', '1993-07-25', '2022-04-01', N'Điện - Điện tử');

INSERT INTO PHUTUNG VALUES
  ('PT001', N'Nhớt máy tổng hợp 5W30', N'Bảo dưỡng định kỳ', N'Bình', 450000),
  ('PT002', N'Lọc dầu động cơ', N'Bảo dưỡng định kỳ', N'Cái', 180000),
  ('PT003', N'Lọc gió điều hòa', N'Bảo dưỡng định kỳ', N'Cái', 250000),
  ('PT004', N'Má phanh trước', N'Hệ thống phanh', N'Bộ', 950000),
  ('PT005', N'Bugi Iridium', N'Điện', N'Cái', 320000);

INSERT INTO PHIEUBAODUONG VALUES
  ('PB001', 'XE001', 'KT001', '2025-11-18', '2025-11-20', 35000, N'Hoàn thành'),
  ('PB002', 'XE001', 'KT002', '2025-11-19', '2025-11-20', 36200, N'Hoàn thành'),
  ('PB003', 'XE002', 'KT001', '2025-11-19', '2025-11-20', 22000, N'Hoàn thành'),
  ('PB004', 'XE002', 'KT002', '2025-11-25', '2025-11-26', 22500, N'Hoàn thành'),
  ('PB005', 'XE003', 'KT003', '2025-10-10', '2025-10-12', 15000, N'Hoàn thành'),
  ('PB006', 'XE003', 'KT004', '2025-12-01', '2025-12-03', 18000, N'Hoàn thành'),
  ('PB007', 'XE004', 'KT001', '2024-09-10', '2024-09-12', 60000, N'Hoàn thành'),
  ('PB008', 'XE005', 'KT003', '2025-12-10', NULL, 41000, N'Đang thực hiện');

INSERT INTO HOADONBD VALUES
  ('HB001', 'PB001', 400000, 630000, 1030000, '2025-11-20', N'Đã thanh toán'),
  ('HB002', 'PB002', 300000, 950000, 1250000, '2025-11-20', N'Đã thanh toán'),
  ('HB003', 'PB003', 500000, 1400000, 1900000, '2025-11-20', N'Đã thanh toán'),
  ('HB004', 'PB004', 350000, 320000, 670000, '2025-11-26', N'Đã thanh toán'),
  ('HB005', 'PB005', 300000, 430000, 730000, '2025-10-12', N'Đã thanh toán'),
  ('HB006', 'PB006', 400000, 250000, 650000, '2025-12-03', N'Đã thanh toán');

INSERT INTO CHITIETPT VALUES
  ('HB001', 'PT001', 1, 450000),
  ('HB001', 'PT002', 1, 180000),
  ('HB002', 'PT001', 1, 450000),
  ('HB002', 'PT002', 1, 180000),
  ('HB002', 'PT005', 1, 320000),
  ('HB003', 'PT001', 1, 450000),
  ('HB003', 'PT004', 1, 950000),
  ('HB004', 'PT005', 1, 320000),
  ('HB005', 'PT002', 1, 180000),
  ('HB005', 'PT003', 1, 250000),
  ('HB006', 'PT003', 1, 250000);`,
      hiddenSeedSql: `
INSERT INTO XE VALUES
  ('XE001', '51G-123.45', N'Toyota', N'Sedan', 2020, N'Nguyễn Văn An'),
  ('XE002', '51H-234.56', N'Honda', N'SUV', 2022, N'Trần Minh Đức'),
  ('XE003', '51K-345.67', N'Toyota', N'SUV', 2023, N'Lê Thị Hương'),
  ('XE004', '51C-456.78', N'Ford', N'Bán tải', 2019, N'Phạm Quốc Hùng'),
  ('XE005', '51G-567.89', N'Mazda', N'Sedan', 2023, N'Võ Thanh Sơn'),
  ('XE006', '51F-678.90', N'VinFast', N'SUV', 2024, N'Hoàng Ngọc Lan'),
  ('XE007', '51A-789.01', N'Toyota', N'Bán tải', 2021, N'Đặng Minh Khôi');

INSERT INTO KYTHUATVIEN VALUES
  ('KT001', N'Nguyễn Hoàng Long', '1990-04-12', '2018-03-01', N'Động cơ'),
  ('KT002', N'Trần Quang Huy', '1992-08-20', '2019-06-15', N'Điện - Điện tử'),
  ('KT003', N'Lê Văn Tuấn', '1988-11-05', '2017-01-10', N'Động cơ'),
  ('KT004', N'Phạm Hữu Nghĩa', '1995-02-18', '2021-09-01', N'Đồng sơn'),
  ('KT005', N'Đỗ Thành Đạt', '1993-07-25', '2022-04-01', N'Điện - Điện tử'),
  ('KT006', N'Bùi Quốc Việt', '1991-09-14', '2020-02-01', N'Đồng sơn');

INSERT INTO PHUTUNG VALUES
  ('PT001', N'Nhớt máy tổng hợp 5W30', N'Bảo dưỡng định kỳ', N'Bình', 450000),
  ('PT002', N'Lọc dầu động cơ', N'Bảo dưỡng định kỳ', N'Cái', 180000),
  ('PT003', N'Lọc gió điều hòa', N'Bảo dưỡng định kỳ', N'Cái', 250000),
  ('PT004', N'Má phanh trước', N'Hệ thống phanh', N'Bộ', 950000),
  ('PT005', N'Bugi Iridium', N'Điện', N'Cái', 320000);

INSERT INTO PHIEUBAODUONG VALUES
  ('PB001', 'XE001', 'KT001', '2025-11-18', '2025-11-20', 35000, N'Hoàn thành'),
  ('PB002', 'XE001', 'KT001', '2025-05-10', '2025-05-11', 28000, N'Hoàn thành'),
  ('PB003', 'XE001', 'KT002', '2025-07-12', '2025-07-13', 31000, N'Hoàn thành'),
  ('PB004', 'XE001', 'KT001', '2024-08-10', '2024-08-12', 19000, N'Hoàn thành'),
  ('PB005', 'XE002', 'KT001', '2025-11-19', '2025-11-20', 22000, N'Hoàn thành'),
  ('PB006', 'XE002', 'KT002', '2025-09-05', '2025-09-06', 20000, N'Hoàn thành'),
  ('PB007', 'XE002', 'KT004', '2025-10-01', '2025-10-03', 21000, N'Hoàn thành'),
  ('PB008', 'XE003', 'KT003', '2025-11-19', '2025-11-20', 15000, N'Hoàn thành'),
  ('PB009', 'XE003', 'KT002', '2025-11-19', '2025-11-20', 15500, N'Hoàn thành'),
  ('PB010', 'XE003', 'KT003', '2025-12-01', '2025-12-02', 16200, N'Hoàn thành'),
  ('PB011', 'XE004', 'KT001', '2025-11-18', '2025-11-19', 55000, N'Hoàn thành'),
  ('PB012', 'XE004', 'KT002', '2025-11-20', NULL, 55800, N'Đang thực hiện'),
  ('PB013', 'XE004', 'KT003', '2025-06-05', NULL, 51000, N'Đã hủy'),
  ('PB014', 'XE005', 'KT001', '2024-11-10', '2024-11-12', 14000, N'Hoàn thành'),
  ('PB015', 'XE005', 'KT002', '2025-04-10', '2025-04-12', 18000, N'Hoàn thành'),
  ('PB016', 'XE006', 'KT001', '2025-03-01', '2025-03-02', 8000, N'Hoàn thành'),
  ('PB017', 'XE006', 'KT003', '2025-08-01', '2025-08-02', 12000, N'Hoàn thành'),
  ('PB018', 'XE007', 'KT006', '2024-12-01', '2024-12-03', 42000, N'Hoàn thành'),
  ('PB019', 'XE007', 'KT006', '2025-07-01', NULL, 46000, N'Đã hủy');

INSERT INTO HOADONBD VALUES
  ('HB001', 'PB001', 120000, 1580000, 1700000, '2025-11-20', N'Đã thanh toán'),
  ('HB002', 'PB005', 300000, 1580000, 1880000, '2025-11-20', N'Đã thanh toán'),
  ('HB003', 'PB008', 600000, 1400000, 2000000, '2025-11-20', N'Đã thanh toán'),
  ('HB004', 'PB009', 450000, 750000, 1200000, '2025-11-20', N'Chưa thanh toán'),
  ('HB005', 'PB011', 370000, 430000, 800000, '2025-11-19', N'Đã thanh toán'),
  ('HB006', 'PB002', 120000, 180000, 300000, '2025-11-21', N'Đã thanh toán'),
  ('HB007', 'PB004', 1050000, 450000, 1500000, '2024-08-12', N'Đã thanh toán'),
  ('HB008', 'PB006', 800000, 320000, 1120000, '2025-09-06', N'Đã thanh toán'),
  ('HB009', 'PB016', 1200000, 950000, 2150000, '2025-03-02', N'Đã thanh toán'),
  ('HB010', 'PB017', 650000, 450000, 1100000, '2025-08-02', N'Đã thanh toán');

INSERT INTO CHITIETPT VALUES
  ('HB001', 'PT001', 1, 450000),
  ('HB001', 'PT002', 1, 180000),
  ('HB001', 'PT004', 1, 950000),
  ('HB002', 'PT001', 1, 450000),
  ('HB002', 'PT002', 1, 180000),
  ('HB002', 'PT004', 1, 950000),
  ('HB003', 'PT001', 1, 450000),
  ('HB003', 'PT004', 1, 950000),
  ('HB004', 'PT002', 1, 180000),
  ('HB004', 'PT003', 1, 250000),
  ('HB004', 'PT005', 1, 320000),
  ('HB005', 'PT002', 1, 180000),
  ('HB005', 'PT003', 1, 250000),
  ('HB006', 'PT002', 1, 180000),
  ('HB007', 'PT001', 1, 450000),
  ('HB008', 'PT005', 1, 320000),
  ('HB009', 'PT004', 1, 950000),
  ('HB010', 'PT001', 1, 450000);`,
      zeroInjectSql: `
INSERT INTO KYTHUATVIEN VALUES
  ('Z9001', N'Lâm Văn Rỗng', '1996-05-10', '2024-01-15', N'Động cơ');
INSERT INTO XE VALUES
  ('Z9002', '51Z-900.02', N'Toyota', N'Sedan', 2025, N'Chủ Xe Mới');
INSERT INTO PHUTUNG VALUES
  ('Z9003', N'Nước làm mát', N'Bảo dưỡng định kỳ', N'Bình', 120000);`,
      leafTables: ['CHITIETPT'],
      derivedColumns: ['TienPhuTung', 'TongTienTT', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT02_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Tạo CSDL QLBD với 6 quan hệ, khóa chính và khóa ngoại',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLBD" bao gồm 6 quan hệ: XE, KYTHUATVIEN, PHIEUBAODUONG, PHUTUNG, HOADONBD và CHITIETPT theo đúng bảng mô tả thuộc tính. Khai báo đầy đủ khóa chính và khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE DATABASE QLBD;
GO
USE QLBD;
GO

CREATE TABLE XE (
    MaXe char(5) PRIMARY KEY,
    BienSo varchar(15),
    HangXe nvarchar(30),
    LoaiXe nvarchar(20),
    NamSX int,
    ChuXe nvarchar(50)
);

CREATE TABLE KYTHUATVIEN (
    MaKTV char(5) PRIMARY KEY,
    HoTenKTV nvarchar(50),
    NgaySinh smalldatetime,
    NgayVaoLam smalldatetime,
    ChuyenMon nvarchar(50)
);

CREATE TABLE PHIEUBAODUONG (
    MaPBD char(5) PRIMARY KEY,
    MaXe char(5) FOREIGN KEY REFERENCES XE(MaXe),
    MaKTV char(5) FOREIGN KEY REFERENCES KYTHUATVIEN(MaKTV),
    NgayTiepNhan smalldatetime,
    NgayHoanThanh smalldatetime,
    SoKm int,
    TrangThaiPBD nvarchar(20)
);

CREATE TABLE PHUTUNG (
    MaPT char(5) PRIMARY KEY,
    TenPT nvarchar(50),
    LoaiPT nvarchar(30),
    DVT nvarchar(20),
    DonGia money
);

CREATE TABLE HOADONBD (
    MaHDBD char(5) PRIMARY KEY,
    MaPBD char(5) FOREIGN KEY REFERENCES PHIEUBAODUONG(MaPBD),
    TienCong money,
    TienPhuTung money,
    TongTienTT money,
    NgayThanhToan smalldatetime,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETPT (
    MaHDBD char(5) FOREIGN KEY REFERENCES HOADONBD(MaHDBD),
    MaPT char(5) FOREIGN KEY REFERENCES PHUTUNG(MaPT),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHDBD, MaPT)
);`,
        hint: 'Tạo lần lượt XE, KYTHUATVIEN, PHUTUNG trước, sau đó đến PHIEUBAODUONG, HOADONBD và cuối cùng là CHITIETPT với khóa chính tổ hợp (MaHDBD, MaPT).',
        trapWarning:
          'Bảng CHITIETPT có khóa chính gồm 2 cột (MaHDBD, MaPT) đồng thời là 2 khóa ngoại trỏ về HOADONBD(MaHDBD) và PHUTUNG(MaPT).',
      },
      {
        id: 'LT02_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['PHUTUNG'],
        strictNull: false,
        title: 'Ràng buộc Đơn giá phụ tùng từ 20,000 đến 50,000,000 VNĐ',
        prompt:
          'Hiện thực ràng buộc toàn vẹn: Đơn giá của mỗi phụ tùng (DonGia) có giá trị từ 20,000 VNĐ đến 50,000,000 VNĐ.',
        starterSql: '',
        solutionSql: `ALTER TABLE PHUTUNG
ADD CONSTRAINT CK_PHUTUNG_DonGia CHECK (DonGia BETWEEN 20000 AND 50000000);`,
        hint: 'Dùng CHECK (DonGia BETWEEN 20000 AND 50000000) hoặc CHECK (DonGia >= 20000 AND DonGia <= 50000000) trên bảng PHUTUNG.',
        trapWarning:
          '"Từ 20,000 đến 50,000,000" bao gồm cả hai mốc biên 20000 và 50000000; chú ý đếm đủ số chữ số 0!',
        checkTests: [
          {
            name: 'Chấp nhận biên dưới DonGia = 20,000',
            sql: "INSERT INTO PHUTUNG VALUES ('PT901', N'Ốc xả nhớt', N'Bảo dưỡng định kỳ', N'Cái', 20000);",
          },
          {
            name: 'Chấp nhận biên trên DonGia = 50,000,000',
            sql: "INSERT INTO PHUTUNG VALUES ('PT902', N'Hộp số tự động', N'Động cơ', N'Bộ', 50000000);",
          },
          {
            name: 'Chấp nhận giá trị giữa DonGia = 450,000',
            sql: "INSERT INTO PHUTUNG VALUES ('PT903', N'Dây curoa', N'Bảo dưỡng định kỳ', N'Cái', 450000);",
          },
          {
            name: 'Chặn biên dưới -1: DonGia = 19,999',
            sql: "INSERT INTO PHUTUNG VALUES ('PT904', N'Vòng đệm', N'Bảo dưỡng định kỳ', N'Cái', 19999);",
          },
          {
            name: 'Chặn biên trên +1: DonGia = 50,000,001',
            sql: "INSERT INTO PHUTUNG VALUES ('PT905', N'Động cơ V8', N'Động cơ', N'Bộ', 50000001);",
          },
          {
            name: 'Chặn UPDATE DonGia = 0',
            sql: "UPDATE PHUTUNG SET DonGia = 0 WHERE MaPT = 'PT001';",
          },
        ],
      },
      {
        id: 'LT02_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['XE'],
        strictNull: false,
        title: "Ràng buộc Loại xe thuộc {'Sedan', 'SUV', 'Bán tải'}",
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Loại xe (LoaiXe) chỉ nhận một trong các giá trị ‘Sedan’, ‘SUV’ hoặc ‘Bán tải’.",
        starterSql: '',
        solutionSql: `ALTER TABLE XE
ADD CONSTRAINT CK_XE_LoaiXe CHECK (LoaiXe IN (N'Sedan', N'SUV', N'Bán tải'));`,
        hint: "Dùng ALTER TABLE XE ADD CONSTRAINT ... CHECK (LoaiXe IN (N'Sedan', N'SUV', N'Bán tải')).",
        trapWarning:
          "Chuỗi 'Bán tải' có dấu tiếng Việt nên cần tiền tố N và viết chính xác chính tả.",
        checkTests: [
          {
            name: "Chấp nhận 'Sedan'",
            sql: "INSERT INTO XE VALUES ('XE901', '51A-901.01', N'Toyota', N'Sedan', 2023, N'Khách A');",
          },
          {
            name: "Chấp nhận 'SUV'",
            sql: "INSERT INTO XE VALUES ('XE902', '51A-902.02', N'Honda', N'SUV', 2023, N'Khách B');",
          },
          {
            name: "Chấp nhận 'Bán tải'",
            sql: "INSERT INTO XE VALUES ('XE903', '51C-903.03', N'Ford', N'Bán tải', 2023, N'Khách C');",
          },
          {
            name: "Chặn giá trị ngoài danh mục 'Hatchback'",
            sql: "INSERT INTO XE VALUES ('XE904', '51A-904.04', N'Mazda', N'Hatchback', 2023, N'Khách D');",
          },
          {
            name: "Chặn chuỗi sai dấu 'Ban tai'",
            sql: "INSERT INTO XE VALUES ('XE905', '51C-905.05', N'Ford', N'Ban tai', 2023, N'Khách E');",
          },
          {
            name: "Chặn UPDATE sang 'MPV'",
            sql: "UPDATE XE SET LoaiXe = N'MPV' WHERE MaXe = 'XE001';",
          },
        ],
      },
      {
        id: 'LT02_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger FOR UPDATE: ThanhTien = SoLuong * DonGia trên CHITIETPT',
        prompt:
          'Thành tiền của mỗi phụ tùng đã sử dụng (ThanhTien) trong chi tiết phụ tùng được tính bằng số lượng đã sử dụng (SoLuong) nhân với đơn giá (DonGia) của phụ tùng đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác sửa một chi tiết phụ tùng.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETPT_Update
ON CHITIETPT
FOR UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM inserted i
        JOIN PHUTUNG pt ON i.MaPT = pt.MaPT
        WHERE i.ThanhTien <> i.SoLuong * pt.DonGia
    )
    BEGIN
        RAISERROR(N'Thành tiền phải bằng Số lượng nhân Đơn giá phụ tùng!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        alternateOracleSqls: [
          `CREATE TRIGGER TRG_CHITIETPT_Update_Auto
ON CHITIETPT
FOR UPDATE
AS
BEGIN
    UPDATE CHITIETPT
    SET ThanhTien = SoLuong * (
        SELECT pt.DonGia
        FROM PHUTUNG pt
        WHERE pt.MaPT = CHITIETPT.MaPT
    )
    WHERE EXISTS (
        SELECT 1
        FROM inserted i
        WHERE i.MaHDBD = CHITIETPT.MaHDBD
          AND i.MaPT = CHITIETPT.MaPT
    );
END;`,
        ],
        hint: 'Hệ thống chấm chấp nhận CẢ 2 trường phái chuẩn UIT: Cách 1 (IF EXISTS kiểm tra i.ThanhTien <> i.SoLuong * pt.DonGia rồi ROLLBACK TRANSACTION) hoặc Cách 2 (tự động UPDATE lại ThanhTien = SoLuong * DonGia cho mọi dòng trong inserted).',
        trapWarning:
          'Chú ý thao tác đề yêu cầu là SỬA (FOR UPDATE), và luôn xử lý theo tập hợp (set-based trên bảng inserted) để không lỗi khi lệnh UPDATE sửa nhiều dòng cùng lúc!',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: sửa đồng bộ PT001 (450,000) SoLuong = 3, ThanhTien = 1,350,000',
            actions: [
              "UPDATE CHITIETPT SET SoLuong = 3, ThanhTien = 1350000 WHERE MaHDBD = 'HB001' AND MaPT = 'PT001';",
            ],
          },
          {
            name: 'Biên hợp lệ SoLuong = 2: sửa đồng bộ PT002 (180,000) ThanhTien = 360,000',
            actions: [
              "UPDATE CHITIETPT SET SoLuong = 2, ThanhTien = 360000 WHERE MaHDBD = 'HB001' AND MaPT = 'PT002';",
            ],
          },
          {
            name: 'Vi phạm lệch 1 đơn vị: PT001 SoLuong = 3 nhưng ThanhTien = 1,349,999',
            actions: [
              "UPDATE CHITIETPT SET SoLuong = 3, ThanhTien = 1349999 WHERE MaHDBD = 'HB001' AND MaPT = 'PT001';",
            ],
          },
          {
            name: 'Vi phạm chỉ sửa SoLuong = 4 mà không cập nhật ThanhTien',
            actions: [
              "UPDATE CHITIETPT SET SoLuong = 4 WHERE MaHDBD = 'HB002' AND MaPT = 'PT005';",
            ],
          },
          {
            name: 'Đa dòng batch TẤT CẢ hợp lệ trên 2 hóa đơn (nhân đôi SoLuong và ThanhTien)',
            actions: [
              "UPDATE CHITIETPT SET SoLuong = SoLuong * 2, ThanhTien = ThanhTien * 2 WHERE MaHDBD IN ('HB001', 'HB002');",
            ],
          },
          {
            name: 'Đa dòng batch: dòng đầu đúng + dòng sau sai trên HB001 (PT001 đúng 900k, PT002 sai)',
            actions: [
              "UPDATE CHITIETPT SET SoLuong = 2, ThanhTien = 900000 WHERE MaHDBD = 'HB001';",
            ],
          },
          {
            name: 'Đa dòng batch: dòng đầu sai + dòng sau đúng trên HB001 (bắt bẫy biến đơn @var đọc dòng cuối)',
            actions: [
              "UPDATE CHITIETPT SET SoLuong = 2, ThanhTien = 360000 WHERE MaHDBD = 'HB001';",
            ],
          },
        ],
      },
      {
        id: 'LT02_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Kỹ thuật viên chuyên môn 'Động cơ' và các xe tiếp nhận năm 2025",
        prompt:
          "Liệt kê thông tin các kỹ thuật viên (mã, họ tên) thuộc chuyên môn ‘Động cơ’ cùng với thông tin các xe (mã xe, biển số, hãng xe) mà kỹ thuật viên đó đã tiếp nhận bảo dưỡng trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT ktv.MaKTV, ktv.HoTenKTV, x.MaXe, x.BienSo, x.HangXe
FROM KYTHUATVIEN ktv
JOIN PHIEUBAODUONG p ON ktv.MaKTV = p.MaKTV
JOIN XE x ON p.MaXe = x.MaXe
WHERE ktv.ChuyenMon = N'Động cơ'
  AND YEAR(p.NgayTiepNhan) = 2025;`,
        hint: 'Kết 3 bảng KYTHUATVIEN - PHIEUBAODUONG - XE, lọc ChuyenMon = N\'Động cơ\', YEAR(NgayTiepNhan) = 2025 và dùng DISTINCT.',
        trapWarning:
          'Kiểm tra đúng đủ 5 cột theo thứ tự: MaKTV, HoTenKTV, MaXe, BienSo, HangXe và dùng DISTINCT vì cùng 1 kỹ thuật viên có thể tiếp nhận cùng 1 xe nhiều lần trong năm 2025.',
      },
      {
        id: 'LT02_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'INTERSECT',
        ordered: false,
        title: "Phép Giao: Xe NamSX >= 2020 được bảo dưỡng bởi CẢ 'Động cơ' và 'Điện - Điện tử' năm 2025",
        prompt:
          "Liệt kê các xe (mã xe, biển số) có năm sản xuất từ 2020 trở về sau và được bảo dưỡng bởi kỹ thuật viên thuộc cả hai chuyên môn ‘Động cơ’ và ‘Điện - Điện tử’ trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT x.MaXe, x.BienSo
FROM XE x
JOIN PHIEUBAODUONG p ON x.MaXe = p.MaXe
JOIN KYTHUATVIEN ktv ON p.MaKTV = ktv.MaKTV
WHERE x.NamSX >= 2020
  AND YEAR(p.NgayTiepNhan) = 2025
  AND ktv.ChuyenMon = N'Động cơ'
INTERSECT
SELECT x.MaXe, x.BienSo
FROM XE x
JOIN PHIEUBAODUONG p ON x.MaXe = p.MaXe
JOIN KYTHUATVIEN ktv ON p.MaKTV = ktv.MaKTV
WHERE x.NamSX >= 2020
  AND YEAR(p.NgayTiepNhan) = 2025
  AND ktv.ChuyenMon = N'Điện - Điện tử';`,
        hint: 'Dùng INTERSECT giao 2 tập xe (NamSX >= 2020, năm tiếp nhận 2025): một nhánh chuyên môn Động cơ, một nhánh chuyên môn Điện - Điện tử.',
        trapWarning:
          'Chú ý 3 bẫy: "từ 2020 trở về sau" là >= 2020; không viết ChuyenMon = N\'Động cơ\' AND ChuyenMon = N\'Điện - Điện tử\' trong cùng 1 WHERE; và nhớ lọc YEAR(NgayTiepNhan) = 2025 ở CẢ hai nhánh!',
      },
      {
        id: 'LT02_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'PHÉP CHIA',
        ordered: false,
        title: "Phép chia: Phụ tùng 'Bảo dưỡng định kỳ' có trong TẤT CẢ hóa đơn đã thanh toán ngày 20/11/2025",
        prompt:
          "Tìm thông tin các phụ tùng (mã, tên phụ tùng) thuộc loại ‘Bảo dưỡng định kỳ’ có trong chi tiết của tất cả các hóa đơn bảo dưỡng thanh toán vào ngày 20/11/2025 và đã được thanh toán.",
        starterSql: '',
        solutionSql: `SELECT pt.MaPT, pt.TenPT
FROM PHUTUNG pt
WHERE pt.LoaiPT = N'Bảo dưỡng định kỳ'
  AND EXISTS (
      SELECT 1
      FROM HOADONBD hd
      WHERE hd.NgayThanhToan = '20/11/2025'
        AND hd.TinhTrangTT = N'Đã thanh toán'
  )
  AND NOT EXISTS (
      SELECT 1
      FROM HOADONBD hd
      WHERE hd.NgayThanhToan = '20/11/2025'
        AND hd.TinhTrangTT = N'Đã thanh toán'
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETPT ct
            WHERE ct.MaPT = pt.MaPT
              AND ct.MaHDBD = hd.MaHDBD
        )
  );`,
        hint: 'Xác định đúng vai trò phép chia: Tập bị chia là PHUTUNG (LoaiPT = N\'Bảo dưỡng định kỳ\'), tập chia là HOADONBD (NgayThanhToan = \'20/11/2025\' AND TinhTrangTT = N\'Đã thanh toán\').',
        trapWarning:
          'Đừng quên lọc TinhTrangTT = N\'Đã thanh toán\' trên tập chia HOADONBD — hóa đơn lập ngày 20/11/2025 nhưng Chưa thanh toán không nằm trong tập chia!',
      },
      {
        id: 'LT02_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN',
        ordered: false,
        title: "Với mỗi kỹ thuật viên, đếm số lượt bảo dưỡng xe 'Toyota' hoàn thành năm 2025",
        prompt:
          "Với mỗi kỹ thuật viên, hãy cho biết số lượt bảo dưỡng các xe thuộc hãng ‘Toyota’ có trạng thái phiếu ‘Hoàn thành’ trong năm 2025 (theo ngày tiếp nhận). Thông tin hiển thị: Mã kỹ thuật viên, họ tên kỹ thuật viên, số lượt.",
        starterSql: '',
        solutionSql: `SELECT ktv.MaKTV, ktv.HoTenKTV, COUNT(x.MaXe) AS SoLuot
FROM KYTHUATVIEN ktv
LEFT JOIN PHIEUBAODUONG p
  ON ktv.MaKTV = p.MaKTV
  AND p.TrangThaiPBD = N'Hoàn thành'
  AND YEAR(p.NgayTiepNhan) = 2025
LEFT JOIN XE x
  ON p.MaXe = x.MaXe
  AND x.HangXe = N'Toyota'
GROUP BY ktv.MaKTV, ktv.HoTenKTV;`,
        hint: 'Dùng chuỗi 2 LEFT JOIN từ KYTHUATVIEN -> PHIEUBAODUONG -> XE (đặt điều kiện lọc ở ON) rồi đếm COUNT(x.MaXe) — hoặc gom PHIEUBAODUONG JOIN XE (lọc Toyota, Hoàn thành, 2025) thành bảng con rồi LEFT JOIN với KYTHUATVIEN.',
        trapWarning:
          'Bẫy cực hiểm: Nếu dùng 2 LEFT JOIN liên tiếp mà lại đếm COUNT(p.MaPBD), những phiếu bảo dưỡng xe Honda/Ford vẫn bị đếm (vì p.MaPBD khác NULL trong khi x.MaXe là NULL)! Bắt buộc đếm COUNT(x.MaXe) và KHÔNG dùng COUNT(DISTINCT x.MaXe) vì đề hỏi "số lượt".',
      },
      {
        id: 'LT02_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: "Trong các xe có >= 2 lần bảo dưỡng 'Hoàn thành', tìm xe tổng tiền thanh toán 2025 ít nhất",
        prompt:
          "Trong các xe có số lần bảo dưỡng ở trạng thái ‘Hoàn thành’ từ 2 lần trở lên, tìm xe (mã xe, biển số) có tổng số tiền đã thanh toán cho các hóa đơn trong năm 2025 ít nhất.",
        starterSql: '',
        solutionSql: `SELECT TOP 1 WITH TIES x.MaXe, x.BienSo
FROM XE x
JOIN PHIEUBAODUONG p ON x.MaXe = p.MaXe
JOIN HOADONBD hd ON p.MaPBD = hd.MaPBD
WHERE hd.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(hd.NgayThanhToan) = 2025
  AND x.MaXe IN (
      SELECT MaXe
      FROM PHIEUBAODUONG
      WHERE TrangThaiPBD = N'Hoàn thành'
      GROUP BY MaXe
      HAVING COUNT(MaPBD) >= 2
  )
GROUP BY x.MaXe, x.BienSo
ORDER BY SUM(hd.TongTienTT) ASC;`,
        hint: 'Subquery lọc tập xe có >= 2 phiếu trạng thái Hoàn thành trực tiếp từ PHIEUBAODUONG; truy vấn ngoài cộng tổng TongTienTT của các hóa đơn Đã thanh toán năm 2025 và lấy TOP 1 WITH TIES ... ORDER BY SUM(hd.TongTienTT) ASC.',
        trapWarning:
          'Nhớ dùng WITH TIES (hoặc <= ALL) để không bỏ sót các xe đồng hạng ít nhất, và lọc đủ cả TinhTrangTT = N\'Đã thanh toán\' lẫn YEAR(hd.NgayThanhToan) = 2025!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT03: QLKS — QUẢN LÝ KHÁCH SẠN
  // =========================================================================
  {
    id: 'LT03',
    code: 'ĐỀ LT03',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý khách sạn',
    dbName: 'QLKS',
    highlights: [
      'CHECK khoảng giá GiaPhong 300,000–50,000,000 & miền LoaiPhong',
      'Trigger FOR DELETE cập nhật TienDichVu = ISNULL(SUM(ThanhTien), 0)',
      'Phép Giao khách Việt Nam đặt CẢ Deluxe & Suite + Phép chia Ẩm thực <= 200k',
      'Lồng 2 tầng TOP WITH TIES: Đặt phòng nhiều nhất & thanh toán > 10 triệu',
    ],
    pdfPath: 'Bo_De_Luyen_Tap_UIT/De_Luyen_Tap_CSDL_TH_UIT_DeLT03_QLKS.pdf',
    schema: {
      id: 'QLKS',
      name: 'Quản lý khách sạn (QLKS)',
      shortName: 'QL Khách sạn',
      description:
        'Lưu trữ thông tin phòng khách sạn, khách hàng, phiếu đặt phòng, dịch vụ khách sạn, hóa đơn thanh toán và chi tiết dịch vụ sử dụng.',
      tables: [
        {
          name: 'PHONG',
          description: 'Lưu trữ thông tin Phòng khách sạn',
          columns: [
            { name: 'MaPhong', type: 'char(5)', pk: true, desc: 'Mã phòng khách sạn' },
            { name: 'TenPhong', type: 'nvarchar(50)', desc: 'Tên phòng khách sạn' },
            { name: 'LoaiPhong', type: 'nvarchar(20)', desc: 'Loại phòng (Standard, Deluxe, Suite)' },
            { name: 'SucChua', type: 'int', desc: 'Sức chứa tối đa (người)' },
            { name: 'GiaPhong', type: 'money', desc: 'Giá thuê phòng mỗi đêm (VNĐ)' },
            { name: 'TinhTrangPhong', type: 'nvarchar(20)', desc: 'Tình trạng phòng (Trống, Đang sử dụng, Bảo trì)' },
          ],
        },
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'CCCD', type: 'nvarchar(15)', desc: 'Số căn cước công dân / hộ chiếu' },
            { name: 'QuocTich', type: 'nvarchar(50)', desc: 'Quốc tịch của khách hàng' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên lạc' },
            { name: 'DiemTichLuy', type: 'int', desc: 'Điểm tích lũy thành viên' },
          ],
        },
        {
          name: 'DATPHONG',
          description: 'Lưu trữ thông tin Phiếu đặt phòng',
          columns: [
            { name: 'MaDP', type: 'char(5)', pk: true, desc: 'Mã phiếu đặt phòng' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng đặt phòng' },
            { name: 'MaPhong', type: 'char(5)', fk: 'PHONG(MaPhong)', desc: 'Mã phòng được đặt' },
            { name: 'NgayNhan', type: 'smalldatetime', desc: 'Ngày nhận phòng' },
            { name: 'NgayTra', type: 'smalldatetime', desc: 'Ngày trả phòng' },
            { name: 'TrangThaiDP', type: 'nvarchar(20)', desc: 'Trạng thái (Đã đặt, Đang ở, Đã trả phòng, Đã hủy)' },
          ],
        },
        {
          name: 'DICHVU',
          description: 'Lưu trữ thông tin Dịch vụ khách sạn',
          columns: [
            { name: 'MaDV', type: 'char(5)', pk: true, desc: 'Mã dịch vụ' },
            { name: 'TenDV', type: 'nvarchar(50)', desc: 'Tên dịch vụ (Ăn sáng, Giặt ủi, Spa, Đưa đón,...)' },
            { name: 'LoaiDV', type: 'nvarchar(30)', desc: 'Loại dịch vụ (Ẩm thực, Thư giãn, Tiện ích)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá dịch vụ (VNĐ)' },
          ],
        },
        {
          name: 'HOADON',
          description: 'Lưu trữ thông tin Hóa đơn thanh toán',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, desc: 'Mã hóa đơn' },
            { name: 'MaDP', type: 'char(5)', fk: 'DATPHONG(MaDP)', desc: 'Mã phiếu đặt phòng' },
            { name: 'TienPhong', type: 'money', desc: 'Số tiền thuê phòng (VNĐ)' },
            { name: 'TienDichVu', type: 'money', desc: 'Số tiền dịch vụ đã sử dụng (VNĐ)' },
            { name: 'TongTien', type: 'money', desc: 'Tổng tiền thanh toán = Tiền phòng + Tiền dịch vụ' },
            { name: 'NgayLapHD', type: 'smalldatetime', desc: 'Ngày lập hóa đơn' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)' },
          ],
        },
        {
          name: 'CHITIETDV',
          description: 'Lưu trữ thông tin chi tiết dịch vụ sử dụng trong hóa đơn',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, fk: 'HOADON(MaHD)', desc: 'Mã hóa đơn' },
            { name: 'MaDV', type: 'char(5)', pk: true, fk: 'DICHVU(MaDV)', desc: 'Mã dịch vụ đã sử dụng' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng dịch vụ đã sử dụng' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền của dịch vụ đã sử dụng' },
          ],
        },
      ],
      ddlSql: `
CREATE TABLE PHONG (
    MaPhong char(5) PRIMARY KEY,
    TenPhong nvarchar(50),
    LoaiPhong nvarchar(20),
    SucChua int,
    GiaPhong money,
    TinhTrangPhong nvarchar(20)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(15),
    QuocTich nvarchar(50),
    SoDT varchar(15),
    DiemTichLuy int
);

CREATE TABLE DATPHONG (
    MaDP char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaPhong char(5) FOREIGN KEY REFERENCES PHONG(MaPhong),
    NgayNhan smalldatetime,
    NgayTra smalldatetime,
    TrangThaiDP nvarchar(20)
);

CREATE TABLE DICHVU (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money
);

CREATE TABLE HOADON (
    MaHD char(5) PRIMARY KEY,
    MaDP char(5) FOREIGN KEY REFERENCES DATPHONG(MaDP),
    TienPhong money,
    TienDichVu money,
    TongTien money,
    NgayLapHD smalldatetime,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETDV (
    MaHD char(5) FOREIGN KEY REFERENCES HOADON(MaHD),
    MaDV char(5) FOREIGN KEY REFERENCES DICHVU(MaDV),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaDV)
);`,
      sampleSeedSql: `
INSERT INTO PHONG VALUES
  ('PH001', N'Phòng Standard 101', N'Standard', 2, 800000, N'Trống'),
  ('PH002', N'Phòng Deluxe 201', N'Deluxe', 2, 1500000, N'Trống'),
  ('PH003', N'Phòng Deluxe 202', N'Deluxe', 3, 2000000, N'Đang sử dụng'),
  ('PH004', N'Phòng Deluxe 203', N'Deluxe', 2, 2500000, N'Trống'),
  ('PH005', N'Phòng Suite 301', N'Suite', 4, 4500000, N'Trống'),
  ('PH006', N'Phòng Suite 302', N'Suite', 4, 6000000, N'Bảo trì');

INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Thành Trung', N'079201112233', N'Việt Nam', '0911111101', 520),
  ('KH002', N'Trần Minh Châu', N'079302223344', N'Việt Nam', '0911111102', 310),
  ('KH003', N'Lê Anh Khoa', N'079200334455', N'Việt Nam', '0911111103', 150),
  ('KH004', N'Phạm Thị Mỹ Linh', N'079301445566', N'Việt Nam', '0911111104', 80),
  ('KH005', N'Tanaka Hiroshi', N'JP88776655', N'Nhật Bản', '0911111105', 400),
  ('KH006', N'Kim Min-ji', N'KR99887766', N'Hàn Quốc', '0911111106', 200);

INSERT INTO DICHVU VALUES
  ('DV001', N'Buffet sáng', N'Ẩm thực', 150000),
  ('DV002', N'Cà phê sữa đá', N'Ẩm thực', 80000),
  ('DV003', N'Set ăn trưa Việt', N'Ẩm thực', 200000),
  ('DV004', N'Tiệc tối hải sản', N'Ẩm thực', 450000),
  ('DV005', N'Massage thư giãn', N'Thư giãn', 350000),
  ('DV006', N'Giặt ủi nhanh', N'Tiện ích', 120000);

INSERT INTO DATPHONG VALUES
  ('DP001', 'KH001', 'PH003', '2025-03-01', '2025-03-03', N'Đã trả phòng'),
  ('DP002', 'KH001', 'PH005', '2025-05-10', '2025-05-12', N'Đã trả phòng'),
  ('DP003', 'KH001', 'PH002', '2025-07-01', '2025-07-02', N'Đã trả phòng'),
  ('DP004', 'KH002', 'PH004', '2025-04-15', '2025-04-17', N'Đã trả phòng'),
  ('DP005', 'KH002', 'PH005', '2025-08-20', '2025-08-21', N'Đang ở'),
  ('DP006', 'KH003', 'PH001', '2025-06-05', '2025-06-07', N'Đã hủy'),
  ('DP007', 'KH005', 'PH003', '2025-02-10', '2025-02-12', N'Đã trả phòng'),
  ('DP008', 'KH005', 'PH005', '2024-12-28', '2025-01-02', N'Đã trả phòng');

INSERT INTO HOADON VALUES
  ('HD001', 'DP001', 4000000, 580000, 4580000, '2025-03-03', N'Đã thanh toán'),
  ('HD002', 'DP002', 9000000, 350000, 9350000, '2025-05-12', N'Đã thanh toán'),
  ('HD003', 'DP003', 1500000, 120000, 1620000, '2025-07-02', N'Đã thanh toán'),
  ('HD004', 'DP004', 5000000, 550000, 5550000, '2025-04-17', N'Đã thanh toán'),
  ('HD005', 'DP007', 4000000, 230000, 4230000, '2025-02-12', N'Đã thanh toán'),
  ('HD006', 'DP008', 9000000, 450000, 9450000, '2024-12-31', N'Đã thanh toán');

INSERT INTO CHITIETDV VALUES
  ('HD001', 'DV001', 2, 300000),
  ('HD001', 'DV002', 1, 80000),
  ('HD001', 'DV003', 1, 200000),
  ('HD002', 'DV005', 1, 350000),
  ('HD003', 'DV006', 1, 120000),
  ('HD004', 'DV001', 1, 150000),
  ('HD004', 'DV002', 1, 80000),
  ('HD004', 'DV003', 1, 200000),
  ('HD004', 'DV006', 1, 120000),
  ('HD005', 'DV001', 1, 150000),
  ('HD005', 'DV002', 1, 80000),
  ('HD006', 'DV004', 1, 450000);`,
      hiddenSeedSql: `
INSERT INTO PHONG VALUES
  ('PH001', N'Phòng Standard 101', N'Standard', 2, 800000, N'Trống'),
  ('PH002', N'Phòng Deluxe 201', N'Deluxe', 2, 1500000, N'Trống'),
  ('PH003', N'Phòng Deluxe 202', N'Deluxe', 3, 2000000, N'Đang sử dụng'),
  ('PH004', N'Phòng Deluxe 203', N'Deluxe', 2, 2500000, N'Trống'),
  ('PH005', N'Phòng Suite 301', N'Suite', 4, 4500000, N'Trống'),
  ('PH006', N'Phòng Suite 302', N'Suite', 4, 5500000, N'Trống'),
  ('PH007', N'Phòng Deluxe 204', N'Deluxe', 2, 1501000, N'Trống');

INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Thành Trung', N'079201112233', N'Việt Nam', '0911111101', 520),
  ('KH002', N'Trần Minh Châu', N'079302223344', N'Việt Nam', '0911111102', 410),
  ('KH003', N'Lê Anh Khoa', N'079200334455', N'Việt Nam', '0911111103', 350),
  ('KH004', N'Phạm Thị Mỹ Linh', N'079301445566', N'Việt Nam', '0911111104', 280),
  ('KH005', N'Võ Hoàng Sơn', N'079205556677', N'Việt Nam', '0911111105', 190),
  ('KH006', N'Đỗ Ngọc Ánh', N'079306667788', N'Việt Nam', '0911111106', 50),
  ('KH007', N'Huỳnh Quốc Đạt', N'079207778899', N'Việt Nam', '0911111107', 90),
  ('KH008', N'Tanaka Hiroshi', N'JP88776655', N'Nhật Bản', '0911111108', 600);

INSERT INTO DICHVU VALUES
  ('DV001', N'Buffet sáng', N'Ẩm thực', 150000),
  ('DV002', N'Cà phê sữa đá', N'Ẩm thực', 80000),
  ('DV003', N'Set ăn trưa Việt', N'Ẩm thực', 200000),
  ('DV004', N'Tiệc tối hải sản', N'Ẩm thực', 350000),
  ('DV005', N'Giặt ủi nhanh', N'Tiện ích', 120000),
  ('DV006', N'Xông hơi thảo dược', N'Thư giãn', 180000);

INSERT INTO DATPHONG VALUES
  ('DP001', 'KH001', 'PH003', '2025-02-10', '2025-02-12', N'Đã trả phòng'),
  ('DP002', 'KH001', 'PH005', '2025-04-05', '2025-04-07', N'Đã trả phòng'),
  ('DP003', 'KH001', 'PH003', '2025-07-01', '2025-07-02', N'Đã trả phòng'),
  ('DP004', 'KH002', 'PH004', '2025-03-10', '2025-03-12', N'Đã trả phòng'),
  ('DP005', 'KH002', 'PH005', '2025-06-15', '2025-06-16', N'Đã trả phòng'),
  ('DP006', 'KH002', 'PH007', '2025-09-01', '2025-09-02', N'Đã trả phòng'),
  ('DP007', 'KH003', 'PH004', '2025-02-20', '2025-02-22', N'Đã trả phòng'),
  ('DP008', 'KH003', 'PH004', '2025-05-20', '2025-05-22', N'Đã trả phòng'),
  ('DP009', 'KH003', 'PH002', '2025-12-30', '2026-01-02', N'Đã đặt'),
  ('DP010', 'KH004', 'PH004', '2025-03-01', '2025-03-04', N'Đã trả phòng'),
  ('DP011', 'KH004', 'PH004', '2025-08-01', '2025-08-04', N'Đã trả phòng'),
  ('DP012', 'KH005', 'PH003', '2024-12-30', '2025-01-03', N'Đã trả phòng'),
  ('DP013', 'KH005', 'PH005', '2025-04-12', '2025-04-14', N'Đã trả phòng'),
  ('DP014', 'KH007', 'PH001', '2025-05-01', '2025-05-03', N'Đã hủy'),
  ('DP015', 'KH007', 'PH002', '2025-10-10', '2025-10-12', N'Đang ở'),
  ('DP016', 'KH008', 'PH003', '2025-05-15', '2025-05-17', N'Đã trả phòng'),
  ('DP017', 'KH008', 'PH006', '2025-09-15', '2025-09-17', N'Đã trả phòng');

INSERT INTO HOADON VALUES
  ('HD001', 'DP001', 4000000, 550000, 4550000, '2025-02-12', N'Đã thanh toán'),
  ('HD002', 'DP002', 6000000, 530000, 6530000, '2025-04-07', N'Đã thanh toán'),
  ('HD003', 'DP003', 1420000, 0, 1420000, '2025-07-02', N'Đã thanh toán'),
  ('HD004', 'DP004', 5000000, 430000, 5430000, '2025-03-12', N'Đã thanh toán'),
  ('HD005', 'DP005', 4269000, 0, 4269000, '2025-06-16', N'Đã thanh toán'),
  ('HD006', 'DP006', 1501000, 0, 1501000, '2025-09-02', N'Đã thanh toán'),
  ('HD007', 'DP007', 5000000, 0, 5000000, '2025-02-22', N'Đã thanh toán'),
  ('HD008', 'DP008', 5000000, 0, 5000000, '2025-05-22', N'Đã thanh toán'),
  ('HD009', 'DP009', 2070000, 430000, 2500000, '2025-12-30', N'Chưa thanh toán'),
  ('HD010', 'DP009', 2000000, 0, 2000000, '2026-01-02', N'Đã thanh toán'),
  ('HD011', 'DP010', 4000000, 0, 4000000, '2025-03-04', N'Đã thanh toán'),
  ('HD012', 'DP010', 3500000, 0, 3500000, '2025-03-04', N'Đã thanh toán'),
  ('HD013', 'DP011', 6500000, 0, 6500000, '2025-08-04', N'Đã thanh toán'),
  ('HD014', 'DP012', 4000000, 430000, 4430000, '2024-12-31', N'Đã thanh toán'),
  ('HD015', 'DP013', 9000000, 0, 9000000, '2025-04-14', N'Đã thanh toán'),
  ('HD016', 'DP016', 4000000, 0, 4000000, '2025-05-17', N'Đã thanh toán'),
  ('HD017', 'DP017', 11000000, 0, 11000000, '2025-09-17', N'Đã thanh toán');

INSERT INTO CHITIETDV VALUES
  ('HD001', 'DV001', 1, 150000),
  ('HD001', 'DV002', 1, 80000),
  ('HD001', 'DV003', 1, 200000),
  ('HD001', 'DV005', 1, 120000),
  ('HD002', 'DV001', 1, 150000),
  ('HD002', 'DV002', 1, 80000),
  ('HD002', 'DV005', 1, 120000),
  ('HD002', 'DV006', 1, 180000),
  ('HD004', 'DV001', 1, 150000),
  ('HD004', 'DV002', 1, 80000),
  ('HD004', 'DV003', 1, 200000),
  ('HD009', 'DV001', 1, 150000),
  ('HD009', 'DV002', 1, 80000),
  ('HD009', 'DV003', 1, 200000),
  ('HD014', 'DV001', 1, 150000),
  ('HD014', 'DV002', 1, 80000),
  ('HD014', 'DV003', 1, 200000);`,
      zeroInjectSql: `
INSERT INTO KHACHHANG VALUES
  ('Z9001', N'Lý Văn Rỗng', N'079209991101', N'Việt Nam', '0919991101', 0),
  ('Z9002', N'Vũ Thị Null', NULL, N'Việt Nam', '0919991102', 10);
INSERT INTO PHONG VALUES
  ('Z9003', N'Phòng Deluxe 299', N'Deluxe', 2, 2200000, N'Trống');`,
      leafTables: ['CHITIETDV', 'HOADON', 'DATPHONG'],
      derivedColumns: ['TienPhong', 'TienDichVu', 'TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT03_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Tạo CSDL QLKS với 6 quan hệ, khóa chính và khóa ngoại',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLKS" bao gồm 6 quan hệ: PHONG, KHACHHANG, DATPHONG, DICHVU, HOADON và CHITIETDV theo đúng bảng mô tả thuộc tính. Khai báo đầy đủ khóa chính và khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE DATABASE QLKS;
GO
USE QLKS;
GO

CREATE TABLE PHONG (
    MaPhong char(5) PRIMARY KEY,
    TenPhong nvarchar(50),
    LoaiPhong nvarchar(20),
    SucChua int,
    GiaPhong money,
    TinhTrangPhong nvarchar(20)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(15),
    QuocTich nvarchar(50),
    SoDT varchar(15),
    DiemTichLuy int
);

CREATE TABLE DATPHONG (
    MaDP char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaPhong char(5) FOREIGN KEY REFERENCES PHONG(MaPhong),
    NgayNhan smalldatetime,
    NgayTra smalldatetime,
    TrangThaiDP nvarchar(20)
);

CREATE TABLE DICHVU (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money
);

CREATE TABLE HOADON (
    MaHD char(5) PRIMARY KEY,
    MaDP char(5) FOREIGN KEY REFERENCES DATPHONG(MaDP),
    TienPhong money,
    TienDichVu money,
    TongTien money,
    NgayLapHD smalldatetime,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETDV (
    MaHD char(5) FOREIGN KEY REFERENCES HOADON(MaHD),
    MaDV char(5) FOREIGN KEY REFERENCES DICHVU(MaDV),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaDV)
);`,
        hint: 'Tạo PHONG, KHACHHANG, DICHVU trước, sau đó tạo DATPHONG, HOADON và cuối cùng là CHITIETDV với PRIMARY KEY (MaHD, MaDV).',
        trapWarning:
          'Lưu ý cột CCCD của bảng KHACHHANG là nvarchar(15) (chứa được cả số hộ chiếu nước ngoài), và CHITIETDV có khóa chính tổ hợp (MaHD, MaDV).',
      },
      {
        id: 'LT03_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['PHONG'],
        strictNull: false,
        title: 'Ràng buộc Giá thuê phòng từ 300,000 đến 50,000,000 VNĐ',
        prompt:
          'Hiện thực ràng buộc toàn vẹn: Giá thuê phòng mỗi đêm (GiaPhong) có giá trị từ 300,000 VNĐ đến 50,000,000 VNĐ.',
        starterSql: '',
        solutionSql: `ALTER TABLE PHONG
ADD CONSTRAINT CK_PHONG_GiaPhong CHECK (GiaPhong BETWEEN 300000 AND 50000000);`,
        hint: 'Dùng CHECK (GiaPhong BETWEEN 300000 AND 50000000) trên bảng PHONG.',
        trapWarning:
          '"Từ 300,000 đến 50,000,000" bao gồm cả hai đầu mút (>= 300000 AND <= 50000000).',
        checkTests: [
          {
            name: 'Chấp nhận biên dưới GiaPhong = 300,000',
            sql: "INSERT INTO PHONG VALUES ('PH901', N'Standard 102', N'Standard', 2, 300000, N'Trống');",
          },
          {
            name: 'Chấp nhận biên trên GiaPhong = 50,000,000',
            sql: "INSERT INTO PHONG VALUES ('PH902', N'Presidential Suite', N'Suite', 6, 50000000, N'Trống');",
          },
          {
            name: 'Chấp nhận giá trị giữa GiaPhong = 1,800,000',
            sql: "INSERT INTO PHONG VALUES ('PH903', N'Deluxe 205', N'Deluxe', 2, 1800000, N'Trống');",
          },
          {
            name: 'Chặn biên dưới -1: GiaPhong = 299,999',
            sql: "INSERT INTO PHONG VALUES ('PH904', N'Phòng rẻ', N'Standard', 1, 299999, N'Trống');",
          },
          {
            name: 'Chặn biên trên +1: GiaPhong = 50,000,001',
            sql: "INSERT INTO PHONG VALUES ('PH905', N'Phòng siêu sang', N'Suite', 8, 50000001, N'Trống');",
          },
          {
            name: 'Chặn UPDATE GiaPhong = 100,000',
            sql: "UPDATE PHONG SET GiaPhong = 100000 WHERE MaPhong = 'PH001';",
          },
        ],
      },
      {
        id: 'LT03_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['PHONG'],
        strictNull: false,
        title: "Ràng buộc Loại phòng thuộc {'Standard', 'Deluxe', 'Suite'}",
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Loại phòng (LoaiPhong) chỉ nhận một trong các giá trị ‘Standard’, ‘Deluxe’ hoặc ‘Suite’.",
        starterSql: '',
        solutionSql: `ALTER TABLE PHONG
ADD CONSTRAINT CK_PHONG_LoaiPhong CHECK (LoaiPhong IN (N'Standard', N'Deluxe', N'Suite'));`,
        hint: "Dùng CHECK (LoaiPhong IN (N'Standard', N'Deluxe', N'Suite')) trên bảng PHONG.",
        trapWarning:
          'Kiểm tra chính tả chính xác tiếng Anh của 3 hạng phòng: Standard, Deluxe, Suite.',
        checkTests: [
          {
            name: "Chấp nhận 'Standard'",
            sql: "INSERT INTO PHONG VALUES ('PH901', N'Phòng 105', N'Standard', 2, 700000, N'Trống');",
          },
          {
            name: "Chấp nhận 'Deluxe'",
            sql: "INSERT INTO PHONG VALUES ('PH902', N'Phòng 205', N'Deluxe', 2, 1800000, N'Trống');",
          },
          {
            name: "Chấp nhận 'Suite'",
            sql: "INSERT INTO PHONG VALUES ('PH903', N'Phòng 305', N'Suite', 4, 4200000, N'Trống');",
          },
          {
            name: "Chặn giá trị ngoài danh mục 'VIP'",
            sql: "INSERT INTO PHONG VALUES ('PH904', N'Phòng 401', N'VIP', 4, 5000000, N'Trống');",
          },
          {
            name: "Chặn lỗi chính tả 'Delux'",
            sql: "INSERT INTO PHONG VALUES ('PH905', N'Phòng 206', N'Delux', 2, 1800000, N'Trống');",
          },
          {
            name: "Chặn UPDATE sang 'Family'",
            sql: "UPDATE PHONG SET LoaiPhong = N'Family' WHERE MaPhong = 'PH001';",
          },
        ],
      },
      {
        id: 'LT03_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger FOR DELETE: Cập nhật TienDichVu = ISNULL(SUM(ThanhTien), 0)',
        prompt:
          'Số tiền dịch vụ đã sử dụng (TienDichVu) trong hóa đơn được tính bằng tổng thành tiền của các chi tiết dịch vụ (ThanhTien) thuộc hóa đơn đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác xóa một chi tiết dịch vụ.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETDV_Delete
ON CHITIETDV
FOR DELETE
AS
BEGIN
    UPDATE HOADON
    SET TienDichVu = (
        SELECT ISNULL(SUM(ct.ThanhTien), 0)
        FROM CHITIETDV ct
        WHERE ct.MaHD = HOADON.MaHD
    )
    WHERE MaHD IN (SELECT MaHD FROM deleted);
END;`,
        alternateOracleSqls: [
          `CREATE TRIGGER TRG_CHITIETDV_Delete_SyncTong
ON CHITIETDV
FOR DELETE
AS
BEGIN
    UPDATE HOADON
    SET TienDichVu = (
            SELECT ISNULL(SUM(ct.ThanhTien), 0)
            FROM CHITIETDV ct
            WHERE ct.MaHD = HOADON.MaHD
        ),
        TongTien = TienPhong + (
            SELECT ISNULL(SUM(ct.ThanhTien), 0)
            FROM CHITIETDV ct
            WHERE ct.MaHD = HOADON.MaHD
        )
    WHERE MaHD IN (SELECT MaHD FROM deleted);
END;`,
        ],
        hint: 'Trong Trigger FOR DELETE, các dòng vừa xóa nằm trong bảng ảo deleted (không phải inserted!). Dùng ISNULL(SUM(ct.ThanhTien), 0) để khi xóa sạch chi tiết cuối cùng, TienDichVu về 0 thay vì NULL.',
        trapWarning:
          '2 lỗi kinh điển khiến rớt câu này: (1) Quên ISNULL(..., 0) làm TienDichVu biến thành NULL khi xóa sạch dịch vụ của 1 hóa đơn; (2) Dùng biến đơn @MaHD bỏ sót dòng khi DELETE tác động lên nhiều hóa đơn cùng lúc.',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: xóa DV002 (80,000) khỏi HD001 (580,000 -> 500,000)',
            actions: ["DELETE FROM CHITIETDV WHERE MaHD = 'HD001' AND MaDV = 'DV002';"],
          },
          {
            name: 'Xóa sạch về 0 (bẫy NULL): xóa chi tiết duy nhất DV005 khỏi HD002 -> TienDichVu = 0',
            actions: ["DELETE FROM CHITIETDV WHERE MaHD = 'HD002' AND MaDV = 'DV005';"],
          },
          {
            name: 'Đa dòng batch trên CÙNG 1 hóa đơn: xóa hết mọi dịch vụ của HD005 -> TienDichVu = 0',
            actions: ["DELETE FROM CHITIETDV WHERE MaHD = 'HD005';"],
          },
          {
            name: 'Đa dòng batch xóa 2/4 dịch vụ của HD004 (DV001 + DV006 -> còn 280,000)',
            actions: [
              "DELETE FROM CHITIETDV WHERE MaHD = 'HD004' AND MaDV IN ('DV001', 'DV006');",
            ],
          },
          {
            name: 'Đa dòng batch tác động 3 HÓA ĐƠN KHÁC NHAU (xóa DV001 trên HD001, HD004, HD005)',
            actions: ["DELETE FROM CHITIETDV WHERE MaDV = 'DV001';"],
          },
          {
            name: 'Hai lệnh DELETE liên tiếp đưa HD005 về 0, giữ nguyên HD001 và HD003',
            actions: [
              "DELETE FROM CHITIETDV WHERE MaHD = 'HD005' AND MaDV = 'DV001';",
              "DELETE FROM CHITIETDV WHERE MaHD = 'HD005' AND MaDV = 'DV002';",
            ],
          },
        ],
      },
      {
        id: 'LT03_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Phòng 'Deluxe' giá trên 1,500,000 và khách đặt năm 2025 (theo ngày nhận)",
        prompt:
          "Liệt kê thông tin các phòng khách sạn (mã phòng, tên phòng) thuộc loại ‘Deluxe’ có giá thuê trên 1,500,000 VNĐ cùng với thông tin khách hàng (mã, họ tên) đã đặt các phòng đó trong năm 2025 (theo ngày nhận phòng).",
        starterSql: '',
        solutionSql: `SELECT DISTINCT p.MaPhong, p.TenPhong, kh.MaKH, kh.HoTen
FROM PHONG p
JOIN DATPHONG dp ON p.MaPhong = dp.MaPhong
JOIN KHACHHANG kh ON dp.MaKH = kh.MaKH
WHERE p.LoaiPhong = N'Deluxe'
  AND p.GiaPhong > 1500000
  AND YEAR(dp.NgayNhan) = 2025;`,
        hint: 'Kết PHONG - DATPHONG - KHACHHANG, lọc LoaiPhong = N\'Deluxe\', GiaPhong > 1500000, YEAR(dp.NgayNhan) = 2025 và dùng DISTINCT.',
        trapWarning:
          'Chú ý 3 chi tiết: "trên 1,500,000" là dấu > (không lấy phòng 1,500,000); lọc năm 2025 theo NgayNhan (không phải NgayTra); và dùng DISTINCT tránh lặp khi 1 khách đặt cùng phòng nhiều lần.',
      },
      {
        id: 'LT03_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'INTERSECT',
        ordered: false,
        title: "Phép Giao: Khách 'Việt Nam' đặt CẢ phòng 'Deluxe' và 'Suite' trong năm 2025",
        prompt:
          "Liệt kê các khách hàng (mã, họ tên) có quốc tịch ‘Việt Nam’ đã đặt phòng trong năm 2025 thuộc cả hai loại phòng ‘Deluxe’ và ‘Suite’.",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN DATPHONG dp ON kh.MaKH = dp.MaKH
JOIN PHONG p ON dp.MaPhong = p.MaPhong
WHERE kh.QuocTich = N'Việt Nam'
  AND YEAR(dp.NgayNhan) = 2025
  AND p.LoaiPhong = N'Deluxe'
INTERSECT
SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN DATPHONG dp ON kh.MaKH = dp.MaKH
JOIN PHONG p ON dp.MaPhong = p.MaPhong
WHERE kh.QuocTich = N'Việt Nam'
  AND YEAR(dp.NgayNhan) = 2025
  AND p.LoaiPhong = N'Suite';`,
        hint: 'Dùng INTERSECT giữa tập khách Việt Nam đặt phòng Deluxe năm 2025 và tập khách Việt Nam đặt phòng Suite năm 2025.',
        trapWarning:
          'Nhớ lọc YEAR(dp.NgayNhan) = 2025 ở CẢ hai nhánh INTERSECT để loại trường hợp đặt Deluxe năm 2024 và đặt Suite năm 2025!',
      },
      {
        id: 'LT03_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'PHÉP CHIA',
        ordered: false,
        title: "Phép chia: Hóa đơn 2025 đã thanh toán dùng TẤT CẢ 'Ẩm thực' <= 200,000",
        prompt:
          "Tìm thông tin các hóa đơn (mã hóa đơn, mã phiếu đặt phòng) lập trong năm 2025 đã được thanh toán và trong chi tiết dịch vụ có sử dụng tất cả các dịch vụ thuộc loại ‘Ẩm thực’ có đơn giá từ 200,000 VNĐ trở xuống.",
        starterSql: '',
        solutionSql: `SELECT hd.MaHD, hd.MaDP
FROM HOADON hd
WHERE YEAR(hd.NgayLapHD) = 2025
  AND hd.TinhTrangTT = N'Đã thanh toán'
  AND NOT EXISTS (
      SELECT 1
      FROM DICHVU dv
      WHERE dv.LoaiDV = N'Ẩm thực'
        AND dv.DonGia <= 200000
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETDV ct
            WHERE ct.MaHD = hd.MaHD
              AND ct.MaDV = dv.MaDV
        )
  );`,
        hint: 'Dùng phép chia 2 lần NOT EXISTS với tập bị chia là HOADON (năm 2025, Đã thanh toán) và tập chia là DICHVU (LoaiDV = N\'Ẩm thực\', DonGia <= 200000).',
        trapWarning:
          '"Từ 200,000 VNĐ trở xuống" là DonGia <= 200000. Không quên điều kiện TinhTrangTT = N\'Đã thanh toán\' và YEAR(hd.NgayLapHD) = 2025 trên tập bị chia!',
      },
      {
        id: 'LT03_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN',
        ordered: false,
        title: "Với mỗi khách 'Việt Nam', đếm phiếu đặt phòng 'Đã trả phòng' năm 2025",
        prompt:
          "Với mỗi khách hàng có quốc tịch ‘Việt Nam’, hãy cho biết số lượng phiếu đặt phòng có trạng thái ‘Đã trả phòng’ và ngày nhận phòng trong năm 2025. Thông tin hiển thị: Mã khách hàng, họ tên khách hàng, số lượng.",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen, COUNT(dp.MaDP) AS SoLuong
FROM KHACHHANG kh
LEFT JOIN DATPHONG dp
  ON kh.MaKH = dp.MaKH
  AND dp.TrangThaiDP = N'Đã trả phòng'
  AND YEAR(dp.NgayNhan) = 2025
WHERE kh.QuocTich = N'Việt Nam'
GROUP BY kh.MaKH, kh.HoTen;`,
        hint: 'Đặt điều kiện của bảng trái (kh.QuocTich = N\'Việt Nam\') ở WHERE, còn điều kiện của bảng phải (TrangThaiDP, YEAR(NgayNhan)) đặt ở ON của LEFT JOIN và đếm COUNT(dp.MaDP).',
        trapWarning:
          'Nếu đặt dp.TrangThaiDP = N\'Đã trả phòng\' vào WHERE, khách hàng Việt Nam chưa có phiếu nào trả phòng trong năm 2025 sẽ bị biến mất thay vì hiện số lượng = 0!',
      },
      {
        id: 'LT03_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Trong các khách đặt phòng nhiều nhất, tìm khách đã thanh toán > 10,000,000 năm 2025',
        prompt:
          'Trong các khách hàng có số lần đặt phòng nhiều nhất, tìm khách hàng (mã, họ tên) có tổng số tiền đã thanh toán cho các hóa đơn lập trong năm 2025 nhiều hơn 10,000,000 VNĐ.',
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN DATPHONG dp ON kh.MaKH = dp.MaKH
JOIN HOADON hd ON dp.MaDP = hd.MaDP
WHERE hd.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(hd.NgayLapHD) = 2025
  AND kh.MaKH IN (
      SELECT TOP 1 WITH TIES MaKH
      FROM DATPHONG
      GROUP BY MaKH
      ORDER BY COUNT(MaDP) DESC
  )
GROUP BY kh.MaKH, kh.HoTen
HAVING SUM(hd.TongTien) > 10000000;`,
        hint: 'Subquery tìm tập MaKH có COUNT(MaDP) cao nhất bằng TOP 1 WITH TIES trực tiếp từ DATPHONG; truy vấn ngoài cộng SUM(hd.TongTien) các hóa đơn Đã thanh toán năm 2025 và lọc HAVING > 10000000.',
        trapWarning:
          'Đừng quên WITH TIES khi nhiều khách đồng hạng đặt phòng nhiều nhất, và không lấy khách có tổng đúng bằng 10,000,000 ("nhiều hơn" là dấu >).',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT04: QLRP — QUẢN LÝ RẠP CHIẾU PHIM
  // =========================================================================
  {
    id: 'LT04',
    code: 'ĐỀ LT04',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý rạp chiếu phim',
    dbName: 'QLRP',
    highlights: [
      'CHECK ThoiLuong 60–240 phút & miền HangTV Thành viên/VIP/VVIP',
      'Trigger FOR INSERT liên bảng: NgayMua <= SUATCHIEU.NgayChieu',
      'Phép Hiệu đơn hàng >= 500k + Phép chia Nước uống <= 50k',
      'LEFT JOIN 3 bảng phim Hoạt hình + cực tiểu có ISNULL(SUM, 0) < 300k',
    ],
    pdfPath: 'Bo_De_Luyen_Tap_UIT/De_Luyen_Tap_CSDL_TH_UIT_DeLT04_QLRP.pdf',
    schema: {
      id: 'QLRP',
      name: 'Quản lý rạp chiếu phim (QLRP)',
      shortName: 'QL Rạp chiếu phim',
      description:
        'Lưu trữ thông tin phim chiếu rạp, khách hàng, suất chiếu phim, sản phẩm bắp nước, đơn hàng mua vé và chi tiết bắp nước.',
      tables: [
        {
          name: 'PHIM',
          description: 'Lưu trữ thông tin Phim chiếu rạp',
          columns: [
            { name: 'MaPhim', type: 'char(5)', pk: true, desc: 'Mã phim' },
            { name: 'TenPhim', type: 'nvarchar(100)', desc: 'Tên phim' },
            { name: 'TheLoai', type: 'nvarchar(30)', desc: 'Thể loại phim (Hành động, Hoạt hình, Kinh dị, Tâm lý)' },
            { name: 'ThoiLuong', type: 'int', desc: 'Thời lượng phim (phút)' },
            { name: 'DaoDien', type: 'nvarchar(50)', desc: 'Tên đạo diễn' },
            { name: 'NamPH', type: 'int', desc: 'Năm phát hành phim' },
          ],
        },
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'CCCD', type: 'nvarchar(12)', desc: 'Số căn cước công dân' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên lạc' },
            { name: 'HangTV', type: 'nvarchar(20)', desc: 'Hạng thành viên (Thành viên, VIP, VVIP)' },
          ],
        },
        {
          name: 'SUATCHIEU',
          description: 'Lưu trữ thông tin Suất chiếu phim',
          columns: [
            { name: 'MaSC', type: 'char(5)', pk: true, desc: 'Mã suất chiếu' },
            { name: 'MaPhim', type: 'char(5)', fk: 'PHIM(MaPhim)', desc: 'Mã phim được chiếu' },
            { name: 'PhongChieu', type: 'nvarchar(20)', desc: 'Tên phòng chiếu (P01, P02, IMAX,...)' },
            { name: 'NgayChieu', type: 'smalldatetime', desc: 'Ngày chiếu phim' },
            { name: 'GioChieu', type: 'varchar(10)', desc: 'Giờ bắt đầu chiếu (VD: 19:30)' },
            { name: 'GiaVe', type: 'money', desc: 'Giá vé xem phim (VNĐ)' },
          ],
        },
        {
          name: 'BAPNUOC',
          description: 'Lưu trữ thông tin Bắp nước bán kèm',
          columns: [
            { name: 'MaBN', type: 'char(5)', pk: true, desc: 'Mã sản phẩm bắp nước' },
            { name: 'TenBN', type: 'nvarchar(50)', desc: 'Tên sản phẩm (Bắp phô mai, Coca, Trà đào,...)' },
            { name: 'LoaiBN', type: 'nvarchar(30)', desc: 'Loại sản phẩm (Bắp rang, Nước uống, Combo)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá sản phẩm (VNĐ)' },
          ],
        },
        {
          name: 'DONHANG',
          description: 'Lưu trữ thông tin Đơn hàng mua vé và bắp nước',
          columns: [
            { name: 'MaDH', type: 'char(5)', pk: true, desc: 'Mã đơn hàng' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng mua đơn hàng' },
            { name: 'MaSC', type: 'char(5)', fk: 'SUATCHIEU(MaSC)', desc: 'Mã suất chiếu' },
            { name: 'TienVe', type: 'money', desc: 'Số tiền vé xem phim (VNĐ)' },
            { name: 'TienBapNuoc', type: 'money', desc: 'Số tiền bắp nước đã mua (VNĐ)' },
            { name: 'TongTien', type: 'money', desc: 'Tổng tiền đơn hàng = Tiền vé + Tiền bắp nước' },
            { name: 'NgayMua', type: 'smalldatetime', desc: 'Ngày mua đơn hàng' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)' },
          ],
        },
        {
          name: 'CHITIETBN',
          description: 'Lưu trữ thông tin chi tiết bắp nước trong đơn hàng',
          columns: [
            { name: 'MaDH', type: 'char(5)', pk: true, fk: 'DONHANG(MaDH)', desc: 'Mã đơn hàng' },
            { name: 'MaBN', type: 'char(5)', pk: true, fk: 'BAPNUOC(MaBN)', desc: 'Mã sản phẩm bắp nước' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng sản phẩm mua' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền sản phẩm bắp nước' },
          ],
        },
      ],
      ddlSql: `
CREATE TABLE PHIM (
    MaPhim char(5) PRIMARY KEY,
    TenPhim nvarchar(100),
    TheLoai nvarchar(30),
    ThoiLuong int,
    DaoDien nvarchar(50),
    NamPH int
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    NgaySinh smalldatetime,
    CCCD nvarchar(12),
    SoDT varchar(15),
    HangTV nvarchar(20)
);

CREATE TABLE SUATCHIEU (
    MaSC char(5) PRIMARY KEY,
    MaPhim char(5) FOREIGN KEY REFERENCES PHIM(MaPhim),
    PhongChieu nvarchar(20),
    NgayChieu smalldatetime,
    GioChieu varchar(10),
    GiaVe money
);

CREATE TABLE BAPNUOC (
    MaBN char(5) PRIMARY KEY,
    TenBN nvarchar(50),
    LoaiBN nvarchar(30),
    DonGia money
);

CREATE TABLE DONHANG (
    MaDH char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaSC char(5) FOREIGN KEY REFERENCES SUATCHIEU(MaSC),
    TienVe money,
    TienBapNuoc money,
    TongTien money,
    NgayMua smalldatetime,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETBN (
    MaDH char(5) FOREIGN KEY REFERENCES DONHANG(MaDH),
    MaBN char(5) FOREIGN KEY REFERENCES BAPNUOC(MaBN),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaDH, MaBN)
);`,
      sampleSeedSql: `
INSERT INTO PHIM VALUES
  ('PM001', N'Lật Mặt 8: Vòng Tay Nắng', N'Hành động', 135, N'Lý Hải', 2025),
  ('PM002', N'Nhiệm Vụ Bất Khả Thi: Nghiệp Báo', N'Hành động', 163, N'Christopher McQuarrie', 2025),
  ('PM003', N'Doraemon: Nobita và Bản Giao Hưởng', N'Hoạt hình', 115, N'Kazuaki Imai', 2025),
  ('PM004', N'Inside Out 2', N'Hoạt hình', 96, N'Kelsey Mann', 2024),
  ('PM005', N'Quỷ Cẩu 2', N'Kinh dị', 108, N'Lưu Thành Luân', 2025),
  ('PM006', N'Mai', N'Tâm lý', 131, N'Trấn Thành', 2024);

INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Hữu Phước', '2001-05-14', N'079201123456', '0931111101', N'VVIP'),
  ('KH002', N'Trần Thảo Vy', '2002-09-20', N'079302234567', '0931111102', N'VIP'),
  ('KH003', N'Lê Minh Khôi', '2000-01-11', N'079200345678', '0931111103', N'Thành viên'),
  ('KH004', N'Phạm Gia Hân', '2003-07-08', N'079303456789', '0931111104', N'Thành viên'),
  ('KH005', N'Võ Tấn Phát', '1999-11-30', N'079199567890', '0931111105', N'VIP'),
  ('KH006', N'Đinh Bảo Ngọc', '2004-03-22', N'079304678901', '0931111106', N'Thành viên');

INSERT INTO SUATCHIEU VALUES
  ('SC001', 'PM001', N'IMAX', '2025-12-15', '19:30', 150000),
  ('SC002', 'PM002', N'P01', '2025-12-20', '20:00', 120000),
  ('SC003', 'PM001', N'P02', '2025-12-10', '10:00', 100000),
  ('SC004', 'PM003', N'P03', '2025-12-12', '14:00', 90000),
  ('SC005', 'PM003', N'P03', '2025-11-20', '16:00', 90000),
  ('SC006', 'PM004', N'P04', '2025-12-18', '15:00', 85000),
  ('SC007', 'PM001', N'P01', '2024-12-20', '19:00', 140000);

INSERT INTO BAPNUOC VALUES
  ('BN001', N'Coca-Cola lớn', N'Nước uống', 40000),
  ('BN002', N'Trà đào cam sả', N'Nước uống', 50000),
  ('BN003', N'Nước suối Dasani', N'Nước uống', 25000),
  ('BN004', N'Trà sữa trân châu', N'Nước uống', 65000),
  ('BN005', N'Bắp phô mai lớn', N'Bắp rang', 60000),
  ('BN006', N'Bắp ngọt nhỏ', N'Bắp rang', 45000);

INSERT INTO DONHANG VALUES
  ('DH001', 'KH001', 'SC001', 450000, 115000, 565000, '2025-12-10', N'Đã thanh toán'),
  ('DH002', 'KH001', 'SC004', 180000, 60000, 240000, '2025-12-11', N'Đã thanh toán'),
  ('DH003', 'KH002', 'SC002', 240000, 115000, 355000, '2025-12-18', N'Đã thanh toán'),
  ('DH004', 'KH002', 'SC005', 180000, 45000, 225000, '2025-11-20', N'Đã thanh toán'),
  ('DH005', 'KH003', 'SC004', 180000, 40000, 220000, '2025-12-10', N'Đã thanh toán'),
  ('DH006', 'KH004', 'SC002', 240000, 120000, 360000, '2025-12-19', N'Đã thanh toán'),
  ('DH007', 'KH005', 'SC006', 510000, 40000, 550000, '2025-12-15', N'Chưa thanh toán'),
  ('DH008', 'KH006', 'SC007', 140000, 25000, 165000, '2024-12-18', N'Đã thanh toán');

INSERT INTO CHITIETBN VALUES
  ('DH001', 'BN001', 1, 40000),
  ('DH001', 'BN002', 1, 50000),
  ('DH001', 'BN003', 1, 25000),
  ('DH002', 'BN005', 1, 60000),
  ('DH003', 'BN001', 1, 40000),
  ('DH003', 'BN002', 1, 50000),
  ('DH003', 'BN003', 1, 25000),
  ('DH004', 'BN006', 1, 45000),
  ('DH005', 'BN001', 1, 40000),
  ('DH006', 'BN005', 2, 120000),
  ('DH007', 'BN001', 1, 40000),
  ('DH008', 'BN003', 1, 25000);`,
      hiddenSeedSql: `
INSERT INTO PHIM VALUES
  ('PM001', N'Lật Mặt 8: Vòng Tay Nắng', N'Hành động', 135, N'Lý Hải', 2025),
  ('PM002', N'Nhiệm Vụ Bất Khả Thi: Nghiệp Báo', N'Hành động', 163, N'Christopher McQuarrie', 2025),
  ('PM003', N'Doraemon: Nobita và Bản Giao Hưởng', N'Hoạt hình', 115, N'Kazuaki Imai', 2025),
  ('PM004', N'Inside Out 2', N'Hoạt hình', 96, N'Kelsey Mann', 2024),
  ('PM005', N'Quỷ Cẩu 2', N'Kinh dị', 108, N'Lưu Thành Luân', 2025),
  ('PM006', N'Mai', N'Tâm lý', 131, N'Trấn Thành', 2024),
  ('PM007', N'Kung Fu Panda 4', N'Hoạt hình', 94, N'Mike Mitchell', 2024);

INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Hữu Phước', '2001-05-14', N'079201123456', '0931111101', N'VVIP'),
  ('KH002', N'Trần Thảo Vy', '2002-09-20', N'079302234567', '0931111102', N'VIP'),
  ('KH003', N'Lê Minh Khôi', '2000-01-11', N'079200345678', '0931111103', N'Thành viên'),
  ('KH004', N'Phạm Gia Hân', '2003-07-08', N'079303456789', '0931111104', N'Thành viên'),
  ('KH005', N'Võ Tấn Phát', '1999-11-30', N'079199567890', '0931111105', N'VIP'),
  ('KH006', N'Đinh Bảo Ngọc', '2004-03-22', N'079304678901', '0931111106', N'Thành viên'),
  ('KH007', N'Hoàng Quốc Bảo', '2001-08-19', N'079201789012', '0931111107', N'Thành viên'),
  ('KH008', N'Bùi Thúy An', '2002-12-05', N'079302890123', '0931111108', N'VIP');

INSERT INTO SUATCHIEU VALUES
  ('SC001', 'PM001', N'IMAX', '2025-12-15', '19:30', 150000),
  ('SC002', 'PM002', N'P01', '2025-12-20', '20:00', 101000),
  ('SC003', 'PM001', N'P02', '2025-12-10', '10:00', 100000),
  ('SC004', 'PM001', N'P01', '2024-12-20', '19:00', 160000),
  ('SC005', 'PM002', N'P02', '2025-11-28', '20:30', 160000),
  ('SC006', 'PM003', N'P03', '2025-12-12', '14:00', 160000),
  ('SC007', 'PM003', N'P03', '2025-07-15', '15:00', 90000),
  ('SC008', 'PM004', N'P04', '2025-12-18', '16:00', 85000),
  ('SC009', 'PM004', N'P04', '2024-11-18', '16:00', 85000);

INSERT INTO BAPNUOC VALUES
  ('BN001', N'Coca-Cola lớn', N'Nước uống', 40000),
  ('BN002', N'Trà đào cam sả', N'Nước uống', 50000),
  ('BN003', N'Nước suối Dasani', N'Nước uống', 25000),
  ('BN004', N'Trà sữa trân châu', N'Nước uống', 65000),
  ('BN005', N'Bắp ngọt nhỏ', N'Bắp rang', 45000),
  ('BN006', N'Combo Mini', N'Combo', 50000);

INSERT INTO DONHANG VALUES
  ('DH001', 'KH001', 'SC001', 385000, 115000, 500000, '2025-12-10', N'Đã thanh toán'),
  ('DH002', 'KH001', 'SC006', 160000, 250000, 410000, '2025-12-11', N'Đã thanh toán'),
  ('DH003', 'KH002', 'SC002', 384000, 115000, 499000, '2025-12-18', N'Đã thanh toán'),
  ('DH004', 'KH002', 'SC007', 180000, 0, 180000, '2025-07-10', N'Đã thanh toán'),
  ('DH005', 'KH003', 'SC006', 100000, 0, 100000, '2025-12-09', N'Đã thanh toán'),
  ('DH006', 'KH003', 'SC007', 100000, 0, 100000, '2025-07-12', N'Đã thanh toán'),
  ('DH007', 'KH004', 'SC002', 259000, 40000, 299000, '2025-12-19', N'Đã thanh toán'),
  ('DH008', 'KH005', 'SC003', 300000, 0, 300000, '2025-12-08', N'Đã thanh toán'),
  ('DH009', 'KH006', 'SC008', 485000, 115000, 600000, '2025-12-15', N'Chưa thanh toán'),
  ('DH010', 'KH007', 'SC005', 155000, 65000, 220000, '2025-11-25', N'Đã thanh toán'),
  ('DH011', 'KH008', 'SC004', 200000, 115000, 315000, '2024-12-18', N'Đã thanh toán'),
  ('DH012', 'KH008', 'SC009', 170000, 0, 170000, '2024-11-15', N'Đã thanh toán');

INSERT INTO CHITIETBN VALUES
  ('DH001', 'BN001', 1, 40000),
  ('DH001', 'BN002', 1, 50000),
  ('DH001', 'BN003', 1, 25000),
  ('DH002', 'BN001', 1, 40000),
  ('DH002', 'BN002', 1, 50000),
  ('DH002', 'BN004', 1, 65000),
  ('DH002', 'BN005', 1, 45000),
  ('DH002', 'BN006', 1, 50000),
  ('DH003', 'BN001', 1, 40000),
  ('DH003', 'BN002', 1, 50000),
  ('DH003', 'BN003', 1, 25000),
  ('DH007', 'BN001', 1, 40000),
  ('DH009', 'BN001', 1, 40000),
  ('DH009', 'BN002', 1, 50000),
  ('DH009', 'BN003', 1, 25000),
  ('DH010', 'BN001', 1, 40000),
  ('DH010', 'BN003', 1, 25000),
  ('DH011', 'BN001', 1, 40000),
  ('DH011', 'BN002', 1, 50000),
  ('DH011', 'BN003', 1, 25000);`,
      zeroInjectSql: `
INSERT INTO PHIM VALUES
  ('Z9001', N'Phim Hoạt Hình Mới', N'Hoạt hình', 95, N'Đạo Diễn Mới', 2025);
INSERT INTO KHACHHANG VALUES
  ('Z9002', N'Nguyễn Văn Mới', NULL, N'079209992202', '0939992202', N'Thành viên');`,
      leafTables: ['CHITIETBN', 'DONHANG', 'SUATCHIEU'],
      derivedColumns: ['TienBapNuoc', 'TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT04_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Tạo CSDL QLRP với 6 quan hệ, khóa chính và khóa ngoại',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLRP" bao gồm 6 quan hệ: PHIM, KHACHHANG, SUATCHIEU, BAPNUOC, DONHANG và CHITIETBN theo đúng bảng mô tả thuộc tính. Khai báo đầy đủ khóa chính và khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE DATABASE QLRP;
GO
USE QLRP;
GO

CREATE TABLE PHIM (
    MaPhim char(5) PRIMARY KEY,
    TenPhim nvarchar(100),
    TheLoai nvarchar(30),
    ThoiLuong int,
    DaoDien nvarchar(50),
    NamPH int
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    NgaySinh smalldatetime,
    CCCD nvarchar(12),
    SoDT varchar(15),
    HangTV nvarchar(20)
);

CREATE TABLE SUATCHIEU (
    MaSC char(5) PRIMARY KEY,
    MaPhim char(5) FOREIGN KEY REFERENCES PHIM(MaPhim),
    PhongChieu nvarchar(20),
    NgayChieu smalldatetime,
    GioChieu varchar(10),
    GiaVe money
);

CREATE TABLE BAPNUOC (
    MaBN char(5) PRIMARY KEY,
    TenBN nvarchar(50),
    LoaiBN nvarchar(30),
    DonGia money
);

CREATE TABLE DONHANG (
    MaDH char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaSC char(5) FOREIGN KEY REFERENCES SUATCHIEU(MaSC),
    TienVe money,
    TienBapNuoc money,
    TongTien money,
    NgayMua smalldatetime,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETBN (
    MaDH char(5) FOREIGN KEY REFERENCES DONHANG(MaDH),
    MaBN char(5) FOREIGN KEY REFERENCES BAPNUOC(MaBN),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaDH, MaBN)
);`,
        hint: 'Tạo PHIM, KHACHHANG, BAPNUOC trước, tiếp đến SUATCHIEU, DONHANG và cuối cùng là CHITIETBN với PRIMARY KEY (MaDH, MaBN).',
        trapWarning:
          'Bảng DONHANG có 2 khóa ngoại là MaKH -> KHACHHANG(MaKH) và MaSC -> SUATCHIEU(MaSC); còn CHITIETBN có khóa chính tổ hợp (MaDH, MaBN).',
      },
      {
        id: 'LT04_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['PHIM'],
        strictNull: false,
        title: 'Ràng buộc Thời lượng phim từ 60 đến 240 phút',
        prompt:
          'Hiện thực ràng buộc toàn vẹn: Thời lượng của mỗi bộ phim (ThoiLuong) có giá trị từ 60 đến 240 phút.',
        starterSql: '',
        solutionSql: `ALTER TABLE PHIM
ADD CONSTRAINT CK_PHIM_ThoiLuong CHECK (ThoiLuong BETWEEN 60 AND 240);`,
        hint: 'Dùng CHECK (ThoiLuong BETWEEN 60 AND 240) trên bảng PHIM.',
        trapWarning:
          '"Từ 60 đến 240" bao gồm cả hai đầu mút 60 và 240 (>= 60 AND <= 240).',
        checkTests: [
          {
            name: 'Chấp nhận biên dưới ThoiLuong = 60',
            sql: "INSERT INTO PHIM VALUES ('PM901', N'Phim ngắn 60p', N'Tâm lý', 60, N'Đạo diễn A', 2025);",
          },
          {
            name: 'Chấp nhận biên trên ThoiLuong = 240',
            sql: "INSERT INTO PHIM VALUES ('PM902', N'Sử thi 4 tiếng', N'Hành động', 240, N'Đạo diễn B', 2025);",
          },
          {
            name: 'Chấp nhận giá trị giữa ThoiLuong = 125',
            sql: "INSERT INTO PHIM VALUES ('PM903', N'Phim chuẩn', N'Hành động', 125, N'Đạo diễn C', 2025);",
          },
          {
            name: 'Chặn biên dưới -1: ThoiLuong = 59',
            sql: "INSERT INTO PHIM VALUES ('PM904', N'Phim quá ngắn', N'Hoạt hình', 59, N'Đạo diễn D', 2025);",
          },
          {
            name: 'Chặn biên trên +1: ThoiLuong = 241',
            sql: "INSERT INTO PHIM VALUES ('PM905', N'Phim quá dài', N'Tâm lý', 241, N'Đạo diễn E', 2025);",
          },
          {
            name: 'Chặn UPDATE ThoiLuong = 30',
            sql: "UPDATE PHIM SET ThoiLuong = 30 WHERE MaPhim = 'PM001';",
          },
        ],
      },
      {
        id: 'LT04_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['KHACHHANG'],
        strictNull: false,
        title: "Ràng buộc Hạng thành viên thuộc {'Thành viên', 'VIP', 'VVIP'}",
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Hạng thành viên của khách hàng (HangTV) chỉ nhận một trong các giá trị ‘Thành viên’, ‘VIP’ hoặc ‘VVIP’.",
        starterSql: '',
        solutionSql: `ALTER TABLE KHACHHANG
ADD CONSTRAINT CK_KHACHHANG_HangTV CHECK (HangTV IN (N'Thành viên', N'VIP', N'VVIP'));`,
        hint: "Dùng CHECK (HangTV IN (N'Thành viên', N'VIP', N'VVIP')) trên bảng KHACHHANG.",
        trapWarning:
          "Chú ý viết đúng 'Thành viên' (có dấu tiếng Việt và tiền tố N), không nhầm sang 'Thường' như đề khác.",
        checkTests: [
          {
            name: "Chấp nhận 'Thành viên'",
            sql: "INSERT INTO KHACHHANG VALUES ('KH901', N'Khách A', '2000-01-01', N'079200000901', '0939000901', N'Thành viên');",
          },
          {
            name: "Chấp nhận 'VIP'",
            sql: "INSERT INTO KHACHHANG VALUES ('KH902', N'Khách B', '2000-01-02', N'079200000902', '0939000902', N'VIP');",
          },
          {
            name: "Chấp nhận 'VVIP'",
            sql: "INSERT INTO KHACHHANG VALUES ('KH903', N'Khách C', '2000-01-03', N'079200000903', '0939000903', N'VVIP');",
          },
          {
            name: "Chặn giá trị ngoài danh mục 'Thường'",
            sql: "INSERT INTO KHACHHANG VALUES ('KH904', N'Khách D', '2000-01-04', N'079200000904', '0939000904', N'Thường');",
          },
          {
            name: "Chặn chuỗi sai dấu 'Thanh vien'",
            sql: "INSERT INTO KHACHHANG VALUES ('KH905', N'Khách E', '2000-01-05', N'079200000905', '0939000905', N'Thanh vien');",
          },
          {
            name: "Chặn UPDATE sang 'Diamond'",
            sql: "UPDATE KHACHHANG SET HangTV = N'Diamond' WHERE MaKH = 'KH001';",
          },
        ],
      },
      {
        id: 'LT04_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger FOR INSERT: NgayMua <= NgayChieu của suất chiếu',
        prompt:
          'Ngày mua đơn hàng (NgayMua) không được lớn hơn ngày chiếu (NgayChieu) của suất chiếu thuộc đơn hàng đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới một đơn hàng.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_DONHANG_NgayMua
ON DONHANG
FOR INSERT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM inserted i
        JOIN SUATCHIEU sc ON i.MaSC = sc.MaSC
        WHERE i.NgayMua > sc.NgayChieu
    )
    BEGIN
        RAISERROR(N'Ngày mua đơn hàng không được lớn hơn ngày chiếu!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: 'Gắn Trigger FOR INSERT trên bảng DONHANG, kết bảng ảo inserted với SUATCHIEU qua MaSC; nếu tồn tại dòng có i.NgayMua > sc.NgayChieu thì RAISERROR và ROLLBACK TRANSACTION.',
        trapWarning:
          '"Không được lớn hơn" cho phép NgayMua = NgayChieu (mua vé ngay trong ngày chiếu), nên điều kiện vi phạm là dấu > (KHÔNG dùng >=)! Ngoài ra dùng IF EXISTS để xử lý đúng batch INSERT nhiều dòng.',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: NgayMua < NgayChieu (SC001 chiếu 2025-12-15, mua 2025-12-10)',
            actions: [
              "INSERT INTO DONHANG VALUES ('DH901', 'KH001', 'SC001', 150000, 0, 150000, '2025-12-10', N'Đã thanh toán');",
            ],
          },
          {
            name: 'Biên hợp lệ: NgayMua = NgayChieu (mua vé đúng ngày chiếu 2025-12-15)',
            actions: [
              "INSERT INTO DONHANG VALUES ('DH902', 'KH001', 'SC001', 150000, 0, 150000, '2025-12-15', N'Đã thanh toán');",
            ],
          },
          {
            name: 'Vi phạm lệch +1 ngày: SC001 chiếu 2025-12-15 nhưng NgayMua = 2025-12-16',
            actions: [
              "INSERT INTO DONHANG VALUES ('DH903', 'KH001', 'SC001', 150000, 0, 150000, '2025-12-16', N'Đã thanh toán');",
            ],
          },
          {
            name: 'Vi phạm mua sau ngày chiếu 1 năm: SC007 chiếu 2024-12-20, mua 2025-12-20',
            actions: [
              "INSERT INTO DONHANG VALUES ('DH904', 'KH002', 'SC007', 140000, 0, 140000, '2025-12-20', N'Đã thanh toán');",
            ],
          },
          {
            name: 'Đa dòng batch TẤT CẢ hợp lệ trên 2 suất chiếu (1 dòng < và 1 dòng = biên)',
            actions: [
              "INSERT INTO DONHANG VALUES ('DH905', 'KH001', 'SC001', 150000, 0, 150000, '2025-12-12', N'Đã thanh toán'), ('DH906', 'KH002', 'SC002', 120000, 0, 120000, '2025-12-20', N'Đã thanh toán');",
            ],
          },
          {
            name: 'Đa dòng batch: dòng 1 hợp lệ + dòng 2 vi phạm -> ROLLBACK toàn bộ batch',
            actions: [
              "INSERT INTO DONHANG VALUES ('DH907', 'KH001', 'SC001', 150000, 0, 150000, '2025-12-12', N'Đã thanh toán'), ('DH908', 'KH002', 'SC002', 120000, 0, 120000, '2025-12-21', N'Đã thanh toán');",
            ],
          },
          {
            name: 'Đa dòng batch: dòng 1 vi phạm + dòng 2 hợp lệ (bắt bẫy biến đơn đọc dòng cuối)',
            actions: [
              "INSERT INTO DONHANG VALUES ('DH909', 'KH001', 'SC001', 150000, 0, 150000, '2025-12-17', N'Đã thanh toán'), ('DH910', 'KH002', 'SC002', 120000, 0, 120000, '2025-12-19', N'Đã thanh toán');",
            ],
          },
        ],
      },
      {
        id: 'LT04_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Phim 'Hành động' có suất chiếu giá vé > 100,000 trong tháng 12/2025",
        prompt:
          "Liệt kê thông tin các bộ phim (mã phim, tên phim) thuộc thể loại ‘Hành động’ cùng với thông tin suất chiếu (mã suất chiếu, ngày chiếu, giá vé) có giá vé trên 100,000 VNĐ được chiếu trong tháng 12 năm 2025.",
        starterSql: '',
        solutionSql: `SELECT p.MaPhim, p.TenPhim, sc.MaSC, sc.NgayChieu, sc.GiaVe
FROM PHIM p
JOIN SUATCHIEU sc ON p.MaPhim = sc.MaPhim
WHERE p.TheLoai = N'Hành động'
  AND sc.GiaVe > 100000
  AND MONTH(sc.NgayChieu) = 12
  AND YEAR(sc.NgayChieu) = 2025;`,
        hint: 'Kết PHIM và SUATCHIEU theo MaPhim, lọc TheLoai = N\'Hành động\', GiaVe > 100000, MONTH(NgayChieu) = 12 AND YEAR(NgayChieu) = 2025.',
        trapWarning:
          'Đừng chỉ lọc MONTH(NgayChieu) = 12 mà quên YEAR(NgayChieu) = 2025 (bộ dữ liệu ẩn có suất chiếu tháng 12/2024!), và "trên 100,000" là dấu >.',
      },
      {
        id: 'LT04_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXCEPT',
        ordered: false,
        title: 'Khách hàng mua đơn hàng năm 2025 nhưng không có đơn đã thanh toán >= 500,000',
        prompt:
          'Liệt kê các khách hàng (mã, họ tên) đã mua đơn hàng trong năm 2025 nhưng không có đơn hàng nào đã thanh toán có tổng tiền từ 500,000 VNĐ trở lên.',
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN DONHANG dh ON kh.MaKH = dh.MaKH
WHERE YEAR(dh.NgayMua) = 2025
EXCEPT
SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN DONHANG dh ON kh.MaKH = dh.MaKH
WHERE dh.TinhTrangTT = N'Đã thanh toán'
  AND dh.TongTien >= 500000;`,
        hint: 'Dùng EXCEPT (hoặc NOT EXISTS): Tập bị trừ là khách đã mua đơn hàng trong năm 2025; tập trừ là khách có đơn hàng Đã thanh toán với TongTien >= 500000.',
        trapWarning:
          'Khách có đơn 600,000 nhưng trạng thái Chưa thanh toán VẪN ĐƯỢC CHỌN; ngược lại khách có 1 đơn 200,000 và 1 đơn Đã thanh toán 500,000 phải BỊ LOẠI (không được lọc thẳng WHERE TongTien < 500000)!',
      },
      {
        id: 'LT04_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'PHÉP CHIA',
        ordered: false,
        title: "Phép chia: Đơn hàng 2025 đã thanh toán mua TẤT CẢ 'Nước uống' <= 50,000",
        prompt:
          "Tìm thông tin các đơn hàng (mã đơn hàng, mã khách hàng) mua trong năm 2025 đã được thanh toán và trong chi tiết bắp nước có mua tất cả các sản phẩm thuộc loại ‘Nước uống’ có đơn giá từ 50,000 VNĐ trở xuống.",
        starterSql: '',
        solutionSql: `SELECT dh.MaDH, dh.MaKH
FROM DONHANG dh
WHERE YEAR(dh.NgayMua) = 2025
  AND dh.TinhTrangTT = N'Đã thanh toán'
  AND NOT EXISTS (
      SELECT 1
      FROM BAPNUOC bn
      WHERE bn.LoaiBN = N'Nước uống'
        AND bn.DonGia <= 50000
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETBN ct
            WHERE ct.MaDH = dh.MaDH
              AND ct.MaBN = bn.MaBN
        )
  );`,
        hint: 'Tập bị chia là DONHANG (YEAR(NgayMua) = 2025 và TinhTrangTT = N\'Đã thanh toán\'), tập chia là BAPNUOC (LoaiBN = N\'Nước uống\' và DonGia <= 50000).',
        trapWarning:
          '"Từ 50,000 VNĐ trở xuống" là DonGia <= 50000. Cẩn thận đơn hàng mua Bắp rang/Combo giá <= 50,000 sẽ làm sai phép đếm nếu dùng GROUP BY mà quên lọc LoaiBN = N\'Nước uống\'!',
      },
      {
        id: 'LT04_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN',
        ordered: false,
        title: "Với mỗi phim 'Hoạt hình', đếm số đơn hàng đã thanh toán năm 2025",
        prompt:
          "Với mỗi bộ phim thuộc thể loại ‘Hoạt hình’, hãy cho biết số lượng đơn hàng đã được thanh toán có ngày mua trong năm 2025. Thông tin hiển thị: Mã phim, tên phim, số lượng.",
        starterSql: '',
        solutionSql: `SELECT p.MaPhim, p.TenPhim, COUNT(dh.MaDH) AS SoLuong
FROM PHIM p
LEFT JOIN SUATCHIEU sc ON p.MaPhim = sc.MaPhim
LEFT JOIN DONHANG dh
  ON sc.MaSC = dh.MaSC
  AND dh.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(dh.NgayMua) = 2025
WHERE p.TheLoai = N'Hoạt hình'
GROUP BY p.MaPhim, p.TenPhim;`,
        hint: 'Dùng chuỗi LEFT JOIN PHIM -> SUATCHIEU -> DONHANG, lọc TheLoai = N\'Hoạt hình\' ở WHERE, lọc TinhTrangTT và YEAR(NgayMua) ở mệnh đề ON của LEFT JOIN DONHANG và đếm COUNT(dh.MaDH).',
        trapWarning:
          'Không dùng INNER JOIN SUATCHIEU (sẽ làm mất phim Hoạt hình chưa có suất chiếu nào) và không dùng COUNT(*) hay COUNT(sc.MaSC) (sẽ đếm nhầm phim có suất chiếu nhưng 0 đơn hàng thành 1)!',
      },
      {
        id: 'LT04_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Trong các khách mua ít đơn hàng nhất, tìm khách đã thanh toán < 300,000 năm 2025',
        prompt:
          'Trong các khách hàng có số lần mua đơn hàng ít nhất, tìm khách hàng (mã, họ tên) có tổng số tiền đã thanh toán cho các đơn hàng mua trong năm 2025 ít hơn 300,000 VNĐ.',
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
LEFT JOIN DONHANG dh
  ON kh.MaKH = dh.MaKH
  AND dh.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(dh.NgayMua) = 2025
WHERE kh.MaKH IN (
    SELECT TOP 1 WITH TIES k2.MaKH
    FROM KHACHHANG k2
    LEFT JOIN DONHANG d2 ON k2.MaKH = d2.MaKH
    GROUP BY k2.MaKH
    ORDER BY COUNT(d2.MaDH) ASC
)
GROUP BY kh.MaKH, kh.HoTen
HAVING ISNULL(SUM(dh.TongTien), 0) < 300000;`,
        hint: 'Dùng LEFT JOIN + ISNULL(SUM(dh.TongTien), 0) < 300000 để không bỏ sót khách hàng có số đơn ít nhất nhưng chưa thanh toán đơn nào trong năm 2025 (tổng tiền đã thanh toán = 0 < 300,000).',
        trapWarning:
          'Hai bẫy lớn: (1) Nếu dùng INNER JOIN DONHANG ở tầng ngoài hoặc quên ISNULL(SUM(...), 0), khách mua 1 đơn nhưng Chưa thanh toán (hoặc mua năm 2024 -> tổng 2025 = 0) sẽ bị mất; (2) "Ít hơn 300,000" là dấu < (không lấy đúng 300,000)!',
      },
    ],
  },
];
