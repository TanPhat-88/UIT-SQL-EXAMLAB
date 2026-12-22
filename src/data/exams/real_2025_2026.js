/**
 * Đề Thi Thực Hành Chính Thức UIT — Học kỳ 1, Năm học 2025-2026
 * - ĐỀ 101 (QLRESORT): Quản lý cho thuê khu nghỉ dưỡng
 */

export const EXAMS = [
  // =========================================================================
  // ĐỀ 101 — QLRESORT (Quản lý cho thuê khu nghỉ dưỡng — Đề thi thật HK1 2025-2026)
  // =========================================================================
  {
    id: 'DE101',
    code: 'ĐỀ 101',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý cho thuê khu nghỉ dưỡng (Đề thật HK1 25-26)',
    dbName: 'QLRESORT',
    highlights: [
      'Đề thi thực hành chính thức UIT HK1 2025-2026 (75 phút)',
      'Khóa chính tổ hợp 3 cột trên CTDICHVU (MaDatPhong, MaDV, NgaySuDung)',
      'CHECK điều kiện suy diễn (Deluxe -> GiaPhong > 500k) & SoDT LIKE 0%',
      'Trigger kiểm tra NgaySuDung nằm trong [NgayCheckIn, NgayCheckOut]',
      'Phép chia trên Top 3 phòng có tổng tiền dịch vụ cao nhất & Cực trị 2 tầng Q3/2025',
    ],
    pdfPath: 'De_Thi_TH_HK1_2025_2026_De101_QLRESORT.pdf',
    schema: {
      id: 'QLRESORT',
      name: 'Quản lý cho thuê khu nghỉ dưỡng (QLRESORT)',
      shortName: 'QL Khu nghỉ dưỡng',
      description:
        'Lưu trữ thông tin phòng nghỉ dưỡng, dịch vụ, khách hàng, đơn đặt phòng, thanh toán và chi tiết sử dụng dịch vụ theo ngày.',
      leafTables: ['CTDICHVU', 'THANHTOAN'],
      derivedColumns: ['ThanhTien'],
      tables: [
        {
          name: 'PHONG',
          description: 'Lưu trữ thông tin Phòng',
          columns: [
            { name: 'MaPH', type: 'char(5)', pk: true, desc: 'Mã phòng' },
            { name: 'LoaiPhong', type: 'varchar(50)', desc: 'Loại phòng (Deluxe, Suite, Standard,...)' },
            { name: 'GiaPhong', type: 'money', desc: 'Giá phòng theo ngày (VNĐ)' },
            { name: 'TinhTrangPhong', type: 'varchar(20)', desc: 'Tình trạng phòng (Trống, Đã đặt, Đang ở, Đang bảo trì,...)' },
            { name: 'DienTich', type: 'float', desc: 'Diện tích phòng (m²)' },
          ],
        },
        {
          name: 'DICHVU',
          description: 'Lưu trữ thông tin Dịch vụ',
          columns: [
            { name: 'MaDV', type: 'char(5)', pk: true, desc: 'Mã dịch vụ' },
            { name: 'TenDV', type: 'varchar(50)', desc: 'Tên dịch vụ (Spa, Massage, Ăn uống, Khu vui chơi,...)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá dịch vụ (VNĐ)' },
          ],
        },
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'varchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'CCCD', type: 'varchar(12)', desc: 'Số căn cước công dân' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày sinh khách hàng' },
            { name: 'GioiTinh', type: 'varchar(10)', desc: 'Giới tính khách hàng' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'Email', type: 'varchar(50)', desc: 'Email liên lạc' },
            { name: 'DiaChi', type: 'varchar(150)', desc: 'Địa chỉ khách hàng' },
          ],
        },
        {
          name: 'DATPHONG',
          description: 'Lưu trữ thông tin Đặt phòng',
          columns: [
            { name: 'MaDatPhong', type: 'char(5)', pk: true, desc: 'Mã đặt phòng' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng đặt phòng' },
            { name: 'MaPH', type: 'char(5)', fk: 'PHONG(MaPH)', desc: 'Mã phòng được đặt' },
            { name: 'NgayDat', type: 'smalldatetime', desc: 'Ngày đặt phòng' },
            { name: 'NgayCheckIn', type: 'smalldatetime', desc: 'Ngày nhận phòng' },
            { name: 'NgayCheckOut', type: 'smalldatetime', desc: 'Ngày trả phòng' },
            { name: 'TrangThai', type: 'varchar(20)', desc: 'Trạng thái đơn đặt phòng (Đã xác nhận, Đã hủy, Đang ở, Chờ xác nhận,...)' },
          ],
        },
        {
          name: 'THANHTOAN',
          description: 'Lưu trữ thông tin Thanh toán',
          columns: [
            { name: 'MaThanhToan', type: 'char(5)', pk: true, desc: 'Mã thanh toán' },
            { name: 'MaDatPhong', type: 'char(5)', fk: 'DATPHONG(MaDatPhong)', desc: 'Mã đặt phòng được thanh toán' },
            { name: 'SoTien', type: 'money', desc: 'Số tiền thanh toán (VNĐ)' },
            { name: 'PTThanhToan', type: 'varchar(20)', desc: 'Phương thức thanh toán (Tiền mặt, Chuyển khoản, Voucher,...)' },
            { name: 'TTThanhToan', type: 'varchar(20)', desc: 'Tình trạng thanh toán (Đã thanh toán, Chưa thanh toán, Đã thanh toán một phần,...)' },
            { name: 'NgayThanhToan', type: 'smalldatetime', desc: 'Ngày thanh toán' },
          ],
        },
        {
          name: 'CTDICHVU',
          description: 'Lưu trữ thông tin Chi tiết dịch vụ',
          columns: [
            { name: 'MaDatPhong', type: 'char(5)', pk: true, fk: 'DATPHONG(MaDatPhong)', desc: 'Mã đặt phòng' },
            { name: 'MaDV', type: 'char(5)', pk: true, fk: 'DICHVU(MaDV)', desc: 'Mã dịch vụ được sử dụng' },
            { name: 'NgaySuDung', type: 'smalldatetime', pk: true, desc: 'Ngày sử dụng dịch vụ' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng dịch vụ đã sử dụng' },
            { name: 'ThanhTien', type: 'money', desc: 'Tổng số tiền dịch vụ đã sử dụng' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE PHONG (
    MaPH char(5) PRIMARY KEY,
    LoaiPhong varchar(50),
    GiaPhong money,
    TinhTrangPhong varchar(20),
    DienTich float
);

CREATE TABLE DICHVU (
    MaDV char(5) PRIMARY KEY,
    TenDV varchar(50),
    DonGia money
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen varchar(50),
    CCCD varchar(12),
    NgaySinh smalldatetime,
    GioiTinh varchar(10),
    SoDT varchar(15),
    Email varchar(50),
    DiaChi varchar(150)
);

CREATE TABLE DATPHONG (
    MaDatPhong char(5) PRIMARY KEY,
    MaKH char(5),
    MaPH char(5),
    NgayDat smalldatetime,
    NgayCheckIn smalldatetime,
    NgayCheckOut smalldatetime,
    TrangThai varchar(20),
    FOREIGN KEY (MaKH) REFERENCES KHACHHANG(MaKH),
    FOREIGN KEY (MaPH) REFERENCES PHONG(MaPH)
);

CREATE TABLE THANHTOAN (
    MaThanhToan char(5) PRIMARY KEY,
    MaDatPhong char(5),
    SoTien money,
    PTThanhToan varchar(20),
    TTThanhToan varchar(20),
    NgayThanhToan smalldatetime,
    FOREIGN KEY (MaDatPhong) REFERENCES DATPHONG(MaDatPhong)
);

CREATE TABLE CTDICHVU (
    MaDatPhong char(5),
    MaDV char(5),
    NgaySuDung smalldatetime,
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaDatPhong, MaDV, NgaySuDung),
    FOREIGN KEY (MaDatPhong) REFERENCES DATPHONG(MaDatPhong),
    FOREIGN KEY (MaDV) REFERENCES DICHVU(MaDV)
);`,
      sampleSeedSql: `INSERT INTO PHONG VALUES
  ('PH01', N'Deluxe', 2500000, N'Đã đặt', 45.0),
  ('PH02', N'Suite', 3800000, N'Đang ở', 70.0),
  ('PH03', N'Deluxe', 2000000, N'Trống', 42.0),
  ('PH04', N'Standard', 450000, N'Trống', 28.0),
  ('PH05', N'Standard', 900000, N'Đang bảo trì', 30.0);

INSERT INTO DICHVU VALUES
  ('DV01', N'Spa', 500000),
  ('DV02', N'Massage', 400000),
  ('DV03', N'Ăn uống', 300000),
  ('DV04', N'Khu vui chơi', 200000),
  ('DV05', N'Giặt ủi', 100000);

INSERT INTO KHACHHANG VALUES
  ('KH01', N'Nguyễn Minh Anh', '079095001111', '1995-04-12', N'Nữ', '0901112233', 'anh.nm@mail.vn', N'Tp.HCM'),
  ('KH02', N'Trần Quốc Bảo', '079092002222', '1992-08-20', N'Nam', '0912223344', 'bao.tq@mail.vn', N'Hà Nội'),
  ('KH03', N'Lê Thảo Chi', '048098003333', '1998-01-15', N'Nữ', '0933334455', 'chi.lt@mail.vn', N'Đà Nẵng'),
  ('KH04', N'Phạm Đức Duy', '079090004444', '1990-11-05', N'Nam', '0984445566', 'duy.pd@mail.vn', N'Tp.HCM');

INSERT INTO DATPHONG VALUES
  ('DP01', 'KH01', 'PH01', '2025-03-01', '2025-03-10', '2025-03-13', N'Đã xác nhận'),
  ('DP02', 'KH02', 'PH02', '2025-05-15', '2025-05-20', '2025-05-23', N'Đã xác nhận'),
  ('DP03', 'KH03', 'PH03', '2025-04-02', '2025-04-10', '2025-04-12', N'Đã xác nhận'),
  ('DP04', 'KH01', 'PH01', '2025-07-05', '2025-07-10', '2025-07-14', N'Đã xác nhận'),
  ('DP05', 'KH04', 'PH02', '2025-08-01', '2025-08-05', '2025-08-08', N'Đã xác nhận'),
  ('DP06', 'KH02', 'PH03', '2024-11-10', '2024-11-15', '2024-11-18', N'Đã xác nhận'),
  ('DP07', 'KH03', 'PH04', '2025-02-10', '2025-02-14', '2025-02-16', N'Đã xác nhận'),
  ('DP08', 'KH04', 'PH02', '2025-06-10', '2025-06-15', '2025-06-17', N'Đã hủy'),
  ('DP09', 'KH01', 'PH01', '2023-12-01', '2023-12-05', '2023-12-08', N'Đã xác nhận');

INSERT INTO THANHTOAN VALUES
  ('TT01', 'DP01', 8900000, N'Chuyển khoản', N'Đã thanh toán', '2025-03-13'),
  ('TT02', 'DP02', 12900000, N'Chuyển khoản', N'Đã thanh toán', '2025-05-23'),
  ('TT03', 'DP03', 4900000, N'Tiền mặt', N'Đã thanh toán', '2025-04-12'),
  ('TT04', 'DP04', 11200000, N'Chuyển khoản', N'Đã thanh toán', '2025-07-14'),
  ('TT05', 'DP05', 13200000, N'Voucher', N'Đã thanh toán', '2025-08-08'),
  ('TT06', 'DP06', 7100000, N'Tiền mặt', N'Đã thanh toán', '2024-11-18'),
  ('TT07', 'DP07', 1200000, N'Tiền mặt', N'Đã thanh toán', '2025-02-16');

INSERT INTO CTDICHVU VALUES
  ('DP01', 'DV01', '2025-03-10', 2, 1000000),
  ('DP01', 'DV02', '2025-03-10', 1, 400000),
  ('DP02', 'DV01', '2025-05-20', 2, 1000000),
  ('DP02', 'DV02', '2025-05-20', 2, 800000),
  ('DP02', 'DV03', '2025-05-21', 1, 300000),
  ('DP03', 'DV01', '2025-04-10', 1, 500000),
  ('DP03', 'DV02', '2025-04-11', 1, 400000),
  ('DP04', 'DV03', '2025-07-11', 4, 1200000),
  ('DP05', 'DV03', '2025-08-06', 5, 1500000),
  ('DP05', 'DV04', '2025-08-07', 2, 400000),
  ('DP06', 'DV01', '2024-11-15', 1, 500000),
  ('DP06', 'DV02', '2024-11-16', 2, 800000),
  ('DP07', 'DV03', '2025-02-15', 1, 300000),
  ('DP08', 'DV05', '2025-06-15', 2, 200000);`,
      hiddenSeedSql: `INSERT INTO PHONG VALUES
  ('PH01', N'Deluxe', 2600000, N'Đã đặt', 46.0),
  ('PH02', N'Suite', 4200000, N'Đang ở', 75.0),
  ('PH03', N'Deluxe', 2000000, N'Trống', 42.0),
  ('PH04', N'Deluxe', 2100000, N'Đang ở', 48.0),
  ('PH05', N'Standard', 480000, N'Trống', 26.0),
  ('PH06', N'Standard', 850000, N'Đang bảo trì', 30.0);

INSERT INTO DICHVU VALUES
  ('DV01', N'Spa', 500000),
  ('DV02', N'Massage', 400000),
  ('DV03', N'Ăn uống', 300000),
  ('DV04', N'Khu vui chơi', 200000),
  ('DV05', N'Giặt ủi', 100000),
  ('DV06', N'Đưa đón sân bay', 600000);

INSERT INTO KHACHHANG VALUES
  ('KH01', N'Nguyễn Minh Anh', '079095001111', '1995-04-12', N'Nữ', '0901112233', 'anh.nm@mail.vn', N'Tp.HCM'),
  ('KH02', N'Trần Quốc Bảo', '079092002222', '1992-08-20', N'Nam', '0912223344', 'bao.tq@mail.vn', N'Hà Nội'),
  ('KH03', N'Lê Thảo Chi', '048098003333', '1998-01-15', N'Nữ', '0933334455', 'chi.lt@mail.vn', N'Đà Nẵng'),
  ('KH04', N'Phạm Đức Duy', '079090004444', '1990-11-05', N'Nam', '0984445566', 'duy.pd@mail.vn', N'Tp.HCM'),
  ('KH05', N'Võ Hoàng Em', '079094005555', '1994-06-30', N'Nam', '02838556677', 'em.vh@mail.vn', N'Cần Thơ');

INSERT INTO DATPHONG VALUES
  ('DP01', 'KH01', 'PH01', '2025-01-10', '2025-01-15', '2025-01-18', N'Đã xác nhận'),
  ('DP02', 'KH02', 'PH02', '2025-06-20', '2025-06-25', '2025-06-28', N'Đã xác nhận'),
  ('DP03', 'KH03', 'PH03', '2025-03-05', '2025-03-10', '2025-03-13', N'Đã xác nhận'),
  ('DP04', 'KH04', 'PH04', '2025-04-12', '2025-04-18', '2025-04-21', N'Đã xác nhận'),
  ('DP05', 'KH01', 'PH01', '2025-07-02', '2025-07-05', '2025-07-09', N'Đã xác nhận'),
  ('DP06', 'KH02', 'PH02', '2025-08-10', '2025-08-12', '2025-08-16', N'Đã xác nhận'),
  ('DP07', 'KH03', 'PH04', '2025-09-15', '2025-09-18', '2025-09-21', N'Đã xác nhận'),
  ('DP08', 'KH05', 'PH05', '2025-02-05', '2025-02-08', '2025-02-10', N'Đã xác nhận'),
  ('DP09', 'KH04', 'PH01', '2024-06-01', '2024-06-05', '2024-06-08', N'Đã xác nhận'),
  ('DP10', 'KH05', 'PH02', '2025-05-01', '2025-05-04', '2025-05-06', N'Đã hủy'),
  ('DP11', 'KH01', 'PH06', '2025-04-01', '2025-04-03', '2025-04-05', N'Đã hủy'),
  ('DP12', 'KH02', 'PH05', '2023-11-10', '2023-11-12', '2023-11-14', N'Đã xác nhận');

INSERT INTO THANHTOAN VALUES
  ('TT01', 'DP01', 9600000, N'Chuyển khoản', N'Đã thanh toán', '2025-01-18'),
  ('TT02', 'DP02', 14500000, N'Chuyển khoản', N'Đã thanh toán', '2025-06-28'),
  ('TT03', 'DP03', 7500000, N'Tiền mặt', N'Đã thanh toán', '2025-03-13'),
  ('TT04', 'DP04', 8200000, N'Chuyển khoản', N'Đã thanh toán', '2025-04-21'),
  ('TT05', 'DP05', 11900000, N'Chuyển khoản', N'Đã thanh toán', '2025-07-09'),
  ('TT06', 'DP06', 18600000, N'Voucher', N'Đã thanh toán', '2025-08-16'),
  ('TT07', 'DP07', 7800000, N'Chuyển khoản', N'Đã thanh toán', '2025-09-21'),
  ('TT08', 'DP08', 1360000, N'Tiền mặt', N'Đã thanh toán', '2025-02-10'),
  ('TT09', 'DP09', 8700000, N'Tiền mặt', N'Đã thanh toán', '2024-06-08');

INSERT INTO CTDICHVU VALUES
  ('DP01', 'DV01', '2025-01-15', 2, 1000000),
  ('DP01', 'DV02', '2025-01-15', 2, 800000),
  ('DP02', 'DV01', '2025-06-25', 2, 1000000),
  ('DP02', 'DV02', '2025-06-25', 1, 400000),
  ('DP02', 'DV06', '2025-06-26', 1, 600000),
  ('DP03', 'DV01', '2025-03-10', 1, 500000),
  ('DP03', 'DV02', '2025-03-11', 1, 400000),
  ('DP03', 'DV05', '2025-03-12', 2, 200000),
  ('DP04', 'DV01', '2025-04-18', 2, 1000000),
  ('DP04', 'DV02', '2025-04-18', 2, 800000),
  ('DP04', 'DV06', '2025-04-19', 1, 600000),
  ('DP05', 'DV03', '2025-07-06', 5, 1500000),
  ('DP05', 'DV06', '2025-07-07', 1, 600000),
  ('DP06', 'DV03', '2025-08-13', 3, 900000),
  ('DP06', 'DV04', '2025-08-14', 4, 800000),
  ('DP07', 'DV04', '2025-09-19', 4, 800000),
  ('DP08', 'DV03', '2025-02-09', 1, 300000),
  ('DP08', 'DV04', '2025-02-09', 1, 200000),
  ('DP09', 'DV01', '2024-06-05', 1, 500000),
  ('DP09', 'DV02', '2024-06-05', 1, 400000),
  ('DP10', 'DV05', '2025-05-04', 3, 300000);`,
      zeroInjectSql: `INSERT INTO PHONG VALUES ('PH901', N'Standard', 600000, N'Trống', 25.0);
INSERT INTO DICHVU VALUES ('DV901', N'Thuê xe đạp', 150000);
INSERT INTO KHACHHANG VALUES ('KH901', N'Đặng Thị Trống', '079099009901', '1999-05-05', N'Nữ', '0999990001', NULL, N'Tp.HCM');`,
    },
    questions: [
      {
        id: 'DE101_1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý cho thuê khu nghỉ dưỡng (QLRESORT)',
        prompt:
          'Tạo cơ sở dữ liệu tên “QLRESORT” bao gồm các quan hệ như trong bảng thuộc tính trên (PHONG, DICHVU, KHACHHANG, DATPHONG, THANHTOAN, CTDICHVU). Khai báo khóa chính, khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE PHONG (
    MaPH char(5) PRIMARY KEY,
    LoaiPhong varchar(50),
    GiaPhong money,
    TinhTrangPhong varchar(20),
    DienTich float
);

CREATE TABLE DICHVU (
    MaDV char(5) PRIMARY KEY,
    TenDV varchar(50),
    DonGia money
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen varchar(50),
    CCCD varchar(12),
    NgaySinh smalldatetime,
    GioiTinh varchar(10),
    SoDT varchar(15),
    Email varchar(50),
    DiaChi varchar(150)
);

CREATE TABLE DATPHONG (
    MaDatPhong char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaPH char(5) FOREIGN KEY REFERENCES PHONG(MaPH),
    NgayDat smalldatetime,
    NgayCheckIn smalldatetime,
    NgayCheckOut smalldatetime,
    TrangThai varchar(20)
);

CREATE TABLE THANHTOAN (
    MaThanhToan char(5) PRIMARY KEY,
    MaDatPhong char(5) FOREIGN KEY REFERENCES DATPHONG(MaDatPhong),
    SoTien money,
    PTThanhToan varchar(20),
    TTThanhToan varchar(20),
    NgayThanhToan smalldatetime
);

CREATE TABLE CTDICHVU (
    MaDatPhong char(5) FOREIGN KEY REFERENCES DATPHONG(MaDatPhong),
    MaDV char(5) FOREIGN KEY REFERENCES DICHVU(MaDV),
    NgaySuDung smalldatetime,
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaDatPhong, MaDV, NgaySuDung)
);`,
        hint: 'Tạo các bảng độc lập (PHONG, DICHVU, KHACHHANG) trước, sau đó tạo DATPHONG -> THANHTOAN và CTDICHVU. Chú ý khóa chính tổ hợp 3 cột trên CTDICHVU.',
        trapWarning:
          'Bảng CTDICHVU có khóa chính tổ hợp gồm 3 cột (MaDatPhong, MaDV, NgaySuDung) vì một đơn đặt phòng có thể dùng cùng một dịch vụ vào nhiều ngày khác nhau!',
      },
      {
        id: 'DE101_21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['PHONG'],
        strictNull: false,
        title: "Ràng buộc giá phòng 'Deluxe' phải lớn hơn 500.000 đồng",
        prompt:
          'Đối với các phòng thuộc loại phòng “Deluxe”, giá thuê theo ngày phải lớn hơn 500.000 đồng.',
        starterSql: '',
        solutionSql: `ALTER TABLE PHONG
ADD CONSTRAINT CK_PHONG_DeluxeGia CHECK (LoaiPhong <> N'Deluxe' OR GiaPhong > 500000);`,
        hint: "Ràng buộc dạng suy diễn (Nếu LoaiPhong = 'Deluxe' thì GiaPhong > 500000) được viết bằng phép OR: CHECK (LoaiPhong <> N'Deluxe' OR GiaPhong > 500000).",
        trapWarning:
          'Sai lầm kinh điển: viết CHECK (LoaiPhong = N\'Deluxe\' AND GiaPhong > 500000) sẽ cấm toàn bộ các phòng loại Suite/Standard! Ngoài ra, "lớn hơn 500.000" là > 500000 (không phải >=).',
        checkTests: [
          {
            name: "Chấp nhận Deluxe với GiaPhong = 500,001 (> 500,000)",
            sql: "INSERT INTO PHONG VALUES ('PH901', N'Deluxe', 500001, N'Trống', 40.0);",
          },
          {
            name: "Chặn Deluxe với GiaPhong = 500,000 (bằng mốc biên)",
            sql: "INSERT INTO PHONG VALUES ('PH902', N'Deluxe', 500000, N'Trống', 40.0);",
          },
          {
            name: "Chặn Deluxe với GiaPhong = 400,000 (< 500,000)",
            sql: "INSERT INTO PHONG VALUES ('PH903', N'Deluxe', 400000, N'Trống', 40.0);",
          },
          {
            name: "Chấp nhận Standard với GiaPhong = 350,000 (không phải Deluxe)",
            sql: "INSERT INTO PHONG VALUES ('PH904', N'Standard', 350000, N'Trống', 25.0);",
          },
          {
            name: "Chấp nhận Suite với GiaPhong = 500,000 (không phải Deluxe)",
            sql: "INSERT INTO PHONG VALUES ('PH905', N'Suite', 500000, N'Trống', 60.0);",
          },
          {
            name: "Chặn UPDATE GiaPhong = 500,000 trên phòng Deluxe PH01",
            sql: "UPDATE PHONG SET GiaPhong = 500000 WHERE MaPH = 'PH01';",
          },
          {
            name: "Chặn UPDATE LoaiPhong = 'Deluxe' trên phòng Standard PH04 có giá 450,000",
            sql: "UPDATE PHONG SET LoaiPhong = N'Deluxe' WHERE MaPH = 'PH04';",
          },
        ],
      },
      {
        id: 'DE101_22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['KHACHHANG'],
        strictNull: false,
        title: "Ràng buộc số điện thoại khách hàng bắt đầu bằng chữ số '0'",
        prompt: 'Số điện thoại của khách hàng phải bắt đầu bằng chữ số “0”.',
        starterSql: '',
        solutionSql: `ALTER TABLE KHACHHANG
ADD CONSTRAINT CK_KHACHHANG_SoDT CHECK (SoDT LIKE '0%');`,
        hint: "Dùng toán tử LIKE trên bảng KHACHHANG: CHECK (SoDT LIKE '0%').",
        trapWarning:
          "Không dùng ký tự đại diện '*' (của regex/Access) thay cho '%' trong SQL; đồng thời nhớ kiểm tra cả tình huống UPDATE đổi số điện thoại sang đầu '84' hoặc '+84'.",
        checkTests: [
          {
            name: "Chấp nhận SoDT bắt đầu bằng '0' (0909888777)",
            sql: "INSERT INTO KHACHHANG VALUES ('KH901', N'Test Hop Le', '079099001111', '1999-01-01', N'Nam', '0909888777', 't1@mail.vn', N'Tp.HCM');",
          },
          {
            name: "Chấp nhận số bàn bắt đầu bằng '0' (02838123456)",
            sql: "INSERT INTO KHACHHANG VALUES ('KH902', N'Test So Ban', '079099002222', '1999-01-01', N'Nữ', '02838123456', 't2@mail.vn', N'Tp.HCM');",
          },
          {
            name: "Chặn SoDT bắt đầu bằng '84' (84909888777)",
            sql: "INSERT INTO KHACHHANG VALUES ('KH903', N'Test Sai 84', '079099003333', '1999-01-01', N'Nam', '84909888777', 't3@mail.vn', N'Tp.HCM');",
          },
          {
            name: "Chặn SoDT bắt đầu bằng '+84' (+84909888777)",
            sql: "INSERT INTO KHACHHANG VALUES ('KH904', N'Test Sai Cong', '079099004444', '1999-01-01', N'Nam', '+84909888777', 't4@mail.vn', N'Tp.HCM');",
          },
          {
            name: "Chặn SoDT bắt đầu bằng '9' (901112233)",
            sql: "INSERT INTO KHACHHANG VALUES ('KH905', N'Test Sai 9', '079099005555', '1999-01-01', N'Nữ', '901112233', 't5@mail.vn', N'Tp.HCM');",
          },
          {
            name: "Chặn UPDATE SoDT không bắt đầu bằng '0' trên KH01",
            sql: "UPDATE KHACHHANG SET SoDT = '1901112233' WHERE MaKH = 'KH01';",
          },
        ],
      },
      {
        id: 'DE101_23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger INSERT, UPDATE: NgaySuDung phải nằm trong [NgayCheckIn, NgayCheckOut]',
        prompt:
          'Viết TRIGGER để kiểm tra khi thêm hoặc cập nhật dữ liệu vào bảng CTDICHVU. Nếu ngày sử dụng dịch vụ (NgaySuDung) không nằm trong khoảng thời gian lưu trú từ NgayCheckIn đến NgayCheckOut của đơn đặt phòng tương ứng, thì trigger phải báo lỗi và hủy giao dịch.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CTDICHVU_NgaySuDung
ON CTDICHVU
FOR INSERT, UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN DATPHONG dp ON i.MaDatPhong = dp.MaDatPhong
        WHERE i.NgaySuDung < dp.NgayCheckIn
           OR i.NgaySuDung > dp.NgayCheckOut
    )
    BEGIN
        RAISERROR(N'Ngày sử dụng dịch vụ không nằm trong khoảng thời gian lưu trú!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: 'Viết trigger FOR INSERT, UPDATE trên bảng CTDICHVU, dùng IF EXISTS nối INSERTED với DATPHONG theo MaDatPhong và kiểm tra i.NgaySuDung < dp.NgayCheckIn OR i.NgaySuDung > dp.NgayCheckOut để RAISERROR và ROLLBACK TRANSACTION.',
        trapWarning:
          '1) Nhớ khai báo CẢ hai sự kiện FOR INSERT, UPDATE. 2) Dùng IF EXISTS (set-based) thay vì lấy 1 dòng vào biến đơn để xử lý đúng batch INSERT nhiều dòng. 3) "Từ NgayCheckIn đến NgayCheckOut" bao gồm cả 2 ngày biên (chỉ lỗi khi < NgayCheckIn hoặc > NgayCheckOut).',
        triggerTests: [
          {
            name: 'Hợp lệ: INSERT NgaySuDung nằm đúng ngày biên NgayCheckIn (DP01: 2025-03-10)',
            category: 'Biên hợp lệ',
            actions: ["INSERT INTO CTDICHVU VALUES ('DP01', 'DV03', '2025-03-10', 1, 300000);"],
          },
          {
            name: 'Hợp lệ: INSERT NgaySuDung nằm đúng ngày biên NgayCheckOut (DP01: 2025-03-13)',
            category: 'Biên hợp lệ',
            actions: ["INSERT INTO CTDICHVU VALUES ('DP01', 'DV04', '2025-03-13', 1, 200000);"],
          },
          {
            name: 'Vi phạm: INSERT NgaySuDung trước NgayCheckIn 1 ngày (DP01: 2025-03-09 < 2025-03-10)',
            category: 'Vi phạm INSERT',
            actions: ["INSERT INTO CTDICHVU VALUES ('DP01', 'DV03', '2025-03-09', 1, 300000);"],
          },
          {
            name: 'Vi phạm: INSERT NgaySuDung sau NgayCheckOut 1 ngày (DP01: 2025-03-14 > 2025-03-13)',
            category: 'Vi phạm INSERT',
            actions: ["INSERT INTO CTDICHVU VALUES ('DP01', 'DV03', '2025-03-14', 1, 300000);"],
          },
          {
            name: 'Hợp lệ: UPDATE NgaySuDung sang ngày nằm trong khoảng lưu trú (DP01: 2025-03-12)',
            category: 'UPDATE hợp lệ',
            actions: [
              "UPDATE CTDICHVU SET NgaySuDung = '2025-03-12' WHERE MaDatPhong = 'DP01' AND MaDV = 'DV02' AND NgaySuDung = '2025-03-10';",
            ],
          },
          {
            name: 'Vi phạm: UPDATE NgaySuDung vượt quá NgayCheckOut (DP01: 2025-03-15 > 2025-03-13)',
            category: 'Vi phạm UPDATE',
            actions: [
              "UPDATE CTDICHVU SET NgaySuDung = '2025-03-15' WHERE MaDatPhong = 'DP01' AND MaDV = 'DV02' AND NgaySuDung = '2025-03-10';",
            ],
          },
          {
            name: 'Batch đa dòng: 1 dòng hợp lệ + 1 dòng vi phạm ngày -> phải ROLLBACK toàn bộ',
            category: 'Batch đa dòng',
            actions: [
              "INSERT INTO CTDICHVU VALUES ('DP01', 'DV03', '2025-03-11', 1, 300000), ('DP02', 'DV04', '2025-05-25', 1, 200000);",
            ],
          },
        ],
      },
      {
        id: 'DE101_31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Dịch vụ dùng trong đơn 6 tháng đầu 2025 'Đã xác nhận' đặt phòng giá > 2 triệu",
        prompt:
          'Liệt kê các dịch vụ (MaDV, TenDV) đã được sử dụng trong các đơn đặt phòng trong sáu tháng đầu năm 2025 có trạng thái “Đã xác nhận” và đã đặt phòng có giá phòng theo ngày lớn hơn 2.000.000 đồng.',
        starterSql: '',
        solutionSql: `SELECT DISTINCT dv.MaDV, dv.TenDV
FROM DICHVU dv
JOIN CTDICHVU ct ON dv.MaDV = ct.MaDV
JOIN DATPHONG dp ON ct.MaDatPhong = dp.MaDatPhong
JOIN PHONG p ON dp.MaPH = p.MaPH
WHERE YEAR(dp.NgayDat) = 2025
  AND MONTH(dp.NgayDat) BETWEEN 1 AND 6
  AND dp.TrangThai = N'Đã xác nhận'
  AND p.GiaPhong > 2000000;`,
        hint: "Kết 4 bảng DICHVU - CTDICHVU - DATPHONG - PHONG, lọc YEAR(dp.NgayDat) = 2025, MONTH(dp.NgayDat) BETWEEN 1 AND 6, dp.TrangThai = N'Đã xác nhận', p.GiaPhong > 2000000 và dùng DISTINCT.",
        trapWarning:
          '1) Quên DISTINCT sẽ bị trùng MaDV nếu dịch vụ được dùng ở nhiều đơn hoặc nhiều ngày. 2) "Lớn hơn 2.000.000" là > 2000000 (phòng giá đúng 2.000.000 phải bị loại).',
      },
      {
        id: 'DE101_32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT-JOIN',
        ordered: true,
        title: "Số lần đặt phòng 'Đã xác nhận' của mỗi phòng giai đoạn 2024–2025",
        prompt:
          'Cho biết số lần đặt phòng có trạng thái “Đã xác nhận” của mỗi phòng trong khoảng thời gian từ năm 2024 đến năm 2025. Thông tin hiển thị: MaPH, LoaiPhong, SoLanDat. Sắp xếp thứ tự theo SoLanDat giảm dần.',
        starterSql: '',
        solutionSql: `SELECT p.MaPH, p.LoaiPhong, COUNT(dp.MaDatPhong) AS SoLanDat
FROM PHONG p
LEFT JOIN DATPHONG dp
    ON p.MaPH = dp.MaPH
   AND dp.TrangThai = N'Đã xác nhận'
   AND YEAR(dp.NgayDat) BETWEEN 2024 AND 2025
GROUP BY p.MaPH, p.LoaiPhong
ORDER BY SoLanDat DESC;`,
        hint: "Dùng LEFT JOIN từ PHONG sang DATPHONG và đặt cả điều kiện TrangThai = N'Đã xác nhận' lẫn YEAR(NgayDat) BETWEEN 2024 AND 2025 ngay trong mệnh đề ON để không làm mất các phòng có 0 lượt đặt.",
        trapWarning:
          'Bẫy cực phổ biến: đặt TrangThai = N\'Đã xác nhận\' hoặc YEAR(NgayDat) BETWEEN 2024 AND 2025 trong WHERE sẽ biến LEFT JOIN thành INNER JOIN, làm mất những phòng có SoLanDat = 0! Ngoài ra phải dùng COUNT(dp.MaDatPhong) thay vì COUNT(*).',
      },
      {
        id: 'DE101_33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP',
        ordered: false,
        title: "Đơn đặt phòng 'Deluxe' năm 2025 dùng CẢ 'Spa' và 'Massage' vào ngày Check-In",
        prompt:
          'Trong năm 2025, xác định các đơn đặt phòng (MaDatPhong) đã đặt phòng thuộc loại phòng là “Deluxe” có sử dụng cả hai dịch vụ có tên là “Spa” và “Massage” trong ngày nhận phòng (NgayCheckIn).',
        starterSql: '',
        solutionSql: `SELECT dp.MaDatPhong
FROM DATPHONG dp
JOIN PHONG p ON dp.MaPH = p.MaPH
JOIN CTDICHVU ct ON dp.MaDatPhong = ct.MaDatPhong
JOIN DICHVU dv ON ct.MaDV = dv.MaDV
WHERE YEAR(dp.NgayCheckIn) = 2025
  AND p.LoaiPhong = N'Deluxe'
  AND ct.NgaySuDung = dp.NgayCheckIn
  AND dv.TenDV = N'Spa'
INTERSECT
SELECT dp.MaDatPhong
FROM DATPHONG dp
JOIN PHONG p ON dp.MaPH = p.MaPH
JOIN CTDICHVU ct ON dp.MaDatPhong = ct.MaDatPhong
JOIN DICHVU dv ON ct.MaDV = dv.MaDV
WHERE YEAR(dp.NgayCheckIn) = 2025
  AND p.LoaiPhong = N'Deluxe'
  AND ct.NgaySuDung = dp.NgayCheckIn
  AND dv.TenDV = N'Massage';`,
        hint: "Dùng phép giao INTERSECT giữa hai nhánh: nhánh 1 tìm đơn Deluxe năm 2025 dùng 'Spa' đúng ngày NgayCheckIn (ct.NgaySuDung = dp.NgayCheckIn), nhánh 2 tương tự với 'Massage'.",
        trapWarning:
          'Đừng quên điều kiện ct.NgaySuDung = dp.NgayCheckIn ở CẢ hai nhánh! Nếu một đơn dùng Spa vào ngày CheckIn nhưng dùng Massage vào ngày hôm sau thì phải bị loại.',
      },
      {
        id: 'DE101_34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'TOP-TIES',
        ordered: false,
        title: 'Dịch vụ có tổng SL dùng nhiều nhất Quý III/2025 trong đơn có tổng tiền DV thấp nhất',
        prompt:
          'Trong các dịch vụ có tổng số lượng được sử dụng nhiều nhất trong quý III năm 2025, tìm dịch vụ được sử dụng trong các đơn đặt phòng có tổng tiền dịch vụ đã sử dụng thấp nhất. Thông tin hiển thị: MaDV, TenDV, MaDatPhong, TongTienDichVu.',
        starterSql: '',
        solutionSql: `WITH TopDV_Q3 AS (
    SELECT TOP 1 WITH TIES ct.MaDV
    FROM CTDICHVU ct
    WHERE YEAR(ct.NgaySuDung) = 2025
      AND MONTH(ct.NgaySuDung) BETWEEN 7 AND 9
    GROUP BY ct.MaDV
    ORDER BY SUM(ct.SoLuong) DESC
),
TongTienDP AS (
    SELECT ct.MaDatPhong, SUM(ct.ThanhTien) AS TongTienDichVu
    FROM CTDICHVU ct
    GROUP BY ct.MaDatPhong
)
SELECT TOP 1 WITH TIES
    dv.MaDV, dv.TenDV, t.MaDatPhong, t.TongTienDichVu
FROM DICHVU dv
JOIN CTDICHVU ct ON dv.MaDV = ct.MaDV
JOIN TongTienDP t ON ct.MaDatPhong = t.MaDatPhong
WHERE dv.MaDV IN (SELECT MaDV FROM TopDV_Q3)
GROUP BY dv.MaDV, dv.TenDV, t.MaDatPhong, t.TongTienDichVu
ORDER BY t.TongTienDichVu ASC;`,
        hint: 'Tách làm 2 CTE: (1) TopDV_Q3 tìm các MaDV có SUM(SoLuong) lớn nhất trong quý III/2025 (tháng 7–9) dùng TOP 1 WITH TIES; (2) TongTienDP tính SUM(ThanhTien) cho từng MaDatPhong. Sau đó nối lại và lấy TOP 1 WITH TIES theo TongTienDichVu ASC.',
        trapWarning:
          '1) Quý III gồm các tháng 7, 8, 9 (MONTH BETWEEN 7 AND 9 hoặc DATEPART(QUARTER, NgaySuDung) = 3). 2) TongTienDichVu là tổng ThanhTien của TẤT CẢ dịch vụ trong đơn đặt phòng đó, không phải chỉ riêng ThanhTien của dịch vụ đang xét! 3) Dùng TOP 1 WITH TIES ở cả 2 tầng để không sót trường hợp đồng hạng.',
      },
      {
        id: 'DE101_35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Dịch vụ (trừ 'Massage') được dùng bởi CẢ 3 phòng có tổng tiền DV cao nhất",
        prompt:
          'Liệt kê các dịch vụ (MaDV, TenDV) không bao gồm dịch vụ có tên là “Massage”, được sử dụng bởi cả 3 phòng có tổng số tiền dịch vụ đã sử dụng cao nhất trong các đơn đặt phòng có trạng thái “Đã xác nhận”.',
        starterSql: '',
        solutionSql: `WITH Top3Phong AS (
    SELECT TOP 3 dp.MaPH
    FROM DATPHONG dp
    JOIN CTDICHVU ct ON dp.MaDatPhong = ct.MaDatPhong
    WHERE dp.TrangThai = N'Đã xác nhận'
    GROUP BY dp.MaPH
    ORDER BY SUM(ct.ThanhTien) DESC
)
SELECT dv.MaDV, dv.TenDV
FROM DICHVU dv
WHERE dv.TenDV <> N'Massage'
  AND EXISTS (SELECT 1 FROM Top3Phong)
  AND NOT EXISTS (
      SELECT 1
      FROM Top3Phong t3
      WHERE NOT EXISTS (
          SELECT 1
          FROM DATPHONG dp2
          JOIN CTDICHVU ct2 ON dp2.MaDatPhong = ct2.MaDatPhong
          WHERE dp2.MaPH = t3.MaPH
            AND dp2.TrangThai = N'Đã xác nhận'
            AND ct2.MaDV = dv.MaDV
      )
  );`,
        hint: "Tạo CTE Top3Phong lấy TOP 3 MaPH theo SUM(ct.ThanhTien) DESC (lọc TrangThai = N'Đã xác nhận'). Sau đó dùng phép chia 2 lần NOT EXISTS tìm các dịch vụ (với TenDV <> N'Massage') không thiếu phòng nào trong Top3Phong.",
        trapWarning:
          '1) Đừng quên loại trừ dịch vụ có tên là "Massage" (dv.TenDV <> N\'Massage\'). 2) Khi kiểm tra dịch vụ có được phòng sử dụng hay không, nhớ xét trên các đơn có TrangThai = N\'Đã xác nhận\' và nhớ kiểm tra EXISTS (SELECT 1 FROM Top3Phong) để tránh trả về tất cả dịch vụ khi bảng rỗng.',
      },
    ],
  },
];
