/**
 * Bộ 5 Đề Luyện Tập Thực Hành CSDL UIT (IT004) — Nhóm LT13–LT17 (Tiêu chuẩn)
 * - ĐỀ LT13 (QLNX): Quản lý nhà xe khách liên tỉnh
 * - ĐỀ LT14 (QLNTB): Quản lý nhà thuốc bán lẻ
 * - ĐỀ LT15 (QLSP): Quản lý spa và chăm sóc sắc đẹp
 * - ĐỀ LT16 (QLTXM): Quản lý cửa hàng sửa chữa xe máy
 * - ĐỀ LT17 (QLGC): Quản lý dịch vụ giặt ủi công nghiệp
 */

export const EXAMS = [
  // =========================================================================
  // ĐỀ LT13: QLNX — QUẢN LÝ NHÀ XE KHÁCH LIÊN TỈNH
  // =========================================================================
  {
    id: 'LT13',
    code: 'ĐỀ LT13',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý nhà xe khách liên tỉnh',
    dbName: 'QLNX',
    highlights: [
      'CHECK khoảng số ghế SoGhe BETWEEN 16 AND 45 & LoaiXe',
      'Trigger FOR INSERT trên CHITIETDVXE: ThanhTien = SoLuong * DonGia',
      'Phép chia vé năm 2025 đã thanh toán dùng TẤT CẢ dịch vụ <= 50,000',
      'Lồng 2 tầng TOP WITH TIES: Hành khách đặt nhiều vé nhất & tổng thanh toán > 2 triệu',
    ],
    pdfPath: 'De_Luyen_Tap_CSDL_TH_UIT_DeLT13.pdf',
    schema: {
      id: 'QLNX',
      name: 'Quản lý nhà xe khách liên tỉnh (QLNX)',
      shortName: 'QL Nhà xe khách',
      description:
        'Lưu trữ thông tin xe khách, hành khách, tuyến đường, dịch vụ đi kèm, vé xe khách và chi tiết dịch vụ xe đã sử dụng.',
      tables: [
        {
          name: 'XEKHACH',
          description: 'Lưu trữ thông tin Xe khách liên tỉnh',
          columns: [
            { name: 'MaXe', type: 'char(5)', pk: true, desc: 'Mã xe khách' },
            { name: 'BienSo', type: 'varchar(15)', desc: 'Biển số xe' },
            { name: 'HangXe', type: 'nvarchar(30)', desc: 'Hãng xe (Thaco, Hyundai, Samco,...)' },
            { name: 'LoaiXe', type: 'nvarchar(20)', desc: 'Loại xe (Ghế ngồi, Giường nằm, Limousine)' },
            { name: 'SoGhe', type: 'int', desc: 'Số ghế của xe (16 đến 45 ghế)' },
            { name: 'TinhTrang', type: 'nvarchar(20)', desc: 'Tình trạng xe (Đang hoạt động, Bảo dưỡng)' },
          ],
        },
        {
          name: 'HANHKHACH',
          description: 'Lưu trữ thông tin Hành khách',
          columns: [
            { name: 'MaHK', type: 'char(5)', pk: true, desc: 'Mã hành khách' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên hành khách' },
            { name: 'CCCD', type: 'varchar(12)', desc: 'Số căn cước công dân' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên lạc' },
            { name: 'Email', type: 'varchar(50)', desc: 'Địa chỉ email' },
          ],
        },
        {
          name: 'TUYENDUONG',
          description: 'Lưu trữ thông tin Tuyến đường liên tỉnh',
          columns: [
            { name: 'MaTuyen', type: 'char(5)', pk: true, desc: 'Mã tuyến đường' },
            { name: 'TenTuyen', type: 'nvarchar(60)', desc: 'Tên tuyến đường (Tp.HCM - Đà Lạt,...)' },
            { name: 'DiemDi', type: 'nvarchar(30)', desc: 'Điểm xuất phát' },
            { name: 'DiemDen', type: 'nvarchar(30)', desc: 'Điểm đến' },
            { name: 'KhoangCachKm', type: 'int', desc: 'Khoảng cách (km)' },
            { name: 'GiaVeCoBan', type: 'money', desc: 'Giá vé cơ bản (VNĐ)' },
          ],
        },
        {
          name: 'DICHVUXE',
          description: 'Lưu trữ thông tin Dịch vụ đi kèm trên xe',
          columns: [
            { name: 'MaDV', type: 'char(5)', pk: true, desc: 'Mã dịch vụ' },
            { name: 'TenDV', type: 'nvarchar(50)', desc: 'Tên dịch vụ (Nước suối, Trung chuyển, Suất ăn,...)' },
            { name: 'LoaiDV', type: 'nvarchar(30)', desc: 'Loại dịch vụ (Ăn uống, Tiện ích, Hành lý)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá dịch vụ (VNĐ)' },
          ],
        },
        {
          name: 'VEXEKHACH',
          description: 'Lưu trữ thông tin Vé xe khách đã đặt',
          columns: [
            { name: 'MaVe', type: 'char(5)', pk: true, desc: 'Mã vé xe khách' },
            { name: 'MaHK', type: 'char(5)', fk: 'HANHKHACH(MaHK)', desc: 'Mã hành khách đặt vé' },
            { name: 'MaXe', type: 'char(5)', fk: 'XEKHACH(MaXe)', desc: 'Mã xe khách' },
            { name: 'MaTuyen', type: 'char(5)', fk: 'TUYENDUONG(MaTuyen)', desc: 'Mã tuyến đường' },
            { name: 'NgayDat', type: 'smalldatetime', desc: 'Ngày đặt vé' },
            { name: 'NgayKhoiHanh', type: 'smalldatetime', desc: 'Ngày khởi hành' },
            { name: 'TienVe', type: 'money', desc: 'Tiền vé cơ bản (VNĐ)' },
            { name: 'TienDichVu', type: 'money', desc: 'Tổng tiền dịch vụ đi kèm (VNĐ)' },
            { name: 'TongTienTT', type: 'money', desc: 'Tổng tiền thanh toán (VNĐ)' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Đã thanh toán, Chưa thanh toán)' },
            { name: 'PhuongThucTT', type: 'nvarchar(20)', desc: 'Phương thức thanh toán (Tiền mặt, Chuyển khoản, Ví điện tử)' },
          ],
        },
        {
          name: 'CHITIETDVXE',
          description: 'Lưu trữ thông tin Chi tiết dịch vụ xe sử dụng theo từng vé',
          columns: [
            { name: 'MaVe', type: 'char(5)', pk: true, fk: 'VEXEKHACH(MaVe)', desc: 'Mã vé xe khách' },
            { name: 'MaDV', type: 'char(5)', pk: true, fk: 'DICHVUXE(MaDV)', desc: 'Mã dịch vụ xe' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng sử dụng' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền = SoLuong * DonGia' },
          ],
        },
      ],
      ddlSql: `
CREATE TABLE XEKHACH (
    MaXe char(5) PRIMARY KEY,
    BienSo varchar(15),
    HangXe nvarchar(30),
    LoaiXe nvarchar(20),
    SoGhe int,
    TinhTrang nvarchar(20)
);

CREATE TABLE HANHKHACH (
    MaHK char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD varchar(12),
    SoDT varchar(15),
    Email varchar(50)
);

CREATE TABLE TUYENDUONG (
    MaTuyen char(5) PRIMARY KEY,
    TenTuyen nvarchar(60),
    DiemDi nvarchar(30),
    DiemDen nvarchar(30),
    KhoangCachKm int,
    GiaVeCoBan money
);

CREATE TABLE DICHVUXE (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money
);

CREATE TABLE VEXEKHACH (
    MaVe char(5) PRIMARY KEY,
    MaHK char(5) FOREIGN KEY REFERENCES HANHKHACH(MaHK),
    MaXe char(5) FOREIGN KEY REFERENCES XEKHACH(MaXe),
    MaTuyen char(5) FOREIGN KEY REFERENCES TUYENDUONG(MaTuyen),
    NgayDat smalldatetime,
    NgayKhoiHanh smalldatetime,
    TienVe money,
    TienDichVu money,
    TongTienTT money,
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETDVXE (
    MaVe char(5) FOREIGN KEY REFERENCES VEXEKHACH(MaVe),
    MaDV char(5) FOREIGN KEY REFERENCES DICHVUXE(MaDV),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaVe, MaDV)
);`,
      sampleSeedSql: `
INSERT INTO XEKHACH VALUES
  ('XE001', '51B-201.11', N'Thaco', N'Limousine', 22, N'Đang hoạt động'),
  ('XE002', '51B-202.22', N'Hyundai', N'Limousine', 24, N'Đang hoạt động'),
  ('XE003', '51B-203.33', N'Thaco', N'Giường nằm', 40, N'Đang hoạt động'),
  ('XE004', '51B-204.44', N'Samco', N'Ghế ngồi', 29, N'Đang hoạt động'),
  ('XE005', '51B-205.55', N'Hyundai', N'Giường nằm', 45, N'Bảo dưỡng');

INSERT INTO HANHKHACH VALUES
  ('HK001', N'Nguyễn Văn An', '079201000111', '0901112201', 'an.nv@gmail.com'),
  ('HK002', N'Trần Thị Bích', '079302000222', '0901112202', 'bich.tt@gmail.com'),
  ('HK003', N'Lê Hoàng Cường', '079200000333', '0901112203', 'cuong.lh@gmail.com'),
  ('HK004', N'Phạm Minh Dũng', '079203000444', '0901112204', 'dung.pm@gmail.com'),
  ('HK005', N'Võ Ngọc Hân', '079304000555', '0901112205', 'han.vn@gmail.com');

INSERT INTO TUYENDUONG VALUES
  ('TD001', N'Tp.HCM - Đà Lạt', N'Tp.HCM', N'Đà Lạt', 305, 450000),
  ('TD002', N'Tp.HCM - Nha Trang', N'Tp.HCM', N'Nha Trang', 430, 550000),
  ('TD003', N'Tp.HCM - Cần Thơ', N'Tp.HCM', N'Cần Thơ', 170, 220000),
  ('TD004', N'Tp.HCM - Phan Thiết', N'Tp.HCM', N'Phan Thiết', 195, 250000);

INSERT INTO DICHVUXE VALUES
  ('DV001', N'Nước suối và khăn lạnh', N'Ăn uống', 20000),
  ('DV002', N'Suất ăn nhẹ trên xe', N'Ăn uống', 50000),
  ('DV003', N'Gối cổ du lịch', N'Tiện ích', 35000),
  ('DV004', N'Hành lý quá cước 20kg', N'Hành lý', 100000),
  ('DV005', N'Xe trung chuyển tận nhà', N'Tiện ích', 80000);

INSERT INTO VEXEKHACH VALUES
  ('VE001', 'HK001', 'XE001', 'TD001', '2025-02-10', '2025-02-12', 700000, 105000, 805000, N'Đã thanh toán', N'Chuyển khoản'),
  ('VE002', 'HK001', 'XE002', 'TD002', '2025-03-15', '2025-03-16', 850000, 100000, 950000, N'Đã thanh toán', N'Chuyển khoản'),
  ('VE003', 'HK001', 'XE001', 'TD001', '2025-05-20', '2025-05-22', 700000, 20000, 720000, N'Đã thanh toán', N'Tiền mặt'),
  ('VE004', 'HK002', 'XE002', 'TD001', '2025-04-01', '2025-04-02', 650000, 105000, 755000, N'Đã thanh toán', N'Chuyển khoản'),
  ('VE005', 'HK002', 'XE003', 'TD002', '2025-06-10', '2025-06-11', 550000, 0, 550000, N'Đã thanh toán', N'Ví điện tử'),
  ('VE006', 'HK003', 'XE004', 'TD003', '2025-07-05', '2025-07-06', 220000, 70000, 290000, N'Chưa thanh toán', N'Chuyển khoản'),
  ('VE007', 'HK004', 'XE001', 'TD001', '2024-11-12', '2024-11-13', 650000, 105000, 755000, N'Đã thanh toán', N'Chuyển khoản');

INSERT INTO CHITIETDVXE VALUES
  ('VE001', 'DV001', 1, 20000),
  ('VE001', 'DV002', 1, 50000),
  ('VE001', 'DV003', 1, 35000),
  ('VE002', 'DV004', 1, 100000),
  ('VE003', 'DV001', 1, 20000),
  ('VE004', 'DV001', 1, 20000),
  ('VE004', 'DV002', 1, 50000),
  ('VE004', 'DV003', 1, 35000),
  ('VE006', 'DV001', 1, 20000),
  ('VE006', 'DV002', 1, 50000),
  ('VE007', 'DV001', 1, 20000),
  ('VE007', 'DV002', 1, 50000),
  ('VE007', 'DV003', 1, 35000);`,
      hiddenSeedSql: `
INSERT INTO XEKHACH VALUES
  ('XE001', '51B-201.11', N'Thaco', N'Limousine', 22, N'Đang hoạt động'),
  ('XE002', '51B-202.22', N'Hyundai', N'Limousine', 24, N'Đang hoạt động'),
  ('XE003', '51B-203.33', N'Thaco', N'Giường nằm', 40, N'Đang hoạt động'),
  ('XE004', '51B-204.44', N'Samco', N'Ghế ngồi', 29, N'Đang hoạt động'),
  ('XE005', '51B-205.55', N'Hyundai', N'Giường nằm', 45, N'Đang hoạt động'),
  ('XE006', '51B-206.66', N'Ford', N'Limousine', 16, N'Đang hoạt động');

INSERT INTO HANHKHACH VALUES
  ('HK001', N'Nguyễn Văn An', '079201000111', '0901112201', 'an.nv@gmail.com'),
  ('HK002', N'Trần Thị Bích', '079302000222', '0901112202', 'bich.tt@gmail.com'),
  ('HK003', N'Lê Hoàng Cường', '079200000333', '0901112203', 'cuong.lh@gmail.com'),
  ('HK004', N'Phạm Minh Dũng', '079203000444', '0901112204', 'dung.pm@gmail.com'),
  ('HK005', N'Võ Ngọc Hân', '079304000555', '0901112205', 'han.vn@gmail.com'),
  ('HK006', N'Đặng Gia Huy', '079205000666', '0901112206', 'huy.dg@gmail.com'),
  ('HK007', N'Bùi Khánh Linh', '079306000777', '0901112207', 'linh.bk@gmail.com');

INSERT INTO TUYENDUONG VALUES
  ('TD001', N'Tp.HCM - Đà Lạt', N'Tp.HCM', N'Đà Lạt', 305, 450000),
  ('TD002', N'Tp.HCM - Nha Trang', N'Tp.HCM', N'Nha Trang', 430, 550000),
  ('TD003', N'Tp.HCM - Cần Thơ', N'Tp.HCM', N'Cần Thơ', 170, 220000),
  ('TD004', N'Tp.HCM - Phan Thiết', N'Tp.HCM', N'Phan Thiết', 195, 250000),
  ('TD005', N'Tp.HCM - Vũng Tàu', N'Tp.HCM', N'Vũng Tàu', 110, 180000);

INSERT INTO DICHVUXE VALUES
  ('DV001', N'Nước suối và khăn lạnh', N'Ăn uống', 20000),
  ('DV002', N'Suất ăn nhẹ trên xe', N'Ăn uống', 50000),
  ('DV003', N'Gối cổ du lịch', N'Tiện ích', 35000),
  ('DV004', N'Hành lý quá cước 20kg', N'Hành lý', 100000),
  ('DV005', N'Xe trung chuyển tận nhà', N'Tiện ích', 80000);

INSERT INTO VEXEKHACH VALUES
  ('VE001', 'HK001', 'XE001', 'TD001', '2025-02-10', '2025-02-12', 750000, 105000, 855000, N'Đã thanh toán', N'Chuyển khoản'),
  ('VE002', 'HK001', 'XE002', 'TD002', '2025-03-15', '2025-03-16', 850000, 100000, 950000, N'Đã thanh toán', N'Chuyển khoản'),
  ('VE003', 'HK001', 'XE001', 'TD001', '2025-05-20', '2025-05-22', 700000, 20000, 720000, N'Đã thanh toán', N'Tiền mặt'),
  ('VE004', 'HK002', 'XE002', 'TD001', '2025-04-01', '2025-04-02', 750000, 105000, 855000, N'Đã thanh toán', N'Chuyển khoản'),
  ('VE005', 'HK002', 'XE006', 'TD002', '2025-06-10', '2025-06-11', 750000, 0, 750000, N'Đã thanh toán', N'Ví điện tử'),
  ('VE006', 'HK002', 'XE003', 'TD002', '2025-08-12', '2025-08-13', 600000, 0, 600000, N'Đã thanh toán', N'Chuyển khoản'),
  ('VE007', 'HK003', 'XE003', 'TD001', '2025-01-18', '2025-01-19', 700000, 0, 700000, N'Đã thanh toán', N'Tiền mặt'),
  ('VE008', 'HK003', 'XE004', 'TD003', '2025-07-05', '2025-07-06', 600000, 105000, 705000, N'Chưa thanh toán', N'Chuyển khoản'),
  ('VE009', 'HK003', 'XE004', 'TD003', '2025-09-10', '2025-09-11', 1300000, 0, 1300000, N'Đã thanh toán', N'Tiền mặt'),
  ('VE010', 'HK004', 'XE001', 'TD001', '2024-11-12', '2024-11-13', 650000, 105000, 755000, N'Đã thanh toán', N'Chuyển khoản'),
  ('VE011', 'HK004', 'XE003', 'TD002', '2025-04-14', '2025-04-15', 550000, 170000, 720000, N'Đã thanh toán', N'Chuyển khoản'),
  ('VE012', 'HK005', 'XE005', 'TD004', '2024-12-20', '2024-12-21', 250000, 0, 250000, N'Đã thanh toán', N'Chuyển khoản'),
  ('VE013', 'HK006', 'XE001', 'TD004', '2025-10-05', '2025-10-06', 350000, 0, 350000, N'Đã thanh toán', N'Tiền mặt');

INSERT INTO CHITIETDVXE VALUES
  ('VE001', 'DV001', 1, 20000),
  ('VE001', 'DV002', 1, 50000),
  ('VE001', 'DV003', 1, 35000),
  ('VE002', 'DV004', 1, 100000),
  ('VE003', 'DV001', 1, 20000),
  ('VE004', 'DV001', 1, 20000),
  ('VE004', 'DV002', 1, 50000),
  ('VE004', 'DV003', 1, 35000),
  ('VE008', 'DV001', 1, 20000),
  ('VE008', 'DV002', 1, 50000),
  ('VE008', 'DV003', 1, 35000),
  ('VE010', 'DV001', 1, 20000),
  ('VE010', 'DV002', 1, 50000),
  ('VE010', 'DV003', 1, 35000),
  ('VE011', 'DV001', 1, 20000),
  ('VE011', 'DV002', 1, 50000),
  ('VE011', 'DV004', 1, 100000);`,
      zeroInjectSql: `
INSERT INTO TUYENDUONG VALUES
  ('Z9001', N'Tp.HCM - Quy Nhơn', N'Tp.HCM', N'Quy Nhơn', 620, 600000);
INSERT INTO HANHKHACH VALUES
  ('Z9002', N'Trịnh Văn Rỗng', '079209990001', '0909990001', NULL);
INSERT INTO XEKHACH VALUES
  ('Z9003', '51B-999.99', N'Thaco', N'Limousine', 20, N'Đang hoạt động');`,
      leafTables: ['CHITIETDVXE', 'VEXEKHACH'],
      derivedColumns: ['TienDichVu', 'TongTienTT', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT13_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Tạo CSDL QLNX với 6 quan hệ, khóa chính và khóa ngoại',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLNX" bao gồm 6 quan hệ: XEKHACH, HANHKHACH, TUYENDUONG, DICHVUXE, VEXEKHACH và CHITIETDVXE theo đúng bảng mô tả thuộc tính. Khai báo đầy đủ khóa chính (chú ý khóa chính tổ hợp của CHITIETDVXE) và toàn bộ khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE DATABASE QLNX;
GO
USE QLNX;
GO

CREATE TABLE XEKHACH (
    MaXe char(5) PRIMARY KEY,
    BienSo varchar(15),
    HangXe nvarchar(30),
    LoaiXe nvarchar(20),
    SoGhe int,
    TinhTrang nvarchar(20)
);

CREATE TABLE HANHKHACH (
    MaHK char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD varchar(12),
    SoDT varchar(15),
    Email varchar(50)
);

CREATE TABLE TUYENDUONG (
    MaTuyen char(5) PRIMARY KEY,
    TenTuyen nvarchar(60),
    DiemDi nvarchar(30),
    DiemDen nvarchar(30),
    KhoangCachKm int,
    GiaVeCoBan money
);

CREATE TABLE DICHVUXE (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money
);

CREATE TABLE VEXEKHACH (
    MaVe char(5) PRIMARY KEY,
    MaHK char(5) FOREIGN KEY REFERENCES HANHKHACH(MaHK),
    MaXe char(5) FOREIGN KEY REFERENCES XEKHACH(MaXe),
    MaTuyen char(5) FOREIGN KEY REFERENCES TUYENDUONG(MaTuyen),
    NgayDat smalldatetime,
    NgayKhoiHanh smalldatetime,
    TienVe money,
    TienDichVu money,
    TongTienTT money,
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETDVXE (
    MaVe char(5) FOREIGN KEY REFERENCES VEXEKHACH(MaVe),
    MaDV char(5) FOREIGN KEY REFERENCES DICHVUXE(MaDV),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaVe, MaDV)
);`,
        hint: 'Tạo các bảng cha trước (XEKHACH, HANHKHACH, TUYENDUONG, DICHVUXE), sau đó đến VEXEKHACH (3 khóa ngoại) và cuối cùng là CHITIETDVXE với PRIMARY KEY (MaVe, MaDV).',
        trapWarning:
          'Bảng VEXEKHACH có đủ 3 khóa ngoại trỏ về HANHKHACH, XEKHACH và TUYENDUONG; bảng CHITIETDVXE có khóa chính tổ hợp (MaVe, MaDV).',
      },
      {
        id: 'LT13_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['XEKHACH'],
        strictNull: false,
        title: 'Ràng buộc Số ghế xe khách từ 16 đến 45 ghế',
        prompt:
          'Hiện thực ràng buộc toàn vẹn: Số ghế của mỗi xe khách (SoGhe) phải có giá trị từ 16 đến 45.',
        starterSql: '',
        solutionSql: `ALTER TABLE XEKHACH
ADD CONSTRAINT CK_XEKHACH_SoGhe CHECK (SoGhe BETWEEN 16 AND 45);`,
        hint: 'Dùng ALTER TABLE XEKHACH ADD CONSTRAINT ... CHECK (SoGhe BETWEEN 16 AND 45).',
        trapWarning:
          '"Từ 16 đến 45" bao gồm cả hai mốc biên 16 và 45, không dùng > 16 và < 45.',
        checkTests: [
          {
            name: 'Chấp nhận biên dưới SoGhe = 16',
            sql: "INSERT INTO XEKHACH VALUES ('XE901', '51B-901.01', N'Ford', N'Limousine', 16, N'Đang hoạt động');",
          },
          {
            name: 'Chấp nhận biên trên SoGhe = 45',
            sql: "INSERT INTO XEKHACH VALUES ('XE902', '51B-902.02', N'Hyundai', N'Giường nằm', 45, N'Đang hoạt động');",
          },
          {
            name: 'Chấp nhận giá trị giữa SoGhe = 29',
            sql: "INSERT INTO XEKHACH VALUES ('XE903', '51B-903.03', N'Samco', N'Ghế ngồi', 29, N'Đang hoạt động');",
          },
          {
            name: 'Chặn biên dưới -1: SoGhe = 15',
            sql: "INSERT INTO XEKHACH VALUES ('XE904', '51B-904.04', N'Ford', N'Limousine', 15, N'Đang hoạt động');",
          },
          {
            name: 'Chặn biên trên +1: SoGhe = 46',
            sql: "INSERT INTO XEKHACH VALUES ('XE905', '51B-905.05', N'Thaco', N'Giường nằm', 46, N'Đang hoạt động');",
          },
          {
            name: 'Chặn UPDATE SoGhe = 10',
            sql: "UPDATE XEKHACH SET SoGhe = 10 WHERE MaXe = 'XE001';",
          },
        ],
      },
      {
        id: 'LT13_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['XEKHACH'],
        strictNull: false,
        title: "Ràng buộc Loại xe thuộc {'Ghế ngồi', 'Giường nằm', 'Limousine'}",
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Loại xe khách (LoaiXe) chỉ nhận một trong các giá trị ‘Ghế ngồi’, ‘Giường nằm’ hoặc ‘Limousine’.",
        starterSql: '',
        solutionSql: `ALTER TABLE XEKHACH
ADD CONSTRAINT CK_XEKHACH_LoaiXe
CHECK (LoaiXe IN (N'Ghế ngồi', N'Giường nằm', N'Limousine'));`,
        hint: "Dùng CHECK (LoaiXe IN (N'Ghế ngồi', N'Giường nằm', N'Limousine')) trên bảng XEKHACH.",
        trapWarning:
          'Luôn thêm tiền tố N trước chuỗi tiếng Việt có dấu và chú ý chính tả chính xác từng ký tự.',
        checkTests: [
          {
            name: "Chấp nhận 'Ghế ngồi'",
            sql: "INSERT INTO XEKHACH VALUES ('XE911', '51B-911.01', N'Samco', N'Ghế ngồi', 29, N'Đang hoạt động');",
          },
          {
            name: "Chấp nhận 'Giường nằm'",
            sql: "INSERT INTO XEKHACH VALUES ('XE912', '51B-912.02', N'Thaco', N'Giường nằm', 40, N'Đang hoạt động');",
          },
          {
            name: "Chấp nhận 'Limousine'",
            sql: "INSERT INTO XEKHACH VALUES ('XE913', '51B-913.03', N'Hyundai', N'Limousine', 22, N'Đang hoạt động');",
          },
          {
            name: "Chặn giá trị ngoài danh mục 'Cabin đôi'",
            sql: "INSERT INTO XEKHACH VALUES ('XE914', '51B-914.04', N'Thaco', N'Cabin đôi', 24, N'Đang hoạt động');",
          },
          {
            name: "Chặn chuỗi sai dấu 'Ghe ngoi'",
            sql: "INSERT INTO XEKHACH VALUES ('XE915', '51B-915.05', N'Samco', N'Ghe ngoi', 29, N'Đang hoạt động');",
          },
          {
            name: "Chặn UPDATE sang 'Xe buýt'",
            sql: "UPDATE XEKHACH SET LoaiXe = N'Xe buýt' WHERE MaXe = 'XE001';",
          },
        ],
      },
      {
        id: 'LT13_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger FOR INSERT: ThanhTien = SoLuong * DonGia trên CHITIETDVXE',
        prompt:
          'Thành tiền của mỗi dịch vụ xe (ThanhTien) trong chi tiết dịch vụ xe được tính bằng số lượng sử dụng (SoLuong) nhân với đơn giá (DonGia) của dịch vụ đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới một chi tiết dịch vụ xe.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETDVXE_Insert
ON CHITIETDVXE
FOR INSERT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM inserted i
        JOIN DICHVUXE dv ON i.MaDV = dv.MaDV
        WHERE i.ThanhTien <> i.SoLuong * dv.DonGia
    )
    BEGIN
        RAISERROR(N'Thành tiền phải bằng Số lượng nhân Đơn giá dịch vụ!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        alternateOracleSqls: [
          `CREATE TRIGGER TRG_CHITIETDVXE_Insert_Auto
ON CHITIETDVXE
FOR INSERT
AS
BEGIN
    UPDATE CHITIETDVXE
    SET ThanhTien = SoLuong * (
        SELECT dv.DonGia
        FROM DICHVUXE dv
        WHERE dv.MaDV = CHITIETDVXE.MaDV
    )
    WHERE EXISTS (
        SELECT 1
        FROM inserted i
        WHERE i.MaVe = CHITIETDVXE.MaVe
          AND i.MaDV = CHITIETDVXE.MaDV
    );
END;`,
        ],
        hint: 'Hệ thống chấm chấp nhận CẢ 2 trường phái chuẩn UIT: Cách 1 (IF EXISTS kiểm tra i.ThanhTien <> i.SoLuong * dv.DonGia rồi ROLLBACK TRANSACTION) hoặc Cách 2 (tự động UPDATE lại ThanhTien = SoLuong * DonGia cho mọi dòng trong inserted).',
        trapWarning:
          'Xử lý theo tập hợp trên bảng ảo inserted để hỗ trợ lệnh INSERT nhiều dòng cùng lúc; không dùng biến đơn @MaDV, @ThanhTien.',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: thêm DV005 (80,000) x 2 = 160,000 vào VE001',
            actions: ["INSERT INTO CHITIETDVXE VALUES ('VE001', 'DV005', 2, 160000);"],
          },
          {
            name: 'Biên hợp lệ SoLuong = 1: thêm DV003 (35,000) x 1 = 35,000 vào VE002',
            actions: ["INSERT INTO CHITIETDVXE VALUES ('VE002', 'DV003', 1, 35000);"],
          },
          {
            name: 'Vi phạm lệch 1 đơn vị: DV005 (80,000) x 2 nhưng ThanhTien = 159,999',
            actions: ["INSERT INTO CHITIETDVXE VALUES ('VE001', 'DV005', 2, 159999);"],
          },
          {
            name: 'Vi phạm ThanhTien = 0 khi SoLuong = 2',
            actions: ["INSERT INTO CHITIETDVXE VALUES ('VE005', 'DV001', 2, 0);"],
          },
          {
            name: 'Đa dòng batch TẤT CẢ hợp lệ trên 2 vé khác nhau (VE002 và VE005)',
            actions: [
              "INSERT INTO CHITIETDVXE VALUES ('VE002', 'DV001', 3, 60000), ('VE005', 'DV002', 2, 100000);",
            ],
          },
          {
            name: 'Đa dòng batch: dòng đầu hợp lệ + dòng sau sai (bẫy biến đơn @var)',
            actions: [
              "INSERT INTO CHITIETDVXE VALUES ('VE005', 'DV001', 2, 40000), ('VE005', 'DV002', 2, 90000);",
            ],
          },
          {
            name: 'Đa dòng batch: dòng đầu sai + dòng sau hợp lệ (bẫy biến đơn đọc dòng cuối)',
            actions: [
              "INSERT INTO CHITIETDVXE VALUES ('VE005', 'DV001', 2, 30000), ('VE005', 'DV002', 2, 100000);",
            ],
          },
        ],
      },
      {
        id: 'LT13_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Xe 'Limousine' và hành khách đặt vé trong năm 2025",
        prompt:
          "Liệt kê thông tin các xe khách (mã xe, biển số) thuộc loại ‘Limousine’ cùng với thông tin hành khách (mã hành khách, họ tên) đã đặt vé đi trên các xe đó trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT x.MaXe, x.BienSo, hk.MaHK, hk.HoTen
FROM XEKHACH x
JOIN VEXEKHACH v ON x.MaXe = v.MaXe
JOIN HANHKHACH hk ON v.MaHK = hk.MaHK
WHERE x.LoaiXe = N'Limousine'
  AND YEAR(v.NgayDat) = 2025;`,
        hint: "Kết 3 bảng XEKHACH - VEXEKHACH - HANHKHACH, lọc LoaiXe = N'Limousine', YEAR(NgayDat) = 2025 và dùng DISTINCT.",
        trapWarning:
          'Một hành khách có thể đặt nhiều vé trên cùng một xe Limousine trong năm 2025, nên phải dùng DISTINCT để tránh trùng dòng.',
      },
      {
        id: 'LT13_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'INTERSECT',
        ordered: false,
        title: "Phép Giao: Hành khách đi CẢ 'Tp.HCM - Đà Lạt' và 'Tp.HCM - Nha Trang' năm 2025",
        prompt:
          "Tìm các hành khách (mã hành khách, họ tên) đã đặt vé đi cả hai tuyến đường ‘Tp.HCM - Đà Lạt’ và ‘Tp.HCM - Nha Trang’ trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT hk.MaHK, hk.HoTen
FROM HANHKHACH hk
JOIN VEXEKHACH v ON hk.MaHK = v.MaHK
JOIN TUYENDUONG td ON v.MaTuyen = td.MaTuyen
WHERE td.TenTuyen = N'Tp.HCM - Đà Lạt'
  AND YEAR(v.NgayDat) = 2025
INTERSECT
SELECT hk.MaHK, hk.HoTen
FROM HANHKHACH hk
JOIN VEXEKHACH v ON hk.MaHK = v.MaHK
JOIN TUYENDUONG td ON v.MaTuyen = td.MaTuyen
WHERE td.TenTuyen = N'Tp.HCM - Nha Trang'
  AND YEAR(v.NgayDat) = 2025;`,
        hint: 'Dùng INTERSECT giao 2 tập hành khách đặt vé trong năm 2025: nhánh 1 tuyến Tp.HCM - Đà Lạt, nhánh 2 tuyến Tp.HCM - Nha Trang.',
        trapWarning:
          'Nhớ lọc YEAR(v.NgayDat) = 2025 ở CẢ HAI nhánh! Nếu thiếu năm 2025 ở một nhánh, hành khách đi Đà Lạt năm 2024 và Nha Trang năm 2025 sẽ bị lọt vào kết quả.',
      },
      {
        id: 'LT13_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'PHÉP CHIA',
        ordered: false,
        title: 'Phép chia: Vé 2025 đã thanh toán sử dụng TẤT CẢ dịch vụ có DonGia <= 50,000',
        prompt:
          "Tìm các vé xe khách (mã vé, mã hành khách) đặt trong năm 2025 đã thanh toán và trong chi tiết dịch vụ có sử dụng tất cả các dịch vụ xe có đơn giá từ 50,000 VNĐ trở xuống.",
        starterSql: '',
        solutionSql: `SELECT v.MaVe, v.MaHK
FROM VEXEKHACH v
WHERE YEAR(v.NgayDat) = 2025
  AND v.TinhTrangTT = N'Đã thanh toán'
  AND NOT EXISTS (
      SELECT 1
      FROM DICHVUXE dv
      WHERE dv.DonGia <= 50000
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETDVXE ct
            WHERE ct.MaVe = v.MaVe
              AND ct.MaDV = dv.MaDV
        )
  );`,
        hint: 'Tập bị chia là VEXEKHACH (YEAR(NgayDat) = 2025 và Đã thanh toán), tập chia là DICHVUXE (DonGia <= 50000), bảng liên kết là CHITIETDVXE.',
        trapWarning:
          'Nếu giải bằng GROUP BY + HAVING COUNT, bắt buộc phải lọc dv.DonGia <= 50000 trước khi đếm, tránh đếm nhầm dịch vụ giá > 50,000!',
      },
      {
        id: 'LT13_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN',
        ordered: false,
        title: "Với mỗi tuyến đường, đếm vé đã thanh toán 'Chuyển khoản' năm 2025",
        prompt:
          "Với mỗi tuyến đường, hãy cho biết số lượng vé đặt trong năm 2025 đã được thanh toán bằng phương thức ‘Chuyển khoản’. Thông tin hiển thị: Mã tuyến, tên tuyến, số lượng vé.",
        starterSql: '',
        solutionSql: `SELECT td.MaTuyen, td.TenTuyen, COUNT(v.MaVe) AS SoLuongVe
FROM TUYENDUONG td
LEFT JOIN VEXEKHACH v
  ON td.MaTuyen = v.MaTuyen
  AND YEAR(v.NgayDat) = 2025
  AND v.TinhTrangTT = N'Đã thanh toán'
  AND v.PhuongThucTT = N'Chuyển khoản'
GROUP BY td.MaTuyen, td.TenTuyen;`,
        hint: 'Dùng LEFT JOIN từ TUYENDUONG sang VEXEKHACH, đặt toàn bộ điều kiện lọc của VEXEKHACH trong mệnh đề ON và đếm COUNT(v.MaVe).',
        trapWarning:
          'Không đặt điều kiện của VEXEKHACH ở WHERE và không dùng COUNT(*), nếu không các tuyến chưa có vé phù hợp sẽ bị mất hoặc đếm sai thành 1.',
      },
      {
        id: 'LT13_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Trong các hành khách đặt nhiều vé nhất, tìm khách đã thanh toán > 2,000,000 năm 2025',
        prompt:
          "Trong các hành khách có số lượng vé đặt nhiều nhất, tìm hành khách (mã hành khách, họ tên) có tổng số tiền đã thanh toán (TongTienTT) cho các vé đặt trong năm 2025 lớn hơn 2,000,000 VNĐ.",
        starterSql: '',
        solutionSql: `SELECT hk.MaHK, hk.HoTen
FROM HANHKHACH hk
JOIN VEXEKHACH v ON hk.MaHK = v.MaHK
WHERE v.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(v.NgayDat) = 2025
  AND hk.MaHK IN (
      SELECT TOP 1 WITH TIES MaHK
      FROM VEXEKHACH
      GROUP BY MaHK
      ORDER BY COUNT(MaVe) DESC
  )
GROUP BY hk.MaHK, hk.HoTen
HAVING SUM(v.TongTienTT) > 2000000;`,
        hint: 'Subquery dùng TOP 1 WITH TIES tìm các MaHK có COUNT(MaVe) lớn nhất trên bảng VEXEKHACH; truy vấn ngoài lọc vé năm 2025 Đã thanh toán và HAVING SUM(TongTienTT) > 2000000.',
        trapWarning:
          'Thiếu WITH TIES sẽ bỏ sót các hành khách đồng hạng đặt nhiều vé nhất; "lớn hơn 2,000,000" là dấu > (không lấy đúng 2,000,000).',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT14: QLNTB — QUẢN LÝ NHÀ THUỐC BÁN LẺ
  // =========================================================================
  {
    id: 'LT14',
    code: 'ĐỀ LT14',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý nhà thuốc bán lẻ',
    dbName: 'QLNTB',
    highlights: [
      'CHECK DonGia BETWEEN 5000 AND 5000000 & DVT trên THUOC',
      'Trigger FOR INSERT trên CHITIETHDT cập nhật HOADONTHUOC.TongTien',
      'Phép chia ngược: Thuốc Vitamin có trong TẤT CẢ hóa đơn 15/10/2025 đã thanh toán',
      'Lồng 2 tầng MIN số hóa đơn + LEFT JOIN tổng thanh toán 2025 < 300,000',
    ],
    pdfPath: 'De_Luyen_Tap_CSDL_TH_UIT_DeLT14.pdf',
    schema: {
      id: 'QLNTB',
      name: 'Quản lý nhà thuốc bán lẻ (QLNTB)',
      shortName: 'QL Nhà thuốc',
      description:
        'Lưu trữ thông tin khách hàng, dược sĩ, nhà cung cấp, thuốc, hóa đơn thuốc và chi tiết hóa đơn thuốc.',
      tables: [
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng mua thuốc',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'DiaChi', type: 'nvarchar(100)', desc: 'Địa chỉ' },
            { name: 'NamSinh', type: 'int', desc: 'Năm sinh' },
          ],
        },
        {
          name: 'DUOCSI',
          description: 'Lưu trữ thông tin Dược sĩ bán thuốc',
          columns: [
            { name: 'MaDS', type: 'char(5)', pk: true, desc: 'Mã dược sĩ' },
            { name: 'HoTenDS', type: 'nvarchar(50)', desc: 'Họ tên dược sĩ' },
            { name: 'TrinhDo', type: 'nvarchar(30)', desc: 'Trình độ (Đại học Dược, Cao đẳng Dược)' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'NgayVaoLam', type: 'smalldatetime', desc: 'Ngày vào làm' },
          ],
        },
        {
          name: 'NHACUNGCAP',
          description: 'Lưu trữ thông tin Nhà cung cấp thuốc',
          columns: [
            { name: 'MaNCC', type: 'char(5)', pk: true, desc: 'Mã nhà cung cấp' },
            { name: 'TenNCC', type: 'nvarchar(60)', desc: 'Tên nhà cung cấp' },
            { name: 'QuocGia', type: 'nvarchar(30)', desc: 'Quốc gia xuất xứ' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên hệ' },
          ],
        },
        {
          name: 'THUOC',
          description: 'Lưu trữ thông tin Thuốc bán tại nhà thuốc',
          columns: [
            { name: 'MaThuoc', type: 'char(5)', pk: true, desc: 'Mã thuốc' },
            { name: 'TenThuoc', type: 'nvarchar(60)', desc: 'Tên thuốc' },
            { name: 'NhomThuoc', type: 'nvarchar(30)', desc: 'Nhóm thuốc (Kháng sinh, Vitamin, Giảm đau, Tiêu hóa)' },
            { name: 'DVT', type: 'nvarchar(20)', desc: 'Đơn vị tính (Viên, Vỉ, Hộp, Chai)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá bán (VNĐ)' },
            { name: 'MaNCC', type: 'char(5)', fk: 'NHACUNGCAP(MaNCC)', desc: 'Mã nhà cung cấp' },
          ],
        },
        {
          name: 'HOADONTHUOC',
          description: 'Lưu trữ thông tin Hóa đơn bán thuốc',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, desc: 'Mã hóa đơn thuốc' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng' },
            { name: 'MaDS', type: 'char(5)', fk: 'DUOCSI(MaDS)', desc: 'Mã dược sĩ lập hóa đơn' },
            { name: 'NgayLap', type: 'smalldatetime', desc: 'Ngày lập hóa đơn' },
            { name: 'TongTien', type: 'money', desc: 'Tổng tiền hóa đơn = SUM(ThanhTien)' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Đã thanh toán, Chưa thanh toán)' },
            { name: 'PhuongThucTT', type: 'nvarchar(20)', desc: 'Phương thức thanh toán (Tiền mặt, Chuyển khoản, Thẻ)' },
          ],
        },
        {
          name: 'CHITIETHDT',
          description: 'Lưu trữ Chi tiết các thuốc trong mỗi hóa đơn',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, fk: 'HOADONTHUOC(MaHD)', desc: 'Mã hóa đơn thuốc' },
            { name: 'MaThuoc', type: 'char(5)', pk: true, fk: 'THUOC(MaThuoc)', desc: 'Mã thuốc' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng mua' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền = SoLuong * DonGia' },
          ],
        },
      ],
      ddlSql: `
CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    DiaChi nvarchar(100),
    NamSinh int
);

CREATE TABLE DUOCSI (
    MaDS char(5) PRIMARY KEY,
    HoTenDS nvarchar(50),
    TrinhDo nvarchar(30),
    SoDT varchar(15),
    NgayVaoLam smalldatetime
);

CREATE TABLE NHACUNGCAP (
    MaNCC char(5) PRIMARY KEY,
    TenNCC nvarchar(60),
    QuocGia nvarchar(30),
    SoDT varchar(15)
);

CREATE TABLE THUOC (
    MaThuoc char(5) PRIMARY KEY,
    TenThuoc nvarchar(60),
    NhomThuoc nvarchar(30),
    DVT nvarchar(20),
    DonGia money,
    MaNCC char(5) FOREIGN KEY REFERENCES NHACUNGCAP(MaNCC)
);

CREATE TABLE HOADONTHUOC (
    MaHD char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaDS char(5) FOREIGN KEY REFERENCES DUOCSI(MaDS),
    NgayLap smalldatetime,
    TongTien money,
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETHDT (
    MaHD char(5) FOREIGN KEY REFERENCES HOADONTHUOC(MaHD),
    MaThuoc char(5) FOREIGN KEY REFERENCES THUOC(MaThuoc),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaThuoc)
);`,
      sampleSeedSql: `
INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Thanh Bình', '0911223301', N'Quận 1, TP.HCM', 1990),
  ('KH002', N'Trần Ngọc Châu', '0911223302', N'Quận 3, TP.HCM', 1995),
  ('KH003', N'Lê Quốc Đạt', '0911223303', N'TP. Thủ Đức, TP.HCM', 1988),
  ('KH004', N'Phạm Thị Hoa', '0911223304', N'Quận 7, TP.HCM', 1992),
  ('KH005', N'Hoàng Minh Khôi', '0911223305', N'Quận Bình Thạnh, TP.HCM', 1985);

INSERT INTO DUOCSI VALUES
  ('DS001', N'Vũ Thị Lan Anh', N'Đại học Dược', '0922334401', '2021-03-01'),
  ('DS002', N'Đỗ Quang Minh', N'Đại học Dược', '0922334402', '2022-06-15'),
  ('DS003', N'Ngô Thị Phương', N'Cao đẳng Dược', '0922334403', '2023-09-01');

INSERT INTO NHACUNGCAP VALUES
  ('NC001', N'Dược Hậu Giang', N'Việt Nam', '02923891433'),
  ('NC002', N'Sanofi Việt Nam', N'Pháp', '02838298526'),
  ('NC003', N'GSK Pharma', N'Anh', '02838248744');

INSERT INTO THUOC VALUES
  ('TH001', N'Augmentin 625mg', N'Kháng sinh', N'Hộp', 180000, 'NC003'),
  ('TH002', N'Amoxicillin 500mg', N'Kháng sinh', N'Vỉ', 25000, 'NC001'),
  ('TH003', N'Vitamin C 500mg', N'Vitamin', N'Hộp', 60000, 'NC001'),
  ('TH004', N'Vitamin D3 K2', N'Vitamin', N'Chai', 150000, 'NC002'),
  ('TH005', N'Panadol Extra', N'Giảm đau', N'Vỉ', 30000, 'NC003');

INSERT INTO HOADONTHUOC VALUES
  ('HD001', 'KH001', 'DS001', '2025-10-15', 600000, N'Đã thanh toán', N'Tiền mặt'),
  ('HD002', 'KH001', 'DS002', '2025-11-02', 210000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD003', 'KH002', 'DS001', '2025-10-15', 240000, N'Đã thanh toán', N'Tiền mặt'),
  ('HD004', 'KH003', 'DS002', '2025-08-20', 180000, N'Đã thanh toán', N'Tiền mặt'),
  ('HD005', 'KH004', 'DS001', '2025-10-15', 90000, N'Chưa thanh toán', N'Tiền mặt'),
  ('HD006', 'KH005', 'DS002', '2024-12-10', 150000, N'Đã thanh toán', N'Tiền mặt');

INSERT INTO CHITIETHDT VALUES
  ('HD001', 'TH001', 3, 540000),
  ('HD001', 'TH003', 1, 60000),
  ('HD002', 'TH003', 1, 60000),
  ('HD002', 'TH004', 1, 150000),
  ('HD003', 'TH003', 1, 60000),
  ('HD003', 'TH001', 1, 180000),
  ('HD004', 'TH004', 1, 150000),
  ('HD004', 'TH005', 1, 30000),
  ('HD005', 'TH005', 3, 90000),
  ('HD006', 'TH004', 1, 150000);`,
      hiddenSeedSql: `
INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Thanh Bình', '0911223301', N'Quận 1, TP.HCM', 1990),
  ('KH002', N'Trần Ngọc Châu', '0911223302', N'Quận 3, TP.HCM', 1995),
  ('KH003', N'Lê Quốc Đạt', '0911223303', N'TP. Thủ Đức, TP.HCM', 1988),
  ('KH004', N'Phạm Thị Hoa', '0911223304', N'Quận 7, TP.HCM', 1992),
  ('KH005', N'Hoàng Minh Khôi', '0911223305', N'Quận Bình Thạnh, TP.HCM', 1985),
  ('KH006', N'Đặng Thu Trang', '0911223306', N'Quận 10, TP.HCM', 1997),
  ('KH007', N'Bùi Tuấn Kiệt', '0911223307', N'Quận 5, TP.HCM', 1991);

INSERT INTO DUOCSI VALUES
  ('DS001', N'Vũ Thị Lan Anh', N'Đại học Dược', '0922334401', '2021-03-01'),
  ('DS002', N'Đỗ Quang Minh', N'Đại học Dược', '0922334402', '2022-06-15'),
  ('DS003', N'Ngô Thị Phương', N'Cao đẳng Dược', '0922334403', '2023-09-01'),
  ('DS004', N'Phan Văn Hùng', N'Cao đẳng Dược', '0922334404', '2024-01-10');

INSERT INTO NHACUNGCAP VALUES
  ('NC001', N'Dược Hậu Giang', N'Việt Nam', '02923891433'),
  ('NC002', N'Sanofi Việt Nam', N'Pháp', '02838298526'),
  ('NC003', N'GSK Pharma', N'Anh', '02838248744');

INSERT INTO THUOC VALUES
  ('TH001', N'Augmentin 625mg', N'Kháng sinh', N'Hộp', 180000, 'NC003'),
  ('TH002', N'Amoxicillin 500mg', N'Kháng sinh', N'Vỉ', 25000, 'NC001'),
  ('TH003', N'Vitamin C 500mg', N'Vitamin', N'Hộp', 60000, 'NC001'),
  ('TH004', N'Vitamin D3 K2', N'Vitamin', N'Chai', 150000, 'NC002'),
  ('TH005', N'Panadol Extra', N'Giảm đau', N'Vỉ', 30000, 'NC003'),
  ('TH006', N'Vitamin B Complex', N'Vitamin', N'Vỉ', 45000, 'NC002');

INSERT INTO HOADONTHUOC VALUES
  ('HD001', 'KH001', 'DS001', '2025-10-15', 600000, N'Đã thanh toán', N'Tiền mặt'),
  ('HD002', 'KH001', 'DS002', '2025-11-02', 210000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD003', 'KH002', 'DS001', '2025-10-15', 240000, N'Đã thanh toán', N'Tiền mặt'),
  ('HD004', 'KH002', 'DS002', '2025-07-10', 500000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD005', 'KH003', 'DS001', '2025-10-15', 105000, N'Đã thanh toán', N'Chuyển khoản'),
  ('HD006', 'KH004', 'DS002', '2025-10-15', 150000, N'Chưa thanh toán', N'Tiền mặt'),
  ('HD007', 'KH005', 'DS003', '2024-11-20', 350000, N'Đã thanh toán', N'Tiền mặt'),
  ('HD008', 'KH006', 'DS001', '2025-09-05', 300000, N'Đã thanh toán', N'Tiền mặt'),
  ('HD009', 'KH007', 'DS002', '2025-06-18', 180000, N'Đã thanh toán', N'Chuyển khoản');

INSERT INTO CHITIETHDT VALUES
  ('HD001', 'TH001', 3, 540000),
  ('HD001', 'TH003', 1, 60000),
  ('HD002', 'TH003', 1, 60000),
  ('HD002', 'TH004', 1, 150000),
  ('HD003', 'TH001', 1, 180000),
  ('HD003', 'TH003', 1, 60000),
  ('HD004', 'TH001', 2, 360000),
  ('HD004', 'TH002', 2, 50000),
  ('HD004', 'TH005', 3, 90000),
  ('HD005', 'TH003', 1, 60000),
  ('HD005', 'TH006', 1, 45000),
  ('HD006', 'TH004', 1, 150000),
  ('HD007', 'TH001', 1, 180000),
  ('HD007', 'TH004', 1, 150000),
  ('HD007', 'TH002', 1, 20000),
  ('HD008', 'TH004', 2, 300000),
  ('HD009', 'TH001', 1, 180000);`,
      zeroInjectSql: `
INSERT INTO DUOCSI VALUES
  ('Z9001', N'Trịnh Văn Rỗng', N'Đại học Dược', '0909990001', '2025-01-01');
INSERT INTO KHACHHANG VALUES
  ('Z9002', N'Phan Thị Null', '0909990002', NULL, 1999);
INSERT INTO NHACUNGCAP VALUES
  ('Z9003', N'Dược phẩm Mới', N'Việt Nam', '02899990001');`,
      leafTables: ['CHITIETHDT', 'HOADONTHUOC'],
      derivedColumns: ['TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT14_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Tạo CSDL QLNTB với 6 quan hệ, khóa chính và khóa ngoại',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLNTB" bao gồm 6 quan hệ: KHACHHANG, DUOCSI, NHACUNGCAP, THUOC, HOADONTHUOC và CHITIETHDT theo đúng bảng mô tả thuộc tính. Khai báo đầy đủ khóa chính (chú ý khóa chính tổ hợp của CHITIETHDT) và toàn bộ khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE DATABASE QLNTB;
GO
USE QLNTB;
GO

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    DiaChi nvarchar(100),
    NamSinh int
);

CREATE TABLE DUOCSI (
    MaDS char(5) PRIMARY KEY,
    HoTenDS nvarchar(50),
    TrinhDo nvarchar(30),
    SoDT varchar(15),
    NgayVaoLam smalldatetime
);

CREATE TABLE NHACUNGCAP (
    MaNCC char(5) PRIMARY KEY,
    TenNCC nvarchar(60),
    QuocGia nvarchar(30),
    SoDT varchar(15)
);

CREATE TABLE THUOC (
    MaThuoc char(5) PRIMARY KEY,
    TenThuoc nvarchar(60),
    NhomThuoc nvarchar(30),
    DVT nvarchar(20),
    DonGia money,
    MaNCC char(5) FOREIGN KEY REFERENCES NHACUNGCAP(MaNCC)
);

CREATE TABLE HOADONTHUOC (
    MaHD char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaDS char(5) FOREIGN KEY REFERENCES DUOCSI(MaDS),
    NgayLap smalldatetime,
    TongTien money,
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETHDT (
    MaHD char(5) FOREIGN KEY REFERENCES HOADONTHUOC(MaHD),
    MaThuoc char(5) FOREIGN KEY REFERENCES THUOC(MaThuoc),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaThuoc)
);`,
        hint: 'Tạo KHACHHANG, DUOCSI, NHACUNGCAP trước, sau đó tạo THUOC (FK -> NHACUNGCAP), HOADONTHUOC (FK -> KHACHHANG, DUOCSI) và cuối cùng CHITIETHDT với PRIMARY KEY (MaHD, MaThuoc).',
        trapWarning:
          'Bảng THUOC có khóa ngoại MaNCC tham chiếu NHACUNGCAP(MaNCC) — phải tạo NHACUNGCAP trước THUOC!',
      },
      {
        id: 'LT14_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['THUOC'],
        strictNull: false,
        title: 'Ràng buộc Đơn giá thuốc từ 5,000 đến 5,000,000 VNĐ',
        prompt:
          'Hiện thực ràng buộc toàn vẹn: Đơn giá bán của mỗi loại thuốc (DonGia) phải có giá trị từ 5,000 VNĐ đến 5,000,000 VNĐ.',
        starterSql: '',
        solutionSql: `ALTER TABLE THUOC
ADD CONSTRAINT CK_THUOC_DonGia CHECK (DonGia BETWEEN 5000 AND 5000000);`,
        hint: 'Dùng ALTER TABLE THUOC ADD CONSTRAINT ... CHECK (DonGia BETWEEN 5000 AND 5000000).',
        trapWarning:
          'Đếm kỹ số chữ số 0 của 5000 và 5000000; "từ ... đến ..." bao gồm cả hai mốc biên.',
        checkTests: [
          {
            name: 'Chấp nhận biên dưới DonGia = 5,000',
            sql: "INSERT INTO THUOC VALUES ('TH901', N'Paracetamol 500mg', N'Giảm đau', N'Vỉ', 5000, 'NC001');",
          },
          {
            name: 'Chấp nhận biên trên DonGia = 5,000,000',
            sql: "INSERT INTO THUOC VALUES ('TH902', N'Thuốc đặc trị X', N'Kháng sinh', N'Hộp', 5000000, 'NC002');",
          },
          {
            name: 'Chấp nhận giá trị giữa DonGia = 120,000',
            sql: "INSERT INTO THUOC VALUES ('TH903', N'Berberin', N'Tiêu hóa', N'Chai', 120000, 'NC001');",
          },
          {
            name: 'Chặn biên dưới -1: DonGia = 4,999',
            sql: "INSERT INTO THUOC VALUES ('TH904', N'Viên ngậm ho', N'Giảm đau', N'Viên', 4999, 'NC001');",
          },
          {
            name: 'Chặn biên trên +1: DonGia = 5,000,001',
            sql: "INSERT INTO THUOC VALUES ('TH905', N'Thuốc hiếm Y', N'Kháng sinh', N'Hộp', 5000001, 'NC003');",
          },
          {
            name: 'Chặn UPDATE DonGia = 0',
            sql: "UPDATE THUOC SET DonGia = 0 WHERE MaThuoc = 'TH001';",
          },
        ],
      },
      {
        id: 'LT14_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['THUOC'],
        strictNull: false,
        title: "Ràng buộc Đơn vị tính thuốc thuộc {'Viên', 'Vỉ', 'Hộp', 'Chai'}",
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Đơn vị tính của thuốc (DVT) chỉ nhận một trong các giá trị ‘Viên’, ‘Vỉ’, ‘Hộp’ hoặc ‘Chai’.",
        starterSql: '',
        solutionSql: `ALTER TABLE THUOC
ADD CONSTRAINT CK_THUOC_DVT CHECK (DVT IN (N'Viên', N'Vỉ', N'Hộp', N'Chai'));`,
        hint: "Dùng CHECK (DVT IN (N'Viên', N'Vỉ', N'Hộp', N'Chai')) trên bảng THUOC.",
        trapWarning:
          'Luôn thêm tiền tố N trước các chuỗi tiếng Việt có dấu (Viên, Vỉ, Hộp) để tránh lỗi mã hóa trên SQL Server.',
        checkTests: [
          {
            name: "Chấp nhận 'Viên'",
            sql: "INSERT INTO THUOC VALUES ('TH911', N'Vitamin E', N'Vitamin', N'Viên', 10000, 'NC001');",
          },
          {
            name: "Chấp nhận 'Vỉ'",
            sql: "INSERT INTO THUOC VALUES ('TH912', N'Efferalgan', N'Giảm đau', N'Vỉ', 35000, 'NC002');",
          },
          {
            name: "Chấp nhận 'Hộp'",
            sql: "INSERT INTO THUOC VALUES ('TH913', N'Cefuroxim', N'Kháng sinh', N'Hộp', 140000, 'NC003');",
          },
          {
            name: "Chấp nhận 'Chai'",
            sql: "INSERT INTO THUOC VALUES ('TH914', N'Siro ho Prospan', N'Giảm đau', N'Chai', 85000, 'NC002');",
          },
          {
            name: "Chặn giá trị ngoài danh mục 'Tuýp'",
            sql: "INSERT INTO THUOC VALUES ('TH915', N'Kem bôi da', N'Giảm đau', N'Tuýp', 50000, 'NC001');",
          },
          {
            name: "Chặn UPDATE sang 'Gói'",
            sql: "UPDATE THUOC SET DVT = N'Gói' WHERE MaThuoc = 'TH001';",
          },
        ],
      },
      {
        id: 'LT14_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger FOR INSERT: Cập nhật HOADONTHUOC.TongTien = SUM(ThanhTien)',
        prompt:
          'Tổng tiền của hóa đơn thuốc (TongTien) được tính bằng tổng thành tiền (ThanhTien) của tất cả các chi tiết hóa đơn thuộc hóa đơn đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới một chi tiết hóa đơn thuốc.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETHDT_Insert
ON CHITIETHDT
FOR INSERT
AS
BEGIN
    UPDATE HOADONTHUOC
    SET TongTien = (
        SELECT ISNULL(SUM(ct.ThanhTien), 0)
        FROM CHITIETHDT ct
        WHERE ct.MaHD = HOADONTHUOC.MaHD
    )
    WHERE MaHD IN (SELECT MaHD FROM inserted);
END;`,
        hint: 'Gắn Trigger FOR INSERT trên CHITIETHDT, tính lại ISNULL(SUM(ct.ThanhTien), 0) cho mọi MaHD xuất hiện trong bảng ảo inserted.',
        trapWarning:
          'Không dùng biến đơn (@MaHD, @ThanhTien) gán từ inserted vì sẽ sai khi lệnh INSERT chèn nhiều dòng cho nhiều hóa đơn cùng lúc!',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: thêm TH002 (50,000) vào HD001 (600,000 -> 650,000)',
            actions: ["INSERT INTO CHITIETHDT VALUES ('HD001', 'TH002', 2, 50000);"],
          },
          {
            name: 'Đơn dòng hợp lệ: thêm TH005 (60,000) vào HD003 (240,000 -> 300,000)',
            actions: ["INSERT INTO CHITIETHDT VALUES ('HD003', 'TH005', 2, 60000);"],
          },
          {
            name: 'Biên thành tiền bằng 0: thêm thuốc tặng kèm ThanhTien = 0 vào HD002',
            actions: ["INSERT INTO CHITIETHDT VALUES ('HD002', 'TH005', 0, 0);"],
          },
          {
            name: 'Đa dòng batch trên CÙNG 1 hóa đơn HD005 (thêm 2 loại thuốc)',
            actions: [
              "INSERT INTO CHITIETHDT VALUES ('HD005', 'TH002', 2, 50000), ('HD005', 'TH003', 1, 60000);",
            ],
          },
          {
            name: 'Đa dòng batch trên 2 HÓA ĐƠN KHÁC NHAU (HD001 và HD002) trong 1 lệnh INSERT',
            actions: [
              "INSERT INTO CHITIETHDT VALUES ('HD001', 'TH004', 1, 150000), ('HD002', 'TH001', 1, 180000);",
            ],
          },
          {
            name: 'Hai lệnh INSERT liên tiếp trên HD004, không ảnh hưởng hóa đơn khác',
            actions: [
              "INSERT INTO CHITIETHDT VALUES ('HD004', 'TH002', 2, 50000);",
              "INSERT INTO CHITIETHDT VALUES ('HD004', 'TH003', 1, 60000);",
            ],
          },
        ],
      },
      {
        id: 'LT14_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Thuốc nhóm 'Kháng sinh', nhà cung cấp và hóa đơn bán năm 2025",
        prompt:
          "Liệt kê thông tin các thuốc (mã thuốc, tên thuốc) thuộc nhóm ‘Kháng sinh’, tên nhà cung cấp (TenNCC) cùng với mã hóa đơn thuốc (MaHD) đã bán các thuốc đó trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT t.MaThuoc, t.TenThuoc, ncc.TenNCC, hd.MaHD
FROM THUOC t
JOIN NHACUNGCAP ncc ON t.MaNCC = ncc.MaNCC
JOIN CHITIETHDT ct ON t.MaThuoc = ct.MaThuoc
JOIN HOADONTHUOC hd ON ct.MaHD = hd.MaHD
WHERE t.NhomThuoc = N'Kháng sinh'
  AND YEAR(hd.NgayLap) = 2025;`,
        hint: "Kết 4 bảng THUOC - NHACUNGCAP - CHITIETHDT - HOADONTHUOC, lọc NhomThuoc = N'Kháng sinh' và YEAR(hd.NgayLap) = 2025.",
        trapWarning:
          'Kiểm tra đủ 4 cột theo đúng thứ tự: MaThuoc, TenThuoc, TenNCC, MaHD và nhớ lọc YEAR(hd.NgayLap) = 2025.',
      },
      {
        id: 'LT14_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXCEPT',
        ordered: false,
        title: 'Khách hàng mua thuốc năm 2025 nhưng không có hóa đơn nào TongTien >= 500,000',
        prompt:
          'Tìm các khách hàng (mã khách hàng, họ tên) đã mua thuốc trong năm 2025 nhưng không có hóa đơn nào có tổng tiền từ 500,000 VNĐ trở lên.',
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN HOADONTHUOC hd ON kh.MaKH = hd.MaKH
WHERE YEAR(hd.NgayLap) = 2025
EXCEPT
SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN HOADONTHUOC hd ON kh.MaKH = hd.MaKH
WHERE hd.TongTien >= 500000;`,
        hint: 'Lấy tập khách hàng có hóa đơn trong năm 2025 rồi dùng EXCEPT (hoặc NOT EXISTS) loại bỏ những khách hàng có hóa đơn với TongTien >= 500000.',
        trapWarning:
          'Không viết WHERE YEAR(NgayLap) = 2025 AND TongTien < 500000! Cách đó sẽ để lọt khách có 1 hóa đơn 240k và 1 hóa đơn 500k (như KH002 trong dữ liệu ẩn).',
      },
      {
        id: 'LT14_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'PHÉP CHIA',
        ordered: false,
        title: "Phép chia ngược: Thuốc 'Vitamin' có trong TẤT CẢ hóa đơn ngày 15/10/2025 đã thanh toán",
        prompt:
          "Tìm các thuốc (mã thuốc, tên thuốc) thuộc nhóm ‘Vitamin’ có trong chi tiết của tất cả các hóa đơn thuốc lập ngày 15/10/2025 đã được thanh toán.",
        starterSql: '',
        solutionSql: `SELECT t.MaThuoc, t.TenThuoc
FROM THUOC t
WHERE t.NhomThuoc = N'Vitamin'
  AND NOT EXISTS (
      SELECT 1
      FROM HOADONTHUOC hd
      WHERE hd.NgayLap = '2025-10-15'
        AND hd.TinhTrangTT = N'Đã thanh toán'
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETHDT ct
            WHERE ct.MaThuoc = t.MaThuoc
              AND ct.MaHD = hd.MaHD
        )
  );`,
        hint: "Tập bị chia là THUOC (NhomThuoc = N'Vitamin'), tập chia là HOADONTHUOC (NgayLap = '2025-10-15' và TinhTrangTT = N'Đã thanh toán'), bảng liên kết là CHITIETHDT.",
        trapWarning:
          "Chú ý lọc đúng TinhTrangTT = N'Đã thanh toán' trên tập chia HOADONTHUOC! Hóa đơn ngày 15/10/2025 nhưng 'Chưa thanh toán' không nằm trong tập chia.",
      },
      {
        id: 'LT14_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN',
        ordered: false,
        title: "Với mỗi dược sĩ, đếm hóa đơn đã thanh toán 'Tiền mặt' năm 2025",
        prompt:
          "Với mỗi dược sĩ, hãy cho biết số lượng hóa đơn thuốc lập trong năm 2025 đã được thanh toán bằng phương thức ‘Tiền mặt’. Thông tin hiển thị: Mã dược sĩ, họ tên dược sĩ, số lượng hóa đơn.",
        starterSql: '',
        solutionSql: `SELECT ds.MaDS, ds.HoTenDS, COUNT(hd.MaHD) AS SoLuongHD
FROM DUOCSI ds
LEFT JOIN HOADONTHUOC hd
  ON ds.MaDS = hd.MaDS
  AND YEAR(hd.NgayLap) = 2025
  AND hd.TinhTrangTT = N'Đã thanh toán'
  AND hd.PhuongThucTT = N'Tiền mặt'
GROUP BY ds.MaDS, ds.HoTenDS;`,
        hint: 'Dùng LEFT JOIN từ DUOCSI sang HOADONTHUOC, đưa toàn bộ điều kiện lọc hóa đơn vào mệnh đề ON và đếm COUNT(hd.MaHD).',
        trapWarning:
          'Nếu đặt điều kiện của HOADONTHUOC ở WHERE hoặc dùng COUNT(*), dược sĩ chưa lập hóa đơn tiền mặt nào trong năm 2025 sẽ bị mất hoặc đếm sai thành 1.',
      },
      {
        id: 'LT14_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Trong các khách có ít hóa đơn nhất, tìm khách đã thanh toán < 300,000 năm 2025',
        prompt:
          "Trong các khách hàng có số lượng hóa đơn thuốc ít nhất (chỉ xét các khách hàng có ít nhất 1 hóa đơn), tìm khách hàng (mã khách hàng, họ tên) có tổng số tiền đã thanh toán cho các hóa đơn lập trong năm 2025 nhỏ hơn 300,000 VNĐ (kể cả bằng 0).",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
LEFT JOIN HOADONTHUOC hd
  ON kh.MaKH = hd.MaKH
  AND hd.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(hd.NgayLap) = 2025
WHERE kh.MaKH IN (
    SELECT TOP 1 WITH TIES MaKH
    FROM HOADONTHUOC
    GROUP BY MaKH
    ORDER BY COUNT(MaHD) ASC
)
GROUP BY kh.MaKH, kh.HoTen
HAVING ISNULL(SUM(hd.TongTien), 0) < 300000;`,
        hint: 'Subquery dùng TOP 1 WITH TIES ... ORDER BY COUNT(MaHD) ASC trên HOADONTHUOC; truy vấn ngoài dùng LEFT JOIN HOADONTHUOC (lọc năm 2025 & Đã thanh toán ở ON) và HAVING ISNULL(SUM(hd.TongTien), 0) < 300000.',
        trapWarning:
          'Nếu dùng INNER JOIN ở truy vấn ngoài, khách hàng có 1 hóa đơn nhưng chưa thanh toán hoặc lập năm 2024 (tổng thanh toán năm 2025 = 0 < 300,000) sẽ bị bỏ sót!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT15: QLSP — QUẢN LÝ SPA VÀ CHĂM SÓC SẮC ĐẸP
  // =========================================================================
  {
    id: 'LT15',
    code: 'ĐỀ LT15',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý spa và chăm sóc sắc đẹp',
    dbName: 'QLSP',
    highlights: [
      'CHECK ThoiLuongPhut BETWEEN 30 AND 180 & HangTV',
      'Trigger FOR DELETE trên CHITIETMP cập nhật TienMyPham = ISNULL(SUM(ThanhTien), 0)',
      'Phép chia phiếu 2025 đã thanh toán mua TẤT CẢ Serum <= 500,000',
      'Lồng 2 tầng HAVING COUNT >= 2 phiếu đã thanh toán -> MIN tổng số lượng Mặt nạ',
    ],
    pdfPath: 'De_Luyen_Tap_CSDL_TH_UIT_DeLT15.pdf',
    schema: {
      id: 'QLSP',
      name: 'Quản lý spa và chăm sóc sắc đẹp (QLSP)',
      shortName: 'QL Spa',
      description:
        'Lưu trữ thông tin khách hàng, kỹ thuật viên, liệu trình làm đẹp, mỹ phẩm, phiếu dịch vụ và chi tiết mỹ phẩm đi kèm.',
      tables: [
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng tại spa',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'Email', type: 'varchar(50)', desc: 'Địa chỉ email' },
            { name: 'HangTV', type: 'nvarchar(20)', desc: 'Hạng thành viên (Thường, Bạc, Vàng, VIP)' },
          ],
        },
        {
          name: 'KYTHUATVIEN',
          description: 'Lưu trữ thông tin Kỹ thuật viên spa',
          columns: [
            { name: 'MaKTV', type: 'char(5)', pk: true, desc: 'Mã kỹ thuật viên' },
            { name: 'HoTenKTV', type: 'nvarchar(50)', desc: 'Họ tên kỹ thuật viên' },
            { name: 'ChuyenMon', type: 'nvarchar(30)', desc: 'Chuyên môn (Chăm sóc da, Massage, Trị liệu)' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'KinhNghiemNam', type: 'int', desc: 'Số năm kinh nghiệm' },
          ],
        },
        {
          name: 'LIEUTRINH',
          description: 'Lưu trữ thông tin Liệu trình dịch vụ spa',
          columns: [
            { name: 'MaLT', type: 'char(5)', pk: true, desc: 'Mã liệu trình' },
            { name: 'TenLT', type: 'nvarchar(60)', desc: 'Tên liệu trình' },
            { name: 'LoaiLT', type: 'nvarchar(30)', desc: 'Loại liệu trình (Chăm sóc da, Massage, Xông hơi)' },
            { name: 'ThoiLuongPhut', type: 'int', desc: 'Thời lượng thực hiện (phút, từ 30 đến 180)' },
            { name: 'GiaLT', type: 'money', desc: 'Giá liệu trình (VNĐ)' },
          ],
        },
        {
          name: 'MYPHAM',
          description: 'Lưu trữ thông tin Mỹ phẩm bán kèm',
          columns: [
            { name: 'MaMP', type: 'char(5)', pk: true, desc: 'Mã mỹ phẩm' },
            { name: 'TenMP', type: 'nvarchar(60)', desc: 'Tên mỹ phẩm' },
            { name: 'LoaiMP', type: 'nvarchar(30)', desc: 'Loại mỹ phẩm (Serum, Mặt nạ, Kem chống nắng)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá mỹ phẩm (VNĐ)' },
          ],
        },
        {
          name: 'PHIEUDICHVU',
          description: 'Lưu trữ thông tin Phiếu dịch vụ spa của khách hàng',
          columns: [
            { name: 'MaPDV', type: 'char(5)', pk: true, desc: 'Mã phiếu dịch vụ' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng' },
            { name: 'MaKTV', type: 'char(5)', fk: 'KYTHUATVIEN(MaKTV)', desc: 'Mã kỹ thuật viên thực hiện' },
            { name: 'MaLT', type: 'char(5)', fk: 'LIEUTRINH(MaLT)', desc: 'Mã liệu trình' },
            { name: 'NgayThucHien', type: 'smalldatetime', desc: 'Ngày thực hiện dịch vụ' },
            { name: 'TienLieuTrinh', type: 'money', desc: 'Tiền liệu trình (VNĐ)' },
            { name: 'TienMyPham', type: 'money', desc: 'Tổng tiền mỹ phẩm mua kèm (VNĐ)' },
            { name: 'TongTien', type: 'money', desc: 'Tổng tiền phiếu = TienLieuTrinh + TienMyPham' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Đã thanh toán, Chưa thanh toán)' },
          ],
        },
        {
          name: 'CHITIETMP',
          description: 'Lưu trữ Chi tiết mỹ phẩm mua kèm theo từng phiếu dịch vụ',
          columns: [
            { name: 'MaPDV', type: 'char(5)', pk: true, fk: 'PHIEUDICHVU(MaPDV)', desc: 'Mã phiếu dịch vụ' },
            { name: 'MaMP', type: 'char(5)', pk: true, fk: 'MYPHAM(MaMP)', desc: 'Mã mỹ phẩm' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng mua' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền = SoLuong * DonGia' },
          ],
        },
      ],
      ddlSql: `
CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    Email varchar(50),
    HangTV nvarchar(20)
);

CREATE TABLE KYTHUATVIEN (
    MaKTV char(5) PRIMARY KEY,
    HoTenKTV nvarchar(50),
    ChuyenMon nvarchar(30),
    SoDT varchar(15),
    KinhNghiemNam int
);

CREATE TABLE LIEUTRINH (
    MaLT char(5) PRIMARY KEY,
    TenLT nvarchar(60),
    LoaiLT nvarchar(30),
    ThoiLuongPhut int,
    GiaLT money
);

CREATE TABLE MYPHAM (
    MaMP char(5) PRIMARY KEY,
    TenMP nvarchar(60),
    LoaiMP nvarchar(30),
    DonGia money
);

CREATE TABLE PHIEUDICHVU (
    MaPDV char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaKTV char(5) FOREIGN KEY REFERENCES KYTHUATVIEN(MaKTV),
    MaLT char(5) FOREIGN KEY REFERENCES LIEUTRINH(MaLT),
    NgayThucHien smalldatetime,
    TienLieuTrinh money,
    TienMyPham money,
    TongTien money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETMP (
    MaPDV char(5) FOREIGN KEY REFERENCES PHIEUDICHVU(MaPDV),
    MaMP char(5) FOREIGN KEY REFERENCES MYPHAM(MaMP),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaPDV, MaMP)
);`,
      sampleSeedSql: `
INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Thảo Vy', '0933112201', 'vy.nt@gmail.com', N'VIP'),
  ('KH002', N'Trần Bảo Ngọc', '0933112202', 'ngoc.tb@gmail.com', N'VIP'),
  ('KH003', N'Lê Minh Thư', '0933112203', 'thu.lm@gmail.com', N'Vàng'),
  ('KH004', N'Phạm Hồng Nhung', '0933112204', 'nhung.ph@gmail.com', N'Bạc'),
  ('KH005', N'Võ Kim Chi', '0933112205', 'chi.vk@gmail.com', N'Thường');

INSERT INTO KYTHUATVIEN VALUES
  ('KV001', N'Đặng Thị Mai', N'Chăm sóc da', '0944112201', 5),
  ('KV002', N'Hoàng Mỹ Linh', N'Massage', '0944112202', 4),
  ('KV003', N'Bùi Ngọc Ánh', N'Trị liệu', '0944112203', 3);

INSERT INTO LIEUTRINH VALUES
  ('LT001', N'Chăm sóc da chuyên sâu', N'Chăm sóc da', 90, 800000),
  ('LT002', N'Trẻ hóa da Collagen', N'Chăm sóc da', 120, 1200000),
  ('LT003', N'Massage đá nóng toàn thân', N'Massage', 75, 650000),
  ('LT004', N'Xông hơi thảo dược', N'Xông hơi', 45, 350000);

INSERT INTO MYPHAM VALUES
  ('MP001', N'Serum Vitamin C 15%', N'Serum', 350000),
  ('MP002', N'Serum HA cấp ẩm', N'Serum', 500000),
  ('MP003', N'Serum Retinol cao cấp', N'Serum', 850000),
  ('MP004', N'Mặt nạ dưỡng ẩm B5', N'Mặt nạ', 80000),
  ('MP005', N'Mặt nạ đất sét thải độc', N'Mặt nạ', 120000);

INSERT INTO PHIEUDICHVU VALUES
  ('PD001', 'KH001', 'KV001', 'LT001', '2025-03-10', 800000, 1010000, 1810000, N'Đã thanh toán'),
  ('PD002', 'KH001', 'KV002', 'LT003', '2025-04-15', 650000, 120000, 770000, N'Đã thanh toán'),
  ('PD003', 'KH002', 'KV001', 'LT002', '2025-05-05', 1200000, 160000, 1360000, N'Đã thanh toán'),
  ('PD004', 'KH002', 'KV002', 'LT003', '2025-06-12', 650000, 80000, 730000, N'Đã thanh toán'),
  ('PD005', 'KH003', 'KV001', 'LT001', '2025-07-20', 800000, 850000, 1650000, N'Đã thanh toán'),
  ('PD006', 'KH004', 'KV003', 'LT004', '2025-08-01', 350000, 850000, 1200000, N'Chưa thanh toán');

INSERT INTO CHITIETMP VALUES
  ('PD001', 'MP001', 1, 350000),
  ('PD001', 'MP002', 1, 500000),
  ('PD001', 'MP004', 2, 160000),
  ('PD002', 'MP005', 1, 120000),
  ('PD003', 'MP004', 2, 160000),
  ('PD004', 'MP004', 1, 80000),
  ('PD005', 'MP003', 1, 850000),
  ('PD006', 'MP001', 1, 350000),
  ('PD006', 'MP002', 1, 500000);`,
      hiddenSeedSql: `
INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Thảo Vy', '0933112201', 'vy.nt@gmail.com', N'VIP'),
  ('KH002', N'Trần Bảo Ngọc', '0933112202', 'ngoc.tb@gmail.com', N'VIP'),
  ('KH003', N'Lê Minh Thư', '0933112203', 'thu.lm@gmail.com', N'Vàng'),
  ('KH004', N'Phạm Hồng Nhung', '0933112204', 'nhung.ph@gmail.com', N'Bạc'),
  ('KH005', N'Võ Kim Chi', '0933112205', 'chi.vk@gmail.com', N'Thường'),
  ('KH006', N'Đỗ Thanh Tâm', '0933112206', 'tam.dt@gmail.com', N'VIP');

INSERT INTO KYTHUATVIEN VALUES
  ('KV001', N'Đặng Thị Mai', N'Chăm sóc da', '0944112201', 5),
  ('KV002', N'Hoàng Mỹ Linh', N'Massage', '0944112202', 4),
  ('KV003', N'Bùi Ngọc Ánh', N'Trị liệu', '0944112203', 3),
  ('KV004', N'Ngô Lan Phương', N'Chăm sóc da', '0944112204', 2);

INSERT INTO LIEUTRINH VALUES
  ('LT001', N'Chăm sóc da chuyên sâu', N'Chăm sóc da', 90, 800000),
  ('LT002', N'Trẻ hóa da Collagen', N'Chăm sóc da', 120, 1200000),
  ('LT003', N'Massage đá nóng toàn thân', N'Massage', 75, 650000),
  ('LT004', N'Xông hơi thảo dược', N'Xông hơi', 45, 350000);

INSERT INTO MYPHAM VALUES
  ('MP001', N'Serum Vitamin C 15%', N'Serum', 350000),
  ('MP002', N'Serum HA cấp ẩm', N'Serum', 500000),
  ('MP003', N'Serum Retinol cao cấp', N'Serum', 850000),
  ('MP004', N'Mặt nạ dưỡng ẩm B5', N'Mặt nạ', 80000),
  ('MP005', N'Mặt nạ đất sét thải độc', N'Mặt nạ', 120000);

INSERT INTO PHIEUDICHVU VALUES
  ('PD001', 'KH001', 'KV001', 'LT001', '2025-03-10', 800000, 1010000, 1810000, N'Đã thanh toán'),
  ('PD002', 'KH001', 'KV002', 'LT003', '2025-04-15', 650000, 120000, 770000, N'Đã thanh toán'),
  ('PD003', 'KH002', 'KV001', 'LT002', '2025-05-05', 1200000, 160000, 1360000, N'Đã thanh toán'),
  ('PD004', 'KH002', 'KV002', 'LT003', '2025-06-12', 650000, 80000, 730000, N'Đã thanh toán'),
  ('PD005', 'KH003', 'KV001', 'LT001', '2025-07-20', 800000, 1200000, 2000000, N'Đã thanh toán'),
  ('PD006', 'KH003', 'KV002', 'LT003', '2025-08-18', 650000, 240000, 890000, N'Đã thanh toán'),
  ('PD007', 'KH004', 'KV001', 'LT001', '2024-11-10', 800000, 850000, 1650000, N'Đã thanh toán'),
  ('PD008', 'KH004', 'KV002', 'LT003', '2025-02-14', 650000, 80000, 730000, N'Đã thanh toán'),
  ('PD009', 'KH006', 'KV003', 'LT001', '2025-09-01', 800000, 850000, 1650000, N'Chưa thanh toán'),
  ('PD010', 'KH006', 'KV003', 'LT002', '2024-12-20', 1200000, 850000, 2050000, N'Đã thanh toán');

INSERT INTO CHITIETMP VALUES
  ('PD001', 'MP001', 1, 350000),
  ('PD001', 'MP002', 1, 500000),
  ('PD001', 'MP004', 2, 160000),
  ('PD002', 'MP005', 1, 120000),
  ('PD003', 'MP004', 2, 160000),
  ('PD004', 'MP004', 1, 80000),
  ('PD005', 'MP001', 1, 350000),
  ('PD005', 'MP003', 1, 850000),
  ('PD006', 'MP004', 3, 240000),
  ('PD007', 'MP001', 1, 350000),
  ('PD007', 'MP002', 1, 500000),
  ('PD008', 'MP004', 1, 80000),
  ('PD009', 'MP001', 1, 350000),
  ('PD009', 'MP002', 1, 500000),
  ('PD010', 'MP001', 1, 350000),
  ('PD010', 'MP002', 1, 500000);`,
      zeroInjectSql: `
INSERT INTO KYTHUATVIEN VALUES
  ('Z9001', N'Trịnh Thị Rỗng', N'Massage', '0909990001', 1);
INSERT INTO KHACHHANG VALUES
  ('Z9002', N'Phan Thị Null', '0909990002', NULL, N'VIP');
INSERT INTO LIEUTRINH VALUES
  ('Z9003', N'Liệu trình Mới', N'Chăm sóc da', 60, 500000);`,
      leafTables: ['CHITIETMP', 'PHIEUDICHVU'],
      derivedColumns: ['TienMyPham', 'TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT15_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Tạo CSDL QLSP với 6 quan hệ, khóa chính và khóa ngoại',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLSP" bao gồm 6 quan hệ: KHACHHANG, KYTHUATVIEN, LIEUTRINH, MYPHAM, PHIEUDICHVU và CHITIETMP theo đúng bảng mô tả thuộc tính. Khai báo đầy đủ khóa chính (chú ý khóa chính tổ hợp của CHITIETMP) và toàn bộ khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE DATABASE QLSP;
GO
USE QLSP;
GO

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    Email varchar(50),
    HangTV nvarchar(20)
);

CREATE TABLE KYTHUATVIEN (
    MaKTV char(5) PRIMARY KEY,
    HoTenKTV nvarchar(50),
    ChuyenMon nvarchar(30),
    SoDT varchar(15),
    KinhNghiemNam int
);

CREATE TABLE LIEUTRINH (
    MaLT char(5) PRIMARY KEY,
    TenLT nvarchar(60),
    LoaiLT nvarchar(30),
    ThoiLuongPhut int,
    GiaLT money
);

CREATE TABLE MYPHAM (
    MaMP char(5) PRIMARY KEY,
    TenMP nvarchar(60),
    LoaiMP nvarchar(30),
    DonGia money
);

CREATE TABLE PHIEUDICHVU (
    MaPDV char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaKTV char(5) FOREIGN KEY REFERENCES KYTHUATVIEN(MaKTV),
    MaLT char(5) FOREIGN KEY REFERENCES LIEUTRINH(MaLT),
    NgayThucHien smalldatetime,
    TienLieuTrinh money,
    TienMyPham money,
    TongTien money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETMP (
    MaPDV char(5) FOREIGN KEY REFERENCES PHIEUDICHVU(MaPDV),
    MaMP char(5) FOREIGN KEY REFERENCES MYPHAM(MaMP),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaPDV, MaMP)
);`,
        hint: 'Tạo 4 bảng cha trước (KHACHHANG, KYTHUATVIEN, LIEUTRINH, MYPHAM), sau đó đến PHIEUDICHVU (3 khóa ngoại) và cuối cùng CHITIETMP với PRIMARY KEY (MaPDV, MaMP).',
        trapWarning:
          'Bảng PHIEUDICHVU có 3 khóa ngoại (MaKH, MaKTV, MaLT); bảng CHITIETMP có khóa chính tổ hợp (MaPDV, MaMP).',
      },
      {
        id: 'LT15_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['LIEUTRINH'],
        strictNull: false,
        title: 'Ràng buộc Thời lượng liệu trình từ 30 đến 180 phút',
        prompt:
          'Hiện thực ràng buộc toàn vẹn: Thời lượng thực hiện của mỗi liệu trình (ThoiLuongPhut) phải có giá trị từ 30 đến 180 phút.',
        starterSql: '',
        solutionSql: `ALTER TABLE LIEUTRINH
ADD CONSTRAINT CK_LIEUTRINH_ThoiLuong CHECK (ThoiLuongPhut BETWEEN 30 AND 180);`,
        hint: 'Dùng ALTER TABLE LIEUTRINH ADD CONSTRAINT ... CHECK (ThoiLuongPhut BETWEEN 30 AND 180).',
        trapWarning:
          '"Từ 30 đến 180" bao gồm cả 30 và 180; không dùng dấu > hoặc < nghiêm ngặt.',
        checkTests: [
          {
            name: 'Chấp nhận biên dưới ThoiLuongPhut = 30',
            sql: "INSERT INTO LIEUTRINH VALUES ('LT901', N'Gội đầu dưỡng sinh', N'Massage', 30, 200000);",
          },
          {
            name: 'Chấp nhận biên trên ThoiLuongPhut = 180',
            sql: "INSERT INTO LIEUTRINH VALUES ('LT902', N'Gói chăm sóc toàn diện VIP', N'Chăm sóc da', 180, 2500000);",
          },
          {
            name: 'Chấp nhận giá trị giữa ThoiLuongPhut = 90',
            sql: "INSERT INTO LIEUTRINH VALUES ('LT903', N'Massage tinh dầu', N'Massage', 90, 700000);",
          },
          {
            name: 'Chặn biên dưới -1: ThoiLuongPhut = 29',
            sql: "INSERT INTO LIEUTRINH VALUES ('LT904', N'Rửa mặt nhanh', N'Chăm sóc da', 29, 100000);",
          },
          {
            name: 'Chặn biên trên +1: ThoiLuongPhut = 181',
            sql: "INSERT INTO LIEUTRINH VALUES ('LT905', N'Gói siêu dài', N'Massage', 181, 3000000);",
          },
          {
            name: 'Chặn UPDATE ThoiLuongPhut = 15',
            sql: "UPDATE LIEUTRINH SET ThoiLuongPhut = 15 WHERE MaLT = 'LT001';",
          },
        ],
      },
      {
        id: 'LT15_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['KHACHHANG'],
        strictNull: false,
        title: "Ràng buộc Hạng thành viên thuộc {'Thường', 'Bạc', 'Vàng', 'VIP'}",
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Hạng thành viên của khách hàng (HangTV) chỉ nhận một trong các giá trị ‘Thường’, ‘Bạc’, ‘Vàng’ hoặc ‘VIP’.",
        starterSql: '',
        solutionSql: `ALTER TABLE KHACHHANG
ADD CONSTRAINT CK_KHACHHANG_HangTV
CHECK (HangTV IN (N'Thường', N'Bạc', N'Vàng', N'VIP'));`,
        hint: "Dùng CHECK (HangTV IN (N'Thường', N'Bạc', N'Vàng', N'VIP')) trên bảng KHACHHANG.",
        trapWarning:
          'Luôn dùng tiền tố N trước chuỗi tiếng Việt có dấu (Thường, Bạc, Vàng).',
        checkTests: [
          {
            name: "Chấp nhận 'Thường'",
            sql: "INSERT INTO KHACHHANG VALUES ('KH901', N'Khách A', '0900000001', 'a@gmail.com', N'Thường');",
          },
          {
            name: "Chấp nhận 'Bạc'",
            sql: "INSERT INTO KHACHHANG VALUES ('KH902', N'Khách B', '0900000002', 'b@gmail.com', N'Bạc');",
          },
          {
            name: "Chấp nhận 'Vàng'",
            sql: "INSERT INTO KHACHHANG VALUES ('KH903', N'Khách C', '0900000003', 'c@gmail.com', N'Vàng');",
          },
          {
            name: "Chấp nhận 'VIP'",
            sql: "INSERT INTO KHACHHANG VALUES ('KH904', N'Khách D', '0900000004', 'd@gmail.com', N'VIP');",
          },
          {
            name: "Chặn giá trị ngoài danh mục 'Kim cương'",
            sql: "INSERT INTO KHACHHANG VALUES ('KH905', N'Khách E', '0900000005', 'e@gmail.com', N'Kim cương');",
          },
          {
            name: "Chặn UPDATE sang 'Đồng'",
            sql: "UPDATE KHACHHANG SET HangTV = N'Đồng' WHERE MaKH = 'KH001';",
          },
        ],
      },
      {
        id: 'LT15_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger FOR DELETE: Cập nhật PHIEUDICHVU.TienMyPham = ISNULL(SUM(ThanhTien), 0)',
        prompt:
          'Tiền mỹ phẩm của phiếu dịch vụ (TienMyPham) được tính bằng tổng thành tiền (ThanhTien) của các chi tiết mỹ phẩm thuộc phiếu đó (nếu không còn chi tiết nào thì bằng 0). Hãy viết trigger để tạo ràng buộc trên cho thao tác xóa chi tiết mỹ phẩm.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETMP_Delete
ON CHITIETMP
FOR DELETE
AS
BEGIN
    UPDATE PHIEUDICHVU
    SET TienMyPham = (
        SELECT ISNULL(SUM(ct.ThanhTien), 0)
        FROM CHITIETMP ct
        WHERE ct.MaPDV = PHIEUDICHVU.MaPDV
    )
    WHERE MaPDV IN (SELECT MaPDV FROM deleted);
END;`,
        alternateOracleSqls: [
          `CREATE TRIGGER TRG_CHITIETMP_Delete_SyncTong
ON CHITIETMP
FOR DELETE
AS
BEGIN
    UPDATE PHIEUDICHVU
    SET TienMyPham = (
            SELECT ISNULL(SUM(ct.ThanhTien), 0)
            FROM CHITIETMP ct
            WHERE ct.MaPDV = PHIEUDICHVU.MaPDV
        ),
        TongTien = TienLieuTrinh + (
            SELECT ISNULL(SUM(ct.ThanhTien), 0)
            FROM CHITIETMP ct
            WHERE ct.MaPDV = PHIEUDICHVU.MaPDV
        )
    WHERE MaPDV IN (SELECT MaPDV FROM deleted);
END;`,
        ],
        hint: 'Gắn Trigger FOR DELETE trên CHITIETMP, dùng bảng ảo deleted và hàm ISNULL(SUM(ct.ThanhTien), 0) để khi xóa sạch chi tiết của một phiếu, TienMyPham về 0 thay vì NULL.',
        trapWarning:
          'Bẫy cực hay gặp: Quên ISNULL(..., 0) khiến TienMyPham bị cập nhật thành NULL khi xóa dòng chi tiết cuối cùng của phiếu!',
        triggerTests: [
          {
            name: 'Xóa 1 dòng còn lại chi tiết khác: xóa MP004 (160,000) khỏi PD001 (1,010,000 -> 850,000)',
            actions: ["DELETE FROM CHITIETMP WHERE MaPDV = 'PD001' AND MaMP = 'MP004';"],
          },
          {
            name: 'Xóa dòng cuối cùng về 0: xóa MP005 khỏi PD002 (120,000 -> 0, không được NULL)',
            actions: ["DELETE FROM CHITIETMP WHERE MaPDV = 'PD002' AND MaMP = 'MP005';"],
          },
          {
            name: 'Xóa sạch tất cả chi tiết của PD001 trong 1 lệnh DELETE (1,010,000 -> 0)',
            actions: ["DELETE FROM CHITIETMP WHERE MaPDV = 'PD001';"],
          },
          {
            name: 'Đa dòng batch trên 2 PHIẾU KHÁC NHAU (xóa toàn bộ MP004 trên PD001, PD003, PD004)',
            actions: ["DELETE FROM CHITIETMP WHERE MaMP = 'MP004';"],
          },
          {
            name: 'Xóa đồng thời 2 phiếu PD002 và PD003 về 0 trong 1 lệnh',
            actions: ["DELETE FROM CHITIETMP WHERE MaPDV IN ('PD002', 'PD003');"],
          },
          {
            name: 'Hai lệnh DELETE liên tiếp trên PD001 rồi kiểm tra các phiếu khác giữ nguyên',
            actions: [
              "DELETE FROM CHITIETMP WHERE MaPDV = 'PD001' AND MaMP = 'MP001';",
              "DELETE FROM CHITIETMP WHERE MaPDV = 'PD001' AND MaMP = 'MP002';",
            ],
          },
        ],
      },
      {
        id: 'LT15_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Khách 'VIP' và liệu trình loại 'Chăm sóc da' năm 2025",
        prompt:
          "Liệt kê thông tin khách hàng (mã khách hàng, họ tên) có hạng thành viên ‘VIP’ cùng với thông tin liệu trình (mã liệu trình, tên liệu trình) thuộc loại ‘Chăm sóc da’ mà khách hàng đó đã thực hiện trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT kh.MaKH, kh.HoTen, lt.MaLT, lt.TenLT
FROM KHACHHANG kh
JOIN PHIEUDICHVU p ON kh.MaKH = p.MaKH
JOIN LIEUTRINH lt ON p.MaLT = lt.MaLT
WHERE kh.HangTV = N'VIP'
  AND lt.LoaiLT = N'Chăm sóc da'
  AND YEAR(p.NgayThucHien) = 2025;`,
        hint: "Kết 3 bảng KHACHHANG - PHIEUDICHVU - LIEUTRINH, lọc HangTV = N'VIP', LoaiLT = N'Chăm sóc da', YEAR(NgayThucHien) = 2025 và dùng DISTINCT.",
        trapWarning:
          'Nhớ dùng DISTINCT để tránh lặp dòng khi cùng 1 khách VIP làm cùng 1 liệu trình nhiều lần trong năm 2025.',
      },
      {
        id: 'LT15_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'INTERSECT',
        ordered: false,
        title: "Phép Giao: Khách hàng làm CẢ 'Chăm sóc da' và 'Massage' năm 2025",
        prompt:
          "Tìm các khách hàng (mã khách hàng, họ tên) đã sử dụng liệu trình thuộc cả hai loại ‘Chăm sóc da’ và ‘Massage’ trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN PHIEUDICHVU p ON kh.MaKH = p.MaKH
JOIN LIEUTRINH lt ON p.MaLT = lt.MaLT
WHERE lt.LoaiLT = N'Chăm sóc da'
  AND YEAR(p.NgayThucHien) = 2025
INTERSECT
SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN PHIEUDICHVU p ON kh.MaKH = p.MaKH
JOIN LIEUTRINH lt ON p.MaLT = lt.MaLT
WHERE lt.LoaiLT = N'Massage'
  AND YEAR(p.NgayThucHien) = 2025;`,
        hint: 'Dùng INTERSECT giao 2 tập khách hàng thực hiện dịch vụ trong năm 2025: một nhánh loại Chăm sóc da, một nhánh loại Massage.',
        trapWarning:
          'Lọc YEAR(p.NgayThucHien) = 2025 ở CẢ HAI nhánh để không tính nhầm khách làm Chăm sóc da năm 2024 và Massage năm 2025.',
      },
      {
        id: 'LT15_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'PHÉP CHIA',
        ordered: false,
        title: "Phép chia: Phiếu 2025 đã thanh toán mua TẤT CẢ mỹ phẩm 'Serum' giá <= 500,000",
        prompt:
          "Tìm các phiếu dịch vụ (mã phiếu dịch vụ, mã khách hàng) thực hiện trong năm 2025 đã thanh toán và trong chi tiết mỹ phẩm có mua tất cả các mỹ phẩm thuộc loại ‘Serum’ có đơn giá từ 500,000 VNĐ trở xuống.",
        starterSql: '',
        solutionSql: `SELECT p.MaPDV, p.MaKH
FROM PHIEUDICHVU p
WHERE YEAR(p.NgayThucHien) = 2025
  AND p.TinhTrangTT = N'Đã thanh toán'
  AND NOT EXISTS (
      SELECT 1
      FROM MYPHAM mp
      WHERE mp.LoaiMP = N'Serum'
        AND mp.DonGia <= 500000
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETMP ct
            WHERE ct.MaPDV = p.MaPDV
              AND ct.MaMP = mp.MaMP
        )
  );`,
        hint: "Tập bị chia là PHIEUDICHVU (năm 2025 & Đã thanh toán), tập chia là MYPHAM (LoaiMP = N'Serum' và DonGia <= 500000), bảng liên kết là CHITIETMP.",
        trapWarning:
          'Chú ý dấu <= 500000 (bao gồm Serum giá đúng 500,000) và lọc đúng loại Serum trên tập chia!',
      },
      {
        id: 'LT15_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN',
        ordered: false,
        title: "Với mỗi KTV, đếm phiếu đã thanh toán năm 2025 của khách 'VIP'",
        prompt:
          "Với mỗi kỹ thuật viên, hãy cho biết số lượng phiếu dịch vụ đã thanh toán trong năm 2025 của các khách hàng có hạng thành viên ‘VIP’. Thông tin hiển thị: Mã kỹ thuật viên, họ tên kỹ thuật viên, số phiếu.",
        starterSql: '',
        solutionSql: `SELECT ktv.MaKTV, ktv.HoTenKTV, COUNT(p.MaPDV) AS SoPhieu
FROM KYTHUATVIEN ktv
LEFT JOIN (
    SELECT pdv.MaPDV, pdv.MaKTV
    FROM PHIEUDICHVU pdv
    JOIN KHACHHANG kh ON pdv.MaKH = kh.MaKH
    WHERE pdv.TinhTrangTT = N'Đã thanh toán'
      AND YEAR(pdv.NgayThucHien) = 2025
      AND kh.HangTV = N'VIP'
) p ON ktv.MaKTV = p.MaKTV
GROUP BY ktv.MaKTV, ktv.HoTenKTV;`,
        hint: "Dùng LEFT JOIN từ KYTHUATVIEN sang tập con các phiếu đã thanh toán năm 2025 của khách VIP (hoặc chuỗi LEFT JOIN PHIEUDICHVU -> KHACHHANG rồi đếm COUNT(kh.MaKH) khi đặt HangTV = N'VIP' ở ON).",
        trapWarning:
          "Bẫy kinh điển 3 bảng: Nếu viết LEFT JOIN PHIEUDICHVU rồi LEFT JOIN KHACHHANG ON ... AND HangTV = N'VIP' nhưng lại đếm COUNT(p.MaPDV) thay vì COUNT(kh.MaKH), các phiếu của khách Thường/Vàng vẫn bị đếm nhầm!",
      },
      {
        id: 'LT15_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: "Trong các khách có >= 2 phiếu đã thanh toán, tìm khách mua ít 'Mặt nạ' nhất",
        prompt:
          "Trong các khách hàng có từ 2 phiếu dịch vụ đã thanh toán trở lên và có mua mỹ phẩm loại ‘Mặt nạ’ (trên các phiếu đã thanh toán), tìm khách hàng (mã khách hàng, họ tên) có tổng số lượng mỹ phẩm loại ‘Mặt nạ’ đã mua ít nhất.",
        starterSql: '',
        solutionSql: `SELECT TOP 1 WITH TIES kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN PHIEUDICHVU p ON kh.MaKH = p.MaKH
JOIN CHITIETMP ct ON p.MaPDV = ct.MaPDV
JOIN MYPHAM mp ON ct.MaMP = mp.MaMP
WHERE p.TinhTrangTT = N'Đã thanh toán'
  AND mp.LoaiMP = N'Mặt nạ'
  AND kh.MaKH IN (
      SELECT MaKH
      FROM PHIEUDICHVU
      WHERE TinhTrangTT = N'Đã thanh toán'
      GROUP BY MaKH
      HAVING COUNT(MaPDV) >= 2
  )
GROUP BY kh.MaKH, kh.HoTen
ORDER BY SUM(ct.SoLuong) ASC;`,
        hint: "Tách subquery lọc các MaKH có COUNT(MaPDV) >= 2 phiếu Đã thanh toán; truy vấn ngoài nối sang CHITIETMP và MYPHAM (LoaiMP = N'Mặt nạ'), gom nhóm theo khách hàng và lấy TOP 1 WITH TIES ORDER BY SUM(ct.SoLuong) ASC.",
        trapWarning:
          'Không gộp COUNT(MaPDV) >= 2 chung với JOIN CHITIETMP vì 1 phiếu mua nhiều loại mỹ phẩm sẽ làm tăng giả số dòng phiếu! Luôn dùng TOP 1 WITH TIES để lấy đủ các khách đồng hạng ít nhất.',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT16: QLTXM — QUẢN LÝ CỬA HÀNG SỬA CHỮA XE MÁY
  // =========================================================================
  {
    id: 'LT16',
    code: 'ĐỀ LT16',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý cửa hàng sửa chữa xe máy',
    dbName: 'QLTXM',
    highlights: [
      'CHECK NgayNhan <= NgayTra & LoaiXe trên XEMAY',
      'Trigger FOR UPDATE trên CHITIETLK: ThanhTien = SoLuong * DonGia',
      'Phép chia phiếu sửa 2025 đã thanh toán dùng TẤT CẢ Nhớt <= 200,000',
      'Lồng 2 tầng TOP WITH TIES: Xe sửa nhiều lần nhất & tổng thanh toán > 3 triệu năm 2025',
    ],
    pdfPath: 'De_Luyen_Tap_CSDL_TH_UIT_DeLT16.pdf',
    schema: {
      id: 'QLTXM',
      name: 'Quản lý cửa hàng sửa chữa xe máy (QLTXM)',
      shortName: 'QL Sửa xe máy',
      description:
        'Lưu trữ thông tin xe máy, thợ sửa, linh kiện, dịch vụ sửa chữa, phiếu sửa chữa và chi tiết linh kiện thay thế.',
      tables: [
        {
          name: 'XEMAY',
          description: 'Lưu trữ thông tin Xe máy khách hàng',
          columns: [
            { name: 'MaXe', type: 'char(5)', pk: true, desc: 'Mã xe máy' },
            { name: 'BienSo', type: 'varchar(15)', desc: 'Biển số xe máy' },
            { name: 'HangXe', type: 'nvarchar(30)', desc: 'Hãng xe (Honda, Yamaha, VinFast,...)' },
            { name: 'LoaiXe', type: 'nvarchar(20)', desc: 'Loại xe (Xe số, Xe tay ga, Xe côn tay, Xe điện)' },
            { name: 'TenChuXe', type: 'nvarchar(50)', desc: 'Họ tên chủ xe' },
            { name: 'SoDTChuXe', type: 'varchar(15)', desc: 'Số điện thoại chủ xe' },
          ],
        },
        {
          name: 'THOSUA',
          description: 'Lưu trữ thông tin Thợ sửa chữa xe máy',
          columns: [
            { name: 'MaTho', type: 'char(5)', pk: true, desc: 'Mã thợ sửa' },
            { name: 'HoTenTho', type: 'nvarchar(50)', desc: 'Họ tên thợ sửa' },
            { name: 'ChuyenMon', type: 'nvarchar(30)', desc: 'Chuyên môn (Động cơ, Điện xe, Sơn - Gò)' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'KinhNghiemNam', type: 'int', desc: 'Số năm kinh nghiệm' },
          ],
        },
        {
          name: 'LINHKIEN',
          description: 'Lưu trữ thông tin Linh kiện, phụ tùng xe máy',
          columns: [
            { name: 'MaLK', type: 'char(5)', pk: true, desc: 'Mã linh kiện' },
            { name: 'TenLK', type: 'nvarchar(60)', desc: 'Tên linh kiện' },
            { name: 'LoaiLK', type: 'nvarchar(30)', desc: 'Loại linh kiện (Nhớt, Phanh, Lốp, Điện)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá linh kiện (VNĐ)' },
          ],
        },
        {
          name: 'DICHVUSUA',
          description: 'Lưu trữ thông tin Dịch vụ sửa chữa',
          columns: [
            { name: 'MaDVS', type: 'char(5)', pk: true, desc: 'Mã dịch vụ sửa' },
            { name: 'TenDVS', type: 'nvarchar(60)', desc: 'Tên dịch vụ sửa chữa' },
            { name: 'PhiCong', type: 'money', desc: 'Phí công sửa chữa (VNĐ)' },
          ],
        },
        {
          name: 'PHIEUSUA',
          description: 'Lưu trữ thông tin Phiếu sửa chữa xe máy',
          columns: [
            { name: 'MaPS', type: 'char(5)', pk: true, desc: 'Mã phiếu sửa' },
            { name: 'MaXe', type: 'char(5)', fk: 'XEMAY(MaXe)', desc: 'Mã xe máy' },
            { name: 'MaTho', type: 'char(5)', fk: 'THOSUA(MaTho)', desc: 'Mã thợ phụ trách' },
            { name: 'MaDVS', type: 'char(5)', fk: 'DICHVUSUA(MaDVS)', desc: 'Mã dịch vụ sửa chữa' },
            { name: 'NgayNhan', type: 'smalldatetime', desc: 'Ngày nhận xe' },
            { name: 'NgayTra', type: 'smalldatetime', desc: 'Ngày trả xe' },
            { name: 'TienLinhKien', type: 'money', desc: 'Tổng tiền linh kiện thay thế (VNĐ)' },
            { name: 'TongTienTT', type: 'money', desc: 'Tổng tiền thanh toán (VNĐ)' },
            { name: 'TrangThai', type: 'nvarchar(20)', desc: 'Trạng thái sửa (Đang sửa, Hoàn thành, Đã hủy)' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Đã thanh toán, Chưa thanh toán)' },
            { name: 'PhuongThucTT', type: 'nvarchar(20)', desc: 'Phương thức thanh toán (Tiền mặt, Chuyển khoản)' },
          ],
        },
        {
          name: 'CHITIETLK',
          description: 'Lưu trữ Chi tiết linh kiện thay thế theo từng phiếu sửa',
          columns: [
            { name: 'MaPS', type: 'char(5)', pk: true, fk: 'PHIEUSUA(MaPS)', desc: 'Mã phiếu sửa' },
            { name: 'MaLK', type: 'char(5)', pk: true, fk: 'LINHKIEN(MaLK)', desc: 'Mã linh kiện' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng thay thế' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền = SoLuong * DonGia' },
          ],
        },
      ],
      ddlSql: `
CREATE TABLE XEMAY (
    MaXe char(5) PRIMARY KEY,
    BienSo varchar(15),
    HangXe nvarchar(30),
    LoaiXe nvarchar(20),
    TenChuXe nvarchar(50),
    SoDTChuXe varchar(15)
);

CREATE TABLE THOSUA (
    MaTho char(5) PRIMARY KEY,
    HoTenTho nvarchar(50),
    ChuyenMon nvarchar(30),
    SoDT varchar(15),
    KinhNghiemNam int
);

CREATE TABLE LINHKIEN (
    MaLK char(5) PRIMARY KEY,
    TenLK nvarchar(60),
    LoaiLK nvarchar(30),
    DonGia money
);

CREATE TABLE DICHVUSUA (
    MaDVS char(5) PRIMARY KEY,
    TenDVS nvarchar(60),
    PhiCong money
);

CREATE TABLE PHIEUSUA (
    MaPS char(5) PRIMARY KEY,
    MaXe char(5) FOREIGN KEY REFERENCES XEMAY(MaXe),
    MaTho char(5) FOREIGN KEY REFERENCES THOSUA(MaTho),
    MaDVS char(5) FOREIGN KEY REFERENCES DICHVUSUA(MaDVS),
    NgayNhan smalldatetime,
    NgayTra smalldatetime,
    TienLinhKien money,
    TongTienTT money,
    TrangThai nvarchar(20),
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETLK (
    MaPS char(5) FOREIGN KEY REFERENCES PHIEUSUA(MaPS),
    MaLK char(5) FOREIGN KEY REFERENCES LINHKIEN(MaLK),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaPS, MaLK)
);`,
      sampleSeedSql: `
INSERT INTO XEMAY VALUES
  ('XM001', '59X1-111.11', N'Honda', N'Xe tay ga', N'Nguyễn Văn Hùng', '0955112201'),
  ('XM002', '59X2-222.22', N'Yamaha', N'Xe tay ga', N'Trần Thị Lan', '0955112202'),
  ('XM003', '59X3-333.33', N'Honda', N'Xe số', N'Lê Minh Tuấn', '0955112203'),
  ('XM004', '59X4-444.44', N'Yamaha', N'Xe côn tay', N'Phạm Quốc Việt', '0955112204'),
  ('XM005', '59X5-555.55', N'VinFast', N'Xe điện', N'Võ Thanh Phong', '0955112205');

INSERT INTO THOSUA VALUES
  ('TH001', N'Đặng Văn Tám', N'Động cơ', '0966112201', 8),
  ('TH002', N'Hoàng Đức Thắng', N'Động cơ', '0966112202', 6),
  ('TH003', N'Bùi Quang Hải', N'Điện xe', '0966112203', 5);

INSERT INTO LINHKIEN VALUES
  ('LK001', N'Nhớt máy Castrol 0.8L', N'Nhớt', 150000),
  ('LK002', N'Nhớt láp Motul 120ml', N'Nhớt', 200000),
  ('LK003', N'Nhớt tổng hợp cao cấp 1L', N'Nhớt', 320000),
  ('LK004', N'Bố thắng đĩa trước', N'Phanh', 250000),
  ('LK005', N'Bình ắc quy GS 12V', N'Điện', 450000);

INSERT INTO DICHVUSUA VALUES
  ('DV001', N'Bảo dưỡng tổng quát', 300000),
  ('DV002', N'Đại tu động cơ', 1200000),
  ('DV003', N'Thay nhớt và kiểm tra phanh', 150000);

INSERT INTO PHIEUSUA VALUES
  ('PS001', 'XM001', 'TH001', 'DV002', '2025-02-10', '2025-02-12', 350000, 1550000, N'Hoàn thành', N'Đã thanh toán', N'Chuyển khoản'),
  ('PS002', 'XM001', 'TH002', 'DV001', '2025-05-05', '2025-05-05', 450000, 750000, N'Hoàn thành', N'Đã thanh toán', N'Tiền mặt'),
  ('PS003', 'XM001', 'TH001', 'DV002', '2025-08-20', '2025-08-22', 250000, 1450000, N'Hoàn thành', N'Đã thanh toán', N'Tiền mặt'),
  ('PS004', 'XM002', 'TH001', 'DV003', '2025-03-14', '2025-03-14', 350000, 500000, N'Hoàn thành', N'Đã thanh toán', N'Tiền mặt'),
  ('PS005', 'XM003', 'TH002', 'DV001', '2025-06-01', '2025-06-02', 150000, 450000, N'Hoàn thành', N'Đã thanh toán', N'Chuyển khoản'),
  ('PS006', 'XM004', 'TH003', 'DV003', '2025-09-10', '2025-09-11', 350000, 500000, N'Đang sửa', N'Chưa thanh toán', N'Chuyển khoản');

INSERT INTO CHITIETLK VALUES
  ('PS001', 'LK001', 1, 150000),
  ('PS001', 'LK002', 1, 200000),
  ('PS002', 'LK005', 1, 450000),
  ('PS003', 'LK004', 1, 250000),
  ('PS004', 'LK001', 1, 150000),
  ('PS004', 'LK002', 1, 200000),
  ('PS005', 'LK001', 1, 150000),
  ('PS006', 'LK001', 1, 150000),
  ('PS006', 'LK002', 1, 200000);`,
      hiddenSeedSql: `
INSERT INTO XEMAY VALUES
  ('XM001', '59X1-111.11', N'Honda', N'Xe tay ga', N'Nguyễn Văn Hùng', '0955112201'),
  ('XM002', '59X2-222.22', N'Yamaha', N'Xe tay ga', N'Trần Thị Lan', '0955112202'),
  ('XM003', '59X3-333.33', N'Honda', N'Xe số', N'Lê Minh Tuấn', '0955112203'),
  ('XM004', '59X4-444.44', N'Yamaha', N'Xe côn tay', N'Phạm Quốc Việt', '0955112204'),
  ('XM005', '59X5-555.55', N'VinFast', N'Xe điện', N'Võ Thanh Phong', '0955112205'),
  ('XM006', '59X6-666.66', N'Honda', N'Xe tay ga', N'Đỗ Thị Hằng', '0955112206');

INSERT INTO THOSUA VALUES
  ('TH001', N'Đặng Văn Tám', N'Động cơ', '0966112201', 8),
  ('TH002', N'Hoàng Đức Thắng', N'Động cơ', '0966112202', 6),
  ('TH003', N'Bùi Quang Hải', N'Điện xe', '0966112203', 5),
  ('TH004', N'Ngô Minh Quân', N'Sơn - Gò', '0966112204', 4);

INSERT INTO LINHKIEN VALUES
  ('LK001', N'Nhớt máy Castrol 0.8L', N'Nhớt', 150000),
  ('LK002', N'Nhớt láp Motul 120ml', N'Nhớt', 200000),
  ('LK003', N'Nhớt tổng hợp cao cấp 1L', N'Nhớt', 320000),
  ('LK004', N'Bố thắng đĩa trước', N'Phanh', 250000),
  ('LK005', N'Bình ắc quy GS 12V', N'Điện', 450000);

INSERT INTO DICHVUSUA VALUES
  ('DV001', N'Bảo dưỡng tổng quát', 300000),
  ('DV002', N'Đại tu động cơ', 1200000),
  ('DV003', N'Thay nhớt và kiểm tra phanh', 150000);

INSERT INTO PHIEUSUA VALUES
  ('PS001', 'XM001', 'TH001', 'DV002', '2025-02-10', '2025-02-12', 350000, 1550000, N'Hoàn thành', N'Đã thanh toán', N'Chuyển khoản'),
  ('PS002', 'XM001', 'TH002', 'DV001', '2025-05-05', '2025-05-05', 450000, 750000, N'Hoàn thành', N'Đã thanh toán', N'Tiền mặt'),
  ('PS003', 'XM001', 'TH001', 'DV002', '2025-08-20', '2025-08-22', 250000, 1450000, N'Hoàn thành', N'Đã thanh toán', N'Tiền mặt'),
  ('PS004', 'XM002', 'TH001', 'DV003', '2025-03-14', '2025-03-14', 350000, 500000, N'Hoàn thành', N'Đã thanh toán', N'Tiền mặt'),
  ('PS005', 'XM002', 'TH002', 'DV002', '2025-06-15', '2025-06-16', 300000, 1500000, N'Hoàn thành', N'Đã thanh toán', N'Chuyển khoản'),
  ('PS006', 'XM002', 'TH001', 'DV002', '2025-09-10', '2025-09-12', 450000, 1650000, N'Hoàn thành', N'Đã thanh toán', N'Tiền mặt'),
  ('PS007', 'XM003', 'TH002', 'DV002', '2025-01-12', '2025-01-13', 150000, 1000000, N'Hoàn thành', N'Đã thanh toán', N'Chuyển khoản'),
  ('PS008', 'XM003', 'TH002', 'DV002', '2025-04-12', '2025-04-13', 0, 1000000, N'Hoàn thành', N'Đã thanh toán', N'Tiền mặt'),
  ('PS009', 'XM003', 'TH002', 'DV002', '2025-07-12', '2025-07-13', 0, 1000000, N'Hoàn thành', N'Đã thanh toán', N'Tiền mặt'),
  ('PS010', 'XM006', 'TH003', 'DV002', '2025-03-20', '2025-03-21', 470000, 1670000, N'Đang sửa', N'Chưa thanh toán', N'Chuyển khoản'),
  ('PS011', 'XM006', 'TH001', 'DV003', '2024-11-15', '2024-11-15', 350000, 500000, N'Hoàn thành', N'Đã thanh toán', N'Chuyển khoản'),
  ('PS012', 'XM004', 'TH001', 'DV001', '2025-10-01', '2025-10-02', 470000, 770000, N'Hoàn thành', N'Đã thanh toán', N'Tiền mặt');

INSERT INTO CHITIETLK VALUES
  ('PS001', 'LK001', 1, 150000),
  ('PS001', 'LK002', 1, 200000),
  ('PS002', 'LK005', 1, 450000),
  ('PS003', 'LK004', 1, 250000),
  ('PS004', 'LK001', 1, 150000),
  ('PS004', 'LK002', 1, 200000),
  ('PS005', 'LK001', 2, 300000),
  ('PS006', 'LK005', 1, 450000),
  ('PS007', 'LK001', 1, 150000),
  ('PS010', 'LK001', 1, 150000),
  ('PS010', 'LK003', 1, 320000),
  ('PS011', 'LK001', 1, 150000),
  ('PS011', 'LK002', 1, 200000),
  ('PS012', 'LK001', 1, 150000),
  ('PS012', 'LK003', 1, 320000);`,
      zeroInjectSql: `
INSERT INTO THOSUA VALUES
  ('Z9001', N'Trịnh Văn Rỗng', N'Động cơ', '0909990001', 1);
INSERT INTO XEMAY VALUES
  ('Z9002', '59Z9-999.99', N'Honda', N'Xe tay ga', N'Phan Văn Mới', NULL);
INSERT INTO DICHVUSUA VALUES
  ('Z9003', N'Kiểm tra nhanh', 100000);`,
      leafTables: ['CHITIETLK', 'PHIEUSUA'],
      derivedColumns: ['TienLinhKien', 'TongTienTT', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT16_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Tạo CSDL QLTXM với 6 quan hệ, khóa chính và khóa ngoại',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLTXM" bao gồm 6 quan hệ: XEMAY, THOSUA, LINHKIEN, DICHVUSUA, PHIEUSUA và CHITIETLK theo đúng bảng mô tả thuộc tính. Khai báo đầy đủ khóa chính (chú ý khóa chính tổ hợp của CHITIETLK) và toàn bộ khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE DATABASE QLTXM;
GO
USE QLTXM;
GO

CREATE TABLE XEMAY (
    MaXe char(5) PRIMARY KEY,
    BienSo varchar(15),
    HangXe nvarchar(30),
    LoaiXe nvarchar(20),
    TenChuXe nvarchar(50),
    SoDTChuXe varchar(15)
);

CREATE TABLE THOSUA (
    MaTho char(5) PRIMARY KEY,
    HoTenTho nvarchar(50),
    ChuyenMon nvarchar(30),
    SoDT varchar(15),
    KinhNghiemNam int
);

CREATE TABLE LINHKIEN (
    MaLK char(5) PRIMARY KEY,
    TenLK nvarchar(60),
    LoaiLK nvarchar(30),
    DonGia money
);

CREATE TABLE DICHVUSUA (
    MaDVS char(5) PRIMARY KEY,
    TenDVS nvarchar(60),
    PhiCong money
);

CREATE TABLE PHIEUSUA (
    MaPS char(5) PRIMARY KEY,
    MaXe char(5) FOREIGN KEY REFERENCES XEMAY(MaXe),
    MaTho char(5) FOREIGN KEY REFERENCES THOSUA(MaTho),
    MaDVS char(5) FOREIGN KEY REFERENCES DICHVUSUA(MaDVS),
    NgayNhan smalldatetime,
    NgayTra smalldatetime,
    TienLinhKien money,
    TongTienTT money,
    TrangThai nvarchar(20),
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETLK (
    MaPS char(5) FOREIGN KEY REFERENCES PHIEUSUA(MaPS),
    MaLK char(5) FOREIGN KEY REFERENCES LINHKIEN(MaLK),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaPS, MaLK)
);`,
        hint: 'Tạo XEMAY, THOSUA, LINHKIEN, DICHVUSUA trước, sau đó đến PHIEUSUA (3 khóa ngoại) và cuối cùng CHITIETLK với PRIMARY KEY (MaPS, MaLK).',
        trapWarning:
          'Bảng PHIEUSUA có 3 khóa ngoại (MaXe, MaTho, MaDVS); bảng CHITIETLK có khóa chính tổ hợp (MaPS, MaLK).',
      },
      {
        id: 'LT16_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['PHIEUSUA'],
        strictNull: false,
        title: 'Ràng buộc Ngày nhận xe <= Ngày trả xe',
        prompt:
          'Hiện thực ràng buộc toàn vẹn: Ngày nhận xe (NgayNhan) không được lớn hơn ngày trả xe (NgayTra) trên phiếu sửa.',
        starterSql: '',
        solutionSql: `ALTER TABLE PHIEUSUA
ADD CONSTRAINT CK_PHIEUSUA_NgayNhan CHECK (NgayNhan <= NgayTra);`,
        hint: 'Dùng ALTER TABLE PHIEUSUA ADD CONSTRAINT ... CHECK (NgayNhan <= NgayTra).',
        trapWarning:
          '"Không được lớn hơn" cho phép nhận và trả xe trong cùng ngày, nên phải dùng dấu <=.',
        checkTests: [
          {
            name: 'Chấp nhận NgayNhan < NgayTra',
            sql: "INSERT INTO PHIEUSUA VALUES ('PS901', 'XM001', 'TH001', 'DV001', '2025-10-01', '2025-10-03', 0, 300000, N'Hoàn thành', N'Đã thanh toán', N'Tiền mặt');",
          },
          {
            name: 'Chấp nhận biên NgayNhan = NgayTra (sửa lấy trong ngày)',
            sql: "INSERT INTO PHIEUSUA VALUES ('PS902', 'XM001', 'TH001', 'DV001', '2025-10-03', '2025-10-03', 0, 300000, N'Hoàn thành', N'Đã thanh toán', N'Tiền mặt');",
          },
          {
            name: 'Chặn NgayNhan > NgayTra lệch 1 ngày',
            sql: "INSERT INTO PHIEUSUA VALUES ('PS903', 'XM001', 'TH001', 'DV001', '2025-10-04', '2025-10-03', 0, 300000, N'Đang sửa', N'Chưa thanh toán', N'Tiền mặt');",
          },
          {
            name: 'Chặn UPDATE làm NgayNhan > NgayTra',
            sql: "UPDATE PHIEUSUA SET NgayNhan = '2025-02-15' WHERE MaPS = 'PS001';",
          },
          {
            name: 'Chấp nhận UPDATE giữ NgayNhan = NgayTra',
            sql: "UPDATE PHIEUSUA SET NgayNhan = '2025-02-12' WHERE MaPS = 'PS001';",
          },
        ],
      },
      {
        id: 'LT16_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['XEMAY'],
        strictNull: false,
        title: "Ràng buộc Loại xe máy thuộc {'Xe số', 'Xe tay ga', 'Xe côn tay', 'Xe điện'}",
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Loại xe máy (LoaiXe) chỉ nhận một trong các giá trị ‘Xe số’, ‘Xe tay ga’, ‘Xe côn tay’ hoặc ‘Xe điện’.",
        starterSql: '',
        solutionSql: `ALTER TABLE XEMAY
ADD CONSTRAINT CK_XEMAY_LoaiXe
CHECK (LoaiXe IN (N'Xe số', N'Xe tay ga', N'Xe côn tay', N'Xe điện'));`,
        hint: "Dùng CHECK (LoaiXe IN (N'Xe số', N'Xe tay ga', N'Xe côn tay', N'Xe điện')) trên bảng XEMAY.",
        trapWarning:
          'Luôn thêm tiền tố N trước chuỗi tiếng Việt có dấu và viết đúng chính tả từng giá trị.',
        checkTests: [
          {
            name: "Chấp nhận 'Xe số'",
            sql: "INSERT INTO XEMAY VALUES ('XM901', '59A1-901.01', N'Honda', N'Xe số', N'Chủ A', '0900000001');",
          },
          {
            name: "Chấp nhận 'Xe tay ga'",
            sql: "INSERT INTO XEMAY VALUES ('XM902', '59A1-902.02', N'Honda', N'Xe tay ga', N'Chủ B', '0900000002');",
          },
          {
            name: "Chấp nhận 'Xe côn tay'",
            sql: "INSERT INTO XEMAY VALUES ('XM903', '59A1-903.03', N'Yamaha', N'Xe côn tay', N'Chủ C', '0900000003');",
          },
          {
            name: "Chấp nhận 'Xe điện'",
            sql: "INSERT INTO XEMAY VALUES ('XM904', '59A1-904.04', N'VinFast', N'Xe điện', N'Chủ D', '0900000004');",
          },
          {
            name: "Chặn giá trị ngoài danh mục 'Xe phân khối lớn'",
            sql: "INSERT INTO XEMAY VALUES ('XM905', '59A1-905.05', N'Kawasaki', N'Xe phân khối lớn', N'Chủ E', '0900000005');",
          },
          {
            name: "Chặn UPDATE sang 'Xe đạp điện'",
            sql: "UPDATE XEMAY SET LoaiXe = N'Xe đạp điện' WHERE MaXe = 'XM001';",
          },
        ],
      },
      {
        id: 'LT16_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger FOR UPDATE: ThanhTien = SoLuong * DonGia trên CHITIETLK',
        prompt:
          'Thành tiền của mỗi linh kiện thay thế (ThanhTien) trong chi tiết linh kiện được tính bằng số lượng thay thế (SoLuong) nhân với đơn giá (DonGia) của linh kiện đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác sửa một chi tiết linh kiện.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETLK_Update
ON CHITIETLK
FOR UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM inserted i
        JOIN LINHKIEN lk ON i.MaLK = lk.MaLK
        WHERE i.ThanhTien <> i.SoLuong * lk.DonGia
    )
    BEGIN
        RAISERROR(N'Thành tiền phải bằng Số lượng nhân Đơn giá linh kiện!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        alternateOracleSqls: [
          `CREATE TRIGGER TRG_CHITIETLK_Update_Auto
ON CHITIETLK
FOR UPDATE
AS
BEGIN
    UPDATE CHITIETLK
    SET ThanhTien = SoLuong * (
        SELECT lk.DonGia
        FROM LINHKIEN lk
        WHERE lk.MaLK = CHITIETLK.MaLK
    )
    WHERE EXISTS (
        SELECT 1
        FROM inserted i
        WHERE i.MaPS = CHITIETLK.MaPS
          AND i.MaLK = CHITIETLK.MaLK
    );
END;`,
        ],
        hint: 'Hệ thống chấm chấp nhận CẢ 2 trường phái chuẩn UIT: Cách 1 (IF EXISTS kiểm tra i.ThanhTien <> i.SoLuong * lk.DonGia rồi ROLLBACK TRANSACTION) hoặc Cách 2 (tự động UPDATE lại ThanhTien = SoLuong * DonGia cho mọi dòng trong inserted).',
        trapWarning:
          'Chú ý thao tác là SỬA (FOR UPDATE) và luôn xử lý theo tập hợp trên bảng inserted để không lỗi khi UPDATE nhiều dòng cùng lúc!',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: sửa đồng bộ LK001 (150,000) SoLuong = 3, ThanhTien = 450,000',
            actions: [
              "UPDATE CHITIETLK SET SoLuong = 3, ThanhTien = 450000 WHERE MaPS = 'PS001' AND MaLK = 'LK001';",
            ],
          },
          {
            name: 'Biên hợp lệ SoLuong = 2: sửa đồng bộ LK002 (200,000) ThanhTien = 400,000',
            actions: [
              "UPDATE CHITIETLK SET SoLuong = 2, ThanhTien = 400000 WHERE MaPS = 'PS001' AND MaLK = 'LK002';",
            ],
          },
          {
            name: 'Vi phạm lệch 1 đơn vị: LK001 SoLuong = 3 nhưng ThanhTien = 449,999',
            actions: [
              "UPDATE CHITIETLK SET SoLuong = 3, ThanhTien = 449999 WHERE MaPS = 'PS001' AND MaLK = 'LK001';",
            ],
          },
          {
            name: 'Vi phạm chỉ sửa SoLuong = 2 mà không cập nhật ThanhTien',
            actions: [
              "UPDATE CHITIETLK SET SoLuong = 2 WHERE MaPS = 'PS002' AND MaLK = 'LK005';",
            ],
          },
          {
            name: 'Đa dòng batch TẤT CẢ hợp lệ trên 2 phiếu (nhân đôi SoLuong và ThanhTien)',
            actions: [
              "UPDATE CHITIETLK SET SoLuong = SoLuong * 2, ThanhTien = ThanhTien * 2 WHERE MaPS IN ('PS001', 'PS002');",
            ],
          },
          {
            name: 'Đa dòng batch: dòng đầu đúng + dòng sau sai trên PS001 (LK001 đúng 300k, LK002 sai)',
            actions: [
              "UPDATE CHITIETLK SET SoLuong = 2, ThanhTien = 300000 WHERE MaPS = 'PS001';",
            ],
          },
          {
            name: 'Đa dòng batch: dòng đầu sai + dòng sau đúng trên PS001 (bẫy biến đơn @var)',
            actions: [
              "UPDATE CHITIETLK SET SoLuong = 2, ThanhTien = 400000 WHERE MaPS = 'PS001';",
            ],
          },
        ],
      },
      {
        id: 'LT16_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Thợ sửa chuyên môn 'Động cơ' và các xe đã sửa năm 2025",
        prompt:
          "Liệt kê thông tin các thợ sửa (mã thợ, họ tên thợ) có chuyên môn ‘Động cơ’ cùng với thông tin các xe máy (mã xe, biển số, hãng xe) mà thợ đó đã tiếp nhận sửa chữa trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT t.MaTho, t.HoTenTho, x.MaXe, x.BienSo, x.HangXe
FROM THOSUA t
JOIN PHIEUSUA p ON t.MaTho = p.MaTho
JOIN XEMAY x ON p.MaXe = x.MaXe
WHERE t.ChuyenMon = N'Động cơ'
  AND YEAR(p.NgayNhan) = 2025;`,
        hint: "Kết 3 bảng THOSUA - PHIEUSUA - XEMAY, lọc ChuyenMon = N'Động cơ', YEAR(p.NgayNhan) = 2025 và dùng DISTINCT.",
        trapWarning:
          'Một thợ có thể sửa cùng một xe nhiều lần trong năm 2025, nên bắt buộc dùng DISTINCT để không lặp dòng.',
      },
      {
        id: 'LT16_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXCEPT',
        ordered: false,
        title: "Xe tay ga sửa năm 2025 nhưng chưa có phiếu > 1,500,000 thanh toán 'Chuyển khoản'",
        prompt:
          "Tìm các xe máy (mã xe, biển số) thuộc loại ‘Xe tay ga’ đã tiếp nhận sửa chữa trong năm 2025 nhưng chưa có phiếu sửa nào có tổng tiền thanh toán lớn hơn 1,500,000 VNĐ đã thanh toán bằng phương thức ‘Chuyển khoản’.",
        starterSql: '',
        solutionSql: `SELECT x.MaXe, x.BienSo
FROM XEMAY x
JOIN PHIEUSUA p ON x.MaXe = p.MaXe
WHERE x.LoaiXe = N'Xe tay ga'
  AND YEAR(p.NgayNhan) = 2025
EXCEPT
SELECT x.MaXe, x.BienSo
FROM XEMAY x
JOIN PHIEUSUA p ON x.MaXe = p.MaXe
WHERE p.TongTienTT > 1500000
  AND p.TinhTrangTT = N'Đã thanh toán'
  AND p.PhuongThucTT = N'Chuyển khoản';`,
        hint: "Lấy tập xe máy loại 'Xe tay ga' có phiếu sửa năm 2025 rồi dùng EXCEPT loại bỏ các xe có phiếu sửa Đã thanh toán bằng Chuyển khoản với TongTienTT > 1500000.",
        trapWarning:
          '"Lớn hơn 1,500,000" là dấu > 1500000 (phiếu đúng 1,500,000 không bị loại!), và nhớ kiểm tra TinhTrangTT = N\'Đã thanh toán\' ở nhánh loại trừ!',
      },
      {
        id: 'LT16_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'PHÉP CHIA',
        ordered: false,
        title: "Phép chia: Phiếu sửa 2025 đã thanh toán dùng TẤT CẢ linh kiện 'Nhớt' <= 200,000",
        prompt:
          "Tìm các phiếu sửa (mã phiếu sửa, mã xe) nhận trong năm 2025 đã thanh toán và trong chi tiết linh kiện có sử dụng tất cả các linh kiện thuộc loại ‘Nhớt’ có đơn giá từ 200,000 VNĐ trở xuống.",
        starterSql: '',
        solutionSql: `SELECT p.MaPS, p.MaXe
FROM PHIEUSUA p
WHERE YEAR(p.NgayNhan) = 2025
  AND p.TinhTrangTT = N'Đã thanh toán'
  AND NOT EXISTS (
      SELECT 1
      FROM LINHKIEN lk
      WHERE lk.LoaiLK = N'Nhớt'
        AND lk.DonGia <= 200000
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETLK ct
            WHERE ct.MaPS = p.MaPS
              AND ct.MaLK = lk.MaLK
        )
  );`,
        hint: "Tập bị chia là PHIEUSUA (YEAR(NgayNhan) = 2025 & Đã thanh toán), tập chia là LINHKIEN (LoaiLK = N'Nhớt' và DonGia <= 200000), bảng liên kết là CHITIETLK.",
        trapWarning:
          'Nếu giải bằng GROUP BY + HAVING COUNT, phải lọc lk.LoaiLK = N\'Nhớt\' AND lk.DonGia <= 200000 trước khi đếm để tránh đếm nhầm nhớt > 200,000 (như LK003 = 320,000)!',
      },
      {
        id: 'LT16_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN',
        ordered: false,
        title: "Với mỗi thợ sửa, đếm phiếu sửa 'Xe tay ga' trạng thái 'Hoàn thành' năm 2025",
        prompt:
          "Với mỗi thợ sửa, hãy cho biết số lượng phiếu sửa xe thuộc loại ‘Xe tay ga’ có trạng thái ‘Hoàn thành’ được tiếp nhận trong năm 2025. Thông tin hiển thị: Mã thợ, họ tên thợ, số phiếu.",
        starterSql: '',
        solutionSql: `SELECT t.MaTho, t.HoTenTho, COUNT(p.MaPS) AS SoPhieu
FROM THOSUA t
LEFT JOIN (
    SELECT ps.MaPS, ps.MaTho
    FROM PHIEUSUA ps
    JOIN XEMAY x ON ps.MaXe = x.MaXe
    WHERE x.LoaiXe = N'Xe tay ga'
      AND ps.TrangThai = N'Hoàn thành'
      AND YEAR(ps.NgayNhan) = 2025
) p ON t.MaTho = p.MaTho
GROUP BY t.MaTho, t.HoTenTho;`,
        hint: "Dùng LEFT JOIN từ THOSUA sang tập con các phiếu sửa Hoàn thành năm 2025 của Xe tay ga (hoặc chuỗi LEFT JOIN và đếm đúng cột của XEMAY).",
        trapWarning:
          'Nếu nối trực tiếp LEFT JOIN PHIEUSUA rồi LEFT JOIN XEMAY mà đếm COUNT(ps.MaPS), các phiếu sửa Xe số/Xe côn tay vẫn bị đếm nhầm!',
      },
      {
        id: 'LT16_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Trong các xe sửa nhiều lần nhất, tìm xe đã thanh toán > 3,000,000 năm 2025',
        prompt:
          "Trong các xe máy có số lần sửa chữa nhiều nhất, tìm xe máy (mã xe, biển số) có tổng số tiền đã thanh toán (TongTienTT) cho các phiếu sửa nhận trong năm 2025 lớn hơn 3,000,000 VNĐ.",
        starterSql: '',
        solutionSql: `SELECT x.MaXe, x.BienSo
FROM XEMAY x
JOIN PHIEUSUA p ON x.MaXe = p.MaXe
WHERE p.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(p.NgayNhan) = 2025
  AND x.MaXe IN (
      SELECT TOP 1 WITH TIES MaXe
      FROM PHIEUSUA
      GROUP BY MaXe
      ORDER BY COUNT(MaPS) DESC
  )
GROUP BY x.MaXe, x.BienSo
HAVING SUM(p.TongTienTT) > 3000000;`,
        hint: 'Subquery dùng TOP 1 WITH TIES tìm các MaXe có COUNT(MaPS) lớn nhất trên bảng PHIEUSUA; truy vấn ngoài lọc năm 2025 Đã thanh toán và HAVING SUM(p.TongTienTT) > 3000000.',
        trapWarning:
          'Bắt buộc dùng TOP 1 WITH TIES để lấy đủ các xe đồng hạng nhiều lần sửa nhất; "lớn hơn 3,000,000" là dấu > (không lấy xe tổng đúng 3,000,000).',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT17: QLGC — QUẢN LÝ DỊCH VỤ GIẶT ỦI CÔNG NGHIỆP
  // =========================================================================
  {
    id: 'LT17',
    code: 'ĐỀ LT17',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý dịch vụ giặt ủi công nghiệp',
    dbName: 'QLGC',
    highlights: [
      'CHECK KhoiLuongKg BETWEEN 0.5 AND 50 & TrangThaiDon',
      'Trigger FOR INSERT trên CHITIETGIAT cập nhật DONGIAT.TongTien',
      'Phép chia ngược: Loại đồ >= 30,000/kg có trong TẤT CẢ đơn 20/10/2025 đã giao',
      'Lồng 2 tầng HAVING COUNT >= 2 đơn đã giao -> MAX tổng khối lượng giặt',
    ],
    pdfPath: 'De_Luyen_Tap_CSDL_TH_UIT_DeLT17.pdf',
    schema: {
      id: 'QLGC',
      name: 'Quản lý dịch vụ giặt ủi công nghiệp (QLGC)',
      shortName: 'QL Giặt ủi',
      description:
        'Lưu trữ thông tin khách hàng, nhân viên, loại đồ giặt, gói giặt, đơn giặt và chi tiết giặt.',
      tables: [
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng sử dụng dịch vụ giặt ủi',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'TenKH', type: 'nvarchar(60)', desc: 'Tên khách hàng / doanh nghiệp' },
            { name: 'LoaiKH', type: 'nvarchar(20)', desc: 'Loại khách hàng (Khách sạn, Nhà hàng, Cá nhân)' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'DiaChi', type: 'nvarchar(100)', desc: 'Địa chỉ' },
          ],
        },
        {
          name: 'NHANVIEN',
          description: 'Lưu trữ thông tin Nhân viên xưởng giặt',
          columns: [
            { name: 'MaNV', type: 'char(5)', pk: true, desc: 'Mã nhân viên' },
            { name: 'HoTenNV', type: 'nvarchar(50)', desc: 'Họ tên nhân viên' },
            { name: 'ChucVu', type: 'nvarchar(30)', desc: 'Chức vụ (Tiếp nhận, Vận hành, Giao nhận)' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
          ],
        },
        {
          name: 'LOAIDO',
          description: 'Lưu trữ thông tin Loại đồ giặt',
          columns: [
            { name: 'MaLD', type: 'char(5)', pk: true, desc: 'Mã loại đồ' },
            { name: 'TenLD', type: 'nvarchar(50)', desc: 'Tên loại đồ (Ga trải giường, Khăn tắm, Rèm cửa,...)' },
            { name: 'DonGiaKg', type: 'money', desc: 'Đơn giá tính theo kg (VNĐ/kg)' },
          ],
        },
        {
          name: 'GOIGIAT',
          description: 'Lưu trữ thông tin Gói giặt công nghiệp',
          columns: [
            { name: 'MaGoi', type: 'char(5)', pk: true, desc: 'Mã gói giặt' },
            { name: 'TenGoi', type: 'nvarchar(50)', desc: 'Tên gói giặt (Giặt hấp, Giặt sấy, Giặt thường)' },
            { name: 'PhuPhiGoi', type: 'money', desc: 'Phụ phí gói giặt (VNĐ)' },
          ],
        },
        {
          name: 'DONGIAT',
          description: 'Lưu trữ thông tin Đơn giặt ủi',
          columns: [
            { name: 'MaDG', type: 'char(5)', pk: true, desc: 'Mã đơn giặt' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng' },
            { name: 'MaNV', type: 'char(5)', fk: 'NHANVIEN(MaNV)', desc: 'Mã nhân viên phụ trách' },
            { name: 'MaGoi', type: 'char(5)', fk: 'GOIGIAT(MaGoi)', desc: 'Mã gói giặt' },
            { name: 'NgayNhan', type: 'smalldatetime', desc: 'Ngày nhận đồ' },
            { name: 'NgayGiao', type: 'smalldatetime', desc: 'Ngày giao đồ' },
            { name: 'TongTien', type: 'money', desc: 'Tổng tiền đơn giặt = SUM(ThanhTien)' },
            { name: 'TrangThaiDon', type: 'nvarchar(20)', desc: 'Trạng thái đơn (Đang giặt, Đã xong, Đã giao)' },
            { name: 'PhuongThucTT', type: 'nvarchar(20)', desc: 'Phương thức thanh toán (Tiền mặt, Chuyển khoản)' },
          ],
        },
        {
          name: 'CHITIETGIAT',
          description: 'Lưu trữ Chi tiết các loại đồ trong mỗi đơn giặt',
          columns: [
            { name: 'MaDG', type: 'char(5)', pk: true, fk: 'DONGIAT(MaDG)', desc: 'Mã đơn giặt' },
            { name: 'MaLD', type: 'char(5)', pk: true, fk: 'LOAIDO(MaLD)', desc: 'Mã loại đồ' },
            { name: 'KhoiLuongKg', type: 'float', desc: 'Khối lượng giặt (kg, từ 0.5 đến 50)' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền = KhoiLuongKg * DonGiaKg' },
          ],
        },
      ],
      ddlSql: `
CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    TenKH nvarchar(60),
    LoaiKH nvarchar(20),
    SoDT varchar(15),
    DiaChi nvarchar(100)
);

CREATE TABLE NHANVIEN (
    MaNV char(5) PRIMARY KEY,
    HoTenNV nvarchar(50),
    ChucVu nvarchar(30),
    SoDT varchar(15)
);

CREATE TABLE LOAIDO (
    MaLD char(5) PRIMARY KEY,
    TenLD nvarchar(50),
    DonGiaKg money
);

CREATE TABLE GOIGIAT (
    MaGoi char(5) PRIMARY KEY,
    TenGoi nvarchar(50),
    PhuPhiGoi money
);

CREATE TABLE DONGIAT (
    MaDG char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaNV char(5) FOREIGN KEY REFERENCES NHANVIEN(MaNV),
    MaGoi char(5) FOREIGN KEY REFERENCES GOIGIAT(MaGoi),
    NgayNhan smalldatetime,
    NgayGiao smalldatetime,
    TongTien money,
    TrangThaiDon nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETGIAT (
    MaDG char(5) FOREIGN KEY REFERENCES DONGIAT(MaDG),
    MaLD char(5) FOREIGN KEY REFERENCES LOAIDO(MaLD),
    KhoiLuongKg float,
    ThanhTien money,
    PRIMARY KEY (MaDG, MaLD)
);`,
      sampleSeedSql: `
INSERT INTO KHACHHANG VALUES
  ('KH001', N'Khách sạn Sài Gòn Star', N'Khách sạn', '02838112201', N'Quận 1, TP.HCM'),
  ('KH002', N'Khách sạn Sunrise Palace', N'Khách sạn', '02838112202', N'Quận 3, TP.HCM'),
  ('KH003', N'Nhà hàng Phố Biển', N'Nhà hàng', '02838112203', N'Quận 7, TP.HCM'),
  ('KH004', N'Nguyễn Văn Lộc', N'Cá nhân', '0977112204', N'TP. Thủ Đức, TP.HCM');

INSERT INTO NHANVIEN VALUES
  ('NV001', N'Trần Minh Hiếu', N'Tiếp nhận', '0988112201'),
  ('NV002', N'Lê Thị Thu Thảo', N'Vận hành', '0988112202'),
  ('NV003', N'Phạm Quốc Bảo', N'Giao nhận', '0988112203');

INSERT INTO LOAIDO VALUES
  ('LD001', N'Ga trải giường cao cấp', 35000),
  ('LD002', N'Rèm cửa dày', 45000),
  ('LD003', N'Khăn tắm khách sạn', 30000),
  ('LD004', N'Quần áo thường', 20000);

INSERT INTO GOIGIAT VALUES
  ('GG001', N'Giặt hấp', 150000),
  ('GG002', N'Giặt sấy', 100000),
  ('GG003', N'Giặt thường', 50000);

INSERT INTO DONGIAT VALUES
  ('DG001', 'KH001', 'NV001', 'GG001', '2025-10-20', '2025-10-21', 1550000, N'Đã giao', N'Chuyển khoản'),
  ('DG002', 'KH001', 'NV002', 'GG002', '2025-11-05', '2025-11-06', 1200000, N'Đã giao', N'Chuyển khoản'),
  ('DG003', 'KH002', 'NV001', 'GG001', '2025-10-20', '2025-10-21', 1350000, N'Đã giao', N'Tiền mặt'),
  ('DG004', 'KH002', 'NV002', 'GG002', '2025-09-12', '2025-09-13', 900000, N'Đã giao', N'Chuyển khoản'),
  ('DG005', 'KH003', 'NV001', 'GG003', '2025-10-20', '2025-10-22', 600000, N'Đang giặt', N'Chuyển khoản');

INSERT INTO CHITIETGIAT VALUES
  ('DG001', 'LD001', 20.0, 700000),
  ('DG001', 'LD002', 10.0, 450000),
  ('DG001', 'LD004', 20.0, 400000),
  ('DG002', 'LD003', 40.0, 1200000),
  ('DG003', 'LD001', 30.0, 1050000),
  ('DG003', 'LD003', 10.0, 300000),
  ('DG004', 'LD003', 30.0, 900000),
  ('DG005', 'LD004', 30.0, 600000);`,
      hiddenSeedSql: `
INSERT INTO KHACHHANG VALUES
  ('KH001', N'Khách sạn Sài Gòn Star', N'Khách sạn', '02838112201', N'Quận 1, TP.HCM'),
  ('KH002', N'Khách sạn Sunrise Palace', N'Khách sạn', '02838112202', N'Quận 3, TP.HCM'),
  ('KH003', N'Nhà hàng Phố Biển', N'Nhà hàng', '02838112203', N'Quận 7, TP.HCM'),
  ('KH004', N'Nguyễn Văn Lộc', N'Cá nhân', '0977112204', N'TP. Thủ Đức, TP.HCM'),
  ('KH005', N'Khách sạn Biển Xanh', N'Khách sạn', '02838112205', N'Quận 5, TP.HCM');

INSERT INTO NHANVIEN VALUES
  ('NV001', N'Trần Minh Hiếu', N'Tiếp nhận', '0988112201'),
  ('NV002', N'Lê Thị Thu Thảo', N'Vận hành', '0988112202'),
  ('NV003', N'Phạm Quốc Bảo', N'Giao nhận', '0988112203'),
  ('NV004', N'Đặng Thị Hồng', N'Tiếp nhận', '0988112204');

INSERT INTO LOAIDO VALUES
  ('LD001', N'Ga trải giường cao cấp', 35000),
  ('LD002', N'Rèm cửa dày', 45000),
  ('LD003', N'Khăn tắm khách sạn', 30000),
  ('LD004', N'Quần áo thường', 20000);

INSERT INTO GOIGIAT VALUES
  ('GG001', N'Giặt hấp', 150000),
  ('GG002', N'Giặt sấy', 100000),
  ('GG003', N'Giặt thường', 50000);

INSERT INTO DONGIAT VALUES
  ('DG001', 'KH001', 'NV001', 'GG001', '2025-10-20', '2025-10-21', 1550000, N'Đã giao', N'Chuyển khoản'),
  ('DG002', 'KH001', 'NV002', 'GG002', '2025-11-05', '2025-11-06', 1200000, N'Đã giao', N'Chuyển khoản'),
  ('DG003', 'KH002', 'NV001', 'GG001', '2025-10-20', '2025-10-21', 1650000, N'Đã giao', N'Tiền mặt'),
  ('DG004', 'KH002', 'NV002', 'GG002', '2025-09-12', '2025-09-13', 1200000, N'Đã giao', N'Chuyển khoản'),
  ('DG005', 'KH003', 'NV001', 'GG003', '2025-10-20', '2025-10-22', 600000, N'Đang giặt', N'Chuyển khoản'),
  ('DG006', 'KH005', 'NV003', 'GG001', '2024-11-15', '2024-11-16', 1400000, N'Đã giao', N'Chuyển khoản'),
  ('DG007', 'KH005', 'NV001', 'GG002', '2025-04-10', '2025-04-11', 1000000, N'Đã giao', N'Chuyển khoản'),
  ('DG008', 'KH005', 'NV002', 'GG003', '2025-08-05', '2025-08-06', 1050000, N'Đã xong', N'Chuyển khoản'),
  ('DG009', 'KH004', 'NV002', 'GG002', '2025-05-01', '2025-05-02', 1500000, N'Đã giao', N'Tiền mặt');

INSERT INTO CHITIETGIAT VALUES
  ('DG001', 'LD001', 20.0, 700000),
  ('DG001', 'LD002', 10.0, 450000),
  ('DG001', 'LD004', 20.0, 400000),
  ('DG002', 'LD003', 40.0, 1200000),
  ('DG003', 'LD001', 30.0, 1050000),
  ('DG003', 'LD003', 20.0, 600000),
  ('DG004', 'LD003', 40.0, 1200000),
  ('DG005', 'LD004', 30.0, 600000),
  ('DG006', 'LD001', 40.0, 1400000),
  ('DG007', 'LD004', 50.0, 1000000),
  ('DG008', 'LD001', 30.0, 1050000),
  ('DG009', 'LD003', 50.0, 1500000);`,
      zeroInjectSql: `
INSERT INTO NHANVIEN VALUES
  ('Z9001', N'Trịnh Văn Rỗng', N'Giao nhận', '0909990001');
INSERT INTO KHACHHANG VALUES
  ('Z9002', N'Khách sạn Mới', N'Khách sạn', '02899990002', NULL);
INSERT INTO GOIGIAT VALUES
  ('Z9003', N'Giặt siêu tốc', 200000);`,
      leafTables: ['CHITIETGIAT', 'DONGIAT'],
      derivedColumns: ['TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT17_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Tạo CSDL QLGC với 6 quan hệ, khóa chính và khóa ngoại',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLGC" bao gồm 6 quan hệ: KHACHHANG, NHANVIEN, LOAIDO, GOIGIAT, DONGIAT và CHITIETGIAT theo đúng bảng mô tả thuộc tính. Khai báo đầy đủ khóa chính (chú ý khóa chính tổ hợp của CHITIETGIAT) và toàn bộ khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE DATABASE QLGC;
GO
USE QLGC;
GO

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    TenKH nvarchar(60),
    LoaiKH nvarchar(20),
    SoDT varchar(15),
    DiaChi nvarchar(100)
);

CREATE TABLE NHANVIEN (
    MaNV char(5) PRIMARY KEY,
    HoTenNV nvarchar(50),
    ChucVu nvarchar(30),
    SoDT varchar(15)
);

CREATE TABLE LOAIDO (
    MaLD char(5) PRIMARY KEY,
    TenLD nvarchar(50),
    DonGiaKg money
);

CREATE TABLE GOIGIAT (
    MaGoi char(5) PRIMARY KEY,
    TenGoi nvarchar(50),
    PhuPhiGoi money
);

CREATE TABLE DONGIAT (
    MaDG char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaNV char(5) FOREIGN KEY REFERENCES NHANVIEN(MaNV),
    MaGoi char(5) FOREIGN KEY REFERENCES GOIGIAT(MaGoi),
    NgayNhan smalldatetime,
    NgayGiao smalldatetime,
    TongTien money,
    TrangThaiDon nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETGIAT (
    MaDG char(5) FOREIGN KEY REFERENCES DONGIAT(MaDG),
    MaLD char(5) FOREIGN KEY REFERENCES LOAIDO(MaLD),
    KhoiLuongKg float,
    ThanhTien money,
    PRIMARY KEY (MaDG, MaLD)
);`,
        hint: 'Tạo 4 bảng cha trước (KHACHHANG, NHANVIEN, LOAIDO, GOIGIAT), tiếp theo là DONGIAT (3 khóa ngoại) và cuối cùng CHITIETGIAT với PRIMARY KEY (MaDG, MaLD).',
        trapWarning:
          'Bảng DONGIAT có 3 khóa ngoại (MaKH, MaNV, MaGoi); bảng CHITIETGIAT có khóa chính tổ hợp (MaDG, MaLD).',
      },
      {
        id: 'LT17_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['CHITIETGIAT'],
        strictNull: false,
        title: 'Ràng buộc Khối lượng giặt từ 0.5 đến 50 kg',
        prompt:
          'Hiện thực ràng buộc toàn vẹn: Khối lượng giặt của mỗi chi tiết giặt (KhoiLuongKg) phải có giá trị từ 0.5 đến 50 kg.',
        starterSql: '',
        solutionSql: `ALTER TABLE CHITIETGIAT
ADD CONSTRAINT CK_CHITIETGIAT_KhoiLuong CHECK (KhoiLuongKg BETWEEN 0.5 AND 50);`,
        hint: 'Dùng ALTER TABLE CHITIETGIAT ADD CONSTRAINT ... CHECK (KhoiLuongKg BETWEEN 0.5 AND 50).',
        trapWarning:
          'Chú ý giá trị số thực 0.5 (dùng dấu chấm thập phân, không dùng dấu phẩy) và bao gồm cả 2 biên 0.5 và 50.',
        checkTests: [
          {
            name: 'Chấp nhận biên dưới KhoiLuongKg = 0.5',
            sql: "INSERT INTO CHITIETGIAT VALUES ('DG002', 'LD004', 0.5, 10000);",
          },
          {
            name: 'Chấp nhận biên trên KhoiLuongKg = 50',
            sql: "INSERT INTO CHITIETGIAT VALUES ('DG002', 'LD001', 50.0, 1750000);",
          },
          {
            name: 'Chấp nhận giá trị giữa KhoiLuongKg = 12.5',
            sql: "INSERT INTO CHITIETGIAT VALUES ('DG004', 'LD001', 12.5, 437500);",
          },
          {
            name: 'Chặn biên dưới -0.1: KhoiLuongKg = 0.4',
            sql: "INSERT INTO CHITIETGIAT VALUES ('DG004', 'LD002', 0.4, 18000);",
          },
          {
            name: 'Chặn biên trên +0.1: KhoiLuongKg = 50.1',
            sql: "INSERT INTO CHITIETGIAT VALUES ('DG004', 'LD004', 50.1, 1002000);",
          },
          {
            name: 'Chặn UPDATE KhoiLuongKg = 0',
            sql: "UPDATE CHITIETGIAT SET KhoiLuongKg = 0 WHERE MaDG = 'DG001' AND MaLD = 'LD001';",
          },
        ],
      },
      {
        id: 'LT17_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['DONGIAT'],
        strictNull: false,
        title: "Ràng buộc Trạng thái đơn giặt thuộc {'Đang giặt', 'Đã xong', 'Đã giao'}",
        prompt:
          "Hiện thực ràng buộc toàn vẹn: Trạng thái đơn giặt (TrangThaiDon) chỉ nhận một trong các giá trị ‘Đang giặt’, ‘Đã xong’ hoặc ‘Đã giao’.",
        starterSql: '',
        solutionSql: `ALTER TABLE DONGIAT
ADD CONSTRAINT CK_DONGIAT_TrangThai
CHECK (TrangThaiDon IN (N'Đang giặt', N'Đã xong', N'Đã giao'));`,
        hint: "Dùng CHECK (TrangThaiDon IN (N'Đang giặt', N'Đã xong', N'Đã giao')) trên bảng DONGIAT.",
        trapWarning:
          'Luôn thêm tiền tố N trước chuỗi tiếng Việt có dấu (Đang giặt, Đã xong, Đã giao).',
        checkTests: [
          {
            name: "Chấp nhận 'Đang giặt'",
            sql: "INSERT INTO DONGIAT VALUES ('DG901', 'KH001', 'NV001', 'GG001', '2025-11-10', '2025-11-11', 500000, N'Đang giặt', N'Tiền mặt');",
          },
          {
            name: "Chấp nhận 'Đã xong'",
            sql: "INSERT INTO DONGIAT VALUES ('DG902', 'KH001', 'NV001', 'GG001', '2025-11-10', '2025-11-11', 500000, N'Đã xong', N'Chuyển khoản');",
          },
          {
            name: "Chấp nhận 'Đã giao'",
            sql: "INSERT INTO DONGIAT VALUES ('DG903', 'KH001', 'NV001', 'GG001', '2025-11-10', '2025-11-11', 500000, N'Đã giao', N'Chuyển khoản');",
          },
          {
            name: "Chặn giá trị ngoài danh mục 'Đã hủy'",
            sql: "INSERT INTO DONGIAT VALUES ('DG904', 'KH001', 'NV001', 'GG001', '2025-11-10', '2025-11-11', 500000, N'Đã hủy', N'Tiền mặt');",
          },
          {
            name: "Chặn chuỗi sai dấu 'Da giao'",
            sql: "INSERT INTO DONGIAT VALUES ('DG905', 'KH001', 'NV001', 'GG001', '2025-11-10', '2025-11-11', 500000, N'Da giao', N'Tiền mặt');",
          },
          {
            name: "Chặn UPDATE sang 'Chờ nhận'",
            sql: "UPDATE DONGIAT SET TrangThaiDon = N'Chờ nhận' WHERE MaDG = 'DG001';",
          },
        ],
      },
      {
        id: 'LT17_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger FOR INSERT: Cập nhật DONGIAT.TongTien = SUM(ThanhTien)',
        prompt:
          'Tổng tiền của đơn giặt (TongTien) được tính bằng tổng thành tiền (ThanhTien) của tất cả các chi tiết giặt thuộc đơn đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới một chi tiết giặt.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETGIAT_Insert
ON CHITIETGIAT
FOR INSERT
AS
BEGIN
    UPDATE DONGIAT
    SET TongTien = (
        SELECT ISNULL(SUM(ct.ThanhTien), 0)
        FROM CHITIETGIAT ct
        WHERE ct.MaDG = DONGIAT.MaDG
    )
    WHERE MaDG IN (SELECT MaDG FROM inserted);
END;`,
        hint: 'Gắn Trigger FOR INSERT trên CHITIETGIAT, tính lại ISNULL(SUM(ct.ThanhTien), 0) cho mọi MaDG trong bảng ảo inserted.',
        trapWarning:
          'Không dùng biến đơn (@MaDG, @ThanhTien) gán từ inserted vì sẽ sai khi chèn nhiều dòng cho nhiều đơn giặt cùng lúc!',
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ: thêm LD003 (300,000) vào DG001 (1,550,000 -> 1,850,000)',
            actions: ["INSERT INTO CHITIETGIAT VALUES ('DG001', 'LD003', 10.0, 300000);"],
          },
          {
            name: 'Đơn dòng hợp lệ: thêm LD002 (225,000) vào DG002 (1,200,000 -> 1,425,000)',
            actions: ["INSERT INTO CHITIETGIAT VALUES ('DG002', 'LD002', 5.0, 225000);"],
          },
          {
            name: 'Biên thành tiền bằng 0: thêm chi tiết khuyến mãi ThanhTien = 0 vào DG005',
            actions: ["INSERT INTO CHITIETGIAT VALUES ('DG005', 'LD003', 1.0, 0);"],
          },
          {
            name: 'Đa dòng batch trên CÙNG 1 đơn DG004 (thêm 2 loại đồ)',
            actions: [
              "INSERT INTO CHITIETGIAT VALUES ('DG004', 'LD001', 10.0, 350000), ('DG004', 'LD002', 10.0, 450000);",
            ],
          },
          {
            name: 'Đa dòng batch trên 2 ĐƠN GIẶT KHÁC NHAU (DG002 và DG003) trong 1 lệnh INSERT',
            actions: [
              "INSERT INTO CHITIETGIAT VALUES ('DG002', 'LD001', 10.0, 350000), ('DG003', 'LD002', 10.0, 450000);",
            ],
          },
          {
            name: 'Hai lệnh INSERT liên tiếp trên DG005, giữ nguyên tổng tiền các đơn khác',
            actions: [
              "INSERT INTO CHITIETGIAT VALUES ('DG005', 'LD001', 10.0, 350000);",
              "INSERT INTO CHITIETGIAT VALUES ('DG005', 'LD002', 10.0, 450000);",
            ],
          },
        ],
      },
      {
        id: 'LT17_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Khách 'Khách sạn' và đơn giặt 'Đã giao' năm 2025 có TongTien > 1,000,000",
        prompt:
          "Liệt kê thông tin khách hàng (mã khách hàng, tên khách hàng) thuộc loại ‘Khách sạn’ cùng với thông tin đơn giặt (mã đơn giặt, tổng tiền) có trạng thái ‘Đã giao’ được tiếp nhận trong năm 2025 và có tổng tiền lớn hơn 1,000,000 VNĐ.",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.TenKH, dg.MaDG, dg.TongTien
FROM KHACHHANG kh
JOIN DONGIAT dg ON kh.MaKH = dg.MaKH
WHERE kh.LoaiKH = N'Khách sạn'
  AND dg.TrangThaiDon = N'Đã giao'
  AND YEAR(dg.NgayNhan) = 2025
  AND dg.TongTien > 1000000;`,
        hint: "Kết 2 bảng KHACHHANG và DONGIAT, lọc đủ 4 điều kiện: LoaiKH = N'Khách sạn', TrangThaiDon = N'Đã giao', YEAR(NgayNhan) = 2025 và TongTien > 1000000.",
        trapWarning:
          '"Lớn hơn 1,000,000" là dấu > 1000000 (không lấy đơn đúng 1,000,000 như DG007 trong dữ liệu ẩn!).',
      },
      {
        id: 'LT17_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'INTERSECT',
        ordered: false,
        title: "Phép Giao: Khách hàng dùng CẢ hai gói 'Giặt hấp' và 'Giặt sấy' năm 2025",
        prompt:
          "Tìm các khách hàng (mã khách hàng, tên khách hàng) đã sử dụng cả hai gói giặt ‘Giặt hấp’ và ‘Giặt sấy’ trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.TenKH
FROM KHACHHANG kh
JOIN DONGIAT dg ON kh.MaKH = dg.MaKH
JOIN GOIGIAT gg ON dg.MaGoi = gg.MaGoi
WHERE gg.TenGoi = N'Giặt hấp'
  AND YEAR(dg.NgayNhan) = 2025
INTERSECT
SELECT kh.MaKH, kh.TenKH
FROM KHACHHANG kh
JOIN DONGIAT dg ON kh.MaKH = dg.MaKH
JOIN GOIGIAT gg ON dg.MaGoi = gg.MaGoi
WHERE gg.TenGoi = N'Giặt sấy'
  AND YEAR(dg.NgayNhan) = 2025;`,
        hint: 'Dùng INTERSECT giao 2 tập khách hàng đặt đơn trong năm 2025: nhánh 1 gói Giặt hấp, nhánh 2 gói Giặt sấy.',
        trapWarning:
          'Nhớ lọc YEAR(dg.NgayNhan) = 2025 ở CẢ HAI nhánh để loại khách dùng Giặt hấp năm 2024 và Giặt sấy năm 2025 (như KH005 trong dữ liệu ẩn).',
      },
      {
        id: 'LT17_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'PHÉP CHIA',
        ordered: false,
        title: "Phép chia ngược: Loại đồ >= 30,000/kg có trong TẤT CẢ đơn 20/10/2025 'Đã giao'",
        prompt:
          "Tìm các loại đồ (mã loại đồ, tên loại đồ) có đơn giá theo kg từ 30,000 VNĐ trở lên có trong chi tiết của tất cả các đơn giặt nhận ngày 20/10/2025 có trạng thái ‘Đã giao’.",
        starterSql: '',
        solutionSql: `SELECT ld.MaLD, ld.TenLD
FROM LOAIDO ld
WHERE ld.DonGiaKg >= 30000
  AND NOT EXISTS (
      SELECT 1
      FROM DONGIAT dg
      WHERE dg.NgayNhan = '2025-10-20'
        AND dg.TrangThaiDon = N'Đã giao'
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETGIAT ct
            WHERE ct.MaLD = ld.MaLD
              AND ct.MaDG = dg.MaDG
        )
  );`,
        hint: "Tập bị chia là LOAIDO (DonGiaKg >= 30000), tập chia là DONGIAT (NgayNhan = '2025-10-20' và TrangThaiDon = N'Đã giao'), bảng liên kết là CHITIETGIAT.",
        trapWarning:
          "Đừng quên lọc TrangThaiDon = N'Đã giao' trên tập chia DONGIAT! Đơn ngày 20/10/2025 nhưng đang 'Đang giặt' không thuộc tập chia.",
      },
      {
        id: 'LT17_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN',
        ordered: false,
        title: "Với mỗi nhân viên, đếm đơn 'Đã giao' thanh toán 'Chuyển khoản' năm 2025",
        prompt:
          "Với mỗi nhân viên, hãy cho biết số lượng đơn giặt nhận trong năm 2025 có trạng thái ‘Đã giao’ và thanh toán bằng phương thức ‘Chuyển khoản’. Thông tin hiển thị: Mã nhân viên, họ tên nhân viên, số đơn.",
        starterSql: '',
        solutionSql: `SELECT nv.MaNV, nv.HoTenNV, COUNT(dg.MaDG) AS SoDon
FROM NHANVIEN nv
LEFT JOIN DONGIAT dg
  ON nv.MaNV = dg.MaNV
  AND YEAR(dg.NgayNhan) = 2025
  AND dg.TrangThaiDon = N'Đã giao'
  AND dg.PhuongThucTT = N'Chuyển khoản'
GROUP BY nv.MaNV, nv.HoTenNV;`,
        hint: 'Dùng LEFT JOIN từ NHANVIEN sang DONGIAT, đặt toàn bộ điều kiện lọc của DONGIAT vào mệnh đề ON và đếm COUNT(dg.MaDG).',
        trapWarning:
          'Không đặt điều kiện của DONGIAT ở WHERE và không dùng COUNT(*), nếu không nhân viên chưa có đơn phù hợp sẽ bị mất hoặc đếm sai thành 1.',
      },
      {
        id: 'LT17_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: "Trong các khách có >= 2 đơn 'Đã giao', tìm khách có tổng khối lượng giặt lớn nhất",
        prompt:
          "Trong các khách hàng có từ 2 đơn giặt có trạng thái ‘Đã giao’ trở lên, tìm khách hàng (mã khách hàng, tên khách hàng) có tổng khối lượng giặt (SUM(KhoiLuongKg)) trên các đơn ‘Đã giao’ lớn nhất.",
        starterSql: '',
        solutionSql: `SELECT TOP 1 WITH TIES kh.MaKH, kh.TenKH
FROM KHACHHANG kh
JOIN DONGIAT dg ON kh.MaKH = dg.MaKH
JOIN CHITIETGIAT ct ON dg.MaDG = ct.MaDG
WHERE dg.TrangThaiDon = N'Đã giao'
  AND kh.MaKH IN (
      SELECT MaKH
      FROM DONGIAT
      WHERE TrangThaiDon = N'Đã giao'
      GROUP BY MaKH
      HAVING COUNT(MaDG) >= 2
  )
GROUP BY kh.MaKH, kh.TenKH
ORDER BY SUM(ct.KhoiLuongKg) DESC;`,
        hint: "Tách subquery lọc MaKH có COUNT(MaDG) >= 2 đơn 'Đã giao' trên bảng DONGIAT; truy vấn ngoài nối sang CHITIETGIAT, lọc TrangThaiDon = N'Đã giao' và lấy TOP 1 WITH TIES ORDER BY SUM(ct.KhoiLuongKg) DESC.",
        trapWarning:
          'Không gộp COUNT(MaDG) >= 2 chung với JOIN CHITIETGIAT (1 đơn có nhiều loại đồ sẽ làm tăng giả số đơn) và nhớ dùng TOP 1 WITH TIES để lấy đủ khách đồng hạng lớn nhất!',
      },
    ],
  },
];
