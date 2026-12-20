/**
 * Bộ 4 Đề Luyện Tập Chuẩn UIT (IT004 - T-SQL SQL Server):
 * - ĐỀ LT05 (QLCH): Quản lý cửa hàng thiết bị công nghệ
 * - ĐỀ LT06 (QLNN): Quản lý trung tâm ngoại ngữ
 * - ĐỀ LT07 (QLNH): Quản lý nhà hàng ẩm thực
 * - ĐỀ LT08 (QLVT): Quản lý vận tải hàng hóa
 */

export const EXAMS = [
  // =========================================================================
  // ĐỀ LT05: QLCH - QUẢN LÝ CỬA HÀNG THIẾT BỊ CÔNG NGHỆ
  // =========================================================================
  {
    id: 'LT05',
    code: 'ĐỀ LT05',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý cửa hàng thiết bị công nghệ',
    dbName: 'QLCH',
    highlights: [
      'CHECK ngày BD ≤ KT',
      'Trigger INSERT ThanhTien',
      'Phép chia ngày 11/11',
      'TOP 1 WITH TIES ≥ 3 loại SP',
    ],
    pdfPath: 'Bo_De_Luyen_Tap_UIT/De_Luyen_Tap_CSDL_TH_UIT_DeLT05_QLCH.pdf',
    schema: {
      id: 'QLCH',
      name: 'Quản lý cửa hàng thiết bị công nghệ (QLCH)',
      shortName: 'QL Cửa hàng',
      description:
        'Lưu trữ thông tin sản phẩm công nghệ, khách hàng, nhân viên cửa hàng, chương trình khuyến mãi, hóa đơn bán hàng và chi tiết hóa đơn.',
      tables: [
        {
          name: 'SANPHAM',
          description: 'Lưu trữ thông tin Sản phẩm công nghệ',
          columns: [
            { name: 'MaSP', type: 'char(5)', pk: true, desc: 'Mã sản phẩm' },
            { name: 'TenSP', type: 'nvarchar(50)', desc: 'Tên sản phẩm' },
            {
              name: 'LoaiSP',
              type: 'nvarchar(30)',
              desc: 'Loại sản phẩm (Laptop, Điện thoại, Máy tính bảng, Phụ kiện)',
            },
            {
              name: 'HangSX',
              type: 'nvarchar(30)',
              desc: 'Hãng sản xuất (Apple, Samsung, Dell, Asus,...)',
            },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá bán (VNĐ)' },
            { name: 'BaoHanhThang', type: 'int', desc: 'Thời gian bảo hành (tháng)' },
          ],
        },
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'DiaChi', type: 'nvarchar(100)', desc: 'Địa chỉ khách hàng' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên lạc' },
            { name: 'NgayDK', type: 'smalldatetime', desc: 'Ngày đăng ký khách hàng' },
            {
              name: 'LoaiKH',
              type: 'nvarchar(20)',
              desc: 'Loại khách hàng (Cá nhân, Doanh nghiệp)',
            },
          ],
        },
        {
          name: 'NHANVIEN',
          description: 'Lưu trữ thông tin Nhân viên cửa hàng',
          columns: [
            { name: 'MaNV', type: 'char(5)', pk: true, desc: 'Mã nhân viên' },
            { name: 'HoTenNV', type: 'nvarchar(50)', desc: 'Họ tên nhân viên' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'NgayVL', type: 'smalldatetime', desc: 'Ngày vào làm' },
            {
              name: 'ChucVu',
              type: 'nvarchar(30)',
              desc: 'Chức vụ (Bán hàng, Tư vấn, Quản lý)',
            },
          ],
        },
        {
          name: 'KHUYENMAI',
          description: 'Lưu trữ thông tin Chương trình khuyến mãi',
          columns: [
            { name: 'MaKM', type: 'char(5)', pk: true, desc: 'Mã khuyến mãi' },
            { name: 'TenKM', type: 'nvarchar(50)', desc: 'Tên chương trình khuyến mãi' },
            { name: 'TyLeGiam', type: 'float', desc: 'Tỷ lệ giảm giá (từ 0 đến 0.5)' },
            { name: 'NgayBD', type: 'smalldatetime', desc: 'Ngày bắt đầu khuyến mãi' },
            { name: 'NgayKT', type: 'smalldatetime', desc: 'Ngày kết thúc khuyến mãi' },
          ],
        },
        {
          name: 'HOADON',
          description: 'Lưu trữ thông tin Hóa đơn bán hàng',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, desc: 'Mã hóa đơn' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng mua hàng' },
            { name: 'MaNV', type: 'char(5)', fk: 'NHANVIEN(MaNV)', desc: 'Mã nhân viên lập hóa đơn' },
            {
              name: 'MaKM',
              type: 'char(5)',
              fk: 'KHUYENMAI(MaKM)',
              desc: 'Mã chương trình khuyến mãi áp dụng',
            },
            { name: 'NgayLap', type: 'smalldatetime', desc: 'Ngày lập hóa đơn' },
            { name: 'TriGia', type: 'money', desc: 'Tổng trị giá hóa đơn (VNĐ)' },
            {
              name: 'TinhTrangTT',
              type: 'nvarchar(20)',
              desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)',
            },
            {
              name: 'PhuongThucTT',
              type: 'nvarchar(20)',
              desc: 'Phương thức thanh toán (Tiền mặt, Chuyển khoản, Trả góp)',
            },
          ],
        },
        {
          name: 'CTHD',
          description: 'Lưu trữ thông tin chi tiết sản phẩm trong hóa đơn',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, fk: 'HOADON(MaHD)', desc: 'Mã hóa đơn' },
            { name: 'MaSP', type: 'char(5)', pk: true, fk: 'SANPHAM(MaSP)', desc: 'Mã sản phẩm' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng sản phẩm mua' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền của sản phẩm' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE SANPHAM (
    MaSP char(5) PRIMARY KEY,
    TenSP nvarchar(50),
    LoaiSP nvarchar(30),
    HangSX nvarchar(30),
    DonGia money,
    BaoHanhThang int
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    DiaChi nvarchar(100),
    SoDT varchar(15),
    NgayDK smalldatetime,
    LoaiKH nvarchar(20)
);

CREATE TABLE NHANVIEN (
    MaNV char(5) PRIMARY KEY,
    HoTenNV nvarchar(50),
    NgaySinh smalldatetime,
    NgayVL smalldatetime,
    ChucVu nvarchar(30)
);

CREATE TABLE KHUYENMAI (
    MaKM char(5) PRIMARY KEY,
    TenKM nvarchar(50),
    TyLeGiam float,
    NgayBD smalldatetime,
    NgayKT smalldatetime
);

CREATE TABLE HOADON (
    MaHD char(5) PRIMARY KEY,
    MaKH char(5) REFERENCES KHACHHANG(MaKH),
    MaNV char(5) REFERENCES NHANVIEN(MaNV),
    MaKM char(5) REFERENCES KHUYENMAI(MaKM),
    NgayLap smalldatetime,
    TriGia money,
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CTHD (
    MaHD char(5) REFERENCES HOADON(MaHD),
    MaSP char(5) REFERENCES SANPHAM(MaSP),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaSP)
);`,
      sampleSeedSql: `INSERT INTO SANPHAM VALUES
    ('SP001', N'MacBook Air M3', N'Laptop', N'Apple', 28000000, 12),
    ('SP002', N'iPhone 16 Pro', N'Điện thoại', N'Apple', 30000000, 12),
    ('SP003', N'Galaxy S25 Ultra', N'Điện thoại', N'Samsung', 29000000, 12),
    ('SP004', N'Galaxy Tab S9', N'Máy tính bảng', N'Samsung', 18000000, 12),
    ('SP005', N'Dell XPS 13', N'Laptop', N'Dell', 32000000, 24),
    ('SP006', N'Cáp sạc USB-C Apple', N'Phụ kiện', N'Apple', 500000, 6),
    ('SP007', N'Chuột không dây Asus', N'Phụ kiện', N'Asus', 400000, 12),
    ('SP008', N'Tai nghe Galaxy Buds', N'Phụ kiện', N'Samsung', 2000000, 12);

INSERT INTO KHACHHANG VALUES
    ('KH001', N'Nguyễn Minh Anh', N'Tp.HCM', '0901112201', '2024-03-10', N'Cá nhân'),
    ('KH002', N'Trần Quốc Bảo', N'Tp.HCM', '0901112202', '2024-05-15', N'Doanh nghiệp'),
    ('KH003', N'Lê Thị Cẩm Vân', N'Hà Nội', '0901112203', '2024-08-20', N'Cá nhân'),
    ('KH004', N'Phạm Đức Dũng', N'Tp.HCM', '0901112204', '2025-01-05', N'Cá nhân'),
    ('KH005', N'Hoàng Ngọc Hân', N'Đà Nẵng', '0901112205', '2025-02-14', N'Doanh nghiệp'),
    ('KH006', N'Võ Thành Đạt', N'Tp.HCM', '0901112206', '2025-03-01', N'Cá nhân');

INSERT INTO NHANVIEN VALUES
    ('NV001', N'Đặng Thu Trang', '1996-04-12', '2022-01-10', N'Tư vấn'),
    ('NV002', N'Bùi Quang Huy', '1995-08-22', '2021-06-01', N'Bán hàng'),
    ('NV003', N'Ngô Lan Phương', '1998-11-05', '2023-03-15', N'Bán hàng'),
    ('NV004', N'Lý Hoàng Nam', '1992-02-19', '2020-05-01', N'Quản lý'),
    ('NV005', N'Trịnh Thảo Vy', '1999-07-30', '2024-01-15', N'Bán hàng');

INSERT INTO KHUYENMAI VALUES
    ('KM001', N'Khuyến mãi Tết 2025', 0.1, '2025-01-15', '2025-02-15'),
    ('KM002', N'Siêu sale 11/11', 0.2, '2025-11-11', '2025-11-11'),
    ('KM003', N'Chào hè công nghệ', 0.15, '2025-05-01', '2025-06-30'),
    ('KM004', N'Tri ân cuối năm 2024', 0.05, '2024-12-01', '2024-12-31');

INSERT INTO HOADON VALUES
    ('HD001', 'KH001', 'NV001', 'KM002', '2025-11-11', 60400000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD002', 'KH002', 'NV002', 'KM002', '2025-11-11', 49400000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD003', 'KH003', 'NV002', 'KM002', '2025-11-11', 500000, N'Chưa thanh toán', N'Tiền mặt'),
    ('HD004', 'KH004', 'NV001', 'KM003', '2025-05-20', 30000000, N'Đã thanh toán', N'Tiền mặt'),
    ('HD005', 'KH003', 'NV003', 'KM001', '2025-01-20', 29000000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD006', 'KH005', 'NV002', 'KM004', '2024-12-15', 32000000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD007', 'KH004', 'NV002', NULL, '2025-06-10', 2000000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD008', 'KH006', 'NV003', NULL, '2025-07-05', 32400000, N'Đã thanh toán', N'Tiền mặt');

INSERT INTO CTHD VALUES
    ('HD001', 'SP001', 1, 28000000),
    ('HD001', 'SP003', 1, 29000000),
    ('HD001', 'SP006', 2, 1000000),
    ('HD001', 'SP007', 1, 400000),
    ('HD001', 'SP008', 1, 2000000),
    ('HD002', 'SP002', 1, 30000000),
    ('HD002', 'SP004', 1, 18000000),
    ('HD002', 'SP006', 2, 1000000),
    ('HD002', 'SP007', 1, 400000),
    ('HD003', 'SP006', 1, 500000),
    ('HD004', 'SP002', 1, 30000000),
    ('HD005', 'SP003', 1, 29000000),
    ('HD006', 'SP005', 1, 32000000),
    ('HD007', 'SP008', 1, 2000000),
    ('HD008', 'SP005', 1, 32000000),
    ('HD008', 'SP007', 1, 400000);`,
      hiddenSeedSql: `INSERT INTO SANPHAM VALUES
    ('SP001', N'MacBook Air M3', N'Laptop', N'Apple', 28000000, 12),
    ('SP002', N'iPhone 16 Pro', N'Điện thoại', N'Apple', 30000000, 12),
    ('SP003', N'Galaxy S25 Ultra', N'Điện thoại', N'Samsung', 29000000, 12),
    ('SP004', N'Galaxy Tab S9', N'Máy tính bảng', N'Samsung', 18000000, 12),
    ('SP005', N'Dell XPS 13', N'Laptop', N'Dell', 32000000, 24),
    ('SP006', N'Cáp sạc USB-C Apple', N'Phụ kiện', N'Apple', 500000, 6),
    ('SP007', N'Chuột không dây Asus', N'Phụ kiện', N'Asus', 400000, 12),
    ('SP008', N'Tai nghe Galaxy Buds', N'Phụ kiện', N'Samsung', 2000000, 12),
    ('SP009', N'Bàn phím cơ Dell', N'Phụ kiện', N'Dell', 300000, 12);

INSERT INTO KHACHHANG VALUES
    ('KH001', N'Nguyễn Minh Anh', N'Tp.HCM', '0901112201', '2024-03-10', N'Cá nhân'),
    ('KH002', N'Trần Quốc Bảo', N'Tp.HCM', '0901112202', '2024-05-15', N'Doanh nghiệp'),
    ('KH003', N'Lê Thị Cẩm Vân', N'Hà Nội', '0901112203', '2024-08-20', N'Cá nhân'),
    ('KH004', N'Phạm Đức Dũng', N'Tp.HCM', '0901112204', '2025-01-05', N'Cá nhân'),
    ('KH005', N'Hoàng Ngọc Hân', N'Đà Nẵng', '0901112205', '2024-02-14', N'Doanh nghiệp'),
    ('KH006', N'Võ Thành Đạt', N'Tp.HCM', '0901112206', '2025-03-01', N'Cá nhân'),
    ('KH007', N'Dương Bảo Trâm', N'Cần Thơ', '0901112207', '2025-04-10', N'Cá nhân'),
    ('KH008', N'Đinh Hữu Phước', N'Tp.HCM', '0901112208', '2025-05-01', N'Doanh nghiệp');

INSERT INTO NHANVIEN VALUES
    ('NV001', N'Đặng Thu Trang', '1996-04-12', '2022-01-10', N'Tư vấn'),
    ('NV002', N'Bùi Quang Huy', '1995-08-22', '2021-06-01', N'Bán hàng'),
    ('NV003', N'Ngô Lan Phương', '1998-11-05', '2023-03-15', N'Bán hàng'),
    ('NV004', N'Lý Hoàng Nam', '1992-02-19', '2020-05-01', N'Quản lý'),
    ('NV005', N'Trịnh Thảo Vy', '1999-07-30', '2024-01-15', N'Bán hàng'),
    ('NV006', N'Phan Nhật Minh', '1997-09-14', '2023-08-01', N'Tư vấn');

INSERT INTO KHUYENMAI VALUES
    ('KM001', N'Khuyến mãi Tết 2025', 0.1, '2025-01-15', '2025-02-15'),
    ('KM002', N'Siêu sale 11/11', 0.2, '2025-11-11', '2025-11-11'),
    ('KM003', N'Chào hè công nghệ', 0.15, '2025-05-01', '2025-06-30'),
    ('KM004', N'Tri ân cuối năm 2024', 0.05, '2024-12-01', '2024-12-31');

INSERT INTO HOADON VALUES
    ('HD001', 'KH001', 'NV001', 'KM002', '2025-11-11', 89300000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD002', 'KH002', 'NV002', 'KM002', '2025-11-11', 112300000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD003', 'KH007', 'NV002', 'KM002', '2025-11-11', 28500000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD004', 'KH004', 'NV003', 'KM002', '2025-11-11', 90900000, N'Chưa thanh toán', N'Chuyển khoản'),
    ('HD005', 'KH007', 'NV003', 'KM002', '2025-11-12', 32000000, N'Đã thanh toán', N'Tiền mặt'),
    ('HD006', 'KH003', 'NV002', 'KM003', '2025-05-15', 29000000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD007', 'KH005', 'NV003', 'KM004', '2024-12-20', 84000000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD008', 'KH004', 'NV002', 'KM001', '2025-02-05', 30000000, N'Đã thanh toán', N'Tiền mặt'),
    ('HD009', 'KH004', 'NV002', NULL, '2025-06-18', 2000000, N'Đã thanh toán', N'Trả góp'),
    ('HD010', 'KH005', 'NV004', 'KM003', '2025-05-25', 29000000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD011', 'KH006', 'NV002', 'KM001', '2025-01-25', 58000000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD012', 'KH004', 'NV006', NULL, '2025-08-10', 300000, N'Chưa thanh toán', N'Tiền mặt'),
    ('HD013', 'KH001', 'NV001', 'KM004', '2024-12-10', 32000000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD014', 'KH003', 'NV001', 'KM003', '2025-06-01', 18000000, N'Đã thanh toán', N'Chuyển khoản');

INSERT INTO CTHD VALUES
    ('HD001', 'SP001', 1, 28000000),
    ('HD001', 'SP003', 2, 58000000),
    ('HD001', 'SP006', 5, 2500000),
    ('HD001', 'SP007', 2, 800000),
    ('HD002', 'SP001', 2, 56000000),
    ('HD002', 'SP004', 3, 54000000),
    ('HD002', 'SP006', 3, 1500000),
    ('HD002', 'SP007', 2, 800000),
    ('HD003', 'SP001', 1, 28000000),
    ('HD003', 'SP006', 1, 500000),
    ('HD004', 'SP002', 1, 30000000),
    ('HD004', 'SP005', 1, 32000000),
    ('HD004', 'SP004', 1, 18000000),
    ('HD004', 'SP007', 20, 8000000),
    ('HD004', 'SP009', 3, 900000),
    ('HD004', 'SP008', 1, 2000000),
    ('HD005', 'SP005', 1, 32000000),
    ('HD006', 'SP006', 10, 5000000),
    ('HD006', 'SP007', 10, 4000000),
    ('HD006', 'SP008', 10, 20000000),
    ('HD007', 'SP001', 1, 28000000),
    ('HD007', 'SP003', 1, 29000000),
    ('HD007', 'SP004', 1, 18000000),
    ('HD007', 'SP006', 18, 9000000),
    ('HD008', 'SP002', 1, 30000000),
    ('HD009', 'SP008', 1, 2000000),
    ('HD010', 'SP003', 1, 29000000),
    ('HD011', 'SP001', 1, 28000000),
    ('HD011', 'SP002', 1, 30000000),
    ('HD012', 'SP009', 1, 300000),
    ('HD013', 'SP005', 1, 32000000),
    ('HD014', 'SP004', 1, 18000000);`,
      zeroInjectSql: `INSERT INTO SANPHAM VALUES ('SP901', N'Ốp lưng chống sốc', N'Phụ kiện', N'Apple', 350000, NULL);
INSERT INTO KHACHHANG VALUES ('KH901', N'Lâm Ngọc Bích', N'Tp.HCM', NULL, '2025-10-01', N'Cá nhân');
INSERT INTO NHANVIEN VALUES ('NV901', N'Tạ Minh Khang', NULL, '2025-01-01', N'Bán hàng');`,
      leafTables: ['CTHD'],
      derivedColumns: ['TriGia', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT05_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL / Tạo bảng',
        title: 'Cài đặt lược đồ CSDL Quản lý cửa hàng thiết bị công nghệ (QLCH)',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLCH" gồm 6 quan hệ: SANPHAM, KHACHHANG, NHANVIEN, KHUYENMAI, HOADON và CTHD theo đúng mô tả thuộc tính, kiểu dữ liệu, khóa chính và khóa ngoại ở tab Lược đồ CSDL (không cài đặt ràng buộc CHECK hoặc Trigger ở câu này).',
        starterSql: '',
        solutionSql: `CREATE TABLE SANPHAM (
    MaSP char(5) PRIMARY KEY,
    TenSP nvarchar(50),
    LoaiSP nvarchar(30),
    HangSX nvarchar(30),
    DonGia money,
    BaoHanhThang int
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    DiaChi nvarchar(100),
    SoDT varchar(15),
    NgayDK smalldatetime,
    LoaiKH nvarchar(20)
);

CREATE TABLE NHANVIEN (
    MaNV char(5) PRIMARY KEY,
    HoTenNV nvarchar(50),
    NgaySinh smalldatetime,
    NgayVL smalldatetime,
    ChucVu nvarchar(30)
);

CREATE TABLE KHUYENMAI (
    MaKM char(5) PRIMARY KEY,
    TenKM nvarchar(50),
    TyLeGiam float,
    NgayBD smalldatetime,
    NgayKT smalldatetime
);

CREATE TABLE HOADON (
    MaHD char(5) PRIMARY KEY,
    MaKH char(5) REFERENCES KHACHHANG(MaKH),
    MaNV char(5) REFERENCES NHANVIEN(MaNV),
    MaKM char(5) REFERENCES KHUYENMAI(MaKM),
    NgayLap smalldatetime,
    TriGia money,
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CTHD (
    MaHD char(5) REFERENCES HOADON(MaHD),
    MaSP char(5) REFERENCES SANPHAM(MaSP),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaSP)
);`,
        hint: 'Tạo 4 bảng danh mục độc lập (SANPHAM, KHACHHANG, NHANVIEN, KHUYENMAI) trước, tiếp theo tạo HOADON (có 3 khóa ngoại MaKH, MaNV, MaKM), cuối cùng tạo CTHD với khóa chính tổ hợp (MaHD, MaSP).',
        trapWarning:
          'Bảng CTHD có khóa chính tổ hợp PRIMARY KEY (MaHD, MaSP) và đồng thời cả hai cột đều là khóa ngoại tham chiếu HOADON và SANPHAM. Không đặt PRIMARY KEY đơn lẻ trên từng cột.',
      },
      {
        id: 'LT05_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK / Ngày tháng',
        targetTables: ['KHUYENMAI'],
        strictNull: false,
        title: 'Ràng buộc ngày bắt đầu khuyến mãi không lớn hơn ngày kết thúc',
        prompt:
          'Ngày bắt đầu khuyến mãi (NgayBD) không được lớn hơn ngày kết thúc khuyến mãi (NgayKT).',
        starterSql: '',
        solutionSql: `ALTER TABLE KHUYENMAI
ADD CONSTRAINT CK_KHUYENMAI_Ngay CHECK (NgayBD <= NgayKT);`,
        hint: 'Sử dụng ALTER TABLE KHUYENMAI ADD CONSTRAINT ... CHECK (NgayBD <= NgayKT).',
        trapWarning:
          '"Không được lớn hơn" tương đương với nhỏ hơn hoặc bằng (<=). Nếu dùng dấu < sẽ chặn nhầm chương trình khuyến mãi diễn ra trong cùng 1 ngày như Siêu sale 11/11!',
        checkTests: [
          {
            name: 'Chấp nhận NgayBD < NgayKT (2025-11-01 <= 2025-11-15)',
            sql: "INSERT INTO KHUYENMAI VALUES ('KM901', N'Test hợp lệ', 0.1, '2025-11-01', '2025-11-15');",
          },
          {
            name: 'Chấp nhận mốc biên NgayBD = NgayKT (cùng ngày 2025-12-12)',
            sql: "INSERT INTO KHUYENMAI VALUES ('KM902', N'Flash sale 12/12', 0.2, '2025-12-12', '2025-12-12');",
          },
          {
            name: 'Chặn lệch biên 1 ngày: NgayBD > NgayKT (2025-11-12 > 2025-11-11)',
            sql: "INSERT INTO KHUYENMAI VALUES ('KM903', N'Test sai 1 ngày', 0.1, '2025-11-12', '2025-11-11');",
          },
          {
            name: 'Chặn NgayBD > NgayKT nhiều tháng (2025-12-01 > 2025-10-01)',
            sql: "INSERT INTO KHUYENMAI VALUES ('KM904', N'Test ngược tháng', 0.15, '2025-12-01', '2025-10-01');",
          },
          {
            name: 'UPDATE hợp lệ về biên NgayBD = NgayKT trên KM001',
            sql: "UPDATE KHUYENMAI SET NgayBD = '2025-02-01', NgayKT = '2025-02-01' WHERE MaKM = 'KM001';",
          },
          {
            name: 'UPDATE vi phạm NgayBD > NgayKT trên KM001',
            sql: "UPDATE KHUYENMAI SET NgayBD = '2025-03-01', NgayKT = '2025-02-15' WHERE MaKM = 'KM001';",
          },
        ],
      },
      {
        id: 'LT05_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK / Miền chuỗi',
        targetTables: ['SANPHAM'],
        strictNull: false,
        title: 'Ràng buộc miền giá trị Loại sản phẩm (LoaiSP)',
        prompt:
          "Loại sản phẩm (LoaiSP) chỉ nhận một trong các giá trị ‘Laptop’, ‘Điện thoại’, ‘Máy tính bảng’ hoặc ‘Phụ kiện’.",
        starterSql: '',
        solutionSql: `ALTER TABLE SANPHAM
ADD CONSTRAINT CK_SANPHAM_LoaiSP
CHECK (LoaiSP IN (N'Laptop', N'Điện thoại', N'Máy tính bảng', N'Phụ kiện'));`,
        hint: "Dùng toán tử IN (N'Laptop', N'Điện thoại', N'Máy tính bảng', N'Phụ kiện') trên bảng SANPHAM.",
        trapWarning:
          'Ghi chính xác dấu tiếng Việt và chữ hoa/thường cho cả 4 giá trị, luôn có tiền tố N trước chuỗi Unicode trong SQL Server.',
        checkTests: [
          {
            name: "Chấp nhận LoaiSP = 'Laptop'",
            sql: "INSERT INTO SANPHAM VALUES ('SP901', N'Test Laptop', N'Laptop', N'Asus', 15000000, 12);",
          },
          {
            name: "Chấp nhận LoaiSP = 'Điện thoại'",
            sql: "INSERT INTO SANPHAM VALUES ('SP902', N'Test Phone', N'Điện thoại', N'Apple', 20000000, 12);",
          },
          {
            name: "Chấp nhận LoaiSP = 'Máy tính bảng'",
            sql: "INSERT INTO SANPHAM VALUES ('SP903', N'Test Tablet', N'Máy tính bảng', N'Samsung', 12000000, 12);",
          },
          {
            name: "Chấp nhận LoaiSP = 'Phụ kiện'",
            sql: "INSERT INTO SANPHAM VALUES ('SP904', N'Test PK', N'Phụ kiện', N'Dell', 300000, 6);",
          },
          {
            name: "Chặn giá trị lạ 'Đồng hồ thông minh'",
            sql: "INSERT INTO SANPHAM VALUES ('SP905', N'Apple Watch', N'Đồng hồ thông minh', N'Apple', 9000000, 12);",
          },
          {
            name: "Chặn chuỗi thiếu dấu 'Dien thoai'",
            sql: "INSERT INTO SANPHAM VALUES ('SP906', N'Test typo', N'Dien thoai', N'Samsung', 10000000, 12);",
          },
          {
            name: "UPDATE vi phạm sang 'Màn hình' trên SP001",
            sql: "UPDATE SANPHAM SET LoaiSP = N'Màn hình' WHERE MaSP = 'SP001';",
          },
        ],
      },
      {
        id: 'LT05_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER / INSERT',
        title: 'Trigger: ThanhTien = SoLuong * DonGia khi thêm mới CTHD',
        prompt:
          'Thành tiền của mỗi sản phẩm (ThanhTien) trong chi tiết hóa đơn được tính bằng số lượng mua (SoLuong) nhân với đơn giá (DonGia) của sản phẩm đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới một chi tiết hóa đơn.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CTHD_Insert
ON CTHD
FOR INSERT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM inserted i
        JOIN SANPHAM sp ON i.MaSP = sp.MaSP
        WHERE i.ThanhTien <> i.SoLuong * sp.DonGia
    )
    BEGIN
        RAISERROR(N'Thành tiền phải bằng Số lượng nhân Đơn giá sản phẩm!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        alternateOracleSqls: [
          `CREATE TRIGGER TRG_CTHD_Insert_Auto
ON CTHD
FOR INSERT
AS
BEGIN
    UPDATE CTHD
    SET ThanhTien = SoLuong * (
        SELECT sp.DonGia
        FROM SANPHAM sp
        WHERE sp.MaSP = CTHD.MaSP
    )
    WHERE EXISTS (
        SELECT 1
        FROM inserted i
        WHERE i.MaHD = CTHD.MaHD
          AND i.MaSP = CTHD.MaSP
    );
END;`,
        ],
        hint: 'Hệ thống chấm chấp nhận cả 2 trường phái chuẩn UIT: (1) Kiểm tra IF EXISTS (... WHERE i.ThanhTien <> i.SoLuong * sp.DonGia) rồi RAISERROR + ROLLBACK TRANSACTION; hoặc (2) Tự động UPDATE lại ThanhTien = SoLuong * DonGia cho các dòng trong inserted.',
        trapWarning:
          'Phải xử lý tập hợp (JOIN với inserted) thay vì dùng biến đơn (@MaSP, @SoLuong), nếu không khi chèn nhiều dòng cùng lúc (multi-row INSERT) trigger sẽ bỏ sót dòng vi phạm!',
        triggerTests: [
          {
            name: 'Thêm 1 dòng hợp lệ (SP006 giá 500,000 x SL 3 = 1,500,000)',
            category: 'Đơn dòng hợp lệ',
            actions: ["INSERT INTO CTHD VALUES ('HD004', 'SP006', 3, 1500000);"],
          },
          {
            name: 'Biên hợp lệ với SoLuong = 1 (SP007 giá 400,000 x 1 = 400,000)',
            category: 'Biên hợp lệ',
            actions: ["INSERT INTO CTHD VALUES ('HD004', 'SP007', 1, 400000);"],
          },
          {
            name: 'Lệch biên 1 đơn vị: SP006 (500,000 x 2 = 1,000,000) nhưng nhập 999,999',
            category: 'Lệch biên (Off-by-one)',
            actions: ["INSERT INTO CTHD VALUES ('HD005', 'SP006', 2, 999999);"],
          },
          {
            name: 'Sai thành tiền bằng 0 khi mua 2 tai nghe SP008 (đúng là 4,000,000)',
            category: 'Vi phạm đơn dòng',
            actions: ["INSERT INTO CTHD VALUES ('HD005', 'SP008', 2, 0);"],
          },
          {
            name: 'Multi-row batch 2 dòng ĐỀU hợp lệ trên 2 hóa đơn khác nhau (HD004 & HD005)',
            category: 'Đa dòng hợp lệ (Batch)',
            actions: [
              "INSERT INTO CTHD VALUES ('HD004', 'SP006', 2, 1000000), ('HD005', 'SP007', 3, 1200000);",
            ],
          },
          {
            name: 'Multi-row batch 1 dòng sai trước (HD004) + 1 dòng đúng sau (HD005) — bẫy biến đơn @var',
            category: 'Đa dòng trộn vi phạm/hợp lệ',
            actions: [
              "INSERT INTO CTHD VALUES ('HD004', 'SP006', 2, 111111), ('HD005', 'SP007', 3, 1200000);",
            ],
          },
          {
            name: 'Multi-row batch 1 dòng đúng trước (HD004) + 1 dòng sai sau (HD005)',
            category: 'Đa dòng trộn hợp lệ/vi phạm',
            actions: [
              "INSERT INTO CTHD VALUES ('HD004', 'SP006', 2, 1000000), ('HD005', 'SP007', 3, 500000);",
            ],
          },
        ],
      },
      {
        id: 'LT05_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'JOIN cơ bản',
        title: "Khách hàng ở 'Tp.HCM' và hóa đơn năm 2025 do nhân viên 'Tư vấn' lập",
        prompt:
          "Liệt kê thông tin các khách hàng (mã, họ tên) có địa chỉ ở ‘Tp.HCM’ cùng với thông tin hóa đơn (mã hóa đơn, trị giá) lập trong năm 2025 bởi nhân viên có chức vụ ‘Tư vấn’.",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen, hd.MaHD, hd.TriGia
FROM KHACHHANG kh
JOIN HOADON hd ON kh.MaKH = hd.MaKH
JOIN NHANVIEN nv ON hd.MaNV = nv.MaNV
WHERE kh.DiaChi = N'Tp.HCM'
  AND YEAR(hd.NgayLap) = 2025
  AND nv.ChucVu = N'Tư vấn';`,
        hint: "Kết 3 bảng KHACHHANG - HOADON - NHANVIEN và lọc 3 điều kiện: kh.DiaChi = N'Tp.HCM', YEAR(hd.NgayLap) = 2025, nv.ChucVu = N'Tư vấn'.",
        trapWarning:
          'Đề bài không yêu cầu lọc TinhTrangTT; nếu tự ý thêm điều kiện Đã thanh toán sẽ làm thiếu các hóa đơn chưa thanh toán hợp lệ do nhân viên Tư vấn lập năm 2025!',
      },
      {
        id: 'LT05_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Phép Giao (INTERSECT)',
        title: "Khách hàng mua sản phẩm của CẢ HAI hãng 'Apple' và 'Samsung' trong năm 2025",
        prompt:
          "Liệt kê các khách hàng (mã, họ tên) đã mua sản phẩm thuộc cả hai hãng sản xuất ‘Apple’ và ‘Samsung’ trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN HOADON hd ON kh.MaKH = hd.MaKH
JOIN CTHD ct ON hd.MaHD = ct.MaHD
JOIN SANPHAM sp ON ct.MaSP = sp.MaSP
WHERE sp.HangSX = N'Apple'
  AND YEAR(hd.NgayLap) = 2025
INTERSECT
SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN HOADON hd ON kh.MaKH = hd.MaKH
JOIN CTHD ct ON hd.MaHD = ct.MaHD
JOIN SANPHAM sp ON ct.MaSP = sp.MaSP
WHERE sp.HangSX = N'Samsung'
  AND YEAR(hd.NgayLap) = 2025;`,
        hint: "Dùng INTERSECT giữa tập khách hàng mua hàng 'Apple' năm 2025 và tập khách hàng mua hàng 'Samsung' năm 2025 (hoặc GROUP BY ... HAVING COUNT(DISTINCT sp.HangSX) = 2 với WHERE HangSX IN ('Apple', 'Samsung')).",
        trapWarning:
          "Không viết WHERE sp.HangSX = N'Apple' AND sp.HangSX = N'Samsung' (luôn ra rỗng!). Cũng cần giữ điều kiện YEAR(hd.NgayLap) = 2025 ở cả hai nhánh để tránh nhận nhầm khách mua Apple năm 2024 và Samsung năm 2025.",
      },
      {
        id: 'LT05_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Phép Chia (NOT EXISTS)',
        title: "Sản phẩm loại 'Phụ kiện' có trong TẤT CẢ hóa đơn ngày 11/11/2025 đã thanh toán",
        prompt:
          "Tìm thông tin các sản phẩm (mã, tên sản phẩm) thuộc loại ‘Phụ kiện’ có trong chi tiết của tất cả các hóa đơn lập vào ngày 11/11/2025 và đã được thanh toán.",
        starterSql: '',
        solutionSql: `SELECT sp.MaSP, sp.TenSP
FROM SANPHAM sp
WHERE sp.LoaiSP = N'Phụ kiện'
  AND NOT EXISTS (
      SELECT 1
      FROM HOADON hd
      WHERE hd.NgayLap = '11/11/2025'
        AND hd.TinhTrangTT = N'Đã thanh toán'
        AND NOT EXISTS (
            SELECT 1
            FROM CTHD ct
            WHERE ct.MaHD = hd.MaHD
              AND ct.MaSP = sp.MaSP
        )
  );`,
        hint: "Áp dụng phép chia quan hệ hai tầng NOT EXISTS: tập bị chia là SANPHAM có LoaiSP = N'Phụ kiện', tập chia là HOADON có NgayLap = '11/11/2025' AND TinhTrangTT = N'Đã thanh toán', quan hệ kiểm tra là CTHD.",
        trapWarning:
          'Nhớ lọc TinhTrangTT = N\'Đã thanh toán\' bên trong tập chia HOADON; nếu quên, các hóa đơn chưa thanh toán ngày 11/11/2025 sẽ làm loại nhầm sản phẩm đạt chuẩn!',
      },
      {
        id: 'LT05_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'LEFT JOIN / Thống kê',
        title: "Thống kê số hóa đơn 'Chuyển khoản' đã thanh toán năm 2025 của từng nhân viên 'Bán hàng'",
        prompt:
          "Với mỗi nhân viên có chức vụ ‘Bán hàng’, hãy cho biết số lượng hóa đơn đã được thanh toán bằng phương thức ‘Chuyển khoản’ trong năm 2025. Thông tin hiển thị: Mã nhân viên, họ tên nhân viên, số lượng.",
        starterSql: '',
        solutionSql: `SELECT nv.MaNV, nv.HoTenNV, COUNT(hd.MaHD) AS SoLuongHoaDon
FROM NHANVIEN nv
LEFT JOIN HOADON hd
    ON nv.MaNV = hd.MaNV
   AND hd.TinhTrangTT = N'Đã thanh toán'
   AND hd.PhuongThucTT = N'Chuyển khoản'
   AND YEAR(hd.NgayLap) = 2025
WHERE nv.ChucVu = N'Bán hàng'
GROUP BY nv.MaNV, nv.HoTenNV;`,
        hint: "Đặt điều kiện lọc bảng cha (nv.ChucVu = N'Bán hàng') ở WHERE, còn toàn bộ điều kiện lọc bảng con HOADON (Đã thanh toán, Chuyển khoản, năm 2025) phải đặt trong mệnh đề ON của LEFT JOIN và đếm bằng COUNT(hd.MaHD).",
        trapWarning:
          'Nếu đặt YEAR(hd.NgayLap) = 2025 hoặc TinhTrangTT ở WHERE, nhân viên Bán hàng chưa có hóa đơn phù hợp (số lượng = 0) sẽ bị mất khỏi kết quả! Cũng không dùng COUNT(*) vì COUNT(*) trả về 1 thay vì 0.',
      },
      {
        id: 'LT05_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Cực trị (TOP WITH TIES)',
        title: 'Hóa đơn đã thanh toán năm 2025 mua ≥ 3 loại SP có tổng số lượng nhiều nhất',
        prompt:
          'Trong các hóa đơn đã thanh toán lập trong năm 2025 có mua từ 3 loại sản phẩm trở lên, tìm hóa đơn (mã hóa đơn, mã khách hàng) có tổng số lượng sản phẩm đã mua nhiều nhất.',
        starterSql: '',
        solutionSql: `SELECT TOP 1 WITH TIES hd.MaHD, hd.MaKH
FROM HOADON hd
JOIN CTHD ct ON hd.MaHD = ct.MaHD
JOIN SANPHAM sp ON ct.MaSP = sp.MaSP
WHERE hd.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(hd.NgayLap) = 2025
GROUP BY hd.MaHD, hd.MaKH
HAVING COUNT(DISTINCT sp.LoaiSP) >= 3
ORDER BY SUM(ct.SoLuong) DESC;`,
        hint: 'JOIN HOADON - CTHD - SANPHAM, lọc Đã thanh toán và năm 2025, GROUP BY hd.MaHD, hd.MaKH, dùng HAVING COUNT(DISTINCT sp.LoaiSP) >= 3 rồi lấy TOP 1 WITH TIES ... ORDER BY SUM(ct.SoLuong) DESC.',
        trapWarning:
          'Bẫy kép rất hay gặp: (1) Đề yêu cầu "3 loại sản phẩm trở lên" -> phải đếm COUNT(DISTINCT sp.LoaiSP) >= 3 chứ KHÔNG phải COUNT(ct.MaSP) >= 3; (2) Bắt buộc dùng WITH TIES (hoặc >= ALL) để không bỏ sót khi nhiều hóa đơn đồng hạng tổng số lượng lớn nhất!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT06: QLNN - QUẢN LÝ TRUNG TÂM NGOẠI NGỮ
  // =========================================================================
  {
    id: 'LT06',
    code: 'ĐỀ LT06',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý trung tâm ngoại ngữ',
    dbName: 'QLNN',
    highlights: [
      'CHECK điều kiện IELTS ≥ 5tr',
      'Trigger DELETE TienTaiLieu',
      'Phép trừ EXCEPT chuyên môn',
      'Thống kê 4 bảng LEFT JOIN',
    ],
    pdfPath: 'Bo_De_Luyen_Tap_UIT/De_Luyen_Tap_CSDL_TH_UIT_DeLT06_QLNN.pdf',
    schema: {
      id: 'QLNN',
      name: 'Quản lý trung tâm ngoại ngữ (QLNN)',
      shortName: 'QL Ngoại ngữ',
      description:
        'Lưu trữ thông tin học viên, giảng viên, khóa học ngoại ngữ, tài liệu học tập, phiếu đăng ký khóa học và chi tiết mua tài liệu.',
      tables: [
        {
          name: 'HOCVIEN',
          description: 'Lưu trữ thông tin Học viên',
          columns: [
            { name: 'MaHV', type: 'char(5)', pk: true, desc: 'Mã học viên' },
            { name: 'HoTenHV', type: 'nvarchar(50)', desc: 'Họ tên học viên' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'GioiTinh', type: 'nvarchar(10)', desc: 'Giới tính (Nam, Nữ)' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên lạc' },
            {
              name: 'TrinhDo',
              type: 'nvarchar(20)',
              desc: 'Trình độ đầu vào (Cơ bản, Trung cấp, Nâng cao)',
            },
          ],
        },
        {
          name: 'GIANGVIEN',
          description: 'Lưu trữ thông tin Giảng viên',
          columns: [
            { name: 'MaGV', type: 'char(5)', pk: true, desc: 'Mã giảng viên' },
            { name: 'HoTenGV', type: 'nvarchar(50)', desc: 'Họ tên giảng viên' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'NgayBDLV', type: 'smalldatetime', desc: 'Ngày bắt đầu làm việc' },
            {
              name: 'ChuyenMon',
              type: 'nvarchar(30)',
              desc: 'Chuyên môn giảng dạy (IELTS, TOEIC, Giao tiếp)',
            },
          ],
        },
        {
          name: 'KHOAHOC',
          description: 'Lưu trữ thông tin Khóa học ngoại ngữ',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khóa học' },
            { name: 'TenKH', type: 'nvarchar(50)', desc: 'Tên khóa học' },
            {
              name: 'LoaiKH',
              type: 'nvarchar(30)',
              desc: 'Loại khóa học (IELTS, TOEIC, Giao tiếp)',
            },
            {
              name: 'MaGV',
              type: 'char(5)',
              fk: 'GIANGVIEN(MaGV)',
              desc: 'Mã giảng viên phụ trách khóa học',
            },
            { name: 'SoBuoi', type: 'int', desc: 'Tổng số buổi học' },
            { name: 'HocPhi', type: 'money', desc: 'Học phí khóa học (VNĐ)' },
          ],
        },
        {
          name: 'TAILIEU',
          description: 'Lưu trữ thông tin Tài liệu học tập',
          columns: [
            { name: 'MaTL', type: 'char(5)', pk: true, desc: 'Mã tài liệu' },
            { name: 'TenTL', type: 'nvarchar(50)', desc: 'Tên tài liệu học tập' },
            {
              name: 'LoaiTL',
              type: 'nvarchar(30)',
              desc: 'Loại tài liệu (Giáo trình, Sách bài tập, Bộ đề)',
            },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá tài liệu (VNĐ)' },
          ],
        },
        {
          name: 'PHIEUDANGKY',
          description: 'Lưu trữ thông tin Phiếu đăng ký khóa học',
          columns: [
            { name: 'MaPDK', type: 'char(5)', pk: true, desc: 'Mã phiếu đăng ký' },
            { name: 'MaHV', type: 'char(5)', fk: 'HOCVIEN(MaHV)', desc: 'Mã học viên đăng ký' },
            {
              name: 'MaKH',
              type: 'char(5)',
              fk: 'KHOAHOC(MaKH)',
              desc: 'Mã khóa học được đăng ký',
            },
            { name: 'NgayDK', type: 'smalldatetime', desc: 'Ngày lập phiếu đăng ký' },
            { name: 'TienHocPhi', type: 'money', desc: 'Số tiền học phí (VNĐ)' },
            { name: 'TienTaiLieu', type: 'money', desc: 'Số tiền mua tài liệu (VNĐ)' },
            {
              name: 'TongTien',
              type: 'money',
              desc: 'Tổng tiền thanh toán = Tiền học phí + Tiền tài liệu',
            },
            {
              name: 'TinhTrangTT',
              type: 'nvarchar(20)',
              desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)',
            },
          ],
        },
        {
          name: 'CHITIETTL',
          description: 'Lưu trữ thông tin chi tiết tài liệu mua trong phiếu đăng ký',
          columns: [
            {
              name: 'MaPDK',
              type: 'char(5)',
              pk: true,
              fk: 'PHIEUDANGKY(MaPDK)',
              desc: 'Mã phiếu đăng ký',
            },
            {
              name: 'MaTL',
              type: 'char(5)',
              pk: true,
              fk: 'TAILIEU(MaTL)',
              desc: 'Mã tài liệu đã mua',
            },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng tài liệu mua' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền của tài liệu' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE HOCVIEN (
    MaHV char(5) PRIMARY KEY,
    HoTenHV nvarchar(50),
    NgaySinh smalldatetime,
    GioiTinh nvarchar(10),
    SoDT varchar(15),
    TrinhDo nvarchar(20)
);

CREATE TABLE GIANGVIEN (
    MaGV char(5) PRIMARY KEY,
    HoTenGV nvarchar(50),
    NgaySinh smalldatetime,
    NgayBDLV smalldatetime,
    ChuyenMon nvarchar(30)
);

CREATE TABLE KHOAHOC (
    MaKH char(5) PRIMARY KEY,
    TenKH nvarchar(50),
    LoaiKH nvarchar(30),
    MaGV char(5) REFERENCES GIANGVIEN(MaGV),
    SoBuoi int,
    HocPhi money
);

CREATE TABLE TAILIEU (
    MaTL char(5) PRIMARY KEY,
    TenTL nvarchar(50),
    LoaiTL nvarchar(30),
    DonGia money
);

CREATE TABLE PHIEUDANGKY (
    MaPDK char(5) PRIMARY KEY,
    MaHV char(5) REFERENCES HOCVIEN(MaHV),
    MaKH char(5) REFERENCES KHOAHOC(MaKH),
    NgayDK smalldatetime,
    TienHocPhi money,
    TienTaiLieu money,
    TongTien money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETTL (
    MaPDK char(5) REFERENCES PHIEUDANGKY(MaPDK),
    MaTL char(5) REFERENCES TAILIEU(MaTL),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaPDK, MaTL)
);`,
      sampleSeedSql: `INSERT INTO GIANGVIEN VALUES
    ('GV001', N'Nguyễn Văn Hùng', '1985-03-10', '2018-09-01', N'IELTS'),
    ('GV002', N'Trần Thị Mai', '1988-07-20', '2019-06-15', N'TOEIC'),
    ('GV003', N'Lê Minh Tuấn', '1990-11-05', '2020-02-01', N'Giao tiếp'),
    ('GV004', N'Phạm Hồng Nhung', '1987-01-25', '2021-08-10', N'Giao tiếp'),
    ('GV005', N'Võ Quốc Khánh', '1991-05-12', '2023-01-10', N'TOEIC');

INSERT INTO HOCVIEN VALUES
    ('HV001', N'Nguyễn Thảo Nhi', '2003-04-12', N'Nữ', '0912000101', N'Trung cấp'),
    ('HV002', N'Trần Gia Huy', '2002-09-18', N'Nam', '0912000102', N'Nâng cao'),
    ('HV003', N'Lê Ngọc Trâm', '2004-02-25', N'Nữ', '0912000103', N'Nâng cao'),
    ('HV004', N'Phạm Minh Khôi', '2001-12-03', N'Nam', '0912000104', N'Trung cấp'),
    ('HV005', N'Hoàng Mỹ Duyên', '2003-06-14', N'Nữ', '0912000105', N'Cơ bản'),
    ('HV006', N'Đỗ Anh Khoa', '2002-10-30', N'Nam', '0912000106', N'Cơ bản');

INSERT INTO KHOAHOC VALUES
    ('KH001', N'IELTS Intensive 6.5+', N'IELTS', 'GV001', 36, 7500000),
    ('KH002', N'IELTS Foundation 5.0', N'IELTS', 'GV001', 30, 5000000),
    ('KH003', N'TOEIC 650+ Thực chiến', N'TOEIC', 'GV002', 24, 3200000),
    ('KH004', N'Giao tiếp Phản xạ cơ bản', N'Giao tiếp', 'GV003', 24, 3000000),
    ('KH005', N'Giao tiếp Doanh nghiệp', N'Giao tiếp', 'GV003', 32, 4200000),
    ('KH006', N'Giao tiếp Cấp tốc', N'Giao tiếp', 'GV004', 18, 2500000);

INSERT INTO TAILIEU VALUES
    ('TL001', N'Giáo trình Cambridge IELTS', N'Giáo trình', 350000),
    ('TL002', N'Sách bài tập Giao tiếp chuẩn', N'Sách bài tập', 250000),
    ('TL003', N'Bộ đề TOEIC 2025', N'Bộ đề', 200000),
    ('TL004', N'Từ điển Phản xạ Anh-Việt', N'Giáo trình', 300000);

INSERT INTO PHIEUDANGKY VALUES
    ('PDK01', 'HV001', 'KH004', '2025-02-10', 3000000, 550000, 3550000, N'Đã thanh toán'),
    ('PDK02', 'HV001', 'KH005', '2025-05-12', 4200000, 450000, 4650000, N'Đã thanh toán'),
    ('PDK03', 'HV001', 'KH003', '2025-08-20', 3200000, 200000, 3400000, N'Đã thanh toán'),
    ('PDK04', 'HV002', 'KH001', '2025-03-05', 7500000, 350000, 7850000, N'Đã thanh toán'),
    ('PDK05', 'HV002', 'KH003', '2025-06-15', 3200000, 200000, 3400000, N'Đã thanh toán'),
    ('PDK06', 'HV003', 'KH003', '2025-04-01', 3200000, 400000, 3600000, N'Đã thanh toán'),
    ('PDK07', 'HV004', 'KH004', '2025-07-10', 3000000, 250000, 3250000, N'Đã thanh toán'),
    ('PDK08', 'HV005', 'KH003', '2024-11-10', 3200000, 200000, 3400000, N'Đã thanh toán'),
    ('PDK09', 'HV006', 'KH006', '2025-09-01', 2500000, 0, 2500000, N'Chưa thanh toán');

INSERT INTO CHITIETTL VALUES
    ('PDK01', 'TL002', 1, 250000),
    ('PDK01', 'TL004', 1, 300000),
    ('PDK02', 'TL002', 1, 250000),
    ('PDK02', 'TL003', 1, 200000),
    ('PDK03', 'TL003', 1, 200000),
    ('PDK04', 'TL001', 1, 350000),
    ('PDK05', 'TL003', 1, 200000),
    ('PDK06', 'TL003', 2, 400000),
    ('PDK07', 'TL002', 1, 250000),
    ('PDK08', 'TL003', 1, 200000);`,
      hiddenSeedSql: `INSERT INTO GIANGVIEN VALUES
    ('GV001', N'Nguyễn Văn Hùng', '1985-03-10', '2018-09-01', N'IELTS'),
    ('GV002', N'Trần Thị Mai', '1988-07-20', '2019-06-15', N'TOEIC'),
    ('GV003', N'Lê Minh Tuấn', '1990-11-05', '2020-02-01', N'Giao tiếp'),
    ('GV004', N'Phạm Hồng Nhung', '1987-01-25', '2021-08-10', N'Giao tiếp'),
    ('GV005', N'Võ Quốc Khánh', '1991-05-12', '2023-01-10', N'IELTS'),
    ('GV006', N'Đặng Hải Yến', '1992-08-19', '2024-02-01', N'TOEIC');

INSERT INTO HOCVIEN VALUES
    ('HV001', N'Nguyễn Thảo Nhi', '2003-04-12', N'Nữ', '0912000101', N'Trung cấp'),
    ('HV002', N'Trần Bảo Châu', '2002-09-18', N'Nữ', '0912000102', N'Trung cấp'),
    ('HV003', N'Lê Minh Khôi', '2004-02-25', N'Nam', '0912000103', N'Trung cấp'),
    ('HV004', N'Phạm Ngọc Trâm', '2001-12-03', N'Nữ', '0912000104', N'Nâng cao'),
    ('HV005', N'Hoàng Gia Huy', '2003-06-14', N'Nam', '0912000105', N'Nâng cao'),
    ('HV006', N'Đỗ Mỹ Duyên', '2002-10-30', N'Nữ', '0912000106', N'Nâng cao'),
    ('HV007', N'Bùi Anh Khoa', '2001-05-20', N'Nam', '0912000107', N'Cơ bản'),
    ('HV008', N'Ngô Thanh Thảo', '2004-07-08', N'Nữ', '0912000108', N'Cơ bản');

INSERT INTO KHOAHOC VALUES
    ('KH001', N'IELTS Intensive 6.5+', N'IELTS', 'GV001', 36, 7500000),
    ('KH002', N'TOEIC 650+ Thực chiến', N'TOEIC', 'GV002', 24, 3200000),
    ('KH003', N'TOEIC 800+ Chuyên sâu', N'TOEIC', 'GV002', 30, 3800000),
    ('KH004', N'Giao tiếp Phản xạ cơ bản', N'Giao tiếp', 'GV003', 24, 3000000),
    ('KH005', N'Giao tiếp Công sở', N'Giao tiếp', 'GV003', 30, 4000000),
    ('KH006', N'Giao tiếp Doanh nghiệp', N'Giao tiếp', 'GV004', 36, 4500000),
    ('KH007', N'Giao tiếp Học thuật', N'Giao tiếp', 'GV001', 20, 3000000),
    ('KH008', N'Giao tiếp Cấp tốc', N'Giao tiếp', 'GV004', 23, 2500000),
    ('KH009', N'IELTS Foundation 5.0', N'IELTS', 'GV005', 30, 5000000);

INSERT INTO TAILIEU VALUES
    ('TL001', N'Giáo trình Cambridge IELTS', N'Giáo trình', 250000),
    ('TL002', N'Sách bài tập Giao tiếp chuẩn', N'Sách bài tập', 200000),
    ('TL003', N'Bộ đề TOEIC 2025', N'Bộ đề', 300000),
    ('TL004', N'Từ điển Phản xạ Anh-Việt', N'Giáo trình', 500000);

INSERT INTO PHIEUDANGKY VALUES
    ('PDK01', 'HV001', 'KH004', '2025-01-15', 3000000, 450000, 3450000, N'Đã thanh toán'),
    ('PDK02', 'HV001', 'KH005', '2025-03-10', 4000000, 300000, 4300000, N'Đã thanh toán'),
    ('PDK03', 'HV001', 'KH006', '2025-05-20', 4500000, 300000, 4800000, N'Đã thanh toán'),
    ('PDK04', 'HV001', 'KH002', '2025-07-05', 3200000, 200000, 3400000, N'Đã thanh toán'),
    ('PDK05', 'HV002', 'KH004', '2025-02-01', 3000000, 500000, 3500000, N'Đã thanh toán'),
    ('PDK06', 'HV002', 'KH005', '2025-04-12', 4000000, 500000, 4500000, N'Đã thanh toán'),
    ('PDK07', 'HV002', 'KH006', '2025-06-18', 4500000, 300000, 4800000, N'Đã thanh toán'),
    ('PDK08', 'HV002', 'KH003', '2025-08-22', 3800000, 200000, 4000000, N'Đã thanh toán'),
    ('PDK09', 'HV003', 'KH005', '2025-02-14', 4000000, 300000, 4300000, N'Đã thanh toán'),
    ('PDK10', 'HV003', 'KH006', '2025-04-20', 4500000, 300000, 4800000, N'Đã thanh toán'),
    ('PDK11', 'HV003', 'KH008', '2025-06-25', 2500000, 200000, 2700000, N'Đã thanh toán'),
    ('PDK12', 'HV003', 'KH002', '2025-09-01', 3200000, 200000, 3400000, N'Đã thanh toán'),
    ('PDK13', 'HV004', 'KH004', '2025-01-20', 3000000, 300000, 3300000, N'Đã thanh toán'),
    ('PDK14', 'HV004', 'KH005', '2025-03-22', 4000000, 250000, 4250000, N'Đã thanh toán'),
    ('PDK15', 'HV004', 'KH006', '2025-05-25', 4500000, 250000, 4750000, N'Đã thanh toán'),
    ('PDK16', 'HV004', 'KH001', '2025-08-10', 7500000, 500000, 8000000, N'Chưa thanh toán'),
    ('PDK17', 'HV005', 'KH007', '2025-03-15', 3000000, 1000000, 4000000, N'Đã thanh toán'),
    ('PDK18', 'HV005', 'KH002', '2025-06-10', 3200000, 1000000, 4200000, N'Đã thanh toán'),
    ('PDK19', 'HV006', 'KH002', '2024-11-15', 3200000, 300000, 3500000, N'Đã thanh toán'),
    ('PDK20', 'HV006', 'KH009', '2025-04-05', 5000000, 250000, 5250000, N'Chưa thanh toán'),
    ('PDK21', 'HV007', 'KH009', '2025-05-05', 5000000, 250000, 5250000, N'Đã thanh toán');

INSERT INTO CHITIETTL VALUES
    ('PDK01', 'TL001', 1, 250000),
    ('PDK01', 'TL002', 1, 200000),
    ('PDK02', 'TL003', 1, 300000),
    ('PDK03', 'TL003', 1, 300000),
    ('PDK04', 'TL002', 1, 200000),
    ('PDK05', 'TL004', 1, 500000),
    ('PDK06', 'TL004', 1, 500000),
    ('PDK07', 'TL003', 1, 300000),
    ('PDK08', 'TL002', 1, 200000),
    ('PDK09', 'TL003', 1, 300000),
    ('PDK10', 'TL003', 1, 300000),
    ('PDK11', 'TL002', 1, 200000),
    ('PDK12', 'TL002', 1, 200000),
    ('PDK13', 'TL003', 1, 300000),
    ('PDK14', 'TL001', 1, 250000),
    ('PDK15', 'TL001', 1, 250000),
    ('PDK16', 'TL004', 1, 500000),
    ('PDK17', 'TL004', 2, 1000000),
    ('PDK18', 'TL004', 2, 1000000),
    ('PDK19', 'TL003', 1, 300000),
    ('PDK20', 'TL001', 1, 250000),
    ('PDK21', 'TL001', 1, 250000);`,
      zeroInjectSql: `INSERT INTO GIANGVIEN VALUES ('GV901', N'Cao Minh Triết', NULL, '2025-01-01', N'TOEIC');
INSERT INTO HOCVIEN VALUES ('HV901', N'Lý Phương Uyên', NULL, N'Nữ', NULL, N'Trung cấp');
INSERT INTO KHOAHOC VALUES ('KH901', N'TOEIC Cơ bản 450', N'TOEIC', 'GV901', 20, 2800000);`,
      leafTables: ['CHITIETTL', 'PHIEUDANGKY'],
      derivedColumns: ['TienTaiLieu', 'TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT06_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL / Tạo bảng',
        title: 'Cài đặt lược đồ CSDL Quản lý trung tâm ngoại ngữ (QLNN)',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLNN" gồm 6 quan hệ: HOCVIEN, GIANGVIEN, KHOAHOC, TAILIEU, PHIEUDANGKY và CHITIETTL theo đúng mô tả thuộc tính, kiểu dữ liệu, khóa chính và khóa ngoại ở tab Lược đồ CSDL (không cài đặt ràng buộc CHECK hoặc Trigger ở câu này).',
        starterSql: '',
        solutionSql: `CREATE TABLE HOCVIEN (
    MaHV char(5) PRIMARY KEY,
    HoTenHV nvarchar(50),
    NgaySinh smalldatetime,
    GioiTinh nvarchar(10),
    SoDT varchar(15),
    TrinhDo nvarchar(20)
);

CREATE TABLE GIANGVIEN (
    MaGV char(5) PRIMARY KEY,
    HoTenGV nvarchar(50),
    NgaySinh smalldatetime,
    NgayBDLV smalldatetime,
    ChuyenMon nvarchar(30)
);

CREATE TABLE KHOAHOC (
    MaKH char(5) PRIMARY KEY,
    TenKH nvarchar(50),
    LoaiKH nvarchar(30),
    MaGV char(5) REFERENCES GIANGVIEN(MaGV),
    SoBuoi int,
    HocPhi money
);

CREATE TABLE TAILIEU (
    MaTL char(5) PRIMARY KEY,
    TenTL nvarchar(50),
    LoaiTL nvarchar(30),
    DonGia money
);

CREATE TABLE PHIEUDANGKY (
    MaPDK char(5) PRIMARY KEY,
    MaHV char(5) REFERENCES HOCVIEN(MaHV),
    MaKH char(5) REFERENCES KHOAHOC(MaKH),
    NgayDK smalldatetime,
    TienHocPhi money,
    TienTaiLieu money,
    TongTien money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETTL (
    MaPDK char(5) REFERENCES PHIEUDANGKY(MaPDK),
    MaTL char(5) REFERENCES TAILIEU(MaTL),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaPDK, MaTL)
);`,
        hint: 'Thứ tự tạo bảng an toàn: HOCVIEN, GIANGVIEN, TAILIEU -> KHOAHOC -> PHIEUDANGKY -> CHITIETTL.',
        trapWarning:
          'CHITIETTL có khóa chính kết hợp (MaPDK, MaTL) và KHOAHOC có khóa ngoại MaGV tham chiếu GIANGVIEN(MaGV).',
      },
      {
        id: 'LT06_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK / Kéo theo',
        targetTables: ['KHOAHOC'],
        strictNull: false,
        title: "Ràng buộc học phí khóa 'IELTS' phải từ 5,000,000 VNĐ trở lên",
        prompt:
          "Các khóa học thuộc loại ‘IELTS’ phải có học phí (HocPhi) từ 5,000,000 VNĐ trở lên.",
        starterSql: '',
        solutionSql: `ALTER TABLE KHOAHOC
ADD CONSTRAINT CK_KHOAHOC_IELTS_HocPhi
CHECK (LoaiKH <> N'IELTS' OR HocPhi >= 5000000);`,
        hint: "Mệnh đề kéo theo (P => Q) được viết trong SQL là (NOT P OR Q): CHECK (LoaiKH <> N'IELTS' OR HocPhi >= 5000000).",
        trapWarning:
          "Sai lầm kinh điển: viết CHECK (LoaiKH = N'IELTS' AND HocPhi >= 5000000) sẽ cấm luôn tất cả các khóa TOEIC và Giao tiếp!",
        checkTests: [
          {
            name: "Chấp nhận biên dưới: IELTS có HocPhi = 5,000,000",
            sql: "INSERT INTO KHOAHOC VALUES ('KH901', N'IELTS Biên', N'IELTS', 'GV001', 28, 5000000);",
          },
          {
            name: "Chấp nhận IELTS có HocPhi = 7,000,000 (> 5,000,000)",
            sql: "INSERT INTO KHOAHOC VALUES ('KH902', N'IELTS Cao cấp', N'IELTS', 'GV001', 40, 7000000);",
          },
          {
            name: "Chặn lệch biên: IELTS có HocPhi = 4,999,999 (< 5,000,000)",
            sql: "INSERT INTO KHOAHOC VALUES ('KH903', N'IELTS Rẻ', N'IELTS', 'GV001', 24, 4999999);",
          },
          {
            name: "Chấp nhận khóa TOEIC có HocPhi = 2,500,000 (< 5,000,000)",
            sql: "INSERT INTO KHOAHOC VALUES ('KH904', N'TOEIC Cơ bản', N'TOEIC', 'GV002', 20, 2500000);",
          },
          {
            name: "Chấp nhận khóa Giao tiếp có HocPhi = 3,000,000 (< 5,000,000)",
            sql: "INSERT INTO KHOAHOC VALUES ('KH905', N'Giao tiếp Cơ bản', N'Giao tiếp', 'GV003', 20, 3000000);",
          },
          {
            name: "UPDATE vi phạm: hạ HocPhi khóa IELTS KH001 xuống 4,500,000",
            sql: "UPDATE KHOAHOC SET HocPhi = 4500000 WHERE MaKH = 'KH001';",
          },
          {
            name: "UPDATE vi phạm: đổi KH003 (HocPhi 3.2tr) sang loại IELTS",
            sql: "UPDATE KHOAHOC SET LoaiKH = N'IELTS' WHERE MaKH = 'KH003';",
          },
        ],
      },
      {
        id: 'LT06_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK / Miền chuỗi',
        targetTables: ['HOCVIEN'],
        strictNull: false,
        title: 'Ràng buộc trình độ đầu vào của học viên (TrinhDo)',
        prompt:
          "Trình độ đầu vào của học viên (TrinhDo) chỉ nhận một trong các giá trị ‘Cơ bản’, ‘Trung cấp’ hoặc ‘Nâng cao’.",
        starterSql: '',
        solutionSql: `ALTER TABLE HOCVIEN
ADD CONSTRAINT CK_HOCVIEN_TrinhDo
CHECK (TrinhDo IN (N'Cơ bản', N'Trung cấp', N'Nâng cao'));`,
        hint: "Dùng ALTER TABLE HOCVIEN ADD CONSTRAINT ... CHECK (TrinhDo IN (N'Cơ bản', N'Trung cấp', N'Nâng cao')).",
        trapWarning:
          'Kiểm tra kỹ chính tả và dấu tiếng Việt của từng giá trị, không để dư khoảng trắng trong chuỗi.',
        checkTests: [
          {
            name: "Chấp nhận TrinhDo = 'Cơ bản'",
            sql: "INSERT INTO HOCVIEN VALUES ('HV901', N'Test A', '2003-01-01', N'Nam', '0911111111', N'Cơ bản');",
          },
          {
            name: "Chấp nhận TrinhDo = 'Trung cấp'",
            sql: "INSERT INTO HOCVIEN VALUES ('HV902', N'Test B', '2003-01-01', N'Nữ', '0911111112', N'Trung cấp');",
          },
          {
            name: "Chấp nhận TrinhDo = 'Nâng cao'",
            sql: "INSERT INTO HOCVIEN VALUES ('HV903', N'Test C', '2003-01-01', N'Nam', '0911111113', N'Nâng cao');",
          },
          {
            name: "Chặn giá trị lạ 'Sơ cấp'",
            sql: "INSERT INTO HOCVIEN VALUES ('HV904', N'Test D', '2003-01-01', N'Nữ', '0911111114', N'Sơ cấp');",
          },
          {
            name: "Chặn chuỗi không dấu 'Co ban'",
            sql: "INSERT INTO HOCVIEN VALUES ('HV905', N'Test E', '2003-01-01', N'Nam', '0911111115', N'Co ban');",
          },
          {
            name: "UPDATE vi phạm sang 'Xuất sắc' trên HV001",
            sql: "UPDATE HOCVIEN SET TrinhDo = N'Xuất sắc' WHERE MaHV = 'HV001';",
          },
        ],
      },
      {
        id: 'LT06_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER / DELETE',
        title: 'Trigger: Cập nhật TienTaiLieu = SUM(ThanhTien) khi xóa CHITIETTL',
        prompt:
          'Số tiền mua tài liệu (TienTaiLieu) trong phiếu đăng ký được tính bằng tổng thành tiền của các chi tiết tài liệu (ThanhTien) thuộc phiếu đăng ký đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác xóa một chi tiết tài liệu.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CapNhatTienTaiLieu_Delete
ON CHITIETTL
FOR DELETE
AS
BEGIN
    UPDATE PHIEUDANGKY
    SET TienTaiLieu = (
        SELECT ISNULL(SUM(ct.ThanhTien), 0)
        FROM CHITIETTL ct
        WHERE ct.MaPDK = PHIEUDANGKY.MaPDK
    )
    WHERE MaPDK IN (SELECT MaPDK FROM deleted);
END;`,
        alternateOracleSqls: [
          `CREATE TRIGGER TRG_CapNhatTienTaiLieu_TongTien_Delete
ON CHITIETTL
FOR DELETE
AS
BEGIN
    UPDATE PHIEUDANGKY
    SET TienTaiLieu = (
            SELECT ISNULL(SUM(ct.ThanhTien), 0)
            FROM CHITIETTL ct
            WHERE ct.MaPDK = PHIEUDANGKY.MaPDK
        ),
        TongTien = TienHocPhi + (
            SELECT ISNULL(SUM(ct.ThanhTien), 0)
            FROM CHITIETTL ct
            WHERE ct.MaPDK = PHIEUDANGKY.MaPDK
        )
    WHERE MaPDK IN (SELECT MaPDK FROM deleted);
END;`,
        ],
        hint: 'Trong sự kiện FOR DELETE trên CHITIETTL, các dòng vừa xóa nằm trong bảng ảo deleted. Cập nhật PHIEUDANGKY.TienTaiLieu bằng ISNULL(SUM(ct.ThanhTien), 0) cho tất cả MaPDK xuất hiện trong deleted.',
        trapWarning:
          'Bẫy cực kỳ phổ biến: quên ISNULL(SUM(...), 0) khiến khi xóa sạch toàn bộ chi tiết tài liệu của một phiếu đăng ký, TienTaiLieu bị thành NULL thay vì 0! Cũng không dùng biến đơn @MaPDK để tránh lỗi khi xóa nhiều dòng thuộc nhiều phiếu cùng lúc.',
        triggerTests: [
          {
            name: 'Xóa 1 trong 2 tài liệu (TL002 = 250,000) khỏi PDK01 -> TienTaiLieu còn 300,000',
            category: 'Xóa đơn dòng',
            actions: ["DELETE FROM CHITIETTL WHERE MaPDK = 'PDK01' AND MaTL = 'TL002';"],
          },
          {
            name: 'Xóa TẤT CẢ chi tiết tài liệu của PDK01 -> TienTaiLieu phải về 0 (không NULL)',
            category: 'Xóa sạch về 0 (ISNULL)',
            actions: ["DELETE FROM CHITIETTL WHERE MaPDK = 'PDK01';"],
          },
          {
            name: 'Biên 1 -> 0: Xóa dòng duy nhất của PDK03 -> TienTaiLieu = 0',
            category: 'Biên xóa dòng cuối',
            actions: ["DELETE FROM CHITIETTL WHERE MaPDK = 'PDK03' AND MaTL = 'TL003';"],
          },
          {
            name: 'Multi-row batch DELETE trên 2 phiếu khác nhau (PDK01 & PDK02) trong cùng 1 lệnh',
            category: 'Đa dòng nhiều phiếu cha',
            actions: [
              "DELETE FROM CHITIETTL WHERE (MaPDK = 'PDK01' AND MaTL = 'TL004') OR (MaPDK = 'PDK02' AND MaTL = 'TL003');",
            ],
          },
          {
            name: 'Multi-row batch: Xóa sạch PDK01 (về 0) đồng thời xóa bớt 1 dòng của PDK02',
            category: 'Đa dòng hỗn hợp (về 0 + còn dư)',
            actions: [
              "DELETE FROM CHITIETTL WHERE MaPDK = 'PDK01' OR (MaPDK = 'PDK02' AND MaTL = 'TL002');",
            ],
          },
          {
            name: 'Xóa 0 dòng (không khớp điều kiện) -> mọi phiếu đăng ký giữ nguyên',
            category: 'Biên tập rỗng',
            actions: ["DELETE FROM CHITIETTL WHERE MaPDK = 'PDK99';"],
          },
        ],
      },
      {
        id: 'LT06_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'JOIN cơ bản',
        title: "Học viên trình độ 'Nâng cao' và các khóa học đã đăng ký năm 2025",
        prompt:
          "Liệt kê thông tin các học viên (mã, họ tên) có trình độ ‘Nâng cao’ cùng với thông tin các khóa học (mã khóa học, tên khóa học) mà học viên đó đã đăng ký trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT hv.MaHV, hv.HoTenHV, kh.MaKH, kh.TenKH
FROM HOCVIEN hv
JOIN PHIEUDANGKY pdk ON hv.MaHV = pdk.MaHV
JOIN KHOAHOC kh ON pdk.MaKH = kh.MaKH
WHERE hv.TrinhDo = N'Nâng cao'
  AND YEAR(pdk.NgayDK) = 2025;`,
        hint: "Kết 3 bảng HOCVIEN - PHIEUDANGKY - KHOAHOC và lọc hv.TrinhDo = N'Nâng cao' cùng YEAR(pdk.NgayDK) = 2025.",
        trapWarning:
          'Đề không yêu cầu lọc tình trạng thanh toán; không tự thêm TinhTrangTT = N\'Đã thanh toán\' để tránh bỏ sót phiếu đăng ký năm 2025 chưa thanh toán.',
      },
      {
        id: 'LT06_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Phép Trừ (EXCEPT)',
        title: "Học viên đăng ký năm 2025 nhưng KHÔNG học khóa do giảng viên 'IELTS' phụ trách",
        prompt:
          "Liệt kê các học viên (mã, họ tên) đã đăng ký khóa học trong năm 2025 nhưng không đăng ký khóa học nào do giảng viên thuộc chuyên môn ‘IELTS’ phụ trách.",
        starterSql: '',
        solutionSql: `SELECT hv.MaHV, hv.HoTenHV
FROM HOCVIEN hv
JOIN PHIEUDANGKY pdk ON hv.MaHV = pdk.MaHV
WHERE YEAR(pdk.NgayDK) = 2025
EXCEPT
SELECT hv.MaHV, hv.HoTenHV
FROM HOCVIEN hv
JOIN PHIEUDANGKY pdk ON hv.MaHV = pdk.MaHV
JOIN KHOAHOC kh ON pdk.MaKH = kh.MaKH
JOIN GIANGVIEN gv ON kh.MaGV = gv.MaGV
WHERE gv.ChuyenMon = N'IELTS';`,
        hint: "Dùng phép trừ EXCEPT (hoặc NOT EXISTS / NOT IN): lấy tất cả học viên có phiếu đăng ký năm 2025 rồi trừ đi những học viên có đăng ký khóa học mà giảng viên phụ trách có gv.ChuyenMon = N'IELTS'.",
        trapWarning:
          "Hai bẫy lớn: (1) Không viết WHERE gv.ChuyenMon <> N'IELTS' vì học viên học song song 1 khóa TOEIC và 1 khóa của GV IELTS vẫn bị lọt vào kết quả; (2) Phải kiểm tra gv.ChuyenMon = N'IELTS' (bảng GIANGVIEN), KHÔNG phải kh.LoaiKH = N'IELTS' (vì giảng viên chuyên môn IELTS có thể dạy khóa Giao tiếp)!",
      },
      {
        id: 'LT06_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Phép Chia (NOT EXISTS)',
        title: "Học viên 'Trung cấp' đã đăng ký TẤT CẢ khóa 'Giao tiếp' từ 24 buổi trở lên",
        prompt:
          "Tìm thông tin các học viên (mã, họ tên) có trình độ ‘Trung cấp’ đã đăng ký tất cả các khóa học thuộc loại ‘Giao tiếp’ có số buổi từ 24 buổi trở lên.",
        starterSql: '',
        solutionSql: `SELECT hv.MaHV, hv.HoTenHV
FROM HOCVIEN hv
WHERE hv.TrinhDo = N'Trung cấp'
  AND NOT EXISTS (
      SELECT 1
      FROM KHOAHOC kh
      WHERE kh.LoaiKH = N'Giao tiếp'
        AND kh.SoBuoi >= 24
        AND NOT EXISTS (
            SELECT 1
            FROM PHIEUDANGKY pdk
            WHERE pdk.MaHV = hv.MaHV
              AND pdk.MaKH = kh.MaKH
        )
  );`,
        hint: "Dùng phép chia 2 tầng NOT EXISTS: tập bị chia là HOCVIEN có TrinhDo = N'Trung cấp', tập chia là KHOAHOC có LoaiKH = N'Giao tiếp' AND SoBuoi >= 24, đối chiếu qua PHIEUDANGKY.",
        trapWarning:
          '"Từ 24 buổi trở lên" là SoBuoi >= 24 (bao gồm đúng mốc 24 buổi). Nếu viết > 24 sẽ bỏ sót khóa 24 buổi và nhận nhầm học viên thiếu khóa!',
      },
      {
        id: 'LT06_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'LEFT JOIN nhiều bảng',
        title: "Thống kê số lượt đăng ký đã thanh toán năm 2025 của học viên 'Nữ' theo từng giảng viên",
        prompt:
          "Với mỗi giảng viên, hãy cho biết số lượt phiếu đăng ký đã thanh toán trong năm 2025 của các học viên nữ (GioiTinh = ‘Nữ’) tham gia khóa học do giảng viên đó phụ trách. Thông tin hiển thị: Mã giảng viên, họ tên giảng viên, số lượt.",
        starterSql: '',
        solutionSql: `SELECT gv.MaGV, gv.HoTenGV, COUNT(t.MaPDK) AS SoLuotDangKy
FROM GIANGVIEN gv
LEFT JOIN (
    SELECT kh.MaGV, pdk.MaPDK
    FROM KHOAHOC kh
    JOIN PHIEUDANGKY pdk ON kh.MaKH = pdk.MaKH
    JOIN HOCVIEN hv ON pdk.MaHV = hv.MaHV
    WHERE pdk.TinhTrangTT = N'Đã thanh toán'
      AND YEAR(pdk.NgayDK) = 2025
      AND hv.GioiTinh = N'Nữ'
) t ON gv.MaGV = t.MaGV
GROUP BY gv.MaGV, gv.HoTenGV;`,
        hint: "Cách sạch và tránh bẫy nhất khi thống kê qua 4 bảng: gom KHOAHOC JOIN PHIEUDANGKY JOIN HOCVIEN (đã lọc Đã thanh toán, năm 2025, GioiTinh = N'Nữ') thành một bảng tạm (subquery) rồi LEFT JOIN từ GIANGVIEN sang và đếm COUNT(t.MaPDK).",
        trapWarning:
          "Bẫy kinh điển khi viết chuỗi LEFT JOIN: nếu viết LEFT JOIN HOCVIEN hv ON pdk.MaHV = hv.MaHV AND hv.GioiTinh = N'Nữ' nhưng lại đếm COUNT(pdk.MaPDK) thì vẫn đếm luôn học viên Nam! Nếu dùng chuỗi LEFT JOIN bắt buộc phải đếm COUNT(hv.MaHV) hoặc bọc subquery như đáp án.",
      },
      {
        id: 'LT06_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Lồng 2 tầng + WITH TIES',
        title: 'Trong các học viên đăng ký nhiều nhất, tìm người có TienTaiLieu đã thanh toán 2025 > 1,000,000',
        prompt:
          'Trong các học viên có số lần đăng ký khóa học nhiều nhất, tìm học viên (mã, họ tên) có tổng số tiền mua tài liệu (TienTaiLieu) đã thanh toán trong năm 2025 nhiều hơn 1,000,000 VNĐ.',
        starterSql: '',
        solutionSql: `SELECT hv.MaHV, hv.HoTenHV
FROM HOCVIEN hv
JOIN PHIEUDANGKY pdk ON hv.MaHV = pdk.MaHV
WHERE pdk.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(pdk.NgayDK) = 2025
  AND hv.MaHV IN (
      SELECT TOP 1 WITH TIES MaHV
      FROM PHIEUDANGKY
      GROUP BY MaHV
      ORDER BY COUNT(MaPDK) DESC
  )
GROUP BY hv.MaHV, hv.HoTenHV
HAVING SUM(pdk.TienTaiLieu) > 1000000;`,
        hint: 'Tầng trong (subquery): tìm TẤT CẢ MaHV có COUNT(MaPDK) nhiều nhất bằng SELECT TOP 1 WITH TIES MaHV ... ORDER BY COUNT(MaPDK) DESC. Tầng ngoài: tính SUM(pdk.TienTaiLieu) trên các phiếu Đã thanh toán năm 2025 và lọc > 1000000.',
        trapWarning:
          'Không lọc > 1,000,000 trước rồi mới tìm MAX số lần đăng ký (sai ngữ nghĩa đề!). Bắt buộc có WITH TIES ở subquery vì trong Hidden Test có tới 4 học viên đồng hạng 4 lần đăng ký — dùng TOP 1 thường sẽ bốc nhầm học viên không vượt 1,000,000!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT07: QLNH - QUẢN LÝ NHÀ HÀNG ẨM THỰC
  // =========================================================================
  {
    id: 'LT07',
    code: 'ĐỀ LT07',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý nhà hàng ẩm thực',
    dbName: 'QLNH',
    highlights: [
      'CHECK sức chứa 2–20 người',
      'Trigger INSERT TongTien',
      'INTERSECT tháng 10 & 11 (B001)',
      'Lồng 2 tầng MIN Hải sản',
    ],
    pdfPath: 'Bo_De_Luyen_Tap_UIT/De_Luyen_Tap_CSDL_TH_UIT_DeLT07_QLNH.pdf',
    schema: {
      id: 'QLNH',
      name: 'Quản lý nhà hàng ẩm thực (QLNH)',
      shortName: 'QL Nhà hàng',
      description:
        'Lưu trữ thông tin bàn ăn, khách hàng thành viên, nhân viên nhà hàng, thực đơn món ăn, hóa đơn thanh toán và chi tiết món ăn trong hóa đơn.',
      tables: [
        {
          name: 'BANAN',
          description: 'Lưu trữ thông tin Bàn ăn trong nhà hàng',
          columns: [
            { name: 'MaBan', type: 'char(5)', pk: true, desc: 'Mã bàn ăn' },
            { name: 'TenBan', type: 'nvarchar(50)', desc: 'Tên bàn ăn' },
            {
              name: 'KhuVuc',
              type: 'nvarchar(20)',
              desc: 'Khu vực đặt bàn (Trong nhà, Sân vườn, Phòng VIP)',
            },
            { name: 'SucChua', type: 'int', desc: 'Sức chứa tối đa của bàn (người)' },
            {
              name: 'TinhTrangBan',
              type: 'nvarchar(20)',
              desc: 'Tình trạng bàn (Trống, Đang phục vụ, Đã đặt trước)',
            },
          ],
        },
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên lạc' },
            { name: 'Email', type: 'varchar(50)', desc: 'Địa chỉ thư điện tử' },
            {
              name: 'HangTV',
              type: 'nvarchar(20)',
              desc: 'Hạng thành viên (Bạc, Vàng, Kim cương)',
            },
          ],
        },
        {
          name: 'NHANVIEN',
          description: 'Lưu trữ thông tin Nhân viên nhà hàng',
          columns: [
            { name: 'MaNV', type: 'char(5)', pk: true, desc: 'Mã nhân viên' },
            { name: 'HoTenNV', type: 'nvarchar(50)', desc: 'Họ tên nhân viên' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'NgayVL', type: 'smalldatetime', desc: 'Ngày vào làm' },
            {
              name: 'BoPhan',
              type: 'nvarchar(30)',
              desc: 'Bộ phận công tác (Phục vụ, Thu ngân, Bếp)',
            },
          ],
        },
        {
          name: 'MONAN',
          description: 'Lưu trữ thông tin Thực đơn món ăn',
          columns: [
            { name: 'MaMon', type: 'char(5)', pk: true, desc: 'Mã món ăn' },
            { name: 'TenMon', type: 'nvarchar(50)', desc: 'Tên món ăn' },
            {
              name: 'LoaiMon',
              type: 'nvarchar(30)',
              desc: 'Loại món (Khai vị, Hải sản, Món chính, Tráng miệng)',
            },
            { name: 'DVT', type: 'nvarchar(20)', desc: 'Đơn vị tính (Đĩa, Phần, Nồi, Ly)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá món ăn (VNĐ)' },
          ],
        },
        {
          name: 'HOADON',
          description: 'Lưu trữ thông tin Hóa đơn thanh toán của khách',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, desc: 'Mã hóa đơn' },
            { name: 'MaBan', type: 'char(5)', fk: 'BANAN(MaBan)', desc: 'Mã bàn ăn sử dụng' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng' },
            { name: 'MaNV', type: 'char(5)', fk: 'NHANVIEN(MaNV)', desc: 'Mã nhân viên lập hóa đơn' },
            { name: 'NgayLap', type: 'smalldatetime', desc: 'Ngày lập hóa đơn' },
            {
              name: 'TongTien',
              type: 'money',
              desc: 'Tổng tiền hóa đơn = Tổng thành tiền các món ăn',
            },
            {
              name: 'TinhTrangTT',
              type: 'nvarchar(20)',
              desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)',
            },
            {
              name: 'PhuongThucTT',
              type: 'nvarchar(20)',
              desc: 'Phương thức thanh toán (Tiền mặt, Chuyển khoản)',
            },
          ],
        },
        {
          name: 'CHITIETHD',
          description: 'Lưu trữ thông tin chi tiết món ăn trong hóa đơn',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, fk: 'HOADON(MaHD)', desc: 'Mã hóa đơn' },
            {
              name: 'MaMon',
              type: 'char(5)',
              pk: true,
              fk: 'MONAN(MaMon)',
              desc: 'Mã món ăn được gọi',
            },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng món ăn đã gọi' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền món ăn' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE BANAN (
    MaBan char(5) PRIMARY KEY,
    TenBan nvarchar(50),
    KhuVuc nvarchar(20),
    SucChua int,
    TinhTrangBan nvarchar(20)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    Email varchar(50),
    HangTV nvarchar(20)
);

CREATE TABLE NHANVIEN (
    MaNV char(5) PRIMARY KEY,
    HoTenNV nvarchar(50),
    NgaySinh smalldatetime,
    NgayVL smalldatetime,
    BoPhan nvarchar(30)
);

CREATE TABLE MONAN (
    MaMon char(5) PRIMARY KEY,
    TenMon nvarchar(50),
    LoaiMon nvarchar(30),
    DVT nvarchar(20),
    DonGia money
);

CREATE TABLE HOADON (
    MaHD char(5) PRIMARY KEY,
    MaBan char(5) REFERENCES BANAN(MaBan),
    MaKH char(5) REFERENCES KHACHHANG(MaKH),
    MaNV char(5) REFERENCES NHANVIEN(MaNV),
    NgayLap smalldatetime,
    TongTien money,
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETHD (
    MaHD char(5) REFERENCES HOADON(MaHD),
    MaMon char(5) REFERENCES MONAN(MaMon),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaMon)
);`,
      sampleSeedSql: `INSERT INTO BANAN VALUES
    ('B001', N'Bàn Hoa Mai', N'Trong nhà', 4, N'Trống'),
    ('B002', N'Bàn Sân Vườn 1', N'Sân vườn', 6, N'Đang phục vụ'),
    ('B003', N'Bàn Sân Vườn 2', N'Sân vườn', 8, N'Trống'),
    ('B004', N'Phòng VIP Kim Cương', N'Phòng VIP', 12, N'Đã đặt trước'),
    ('B005', N'Phòng VIP Hoàng Gia', N'Phòng VIP', 20, N'Trống'),
    ('B006', N'Bàn Đôi Ban Công', N'Sân vườn', 2, N'Trống');

INSERT INTO KHACHHANG VALUES
    ('KH001', N'Nguyễn Anh Tuấn', '0903111001', 'tuan@gmail.com', N'Kim cương'),
    ('KH002', N'Trần Bảo Ngọc', '0903111002', 'ngoc@gmail.com', N'Vàng'),
    ('KH003', N'Lê Minh Hoàng', '0903111003', 'hoang@gmail.com', N'Bạc'),
    ('KH004', N'Phạm Thanh Tâm', '0903111004', 'tam@gmail.com', N'Vàng'),
    ('KH005', N'Võ Thị Thảo', '0903111005', 'thao@gmail.com', N'Bạc');

INSERT INTO NHANVIEN VALUES
    ('NV001', N'Đỗ Quang Minh', '1997-03-15', '2022-05-01', N'Thu ngân'),
    ('NV002', N'Bùi Thị Lan', '1999-08-20', '2023-02-01', N'Phục vụ'),
    ('NV003', N'Ngô Đức Anh', '1993-11-10', '2020-01-15', N'Bếp'),
    ('NV004', N'Lý Thu Hà', '1998-06-05', '2023-09-01', N'Thu ngân');

INSERT INTO MONAN VALUES
    ('M0001', N'Gỏi ngó sen tôm thịt', N'Khai vị', N'Đĩa', 120000),
    ('M0002', N'Tôm hùm nướng phô mai', N'Hải sản', N'Phần', 850000),
    ('M0003', N'Cua rang me', N'Hải sản', N'Đĩa', 450000),
    ('M0004', N'Lẩu thái hải sản', N'Hải sản', N'Nồi', 380000),
    ('M0005', N'Bò lúc lắc khoai tây', N'Món chính', N'Đĩa', 250000),
    ('M0006', N'Chè hạt sen long nhãn', N'Tráng miệng', N'Ly', 45000),
    ('M0007', N'Bánh flan caramel', N'Tráng miệng', N'Phần', 60000),
    ('M0008', N'Tiramisu Ý đặc biệt', N'Tráng miệng', N'Phần', 85000);

INSERT INTO HOADON VALUES
    ('HD001', 'B001', 'KH001', 'NV001', '2025-10-12', 955000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD002', 'B001', 'KH001', 'NV001', '2025-11-18', 1100000, N'Đã thanh toán', N'Tiền mặt'),
    ('HD003', 'B002', 'KH001', 'NV004', '2025-09-05', 370000, N'Đã thanh toán', N'Tiền mặt'),
    ('HD004', 'B004', 'KH002', 'NV001', '2025-10-20', 2255000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD005', 'B002', 'KH002', 'NV004', '2025-11-02', 900000, N'Đã thanh toán', N'Tiền mặt'),
    ('HD006', 'B005', 'KH002', 'NV001', '2025-12-01', 250000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD007', 'B001', 'KH003', 'NV001', '2025-10-25', 570000, N'Đã thanh toán', N'Tiền mặt'),
    ('HD008', 'B001', 'KH003', 'NV004', '2025-11-22', 120000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD009', 'B003', 'KH004', 'NV001', '2025-08-15', 380000, N'Chưa thanh toán', N'Tiền mặt'),
    ('HD010', 'B003', 'KH005', 'NV004', '2025-12-10', 0, N'Chưa thanh toán', N'Tiền mặt');

INSERT INTO CHITIETHD VALUES
    ('HD001', 'M0002', 1, 850000),
    ('HD001', 'M0006', 1, 45000),
    ('HD001', 'M0007', 1, 60000),
    ('HD002', 'M0002', 1, 850000),
    ('HD002', 'M0005', 1, 250000),
    ('HD003', 'M0001', 1, 120000),
    ('HD003', 'M0005', 1, 250000),
    ('HD004', 'M0002', 2, 1700000),
    ('HD004', 'M0003', 1, 450000),
    ('HD004', 'M0006', 1, 45000),
    ('HD004', 'M0007', 1, 60000),
    ('HD005', 'M0003', 2, 900000),
    ('HD006', 'M0005', 1, 250000),
    ('HD007', 'M0001', 1, 120000),
    ('HD007', 'M0003', 1, 450000),
    ('HD008', 'M0001', 1, 120000),
    ('HD009', 'M0004', 1, 380000);`,
      hiddenSeedSql: `INSERT INTO BANAN VALUES
    ('B001', N'Bàn Hoa Mai', N'Trong nhà', 4, N'Trống'),
    ('B002', N'Bàn Sân Vườn 1', N'Sân vườn', 6, N'Đang phục vụ'),
    ('B003', N'Bàn Sân Vườn 2', N'Sân vườn', 8, N'Trống'),
    ('B004', N'Phòng VIP Kim Cương', N'Phòng VIP', 12, N'Đã đặt trước'),
    ('B005', N'Phòng VIP Hoàng Gia', N'Phòng VIP', 20, N'Trống'),
    ('B006', N'Bàn Đôi Ban Công', N'Sân vườn', 2, N'Trống');

INSERT INTO KHACHHANG VALUES
    ('KH001', N'Nguyễn Anh Tuấn', '0903111001', 'tuan@gmail.com', N'Kim cương'),
    ('KH002', N'Trần Bảo Ngọc', '0903111002', 'ngoc@gmail.com', N'Vàng'),
    ('KH003', N'Lê Minh Hoàng', '0903111003', 'hoang@gmail.com', N'Kim cương'),
    ('KH004', N'Phạm Thanh Tâm', '0903111004', 'tam@gmail.com', N'Vàng'),
    ('KH005', N'Võ Thị Thảo', '0903111005', 'thao@gmail.com', N'Bạc'),
    ('KH006', N'Hoàng Đức Huy', '0903111006', 'huy@gmail.com', N'Bạc');

INSERT INTO NHANVIEN VALUES
    ('NV001', N'Đỗ Quang Minh', '1997-03-15', '2022-05-01', N'Thu ngân'),
    ('NV002', N'Bùi Thị Lan', '1999-08-20', '2023-02-01', N'Phục vụ'),
    ('NV003', N'Ngô Đức Anh', '1993-11-10', '2020-01-15', N'Bếp'),
    ('NV004', N'Lý Thu Hà', '1998-06-05', '2023-09-01', N'Thu ngân');

INSERT INTO MONAN VALUES
    ('M0001', N'Gỏi ngó sen tôm thịt', N'Khai vị', N'Đĩa', 120000),
    ('M0002', N'Tôm hùm nướng phô mai', N'Hải sản', N'Phần', 850000),
    ('M0003', N'Cua rang me', N'Hải sản', N'Đĩa', 450000),
    ('M0004', N'Lẩu thái hải sản', N'Hải sản', N'Nồi', 380000),
    ('M0005', N'Bò lúc lắc khoai tây', N'Món chính', N'Đĩa', 250000),
    ('M0006', N'Chè hạt sen long nhãn', N'Tráng miệng', N'Ly', 45000),
    ('M0007', N'Bánh flan caramel', N'Tráng miệng', N'Phần', 60000),
    ('M0008', N'Rau câu dừa tươi', N'Tráng miệng', N'Phần', 35000),
    ('M0009', N'Tiramisu Ý đặc biệt', N'Tráng miệng', N'Phần', 65000);

INSERT INTO HOADON VALUES
    ('HD001', 'B001', 'KH001', 'NV001', '2025-10-05', 1490000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD002', 'B001', 'KH001', 'NV001', '2025-11-10', 1100000, N'Đã thanh toán', N'Tiền mặt'),
    ('HD003', 'B002', 'KH001', 'NV004', '2025-07-15', 250000, N'Đã thanh toán', N'Tiền mặt'),
    ('HD004', 'B004', 'KH002', 'NV001', '2025-10-18', 2000000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD005', 'B002', 'KH002', 'NV004', '2025-11-08', 520000, N'Đã thanh toán', N'Tiền mặt'),
    ('HD006', 'B003', 'KH002', 'NV001', '2025-08-20', 250000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD007', 'B001', 'KH002', 'NV004', '2025-10-28', 120000, N'Đã thanh toán', N'Tiền mặt'),
    ('HD008', 'B004', 'KH003', 'NV001', '2025-09-12', 2250000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD009', 'B005', 'KH003', 'NV004', '2025-10-22', 2390000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD010', 'B002', 'KH003', 'NV001', '2025-11-15', 380000, N'Đã thanh toán', N'Tiền mặt'),
    ('HD011', 'B001', 'KH004', 'NV001', '2025-10-14', 570000, N'Đã thanh toán', N'Tiền mặt'),
    ('HD012', 'B001', 'KH004', 'NV004', '2025-11-20', 450000, N'Chưa thanh toán', N'Tiền mặt'),
    ('HD013', 'B003', 'KH004', 'NV001', '2024-11-05', 250000, N'Đã thanh toán', N'Tiền mặt'),
    ('HD014', 'B004', 'KH005', 'NV004', '2025-06-01', 3400000, N'Chưa thanh toán', N'Chuyển khoản'),
    ('HD015', 'B005', 'KH005', 'NV001', '2024-10-10', 2550000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD016', 'B001', 'KH005', 'NV004', '2024-10-15', 390000, N'Đã thanh toán', N'Chuyển khoản'),
    ('HD017', 'B003', 'KH006', 'NV001', '2025-11-25', 120000, N'Chưa thanh toán', N'Tiền mặt');

INSERT INTO CHITIETHD VALUES
    ('HD001', 'M0001', 1, 120000),
    ('HD001', 'M0002', 1, 850000),
    ('HD001', 'M0004', 1, 380000),
    ('HD001', 'M0006', 1, 45000),
    ('HD001', 'M0007', 1, 60000),
    ('HD001', 'M0008', 1, 35000),
    ('HD002', 'M0002', 1, 850000),
    ('HD002', 'M0005', 1, 250000),
    ('HD003', 'M0005', 1, 250000),
    ('HD004', 'M0002', 2, 1700000),
    ('HD004', 'M0001', 1, 120000),
    ('HD004', 'M0006', 1, 45000),
    ('HD004', 'M0008', 2, 70000),
    ('HD004', 'M0009', 1, 65000),
    ('HD005', 'M0004', 1, 380000),
    ('HD005', 'M0006', 1, 45000),
    ('HD005', 'M0007', 1, 60000),
    ('HD005', 'M0008', 1, 35000),
    ('HD006', 'M0005', 1, 250000),
    ('HD007', 'M0001', 1, 120000),
    ('HD008', 'M0003', 5, 2250000),
    ('HD009', 'M0003', 5, 2250000),
    ('HD009', 'M0006', 1, 45000),
    ('HD009', 'M0007', 1, 60000),
    ('HD009', 'M0008', 1, 35000),
    ('HD010', 'M0004', 1, 380000),
    ('HD011', 'M0001', 1, 120000),
    ('HD011', 'M0003', 1, 450000),
    ('HD012', 'M0003', 1, 450000),
    ('HD013', 'M0005', 1, 250000),
    ('HD014', 'M0002', 4, 3400000),
    ('HD015', 'M0002', 3, 2550000),
    ('HD016', 'M0005', 1, 250000),
    ('HD016', 'M0006', 1, 45000),
    ('HD016', 'M0007', 1, 60000),
    ('HD016', 'M0008', 1, 35000),
    ('HD017', 'M0001', 1, 120000);`,
      zeroInjectSql: `INSERT INTO BANAN VALUES ('B901', N'Bàn Sân Vườn Mới', N'Sân vườn', 4, N'Trống');
INSERT INTO KHACHHANG VALUES ('KH901', N'Tôn Thất Tùng', '0903999001', NULL, N'Bạc');
INSERT INTO NHANVIEN VALUES ('NV901', N'Đào Thu Trang', NULL, '2025-01-10', N'Phục vụ');`,
      leafTables: ['CHITIETHD', 'HOADON'],
      derivedColumns: ['TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT07_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL / Tạo bảng',
        title: 'Cài đặt lược đồ CSDL Quản lý nhà hàng ẩm thực (QLNH)',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLNH" gồm 6 quan hệ: BANAN, KHACHHANG, NHANVIEN, MONAN, HOADON và CHITIETHD theo đúng mô tả thuộc tính, kiểu dữ liệu, khóa chính và khóa ngoại ở tab Lược đồ CSDL (không cài đặt ràng buộc CHECK hoặc Trigger ở câu này).',
        starterSql: '',
        solutionSql: `CREATE TABLE BANAN (
    MaBan char(5) PRIMARY KEY,
    TenBan nvarchar(50),
    KhuVuc nvarchar(20),
    SucChua int,
    TinhTrangBan nvarchar(20)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    Email varchar(50),
    HangTV nvarchar(20)
);

CREATE TABLE NHANVIEN (
    MaNV char(5) PRIMARY KEY,
    HoTenNV nvarchar(50),
    NgaySinh smalldatetime,
    NgayVL smalldatetime,
    BoPhan nvarchar(30)
);

CREATE TABLE MONAN (
    MaMon char(5) PRIMARY KEY,
    TenMon nvarchar(50),
    LoaiMon nvarchar(30),
    DVT nvarchar(20),
    DonGia money
);

CREATE TABLE HOADON (
    MaHD char(5) PRIMARY KEY,
    MaBan char(5) REFERENCES BANAN(MaBan),
    MaKH char(5) REFERENCES KHACHHANG(MaKH),
    MaNV char(5) REFERENCES NHANVIEN(MaNV),
    NgayLap smalldatetime,
    TongTien money,
    TinhTrangTT nvarchar(20),
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETHD (
    MaHD char(5) REFERENCES HOADON(MaHD),
    MaMon char(5) REFERENCES MONAN(MaMon),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaMon)
);`,
        hint: 'Tạo 4 bảng danh mục độc lập (BANAN, KHACHHANG, NHANVIEN, MONAN) trước, sau đó tạo HOADON (3 khóa ngoại MaBan, MaKH, MaNV) và cuối cùng là CHITIETHD với PRIMARY KEY (MaHD, MaMon).',
        trapWarning:
          'Bảng CHITIETHD có khóa chính tổ hợp (MaHD, MaMon) và cả 2 cột đều là khóa ngoại trỏ về HOADON và MONAN.',
      },
      {
        id: 'LT07_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK / Khoảng số',
        targetTables: ['BANAN'],
        strictNull: false,
        title: 'Ràng buộc sức chứa bàn ăn từ 2 đến 20 người',
        prompt: 'Sức chứa của mỗi bàn ăn (SucChua) có giá trị từ 2 đến 20 người.',
        starterSql: '',
        solutionSql: `ALTER TABLE BANAN
ADD CONSTRAINT CK_BANAN_SucChua CHECK (SucChua BETWEEN 2 AND 20);`,
        hint: 'Dùng ALTER TABLE BANAN ADD CONSTRAINT ... CHECK (SucChua >= 2 AND SucChua <= 20) hoặc BETWEEN 2 AND 20.',
        trapWarning:
          '"Từ 2 đến 20" bao gồm cả hai giá trị biên 2 và 20. Dùng > 2 hoặc < 20 sẽ sai ngay tại mốc biên!',
        checkTests: [
          {
            name: 'Chấp nhận biên dưới SucChua = 2',
            sql: "INSERT INTO BANAN VALUES ('B901', N'Bàn Đôi', N'Trong nhà', 2, N'Trống');",
          },
          {
            name: 'Chấp nhận biên trên SucChua = 20',
            sql: "INSERT INTO BANAN VALUES ('B902', N'Bàn Tiệc Lớn', N'Phòng VIP', 20, N'Trống');",
          },
          {
            name: 'Chặn lệch biên dưới SucChua = 1',
            sql: "INSERT INTO BANAN VALUES ('B903', N'Bàn 1 người', N'Trong nhà', 1, N'Trống');",
          },
          {
            name: 'Chặn lệch biên trên SucChua = 21',
            sql: "INSERT INTO BANAN VALUES ('B904', N'Bàn 21 người', N'Phòng VIP', 21, N'Trống');",
          },
          {
            name: 'Chặn giá trị 0 (SucChua = 0)',
            sql: "INSERT INTO BANAN VALUES ('B905', N'Bàn 0', N'Sân vườn', 0, N'Trống');",
          },
          {
            name: 'UPDATE vi phạm SucChua = 25 trên B001',
            sql: "UPDATE BANAN SET SucChua = 25 WHERE MaBan = 'B001';",
          },
        ],
      },
      {
        id: 'LT07_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK / Miền chuỗi',
        targetTables: ['BANAN'],
        strictNull: false,
        title: 'Ràng buộc khu vực đặt bàn (KhuVuc)',
        prompt:
          "Khu vực đặt bàn (KhuVuc) chỉ nhận một trong các giá trị ‘Trong nhà’, ‘Sân vườn’ hoặc ‘Phòng VIP’.",
        starterSql: '',
        solutionSql: `ALTER TABLE BANAN
ADD CONSTRAINT CK_BANAN_KhuVuc
CHECK (KhuVuc IN (N'Trong nhà', N'Sân vườn', N'Phòng VIP'));`,
        hint: "Dùng CHECK (KhuVuc IN (N'Trong nhà', N'Sân vườn', N'Phòng VIP')) trên bảng BANAN.",
        trapWarning:
          'Chú ý viết hoa đúng chữ "VIP" trong N\'Phòng VIP\' và có đầy đủ dấu tiếng Việt.',
        checkTests: [
          {
            name: "Chấp nhận KhuVuc = 'Trong nhà'",
            sql: "INSERT INTO BANAN VALUES ('B901', N'Test TN', N'Trong nhà', 4, N'Trống');",
          },
          {
            name: "Chấp nhận KhuVuc = 'Sân vườn'",
            sql: "INSERT INTO BANAN VALUES ('B902', N'Test SV', N'Sân vườn', 6, N'Trống');",
          },
          {
            name: "Chấp nhận KhuVuc = 'Phòng VIP'",
            sql: "INSERT INTO BANAN VALUES ('B903', N'Test VIP', N'Phòng VIP', 10, N'Trống');",
          },
          {
            name: "Chặn giá trị lạ 'Sân thượng'",
            sql: "INSERT INTO BANAN VALUES ('B904', N'Test ST', N'Sân thượng', 6, N'Trống');",
          },
          {
            name: "Chặn chuỗi thiếu dấu 'Phong VIP'",
            sql: "INSERT INTO BANAN VALUES ('B905', N'Test typo', N'Phong VIP', 8, N'Trống');",
          },
          {
            name: "UPDATE vi phạm sang 'Ngoài trời' trên B001",
            sql: "UPDATE BANAN SET KhuVuc = N'Ngoài trời' WHERE MaBan = 'B001';",
          },
        ],
      },
      {
        id: 'LT07_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER / INSERT',
        title: 'Trigger: Cập nhật TongTien = SUM(ThanhTien) khi thêm mới CHITIETHD',
        prompt:
          'Tổng tiền thanh toán (TongTien) của hóa đơn được tính bằng tổng thành tiền của các chi tiết hóa đơn (ThanhTien) thuộc hóa đơn đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới một chi tiết hóa đơn.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CapNhatTongTien_Insert
ON CHITIETHD
FOR INSERT
AS
BEGIN
    UPDATE HOADON
    SET TongTien = (
        SELECT ISNULL(SUM(ct.ThanhTien), 0)
        FROM CHITIETHD ct
        WHERE ct.MaHD = HOADON.MaHD
    )
    WHERE MaHD IN (SELECT MaHD FROM inserted);
END;`,
        hint: 'Khi thêm dòng vào CHITIETHD (FOR INSERT), cập nhật lại HOADON.TongTien bằng tổng SUM(ct.ThanhTien) của tất cả chi tiết thuộc các MaHD nằm trong bảng ảo inserted.',
        trapWarning:
          'Không dùng biến đơn (@MaHD, @ThanhTien) vì khi thêm nhiều món cùng lúc (multi-row INSERT) trên 1 hoặc nhiều hóa đơn, biến đơn chỉ giữ lại dòng cuối và làm sai TongTien!',
        triggerTests: [
          {
            name: 'Thêm 1 món mới (M0005 = 250,000) vào HD001 (đang 955,000) -> TongTien = 1,205,000',
            category: 'Đơn dòng vào hóa đơn đã có món',
            actions: ["INSERT INTO CHITIETHD VALUES ('HD001', 'M0005', 1, 250000);"],
          },
          {
            name: 'Thêm 1 món vào hóa đơn mới HD010 (TongTien ban đầu = 0) -> TongTien = 450,000',
            category: 'Đơn dòng từ 0 lên dương',
            actions: ["INSERT INTO CHITIETHD VALUES ('HD010', 'M0003', 1, 450000);"],
          },
          {
            name: 'Biên hợp lệ: Thêm món tặng kèm ThanhTien = 0 vào HD002 -> TongTien giữ nguyên 1,100,000',
            category: 'Biên giá trị 0',
            actions: ["INSERT INTO CHITIETHD VALUES ('HD002', 'M0006', 1, 0);"],
          },
          {
            name: 'Multi-row batch: Thêm cùng lúc 2 món vào CÙNG hóa đơn HD010 (120K + 250K = 370K)',
            category: 'Đa dòng cùng hóa đơn',
            actions: [
              "INSERT INTO CHITIETHD VALUES ('HD010', 'M0001', 1, 120000), ('HD010', 'M0005', 1, 250000);",
            ],
          },
          {
            name: 'Multi-row batch: Thêm đồng thời vào 2 hóa đơn khác nhau (HD003 & HD010) — bẫy @var',
            category: 'Đa dòng nhiều hóa đơn cha',
            actions: [
              "INSERT INTO CHITIETHD VALUES ('HD003', 'M0006', 2, 90000), ('HD010', 'M0002', 1, 850000);",
            ],
          },
          {
            name: 'Thêm liên tiếp 2 lệnh INSERT vào HD010 -> cộng dồn chuẩn xác, hóa đơn khác không đổi',
            category: 'Chuỗi thao tác liên tiếp',
            actions: [
              "INSERT INTO CHITIETHD VALUES ('HD010', 'M0001', 2, 240000);",
              "INSERT INTO CHITIETHD VALUES ('HD010', 'M0007', 1, 60000);",
            ],
          },
        ],
      },
      {
        id: 'LT07_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'JOIN cơ bản',
        title: "Bàn 'Phòng VIP' và hóa đơn năm 2025 đã thanh toán có tổng tiền > 2,000,000",
        prompt:
          "Liệt kê thông tin các bàn ăn (mã bàn, tên bàn) thuộc khu vực ‘Phòng VIP’ cùng với thông tin hóa đơn (mã hóa đơn, tổng tiền) đã được thanh toán trong năm 2025 có tổng tiền trên 2,000,000 VNĐ.",
        starterSql: '',
        solutionSql: `SELECT b.MaBan, b.TenBan, hd.MaHD, hd.TongTien
FROM BANAN b
JOIN HOADON hd ON b.MaBan = hd.MaBan
WHERE b.KhuVuc = N'Phòng VIP'
  AND hd.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(hd.NgayLap) = 2025
  AND hd.TongTien > 2000000;`,
        hint: "Kết BANAN với HOADON qua MaBan, lọc đủ 4 điều kiện: KhuVuc = N'Phòng VIP', TinhTrangTT = N'Đã thanh toán', YEAR(NgayLap) = 2025 và TongTien > 2000000.",
        trapWarning:
          '"Trên 2,000,000 VNĐ" là dấu lớn hơn nghiêm ngặt (> 2000000). Trong Hidden Test có hóa đơn Phòng VIP đúng bằng 2,000,000 — nếu dùng >= sẽ bị thừa dòng!',
      },
      {
        id: 'LT07_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Phép Giao (INTERSECT)',
        title: "Món ăn đã thanh toán trong CẢ tháng 10 và tháng 11 năm 2025 tại bàn 'B001'",
        prompt:
          "Liệt kê các món ăn (mã món, tên món) đã được thanh toán trong các hóa đơn của cả hai tháng 10 và tháng 11 năm 2025 tại bàn ăn có mã ‘B001’.",
        starterSql: '',
        solutionSql: `SELECT m.MaMon, m.TenMon
FROM MONAN m
JOIN CHITIETHD ct ON m.MaMon = ct.MaMon
JOIN HOADON hd ON ct.MaHD = hd.MaHD
WHERE hd.MaBan = 'B001'
  AND hd.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(hd.NgayLap) = 2025
  AND MONTH(hd.NgayLap) = 10
INTERSECT
SELECT m.MaMon, m.TenMon
FROM MONAN m
JOIN CHITIETHD ct ON m.MaMon = ct.MaMon
JOIN HOADON hd ON ct.MaHD = hd.MaHD
WHERE hd.MaBan = 'B001'
  AND hd.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(hd.NgayLap) = 2025
  AND MONTH(hd.NgayLap) = 11;`,
        hint: "Dùng INTERSECT giữa nhánh MONTH(hd.NgayLap) = 10 và nhánh MONTH(hd.NgayLap) = 11, giữ đủ điều kiện MaBan = 'B001', TinhTrangTT = N'Đã thanh toán', YEAR(NgayLap) = 2025 ở cả hai nhánh.",
        trapWarning:
          "Không quên lặp lại điều kiện MaBan = 'B001', YEAR = 2025 và TinhTrangTT = N'Đã thanh toán' ở nhánh thứ hai của INTERSECT!",
      },
      {
        id: 'LT07_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Phép Chia (NOT EXISTS)',
        title: "Hóa đơn năm 2025 'Chuyển khoản' đã gọi TẤT CẢ món 'Tráng miệng' giá ≤ 60,000",
        prompt:
          "Tìm thông tin các hóa đơn (mã hóa đơn, mã khách hàng) lập trong năm 2025, thanh toán bằng phương thức ‘Chuyển khoản’ và đã gọi tất cả các món ăn thuộc loại ‘Tráng miệng’ có đơn giá từ 60,000 VNĐ trở xuống.",
        starterSql: '',
        solutionSql: `SELECT hd.MaHD, hd.MaKH
FROM HOADON hd
WHERE YEAR(hd.NgayLap) = 2025
  AND hd.PhuongThucTT = N'Chuyển khoản'
  AND NOT EXISTS (
      SELECT 1
      FROM MONAN m
      WHERE m.LoaiMon = N'Tráng miệng'
        AND m.DonGia <= 60000
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETHD ct
            WHERE ct.MaHD = hd.MaHD
              AND ct.MaMon = m.MaMon
        )
  );`,
        hint: "Tập bị chia là HOADON (YEAR(NgayLap) = 2025 AND PhuongThucTT = N'Chuyển khoản'), tập chia là MONAN (LoaiMon = N'Tráng miệng' AND DonGia <= 60000), kiểm tra qua CHITIETHD.",
        trapWarning:
          '"Từ 60,000 VNĐ trở xuống" là DonGia <= 60000 (bao gồm món có đơn giá đúng 60,000). Nếu dùng < 60000 sẽ bỏ sót món Bánh flan 60,000 và nhận nhầm hóa đơn thiếu món!',
      },
      {
        id: 'LT07_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'LEFT JOIN / Thống kê',
        title: "Thống kê số hóa đơn 'Tiền mặt' đã thanh toán năm 2025 của từng bàn 'Sân vườn'",
        prompt:
          "Với mỗi bàn ăn thuộc khu vực ‘Sân vườn’, hãy cho biết số lượng hóa đơn đã được thanh toán bằng phương thức ‘Tiền mặt’ trong năm 2025. Thông tin hiển thị: Mã bàn, tên bàn, số lượng.",
        starterSql: '',
        solutionSql: `SELECT b.MaBan, b.TenBan, COUNT(hd.MaHD) AS SoLuongHoaDon
FROM BANAN b
LEFT JOIN HOADON hd
    ON b.MaBan = hd.MaBan
   AND hd.TinhTrangTT = N'Đã thanh toán'
   AND hd.PhuongThucTT = N'Tiền mặt'
   AND YEAR(hd.NgayLap) = 2025
WHERE b.KhuVuc = N'Sân vườn'
GROUP BY b.MaBan, b.TenBan;`,
        hint: "Lọc b.KhuVuc = N'Sân vườn' ở WHERE, đặt các điều kiện trên HOADON (Đã thanh toán, Tiền mặt, năm 2025) vào mệnh đề ON của LEFT JOIN và đếm COUNT(hd.MaHD).",
        trapWarning:
          'Bàn Sân vườn chưa có hóa đơn phù hợp (như B003, B006) phải hiển thị số lượng là 0 — tuyệt đối không đặt điều kiện của bảng HOADON trong WHERE!',
      },
      {
        id: 'LT07_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Lồng 2 tầng + WITH TIES',
        title: "Trong các khách có ≥ 3 hóa đơn đã thanh toán, tìm khách gọi tổng số lượng 'Hải sản' ít nhất",
        prompt:
          "Trong các khách hàng có số lượng hóa đơn đã thanh toán từ 3 hóa đơn trở lên, tìm khách hàng (mã, họ tên) có tổng số lượng món ăn thuộc loại ‘Hải sản’ đã gọi ít nhất.",
        starterSql: '',
        solutionSql: `SELECT TOP 1 WITH TIES kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN HOADON hd ON kh.MaKH = hd.MaKH
JOIN CHITIETHD ct ON hd.MaHD = ct.MaHD
JOIN MONAN m ON ct.MaMon = m.MaMon
WHERE m.LoaiMon = N'Hải sản'
  AND kh.MaKH IN (
      SELECT MaKH
      FROM HOADON
      WHERE TinhTrangTT = N'Đã thanh toán'
      GROUP BY MaKH
      HAVING COUNT(MaHD) >= 3
  )
GROUP BY kh.MaKH, kh.HoTen
ORDER BY SUM(ct.SoLuong) ASC;`,
        hint: "Tập nền (subquery): các MaKH có >= 3 hóa đơn 'Đã thanh toán' (HAVING COUNT(MaHD) >= 3). Sau đó trong tập nền đó, tính tổng SUM(ct.SoLuong) của các món 'Hải sản' và chọn TOP 1 WITH TIES ... ORDER BY SUM(ct.SoLuong) ASC.",
        trapWarning:
          'Ba bẫy cần né: (1) Đếm hóa đơn ĐÃ THANH TOÁN >= 3 (không đếm hóa đơn chưa thanh toán); (2) Tính SUM(ct.SoLuong) chứ KHÔNG phải COUNT(*); (3) Phải dùng WITH TIES (hoặc <= ALL) vì Hidden Test có 2 khách đồng hạng tổng số lượng Hải sản = 3!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT08: QLVT - QUẢN LÝ VẬN TẢI HÀNG HÓA
  // =========================================================================
  {
    id: 'LT08',
    code: 'ĐỀ LT08',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý vận tải hàng hóa',
    dbName: 'QLVT',
    highlights: [
      'CHECK tải trọng 0.5–30 tấn',
      'Trigger UPDATE ThanhTien',
      'Phân biệt NgayTao vs NgayGiao',
      'Phép chia Xe đông lạnh ≥ 3t',
    ],
    pdfPath: 'Bo_De_Luyen_Tap_UIT/De_Luyen_Tap_CSDL_TH_UIT_DeLT08_QLVT.pdf',
    schema: {
      id: 'QLVT',
      name: 'Quản lý vận tải hàng hóa (QLVT)',
      shortName: 'QL Vận tải',
      description:
        'Lưu trữ thông tin khách hàng gửi hàng, tài xế vận chuyển, xe tải, dịch vụ vận chuyển bổ sung, đơn vận chuyển hàng hóa và chi tiết dịch vụ bổ sung.',
      tables: [
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng gửi hàng',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng / Tên công ty' },
            { name: 'CCCD', type: 'nvarchar(15)', desc: 'Số căn cước công dân / Mã số thuế' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên lạc' },
            { name: 'DiaChi', type: 'nvarchar(100)', desc: 'Địa chỉ liên hệ' },
            {
              name: 'LoaiKH',
              type: 'nvarchar(20)',
              desc: 'Loại khách hàng (Cá nhân, Doanh nghiệp)',
            },
          ],
        },
        {
          name: 'TAIXE',
          description: 'Lưu trữ thông tin Tài xế vận chuyển',
          columns: [
            { name: 'MaTX', type: 'char(5)', pk: true, desc: 'Mã tài xế' },
            { name: 'HoTenTX', type: 'nvarchar(50)', desc: 'Họ tên tài xế' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'HangBangLai', type: 'varchar(5)', desc: 'Hạng bằng lái xe (B2, C, D, E, FC)' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại tài xế' },
          ],
        },
        {
          name: 'XETAI',
          description: 'Lưu trữ thông tin Xe tải vận chuyển',
          columns: [
            { name: 'MaXe', type: 'char(5)', pk: true, desc: 'Mã xe tải' },
            { name: 'BienSo', type: 'varchar(15)', desc: 'Biển số xe tải' },
            {
              name: 'LoaiXe',
              type: 'nvarchar(30)',
              desc: 'Loại xe (Xe thùng kín, Xe đông lạnh, Xe đầu kéo)',
            },
            { name: 'TaiTrong', type: 'float', desc: 'Tải trọng tối đa của xe (tấn)' },
            {
              name: 'TinhTrangXe',
              type: 'nvarchar(20)',
              desc: 'Tình trạng xe (Sẵn sàng, Đang vận chuyển, Bảo trì)',
            },
          ],
        },
        {
          name: 'DICHVUVC',
          description: 'Lưu trữ thông tin Dịch vụ vận chuyển bổ sung',
          columns: [
            { name: 'MaDV', type: 'char(5)', pk: true, desc: 'Mã dịch vụ' },
            {
              name: 'TenDV',
              type: 'nvarchar(50)',
              desc: 'Tên dịch vụ (Bốc xếp, Đóng gói, Bảo hiểm hàng,...)',
            },
            {
              name: 'LoaiDV',
              type: 'nvarchar(30)',
              desc: 'Loại dịch vụ (Kho bãi, Đóng gói, Bảo hiểm)',
            },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá dịch vụ (VNĐ)' },
          ],
        },
        {
          name: 'DONVANCHUYEN',
          description: 'Lưu trữ thông tin Đơn vận chuyển hàng hóa',
          columns: [
            { name: 'MaDVC', type: 'char(5)', pk: true, desc: 'Mã đơn vận chuyển' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng gửi hàng' },
            { name: 'MaTX', type: 'char(5)', fk: 'TAIXE(MaTX)', desc: 'Mã tài xế thực hiện' },
            { name: 'MaXe', type: 'char(5)', fk: 'XETAI(MaXe)', desc: 'Mã xe tải sử dụng' },
            { name: 'NgayTao', type: 'smalldatetime', desc: 'Ngày tạo đơn vận chuyển' },
            { name: 'NgayGiao', type: 'smalldatetime', desc: 'Ngày giao hàng hoàn tất' },
            { name: 'TongCuoc', type: 'money', desc: 'Tổng cước thanh toán (VNĐ)' },
            {
              name: 'TinhTrangTT',
              type: 'nvarchar(20)',
              desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)',
            },
          ],
        },
        {
          name: 'CT_DICHVU',
          description: 'Lưu trữ thông tin chi tiết dịch vụ bổ sung của đơn vận chuyển',
          columns: [
            {
              name: 'MaDVC',
              type: 'char(5)',
              pk: true,
              fk: 'DONVANCHUYEN(MaDVC)',
              desc: 'Mã đơn vận chuyển',
            },
            {
              name: 'MaDV',
              type: 'char(5)',
              pk: true,
              fk: 'DICHVUVC(MaDV)',
              desc: 'Mã dịch vụ bổ sung',
            },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng dịch vụ sử dụng' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền dịch vụ' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(15),
    SoDT varchar(15),
    DiaChi nvarchar(100),
    LoaiKH nvarchar(20)
);

CREATE TABLE TAIXE (
    MaTX char(5) PRIMARY KEY,
    HoTenTX nvarchar(50),
    NgaySinh smalldatetime,
    HangBangLai varchar(5),
    SoDT varchar(15)
);

CREATE TABLE XETAI (
    MaXe char(5) PRIMARY KEY,
    BienSo varchar(15),
    LoaiXe nvarchar(30),
    TaiTrong float,
    TinhTrangXe nvarchar(20)
);

CREATE TABLE DICHVUVC (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money
);

CREATE TABLE DONVANCHUYEN (
    MaDVC char(5) PRIMARY KEY,
    MaKH char(5) REFERENCES KHACHHANG(MaKH),
    MaTX char(5) REFERENCES TAIXE(MaTX),
    MaXe char(5) REFERENCES XETAI(MaXe),
    NgayTao smalldatetime,
    NgayGiao smalldatetime,
    TongCuoc money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CT_DICHVU (
    MaDVC char(5) REFERENCES DONVANCHUYEN(MaDVC),
    MaDV char(5) REFERENCES DICHVUVC(MaDV),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaDVC, MaDV)
);`,
      sampleSeedSql: `INSERT INTO KHACHHANG VALUES
    ('KH001', N'Công ty TNHH Minh Phát', '0312345601', '0908111001', N'Tp.HCM', N'Doanh nghiệp'),
    ('KH002', N'Công ty CP LogiViet', '0312345602', '0908111002', N'Bình Dương', N'Doanh nghiệp'),
    ('KH003', N'Công ty TNHH Hải Âu', '0312345603', '0908111003', N'Đồng Nai', N'Doanh nghiệp'),
    ('KH004', N'Nguyễn Văn Sơn', '079090001234', '0908111004', N'Tp.HCM', N'Cá nhân'),
    ('KH005', N'Trần Thị Hoa', '079092005678', '0908111005', N'Long An', N'Cá nhân');

INSERT INTO TAIXE VALUES
    ('TX001', N'Lê Hoàng Dũng', '1988-05-12', 'C', '0919222001'),
    ('TX002', N'Phạm Văn Hùng', '1985-09-20', 'FC', '0919222002'),
    ('TX003', N'Nguyễn Quốc Trung', '1991-02-14', 'C', '0919222003'),
    ('TX004', N'Đặng Minh Khoa', '1993-07-08', 'B2', '0919222004'),
    ('TX005', N'Võ Thanh Bình', '1989-11-30', 'E', '0919222005');

INSERT INTO XETAI VALUES
    ('XE001', '51C-123.45', N'Xe thùng kín', 8.0, N'Sẵn sàng'),
    ('XE002', '51C-234.56', N'Xe đông lạnh', 3.0, N'Sẵn sàng'),
    ('XE003', '51C-345.67', N'Xe đông lạnh', 7.5, N'Đang vận chuyển'),
    ('XE004', '51C-456.78', N'Xe đông lạnh', 2.0, N'Sẵn sàng'),
    ('XE005', '51D-567.89', N'Xe đầu kéo', 25.0, N'Bảo trì'),
    ('XE006', '51C-678.90', N'Xe thùng kín', 5.0, N'Sẵn sàng');

INSERT INTO DICHVUVC VALUES
    ('DV001', N'Bốc xếp hàng hóa', N'Kho bãi', 500000),
    ('DV002', N'Đóng gói pallet', N'Đóng gói', 300000),
    ('DV003', N'Bảo hiểm hàng lạnh', N'Bảo hiểm', 1000000),
    ('DV004', N'Lưu kho tạm thời', N'Kho bãi', 400000);

INSERT INTO DONVANCHUYEN VALUES
    ('DVC01', 'KH001', 'TX001', 'XE002', '2025-02-10', '2025-02-12', 18000000, N'Đã thanh toán'),
    ('DVC02', 'KH001', 'TX001', 'XE003', '2025-05-15', '2025-05-18', 22000000, N'Đã thanh toán'),
    ('DVC03', 'KH002', 'TX001', 'XE005', '2025-08-20', '2025-08-24', 18000000, N'Đã thanh toán'),
    ('DVC04', 'KH002', 'TX002', 'XE001', '2025-03-01', '2025-03-03', 4500000, N'Đã thanh toán'),
    ('DVC05', 'KH004', 'TX002', 'XE001', '2025-06-10', '2025-06-12', 5000000, N'Đã thanh toán'),
    ('DVC06', 'KH001', 'TX003', 'XE006', '2025-04-05', '2025-04-06', 3500000, N'Đã thanh toán'),
    ('DVC07', 'KH003', 'TX003', 'XE002', '2025-09-10', '2025-09-12', 6000000, N'Chưa thanh toán'),
    ('DVC08', 'KH005', 'TX004', 'XE004', '2024-12-20', '2024-12-23', 4000000, N'Đã thanh toán');

INSERT INTO CT_DICHVU VALUES
    ('DVC01', 'DV001', 2, 1000000),
    ('DVC01', 'DV003', 1, 1000000),
    ('DVC02', 'DV002', 3, 900000),
    ('DVC02', 'DV003', 2, 2000000),
    ('DVC03', 'DV001', 4, 2000000),
    ('DVC04', 'DV002', 2, 600000),
    ('DVC06', 'DV004', 1, 400000);`,
      hiddenSeedSql: `INSERT INTO KHACHHANG VALUES
    ('KH001', N'Công ty TNHH Minh Phát', '0312345601', '0908111001', N'Tp.HCM', N'Doanh nghiệp'),
    ('KH002', N'Công ty CP LogiViet', '0312345602', '0908111002', N'Bình Dương', N'Doanh nghiệp'),
    ('KH003', N'Công ty TNHH Hải Âu', '0312345603', '0908111003', N'Đồng Nai', N'Doanh nghiệp'),
    ('KH004', N'Công ty CP Nam Phương', '0312345604', '0908111004', N'Cần Thơ', N'Doanh nghiệp'),
    ('KH005', N'Nguyễn Văn Sơn', '079090001234', '0908111005', N'Tp.HCM', N'Cá nhân'),
    ('KH006', N'Trần Thị Hoa', '079092005678', '0908111006', N'Long An', N'Cá nhân');

INSERT INTO TAIXE VALUES
    ('TX001', N'Lê Hoàng Dũng', '1988-05-12', 'C', '0919222001'),
    ('TX002', N'Phạm Văn Hùng', '1985-09-20', 'FC', '0919222002'),
    ('TX003', N'Nguyễn Quốc Trung', '1991-02-14', 'C', '0919222003'),
    ('TX004', N'Đặng Minh Khoa', '1993-07-08', 'D', '0919222004'),
    ('TX005', N'Võ Thanh Bình', '1989-11-30', 'C', '0919222005'),
    ('TX006', N'Bùi Quang Thắng', '1987-04-18', 'E', '0919222006'),
    ('TX007', N'Trịnh Tấn Phát', '1994-06-22', 'B2', '0919222007');

INSERT INTO XETAI VALUES
    ('XE001', '51C-123.45', N'Xe thùng kín', 8.0, N'Sẵn sàng'),
    ('XE002', '51C-234.56', N'Xe đông lạnh', 3.0, N'Sẵn sàng'),
    ('XE003', '51C-345.67', N'Xe đông lạnh', 5.5, N'Đang vận chuyển'),
    ('XE004', '51C-456.78', N'Xe đông lạnh', 8.0, N'Sẵn sàng'),
    ('XE005', '51C-567.89', N'Xe đông lạnh', 2.5, N'Sẵn sàng'),
    ('XE006', '51C-678.90', N'Xe thùng kín', 5.0, N'Sẵn sàng'),
    ('XE007', '51D-789.01', N'Xe đầu kéo', 12.0, N'Sẵn sàng'),
    ('XE008', '51D-890.12', N'Xe đầu kéo', 15.0, N'Bảo trì'),
    ('XE009', '51C-901.23', N'Xe thùng kín', 10.0, N'Sẵn sàng');

INSERT INTO DICHVUVC VALUES
    ('DV001', N'Bốc xếp hàng hóa', N'Kho bãi', 500000),
    ('DV002', N'Đóng gói pallet', N'Đóng gói', 300000),
    ('DV003', N'Bảo hiểm hàng lạnh', N'Bảo hiểm', 1000000),
    ('DV004', N'Lưu kho tạm thời', N'Kho bãi', 400000);

INSERT INTO DONVANCHUYEN VALUES
    ('DVC01', 'KH001', 'TX001', 'XE002', '2024-12-28', '2025-01-03', 14000000, N'Đã thanh toán'),
    ('DVC02', 'KH001', 'TX001', 'XE003', '2025-03-10', '2025-03-12', 18000000, N'Đã thanh toán'),
    ('DVC03', 'KH002', 'TX001', 'XE004', '2025-06-15', '2025-06-18', 20000000, N'Đã thanh toán'),
    ('DVC04', 'KH005', 'TX001', 'XE001', '2025-09-05', '2025-09-07', 4000000, N'Đã thanh toán'),
    ('DVC05', 'KH001', 'TX002', 'XE002', '2025-02-01', '2025-02-04', 15000000, N'Đã thanh toán'),
    ('DVC06', 'KH002', 'TX002', 'XE003', '2025-04-12', '2025-04-15', 22000000, N'Đã thanh toán'),
    ('DVC07', 'KH002', 'TX002', 'XE004', '2025-07-18', '2025-07-21', 20000000, N'Đã thanh toán'),
    ('DVC08', 'KH005', 'TX002', 'XE001', '2025-10-01', '2025-10-03', 5000000, N'Đã thanh toán'),
    ('DVC09', 'KH001', 'TX003', 'XE003', '2025-02-20', '2025-02-22', 3000000, N'Đã thanh toán'),
    ('DVC10', 'KH002', 'TX003', 'XE004', '2025-05-10', '2025-05-12', 22000000, N'Đã thanh toán'),
    ('DVC11', 'KH005', 'TX003', 'XE005', '2025-08-05', '2025-08-08', 20000000, N'Đã thanh toán'),
    ('DVC12', 'KH006', 'TX003', 'XE001', '2025-11-01', '2025-11-03', 5000000, N'Đã thanh toán'),
    ('DVC13', 'KH001', 'TX004', 'XE002', '2025-01-15', '2025-01-17', 15000000, N'Đã thanh toán'),
    ('DVC14', 'KH002', 'TX004', 'XE002', '2025-04-02', '2025-04-04', 15000000, N'Đã thanh toán'),
    ('DVC15', 'KH005', 'TX004', 'XE002', '2025-07-10', '2025-07-12', 10000000, N'Đã thanh toán'),
    ('DVC16', 'KH003', 'TX004', 'XE006', '2025-09-20', '2025-09-22', 20000000, N'Chưa thanh toán'),
    ('DVC17', 'KH001', 'TX005', 'XE004', '2025-03-01', '2025-03-04', 45000000, N'Đã thanh toán'),
    ('DVC18', 'KH002', 'TX005', 'XE004', '2025-06-25', '2025-06-28', 35000000, N'Đã thanh toán'),
    ('DVC19', 'KH003', 'TX005', 'XE006', '2025-12-30', '2026-01-02', 4000000, N'Đã thanh toán'),
    ('DVC20', 'KH003', 'TX006', 'XE007', '2024-12-28', '2025-01-04', 3000000, N'Chưa thanh toán'),
    ('DVC21', 'KH006', 'TX007', 'XE008', '2025-08-15', '2025-08-17', 4500000, N'Đã thanh toán');

INSERT INTO CT_DICHVU VALUES
    ('DVC01', 'DV001', 2, 1000000),
    ('DVC02', 'DV003', 2, 2000000),
    ('DVC03', 'DV002', 3, 900000),
    ('DVC05', 'DV003', 1, 1000000),
    ('DVC08', 'DV001', 1, 500000),
    ('DVC10', 'DV004', 2, 800000),
    ('DVC17', 'DV003', 3, 3000000);`,
      zeroInjectSql: `INSERT INTO KHACHHANG VALUES ('KH901', N'Công ty TNHH Ánh Dương', '0319999999', NULL, NULL, N'Doanh nghiệp');
INSERT INTO TAIXE VALUES ('TX901', N'Lâm Quốc Huy', NULL, 'C', '0919999001');
INSERT INTO XETAI VALUES ('XE901', '51C-999.99', N'Xe thùng kín', 10.0, N'Sẵn sàng');`,
      leafTables: ['CT_DICHVU', 'DONVANCHUYEN'],
      derivedColumns: ['TongCuoc', 'ThanhTien'],
    },
    questions: [
      {
        id: 'LT08_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL / Tạo bảng',
        title: 'Cài đặt lược đồ CSDL Quản lý vận tải hàng hóa (QLVT)',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLVT" gồm 6 quan hệ: KHACHHANG, TAIXE, XETAI, DICHVUVC, DONVANCHUYEN và CT_DICHVU theo đúng mô tả thuộc tính, kiểu dữ liệu, khóa chính và khóa ngoại ở tab Lược đồ CSDL (không cài đặt ràng buộc CHECK hoặc Trigger ở câu này).',
        starterSql: '',
        solutionSql: `CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(15),
    SoDT varchar(15),
    DiaChi nvarchar(100),
    LoaiKH nvarchar(20)
);

CREATE TABLE TAIXE (
    MaTX char(5) PRIMARY KEY,
    HoTenTX nvarchar(50),
    NgaySinh smalldatetime,
    HangBangLai varchar(5),
    SoDT varchar(15)
);

CREATE TABLE XETAI (
    MaXe char(5) PRIMARY KEY,
    BienSo varchar(15),
    LoaiXe nvarchar(30),
    TaiTrong float,
    TinhTrangXe nvarchar(20)
);

CREATE TABLE DICHVUVC (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money
);

CREATE TABLE DONVANCHUYEN (
    MaDVC char(5) PRIMARY KEY,
    MaKH char(5) REFERENCES KHACHHANG(MaKH),
    MaTX char(5) REFERENCES TAIXE(MaTX),
    MaXe char(5) REFERENCES XETAI(MaXe),
    NgayTao smalldatetime,
    NgayGiao smalldatetime,
    TongCuoc money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CT_DICHVU (
    MaDVC char(5) REFERENCES DONVANCHUYEN(MaDVC),
    MaDV char(5) REFERENCES DICHVUVC(MaDV),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaDVC, MaDV)
);`,
        hint: 'Tạo 4 bảng độc lập (KHACHHANG, TAIXE, XETAI, DICHVUVC) trước, sau đó tạo DONVANCHUYEN (3 khóa ngoại MaKH, MaTX, MaXe), cuối cùng tạo CT_DICHVU với khóa chính tổ hợp (MaDVC, MaDV).',
        trapWarning:
          'Chú ý chính xác tên bảng CT_DICHVU (có dấu gạch dưới) và DICHVUVC, đồng thời khai báo khóa chính tổ hợp PRIMARY KEY (MaDVC, MaDV).',
      },
      {
        id: 'LT08_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK / Khoảng thực',
        targetTables: ['XETAI'],
        strictNull: false,
        title: 'Ràng buộc tải trọng xe tải từ 0.5 đến 30 tấn',
        prompt: 'Tải trọng tối đa của mỗi xe tải (TaiTrong) có giá trị từ 0.5 đến 30 tấn.',
        starterSql: '',
        solutionSql: `ALTER TABLE XETAI
ADD CONSTRAINT CK_XETAI_TaiTrong CHECK (TaiTrong BETWEEN 0.5 AND 30);`,
        hint: 'Dùng ALTER TABLE XETAI ADD CONSTRAINT ... CHECK (TaiTrong >= 0.5 AND TaiTrong <= 30) hoặc BETWEEN 0.5 AND 30.',
        trapWarning:
          'Dùng dấu chấm thập phân (0.5), không dùng dấu phẩy (0,5). Bao gồm cả hai đầu mút 0.5 và 30.',
        checkTests: [
          {
            name: 'Chấp nhận biên dưới TaiTrong = 0.5 tấn',
            sql: "INSERT INTO XETAI VALUES ('XE901', '51C-900.01', N'Xe thùng kín', 0.5, N'Sẵn sàng');",
          },
          {
            name: 'Chấp nhận biên trên TaiTrong = 30 tấn',
            sql: "INSERT INTO XETAI VALUES ('XE902', '51D-900.02', N'Xe đầu kéo', 30, N'Sẵn sàng');",
          },
          {
            name: 'Chặn lệch biên dưới TaiTrong = 0.49 (< 0.5)',
            sql: "INSERT INTO XETAI VALUES ('XE903', '51C-900.03', N'Xe thùng kín', 0.49, N'Sẵn sàng');",
          },
          {
            name: 'Chặn lệch biên trên TaiTrong = 30.1 (> 30)',
            sql: "INSERT INTO XETAI VALUES ('XE904', '51D-900.04', N'Xe đầu kéo', 30.1, N'Sẵn sàng');",
          },
          {
            name: 'Chặn TaiTrong = 0',
            sql: "INSERT INTO XETAI VALUES ('XE905', '51C-900.05', N'Xe thùng kín', 0, N'Sẵn sàng');",
          },
          {
            name: 'UPDATE vi phạm TaiTrong = 35 trên XE001',
            sql: "UPDATE XETAI SET TaiTrong = 35 WHERE MaXe = 'XE001';",
          },
        ],
      },
      {
        id: 'LT08_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK / Miền chuỗi',
        targetTables: ['TAIXE'],
        strictNull: false,
        title: 'Ràng buộc hạng bằng lái của tài xế (HangBangLai)',
        prompt:
          "Hạng bằng lái của tài xế (HangBangLai) chỉ nhận một trong các giá trị ‘B2’, ‘C’, ‘D’, ‘E’ hoặc ‘FC’.",
        starterSql: '',
        solutionSql: `ALTER TABLE TAIXE
ADD CONSTRAINT CK_TAIXE_HangBangLai
CHECK (HangBangLai IN ('B2', 'C', 'D', 'E', 'FC'));`,
        hint: "Dùng CHECK (HangBangLai IN ('B2', 'C', 'D', 'E', 'FC')) trên bảng TAIXE.",
        trapWarning:
          "Liệt kê đủ cả 5 giá trị 'B2', 'C', 'D', 'E', 'FC' và không thêm nhầm 'B1' hay 'F'.",
        checkTests: [
          {
            name: "Chấp nhận HangBangLai = 'B2'",
            sql: "INSERT INTO TAIXE VALUES ('TX901', N'Test B2', '1990-01-01', 'B2', '0911000001');",
          },
          {
            name: "Chấp nhận HangBangLai = 'C'",
            sql: "INSERT INTO TAIXE VALUES ('TX902', N'Test C', '1990-01-01', 'C', '0911000002');",
          },
          {
            name: "Chấp nhận HangBangLai = 'D'",
            sql: "INSERT INTO TAIXE VALUES ('TX903', N'Test D', '1990-01-01', 'D', '0911000003');",
          },
          {
            name: "Chấp nhận HangBangLai = 'E'",
            sql: "INSERT INTO TAIXE VALUES ('TX904', N'Test E', '1990-01-01', 'E', '0911000004');",
          },
          {
            name: "Chấp nhận HangBangLai = 'FC'",
            sql: "INSERT INTO TAIXE VALUES ('TX905', N'Test FC', '1990-01-01', 'FC', '0911000005');",
          },
          {
            name: "Chặn hạng không hợp lệ 'B1'",
            sql: "INSERT INTO TAIXE VALUES ('TX906', N'Test B1', '1990-01-01', 'B1', '0911000006');",
          },
          {
            name: "UPDATE vi phạm sang 'A1' trên TX001",
            sql: "UPDATE TAIXE SET HangBangLai = 'A1' WHERE MaTX = 'TX001';",
          },
        ],
      },
      {
        id: 'LT08_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER / UPDATE',
        title: 'Trigger: ThanhTien = SoLuong * DonGia khi sửa CT_DICHVU',
        prompt:
          'Thành tiền của mỗi dịch vụ bổ sung (ThanhTien) trong chi tiết dịch vụ được tính bằng số lượng sử dụng (SoLuong) nhân với đơn giá (DonGia) của dịch vụ đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác sửa một chi tiết dịch vụ.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CT_DICHVU_Update
ON CT_DICHVU
FOR UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM inserted i
        JOIN DICHVUVC dv ON i.MaDV = dv.MaDV
        WHERE i.ThanhTien <> i.SoLuong * dv.DonGia
    )
    BEGIN
        RAISERROR(N'Thành tiền dịch vụ phải bằng Số lượng nhân Đơn giá!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        alternateOracleSqls: [
          `CREATE TRIGGER TRG_CT_DICHVU_Update_Auto
ON CT_DICHVU
FOR UPDATE
AS
BEGIN
    UPDATE CT_DICHVU
    SET ThanhTien = SoLuong * (
        SELECT dv.DonGia
        FROM DICHVUVC dv
        WHERE dv.MaDV = CT_DICHVU.MaDV
    )
    WHERE EXISTS (
        SELECT 1
        FROM inserted i
        WHERE i.MaDVC = CT_DICHVU.MaDVC
          AND i.MaDV = CT_DICHVU.MaDV
    );
END;`,
        ],
        hint: 'Sự kiện là FOR UPDATE trên CT_DICHVU. Hệ thống chấm chấp nhận cả 2 trường phái chuẩn UIT: (1) Kiểm tra IF EXISTS (... WHERE i.ThanhTien <> i.SoLuong * dv.DonGia) rồi RAISERROR + ROLLBACK; hoặc (2) Tự động UPDATE lại ThanhTien = SoLuong * DonGia cho các dòng trong inserted.',
        trapWarning:
          'Đọc kỹ đề: đây là thao tác SỬA (FOR UPDATE), không phải FOR INSERT! Dữ liệu sau khi sửa nằm trong bảng ảo inserted; luôn xử lý tập hợp nhiều dòng thay vì biến đơn.',
        triggerTests: [
          {
            name: 'Sửa đồng bộ hợp lệ: DVC01-DV001 (500K) đổi SL = 4 và ThanhTien = 2,000,000',
            category: 'Đơn dòng hợp lệ',
            actions: [
              "UPDATE CT_DICHVU SET SoLuong = 4, ThanhTien = 2000000 WHERE MaDVC = 'DVC01' AND MaDV = 'DV001';",
            ],
          },
          {
            name: 'Biên hợp lệ SoLuong = 1: DVC02-DV002 (300K) đổi SL = 1 và ThanhTien = 300,000',
            category: 'Biên hợp lệ',
            actions: [
              "UPDATE CT_DICHVU SET SoLuong = 1, ThanhTien = 300000 WHERE MaDVC = 'DVC02' AND MaDV = 'DV002';",
            ],
          },
          {
            name: 'Lệch biên +1: DVC01-DV001 (500K x 3 = 1,500,000) nhưng gán ThanhTien = 1,500,001',
            category: 'Lệch biên (Off-by-one)',
            actions: [
              "UPDATE CT_DICHVU SET SoLuong = 3, ThanhTien = 1500001 WHERE MaDVC = 'DVC01' AND MaDV = 'DV001';",
            ],
          },
          {
            name: 'Sửa mỗi SoLuong = 5 mà quên sửa ThanhTien trên DVC01-DV001',
            category: 'Vi phạm lệch công thức',
            actions: [
              "UPDATE CT_DICHVU SET SoLuong = 5 WHERE MaDVC = 'DVC01' AND MaDV = 'DV001';",
            ],
          },
          {
            name: 'Multi-row batch UPDATE 2 dòng ĐỀU hợp lệ trên 2 đơn khác nhau (DVC01 & DVC03)',
            category: 'Đa dòng hợp lệ (Batch)',
            actions: [
              "UPDATE CT_DICHVU SET SoLuong = 5, ThanhTien = 2500000 WHERE MaDV = 'DV001' AND MaDVC IN ('DVC01', 'DVC03');",
            ],
          },
          {
            name: 'Multi-row batch UPDATE 1 dòng sai trước (DVC01-DV001) + 1 dòng đúng sau (DVC02-DV002) — bẫy @var',
            category: 'Đa dòng trộn vi phạm/hợp lệ',
            actions: [
              "UPDATE CT_DICHVU SET SoLuong = 4, ThanhTien = CASE WHEN MaDVC = 'DVC01' THEN 500000 ELSE 1200000 END WHERE (MaDVC = 'DVC01' AND MaDV = 'DV001') OR (MaDVC = 'DVC02' AND MaDV = 'DV002');",
            ],
          },
          {
            name: 'Multi-row batch UPDATE 1 dòng đúng trước (DVC01-DV001) + 1 dòng sai sau (DVC02-DV002)',
            category: 'Đa dòng trộn hợp lệ/vi phạm',
            actions: [
              "UPDATE CT_DICHVU SET SoLuong = 4, ThanhTien = CASE WHEN MaDVC = 'DVC01' THEN 2000000 ELSE 500000 END WHERE (MaDVC = 'DVC01' AND MaDV = 'DV001') OR (MaDVC = 'DVC02' AND MaDV = 'DV002');",
            ],
          },
        ],
      },
      {
        id: 'LT08_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'JOIN cơ bản',
        title: "Tài xế bằng 'C' và các đơn vận chuyển đã thanh toán giao năm 2025",
        prompt:
          "Liệt kê thông tin các tài xế (mã, họ tên) có hạng bằng lái ‘C’ cùng với thông tin đơn vận chuyển (mã đơn, ngày giao, tổng cước) đã được thanh toán trong năm 2025 (theo ngày giao).",
        starterSql: '',
        solutionSql: `SELECT tx.MaTX, tx.HoTenTX, d.MaDVC, d.NgayGiao, d.TongCuoc
FROM TAIXE tx
JOIN DONVANCHUYEN d ON tx.MaTX = d.MaTX
WHERE tx.HangBangLai = 'C'
  AND d.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(d.NgayGiao) = 2025;`,
        hint: "Kết TAIXE và DONVANCHUYEN trên MaTX, lọc HangBangLai = 'C', TinhTrangTT = N'Đã thanh toán' và YEAR(d.NgayGiao) = 2025.",
        trapWarning:
          'Chú ý lọc năm theo NgayGiao (YEAR(d.NgayGiao) = 2025), KHÔNG dùng NgayTao! Trong Hidden Test có đơn tạo cuối 12/2024 nhưng giao đầu 01/2025 và đơn tạo cuối 12/2025 nhưng giao đầu 01/2026.',
      },
      {
        id: 'LT08_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Phép Trừ (EXCEPT)',
        title: 'Xe tải > 5 tấn chạy năm 2025 (theo ngày tạo) nhưng chưa có đơn nào > 5,000,000',
        prompt:
          'Tìm các xe tải (mã xe, biển số) có tải trọng trên 5 tấn đã thực hiện đơn vận chuyển trong năm 2025 (theo ngày tạo) nhưng chưa có đơn vận chuyển nào có tổng cước lớn hơn 5,000,000 VNĐ.',
        starterSql: '',
        solutionSql: `SELECT x.MaXe, x.BienSo
FROM XETAI x
JOIN DONVANCHUYEN d ON x.MaXe = d.MaXe
WHERE x.TaiTrong > 5
  AND YEAR(d.NgayTao) = 2025
EXCEPT
SELECT x.MaXe, x.BienSo
FROM XETAI x
JOIN DONVANCHUYEN d ON x.MaXe = d.MaXe
WHERE d.TongCuoc > 5000000;`,
        hint: 'Dùng EXCEPT (hoặc NOT EXISTS): nhánh 1 lấy các xe có x.TaiTrong > 5 và có đơn với YEAR(d.NgayTao) = 2025; nhánh 2 trừ đi các xe từng có đơn với d.TongCuoc > 5000000.',
        trapWarning:
          'Ba bẫy cần chú ý: (1) Lọc năm theo NgayTao (khác Câu 3.1!); (2) "Trên 5 tấn" là > 5 và "lớn hơn 5,000,000" là > 5000000 (xe có đơn đúng 5,000,000 vẫn hợp lệ!); (3) Không viết WHERE d.TongCuoc <= 5000000 vì xe vừa có đơn 3tr vừa có đơn 18tr vẫn bị lọt vào!',
      },
      {
        id: 'LT08_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Phép Chia (NOT EXISTS)',
        title: "Tài xế đã chạy TẤT CẢ các xe thuộc loại 'Xe đông lạnh' tải trọng ≥ 3 tấn",
        prompt:
          "Tìm thông tin các tài xế (mã, họ tên) đã thực hiện đơn vận chuyển bằng tất cả các xe tải thuộc loại ‘Xe đông lạnh’ có tải trọng từ 3 tấn trở lên.",
        starterSql: '',
        solutionSql: `SELECT tx.MaTX, tx.HoTenTX
FROM TAIXE tx
WHERE NOT EXISTS (
    SELECT 1
    FROM XETAI x
    WHERE x.LoaiXe = N'Xe đông lạnh'
      AND x.TaiTrong >= 3
      AND NOT EXISTS (
          SELECT 1
          FROM DONVANCHUYEN d
          WHERE d.MaTX = tx.MaTX
            AND d.MaXe = x.MaXe
      )
);`,
        hint: "Áp dụng phép chia 2 tầng NOT EXISTS: tập bị chia là TAIXE, tập chia là XETAI (LoaiXe = N'Xe đông lạnh' AND TaiTrong >= 3), kiểm tra tồn tại trong DONVANCHUYEN.",
        trapWarning:
          '"Từ 3 tấn trở lên" là TaiTrong >= 3 (bao gồm mốc 3.0 tấn). Nếu dùng cách đếm GROUP BY, nhớ bắt buộc phải dùng COUNT(DISTINCT d.MaXe) vì một tài xế có thể chạy cùng 1 xe đông lạnh nhiều chuyến!',
      },
      {
        id: 'LT08_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'LEFT JOIN / Thống kê',
        title: "Thống kê số đơn đã thanh toán giao năm 2025 của từng khách hàng 'Doanh nghiệp'",
        prompt:
          "Với mỗi khách hàng thuộc loại ‘Doanh nghiệp’, hãy cho biết số lượng đơn vận chuyển đã được thanh toán có ngày giao trong năm 2025. Thông tin hiển thị: Mã khách hàng, họ tên, số lượng.",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen, COUNT(d.MaDVC) AS SoLuongDon
FROM KHACHHANG kh
LEFT JOIN DONVANCHUYEN d
    ON kh.MaKH = d.MaKH
   AND d.TinhTrangTT = N'Đã thanh toán'
   AND YEAR(d.NgayGiao) = 2025
WHERE kh.LoaiKH = N'Doanh nghiệp'
GROUP BY kh.MaKH, kh.HoTen;`,
        hint: "Đặt kh.LoaiKH = N'Doanh nghiệp' ở WHERE, còn d.TinhTrangTT = N'Đã thanh toán' AND YEAR(d.NgayGiao) = 2025 đặt trong ON của LEFT JOIN và đếm bằng COUNT(d.MaDVC).",
        trapWarning:
          'Khách hàng Doanh nghiệp chưa có đơn phù hợp (hoặc chỉ có đơn chưa thanh toán / giao năm 2026) phải xuất hiện với số lượng = 0!',
      },
      {
        id: 'LT08_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Lồng 2 tầng + WITH TIES',
        title: 'Trong các tài xế có số đơn nhiều nhất, tìm người có tổng cước đã thanh toán giao 2025 > 50,000,000',
        prompt:
          'Trong các tài xế có số lượng đơn vận chuyển nhiều nhất, tìm tài xế (mã, họ tên) có tổng cước (TongCuoc) đã thanh toán cho các đơn giao trong năm 2025 nhiều hơn 50,000,000 VNĐ.',
        starterSql: '',
        solutionSql: `SELECT tx.MaTX, tx.HoTenTX
FROM TAIXE tx
JOIN DONVANCHUYEN d ON tx.MaTX = d.MaTX
WHERE d.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(d.NgayGiao) = 2025
  AND tx.MaTX IN (
      SELECT TOP 1 WITH TIES MaTX
      FROM DONVANCHUYEN
      GROUP BY MaTX
      ORDER BY COUNT(MaDVC) DESC
  )
GROUP BY tx.MaTX, tx.HoTenTX
HAVING SUM(d.TongCuoc) > 50000000;`,
        hint: 'Subquery: lấy TOP 1 WITH TIES MaTX có COUNT(MaDVC) cao nhất (tính trên toàn bộ DONVANCHUYEN). Tầng ngoài: lọc các đơn đã thanh toán có YEAR(NgayGiao) = 2025 và HAVING SUM(d.TongCuoc) > 50000000.',
        trapWarning:
          'Kiểm tra kỹ 3 điểm: (1) Bắt buộc dùng WITH TIES ở subquery vì Hidden Test có 4 tài xế đồng hạng 4 đơn; (2) Tổng cước chỉ cộng các đơn Đã thanh toán có YEAR(NgayGiao) = 2025; (3) "Nhiều hơn 50,000,000" là dấu > (tài xế đúng bằng 50,000,000 phải bị loại)!',
      },
    ],
  },
];
