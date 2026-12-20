/**
 * Bộ 4 Đề Luyện Tập Chuẩn UIT (LT09 – LT12):
 * - ĐỀ LT09 (QLTY): Quản lý phòng khám thú y
 * - ĐỀ LT10 (QLTV): Quản lý thư viện cho thuê sách
 * - ĐỀ LT11 (QLGM): Quản lý trung tâm thể hình (Gym)
 * - ĐỀ LT12 (QLDL): Quản lý tour du lịch
 */

export const EXAMS = [
  // =========================================================================
  // ĐỀ LT09 — QLTY (Quản lý phòng khám thú y)
  // =========================================================================
  {
    id: 'LT09',
    code: 'ĐỀ LT09',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý phòng khám thú y',
    dbName: 'QLTY',
    highlights: [
      'CHECK cân nặng 0.2–100 kg & 4 loại thú cưng',
      'Trigger INSERT cập nhật TienThuoc = SUM(ThanhTien)',
      'INTERSECT 2 chuyên khoa & Phép chia Kháng sinh',
      'LEFT JOIN đếm 0 lượt khám & Cực trị ít lần khám nhất',
    ],
    pdfPath: 'Bo_De_Luyen_Tap_UIT/De_Luyen_Tap_CSDL_TH_UIT_DeLT09_QLTY.pdf',
    schema: {
      id: 'QLTY',
      name: 'Quản lý phòng khám thú y (QLTY)',
      description:
        'Lưu trữ thông tin chủ nuôi, thú cưng, bác sĩ thú y, danh mục thuốc, phiếu khám bệnh và chi tiết đơn thuốc kê trong phiếu khám.',
      leafTables: ['CHITIETTHUOC'],
      derivedColumns: ['TienThuoc', 'TongTienTT', 'ThanhTien'],
      tables: [
        {
          name: 'CHUNUOI',
          description: 'Lưu trữ thông tin Chủ nuôi thú cưng',
          columns: [
            { name: 'MaCN', type: 'char(5)', pk: true, desc: 'Mã chủ nuôi' },
            { name: 'HoTenCN', type: 'nvarchar(50)', desc: 'Họ tên chủ nuôi' },
            { name: 'CCCD', type: 'nvarchar(12)', desc: 'Số căn cước công dân' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên lạc' },
            { name: 'DiaChi', type: 'nvarchar(100)', desc: 'Địa chỉ cư trú của chủ nuôi' },
          ],
        },
        {
          name: 'THUCUNG',
          description: 'Lưu trữ thông tin Thú cưng',
          columns: [
            { name: 'MaTC', type: 'char(5)', pk: true, desc: 'Mã thú cưng' },
            { name: 'TenTC', type: 'nvarchar(50)', desc: 'Tên thú cưng' },
            { name: 'LoaiTC', type: 'nvarchar(20)', desc: 'Loại thú cưng (Chó, Mèo, Thỏ, Chim)' },
            { name: 'Giong', type: 'nvarchar(30)', desc: 'Giống loài (Poodle, Corgi, Anh lông ngắn,...)' },
            { name: 'CanNang', type: 'float', desc: 'Cân nặng hiện tại (kg)' },
            { name: 'MaCN', type: 'char(5)', fk: 'CHUNUOI(MaCN)', desc: 'Mã chủ nuôi của thú cưng' },
          ],
        },
        {
          name: 'BACSITY',
          description: 'Lưu trữ thông tin Bác sĩ thú y',
          columns: [
            { name: 'MaBS', type: 'char(5)', pk: true, desc: 'Mã bác sĩ thú y' },
            { name: 'HoTenBS', type: 'nvarchar(50)', desc: 'Họ tên bác sĩ thú y' },
            { name: 'NgayBDLV', type: 'smalldatetime', desc: 'Ngày bắt đầu làm việc' },
            { name: 'ChuyenKhoa', type: 'nvarchar(50)', desc: 'Chuyên khoa (Nội khoa, Phẫu thuật, Da liễu)' },
          ],
        },
        {
          name: 'THUOC',
          description: 'Lưu trữ thông tin Thuốc thú y',
          columns: [
            { name: 'MaThuoc', type: 'char(5)', pk: true, desc: 'Mã thuốc' },
            { name: 'TenThuoc', type: 'nvarchar(50)', desc: 'Tên thuốc thú y' },
            { name: 'LoaiThuoc', type: 'nvarchar(30)', desc: 'Loại thuốc (Kháng sinh, Vaccine, Vitamin, Trị nấm)' },
            { name: 'DVT', type: 'nvarchar(20)', desc: 'Đơn vị tính (Viên, Ống, Lọ, Hộp)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá thuốc (VNĐ)' },
          ],
        },
        {
          name: 'PHIEUKHAM',
          description: 'Lưu trữ thông tin Phiếu khám bệnh thú cưng',
          columns: [
            { name: 'MaPK', type: 'char(5)', pk: true, desc: 'Mã phiếu khám' },
            { name: 'MaTC', type: 'char(5)', fk: 'THUCUNG(MaTC)', desc: 'Mã thú cưng được khám' },
            { name: 'MaBS', type: 'char(5)', fk: 'BACSITY(MaBS)', desc: 'Mã bác sĩ thú y phụ trách' },
            { name: 'NgayKham', type: 'smalldatetime', desc: 'Ngày khám bệnh' },
            { name: 'PhiKham', type: 'money', desc: 'Phí khám bệnh (VNĐ)' },
            { name: 'TienThuoc', type: 'money', desc: 'Tổng tiền thuốc kê trong phiếu (VNĐ)' },
            { name: 'TongTienTT', type: 'money', desc: 'Tổng tiền thanh toán = Phí khám + Tiền thuốc' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)' },
          ],
        },
        {
          name: 'CHITIETTHUOC',
          description: 'Lưu trữ thông tin chi tiết thuốc kê trong phiếu khám',
          columns: [
            { name: 'MaPK', type: 'char(5)', pk: true, fk: 'PHIEUKHAM(MaPK)', desc: 'Mã phiếu khám' },
            { name: 'MaThuoc', type: 'char(5)', pk: true, fk: 'THUOC(MaThuoc)', desc: 'Mã thuốc thú y' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng thuốc kê' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền của thuốc' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE CHUNUOI (
    MaCN char(5) PRIMARY KEY,
    HoTenCN nvarchar(50),
    CCCD nvarchar(12),
    SoDT varchar(15),
    DiaChi nvarchar(100)
);

CREATE TABLE THUCUNG (
    MaTC char(5) PRIMARY KEY,
    TenTC nvarchar(50),
    LoaiTC nvarchar(20),
    Giong nvarchar(30),
    CanNang float,
    MaCN char(5),
    FOREIGN KEY (MaCN) REFERENCES CHUNUOI(MaCN)
);

CREATE TABLE BACSITY (
    MaBS char(5) PRIMARY KEY,
    HoTenBS nvarchar(50),
    NgayBDLV smalldatetime,
    ChuyenKhoa nvarchar(50)
);

CREATE TABLE THUOC (
    MaThuoc char(5) PRIMARY KEY,
    TenThuoc nvarchar(50),
    LoaiThuoc nvarchar(30),
    DVT nvarchar(20),
    DonGia money
);

CREATE TABLE PHIEUKHAM (
    MaPK char(5) PRIMARY KEY,
    MaTC char(5),
    MaBS char(5),
    NgayKham smalldatetime,
    PhiKham money,
    TienThuoc money,
    TongTienTT money,
    TinhTrangTT nvarchar(20),
    FOREIGN KEY (MaTC) REFERENCES THUCUNG(MaTC),
    FOREIGN KEY (MaBS) REFERENCES BACSITY(MaBS)
);

CREATE TABLE CHITIETTHUOC (
    MaPK char(5),
    MaThuoc char(5),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaPK, MaThuoc),
    FOREIGN KEY (MaPK) REFERENCES PHIEUKHAM(MaPK),
    FOREIGN KEY (MaThuoc) REFERENCES THUOC(MaThuoc)
);`,
      sampleSeedSql: `INSERT INTO CHUNUOI VALUES
  ('CN01', N'Nguyễn Văn An', '079090001111', '0901112233', N'Tp.HCM'),
  ('CN02', N'Trần Thị Bình', '079092002222', '0902223344', N'Tp.HCM'),
  ('CN03', N'Lê Hoàng Cường', '001089003333', '0913334455', N'Hà Nội'),
  ('CN04', N'Phạm Minh Dung', '079095004444', '0934445566', N'Tp.HCM'),
  ('CN05', N'Võ Quốc Em', '048091005555', '0985556677', N'Đà Nẵng');

INSERT INTO THUCUNG VALUES
  ('TC01', N'Lucky', N'Chó', N'Poodle', 12.5, 'CN01'),
  ('TC02', N'Miu', N'Mèo', N'Anh lông ngắn', 4.2, 'CN01'),
  ('TC03', N'Bông', N'Chó', N'Corgi', 14.0, 'CN02'),
  ('TC04', N'Bạch Tuyết', N'Thỏ', N'Thỏ Hà Lan', 1.8, 'CN03'),
  ('TC05', N'Sáo Nâu', N'Chim', N'Vẹt Yến Phụng', 0.3, 'CN04'),
  ('TC06', N'Rex', N'Chó', N'Husky', 22.0, 'CN05');

INSERT INTO BACSITY VALUES
  ('BS01', N'BS. Nguyễn Minh Khoa', '2020-03-01', N'Phẫu thuật'),
  ('BS02', N'BS. Trần Lan Hương', '2021-06-15', N'Nội khoa'),
  ('BS03', N'BS. Lê Thanh Tùng', '2019-09-10', N'Da liễu'),
  ('BS04', N'BS. Phạm Thảo My', '2022-01-10', N'Phẫu thuật');

INSERT INTO THUOC VALUES
  ('TH01', N'Amoxicillin Pet', N'Kháng sinh', N'Viên', 50000),
  ('TH02', N'Cefalexin Vet', N'Kháng sinh', N'Hộp', 120000),
  ('TH03', N'Rabisin 5-in-1', N'Vaccine', N'Ống', 150000),
  ('TH04', N'Nutri-Plus Gel', N'Vitamin', N'Lọ', 80000),
  ('TH05', N'Ketoconazole Cream', N'Trị nấm', N'Lọ', 90000);

INSERT INTO PHIEUKHAM VALUES
  ('PK01', 'TC01', 'BS01', '2025-09-05', 200000, 370000, 570000, N'Đã thanh toán'),
  ('PK02', 'TC01', 'BS02', '2025-09-05', 150000, 290000, 440000, N'Đã thanh toán'),
  ('PK03', 'TC01', 'BS03', '2025-05-10', 150000, 90000, 240000, N'Đã thanh toán'),
  ('PK04', 'TC02', 'BS04', '2025-07-12', 250000, 50000, 300000, N'Đã thanh toán'),
  ('PK05', 'TC03', 'BS02', '2025-04-20', 150000, 160000, 310000, N'Đã thanh toán'),
  ('PK06', 'TC03', 'BS03', '2025-09-05', 180000, 190000, 370000, N'Đã thanh toán'),
  ('PK07', 'TC04', 'BS01', '2025-08-01', 300000, 300000, 600000, N'Đã thanh toán'),
  ('PK08', 'TC05', 'BS02', '2025-06-15', 120000, 0, 120000, N'Chưa thanh toán'),
  ('PK09', 'TC06', 'BS03', '2024-11-20', 200000, 180000, 380000, N'Đã thanh toán');

INSERT INTO CHITIETTHUOC VALUES
  ('PK01', 'TH01', 2, 100000),
  ('PK01', 'TH02', 1, 120000),
  ('PK01', 'TH03', 1, 150000),
  ('PK02', 'TH01', 1, 50000),
  ('PK02', 'TH02', 2, 240000),
  ('PK03', 'TH05', 1, 90000),
  ('PK04', 'TH01', 1, 50000),
  ('PK05', 'TH04', 2, 160000),
  ('PK06', 'TH01', 2, 100000),
  ('PK06', 'TH05', 1, 90000),
  ('PK07', 'TH03', 2, 300000),
  ('PK09', 'TH05', 2, 180000);`,
      hiddenSeedSql: `INSERT INTO CHUNUOI VALUES
  ('CN01', N'Nguyễn Văn An', '079090001111', '0901112233', N'Tp.HCM'),
  ('CN02', N'Trần Thị Bình', '079092002222', '0902223344', N'Tp.HCM'),
  ('CN03', N'Lê Hoàng Cường', '001089003333', '0913334455', N'Hà Nội'),
  ('CN04', N'Phạm Minh Dung', '079095004444', '0934445566', N'Tp.HCM'),
  ('CN05', N'Võ Quốc Em', '048091005555', '0985556677', N'Đà Nẵng'),
  ('CN06', N'Đặng Thị Hồng', '079096006666', '0976667788', N'Tp.HCM'),
  ('CN07', N'Huỳnh Tấn Phát', '079093007777', '0967778899', N'Tp.HCM');

INSERT INTO THUCUNG VALUES
  ('TC01', N'Lucky', N'Chó', N'Poodle', 12.5, 'CN01'),
  ('TC02', N'Miu', N'Mèo', N'Maine Coon', 11.0, 'CN01'),
  ('TC03', N'Bông', N'Chó', N'Corgi', 10.0, 'CN02'),
  ('TC04', N'Sóc', N'Chó', N'Phốc Sóc', 9.9, 'CN02'),
  ('TC05', N'Bạch Tuyết', N'Thỏ', N'Thỏ Hà Lan', 1.8, 'CN03'),
  ('TC06', N'Sáo Nâu', N'Chim', N'Vẹt Yến Phụng', 0.3, 'CN04'),
  ('TC07', N'Rex', N'Chó', N'Husky', 16.0, 'CN05'),
  ('TC08', N'Milo', N'Chó', N'Golden', 18.0, 'CN05'),
  ('TC09', N'Mun', N'Mèo', N'Mèo Mướp', 3.5, 'CN07'),
  ('TC10', N'Bim', N'Thỏ', N'Thỏ Sư Tử', 2.0, 'CN03');

INSERT INTO BACSITY VALUES
  ('BS01', N'BS. Nguyễn Minh Khoa', '2020-03-01', N'Phẫu thuật'),
  ('BS02', N'BS. Trần Lan Hương', '2021-06-15', N'Nội khoa'),
  ('BS03', N'BS. Lê Thanh Tùng', '2019-09-10', N'Da liễu'),
  ('BS04', N'BS. Phạm Thảo My', '2022-01-10', N'Phẫu thuật'),
  ('BS05', N'BS. Đỗ Hữu Nghĩa', '2021-11-01', N'Nội khoa');

INSERT INTO THUOC VALUES
  ('TH01', N'Amoxicillin Pet', N'Kháng sinh', N'Viên', 50000),
  ('TH02', N'Cefalexin Vet', N'Kháng sinh', N'Hộp', 120000),
  ('TH03', N'Rabisin 5-in-1', N'Vaccine', N'Ống', 150000),
  ('TH04', N'Nutri-Plus Gel', N'Vitamin', N'Lọ', 80000),
  ('TH05', N'Ketoconazole Cream', N'Trị nấm', N'Lọ', 90000),
  ('TH06', N'Doxycycline Vet', N'Kháng sinh', N'Viên', 40000);

INSERT INTO PHIEUKHAM VALUES
  ('PK01', 'TC01', 'BS01', '2025-09-05', 200000, 410000, 610000, N'Đã thanh toán'),
  ('PK02', 'TC01', 'BS01', '2025-03-15', 200000, 50000, 250000, N'Đã thanh toán'),
  ('PK03', 'TC01', 'BS02', '2025-09-05', 150000, 360000, 510000, N'Đã thanh toán'),
  ('PK04', 'TC01', 'BS03', '2025-05-10', 150000, 90000, 240000, N'Đã thanh toán'),
  ('PK05', 'TC02', 'BS02', '2025-04-12', 150000, 80000, 230000, N'Đã thanh toán'),
  ('PK06', 'TC02', 'BS03', '2025-09-05', 180000, 240000, 420000, N'Đã thanh toán'),
  ('PK07', 'TC03', 'BS02', '2025-02-18', 150000, 50000, 200000, N'Đã thanh toán'),
  ('PK08', 'TC03', 'BS03', '2025-06-22', 150000, 90000, 240000, N'Đã thanh toán'),
  ('PK09', 'TC04', 'BS02', '2025-03-01', 150000, 40000, 190000, N'Đã thanh toán'),
  ('PK10', 'TC04', 'BS03', '2025-07-09', 150000, 90000, 240000, N'Đã thanh toán'),
  ('PK11', 'TC05', 'BS04', '2025-08-01', 350000, 150000, 500000, N'Đã thanh toán'),
  ('PK12', 'TC06', 'BS02', '2025-09-05', 120000, 40000, 160000, N'Chưa thanh toán'),
  ('PK13', 'TC07', 'BS02', '2024-12-20', 200000, 120000, 320000, N'Đã thanh toán'),
  ('PK14', 'TC07', 'BS03', '2025-09-06', 180000, 120000, 300000, N'Đã thanh toán'),
  ('PK15', 'TC08', 'BS02', '2025-01-25', 150000, 80000, 230000, N'Đã thanh toán'),
  ('PK16', 'TC08', 'BS05', '2025-05-30', 150000, 50000, 200000, N'Đã thanh toán'),
  ('PK17', 'TC09', 'BS04', '2024-10-15', 400000, 300000, 700000, N'Đã thanh toán'),
  ('PK18', 'TC10', 'BS01', '2025-10-02', 349000, 150000, 499000, N'Đã thanh toán');

INSERT INTO CHITIETTHUOC VALUES
  ('PK01', 'TH01', 2, 100000),
  ('PK01', 'TH02', 1, 120000),
  ('PK01', 'TH03', 1, 150000),
  ('PK01', 'TH06', 1, 40000),
  ('PK02', 'TH01', 1, 50000),
  ('PK03', 'TH01', 1, 50000),
  ('PK03', 'TH02', 1, 120000),
  ('PK03', 'TH03', 1, 150000),
  ('PK03', 'TH06', 1, 40000),
  ('PK04', 'TH05', 1, 90000),
  ('PK05', 'TH04', 1, 80000),
  ('PK06', 'TH01', 1, 50000),
  ('PK06', 'TH03', 1, 150000),
  ('PK06', 'TH06', 1, 40000),
  ('PK07', 'TH01', 1, 50000),
  ('PK08', 'TH05', 1, 90000),
  ('PK09', 'TH06', 1, 40000),
  ('PK10', 'TH05', 1, 90000),
  ('PK11', 'TH03', 1, 150000),
  ('PK12', 'TH06', 1, 40000),
  ('PK13', 'TH02', 1, 120000),
  ('PK14', 'TH02', 1, 120000),
  ('PK15', 'TH04', 1, 80000),
  ('PK16', 'TH01', 1, 50000),
  ('PK17', 'TH03', 2, 300000),
  ('PK18', 'TH03', 1, 150000);`,
      zeroInjectSql: `INSERT INTO CHUNUOI VALUES ('CN901', N'Lâm Thị Trống', '079099009901', NULL, N'Tp.HCM');
INSERT INTO BACSITY VALUES ('BS901', N'BS. Vũ Minh Mới', '2025-01-01', N'Phẫu thuật');
INSERT INTO THUOC VALUES ('TH901', N'Azithromycin Vet', N'Kháng sinh', N'Viên', 60000);
INSERT INTO THUCUNG VALUES ('TC901', N'Mèo Chưa Khám', N'Mèo', N'Mướp', 3.0, 'CN901');`,
    },
    questions: [
      {
        id: 'LT09_1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý phòng khám thú y (QLTY)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLTY gồm 6 quan hệ: CHUNUOI, THUCUNG, BACSITY, THUOC, PHIEUKHAM và CHITIETTHUOC theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính (lưu ý khóa chính tổ hợp trên CHITIETTHUOC) và các khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE CHUNUOI (
    MaCN char(5) PRIMARY KEY,
    HoTenCN nvarchar(50),
    CCCD nvarchar(12),
    SoDT varchar(15),
    DiaChi nvarchar(100)
);

CREATE TABLE THUCUNG (
    MaTC char(5) PRIMARY KEY,
    TenTC nvarchar(50),
    LoaiTC nvarchar(20),
    Giong nvarchar(30),
    CanNang float,
    MaCN char(5) FOREIGN KEY REFERENCES CHUNUOI(MaCN)
);

CREATE TABLE BACSITY (
    MaBS char(5) PRIMARY KEY,
    HoTenBS nvarchar(50),
    NgayBDLV smalldatetime,
    ChuyenKhoa nvarchar(50)
);

CREATE TABLE THUOC (
    MaThuoc char(5) PRIMARY KEY,
    TenThuoc nvarchar(50),
    LoaiThuoc nvarchar(30),
    DVT nvarchar(20),
    DonGia money
);

CREATE TABLE PHIEUKHAM (
    MaPK char(5) PRIMARY KEY,
    MaTC char(5) FOREIGN KEY REFERENCES THUCUNG(MaTC),
    MaBS char(5) FOREIGN KEY REFERENCES BACSITY(MaBS),
    NgayKham smalldatetime,
    PhiKham money,
    TienThuoc money,
    TongTienTT money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETTHUOC (
    MaPK char(5) FOREIGN KEY REFERENCES PHIEUKHAM(MaPK),
    MaThuoc char(5) FOREIGN KEY REFERENCES THUOC(MaThuoc),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaPK, MaThuoc)
);`,
        hint: 'Tạo các bảng độc lập (CHUNUOI, BACSITY, THUOC) trước, sau đó tạo THUCUNG -> PHIEUKHAM -> CHITIETTHUOC với PRIMARY KEY (MaPK, MaThuoc).',
        trapWarning:
          'Bảng CHITIETTHUOC có khóa chính tổ hợp gồm 2 cột (MaPK, MaThuoc); không được đặt từ khóa PRIMARY KEY tách rời trên từng cột.',
      },
      {
        id: 'LT09_21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['THUCUNG'],
        strictNull: false,
        title: 'Ràng buộc cân nặng thú cưng từ 0.2 đến 100 kg',
        prompt: 'Cân nặng của mỗi thú cưng (CanNang) có giá trị từ 0.2 đến 100 kg.',
        starterSql: '',
        solutionSql: `ALTER TABLE THUCUNG
ADD CONSTRAINT CK_THUCUNG_CanNang CHECK (CanNang >= 0.2 AND CanNang <= 100);`,
        hint: 'Dùng ALTER TABLE THUCUNG ADD CONSTRAINT ... CHECK (CanNang BETWEEN 0.2 AND 100).',
        trapWarning:
          '"Từ 0.2 đến 100 kg" bao gồm cả hai đầu mút (>= 0.2 AND <= 100). Viết > 0.2 hoặc < 100 sẽ chặn nhầm thú cưng nặng đúng 0.2 kg hoặc 100 kg.',
        checkTests: [
          { name: 'Chấp nhận mốc biên dưới CanNang = 0.2 kg', sql: "INSERT INTO THUCUNG VALUES ('TC901', N'Chim Sâu', N'Chim', N'Yến Phụng', 0.2, 'CN01');" },
          { name: 'Chấp nhận mốc biên trên CanNang = 100 kg', sql: "INSERT INTO THUCUNG VALUES ('TC902', N'Ngao Tạng', N'Chó', N'Tibetan Mastiff', 100, 'CN01');" },
          { name: 'Chặn CanNang = 0.19 (< 0.2)', sql: "INSERT INTO THUCUNG VALUES ('TC903', N'Chim Nhỏ', N'Chim', N'Sẻ', 0.19, 'CN01');" },
          { name: 'Chặn CanNang = 100.1 (> 100)', sql: "INSERT INTO THUCUNG VALUES ('TC904', N'Chó Quá Khổ', N'Chó', N'Mastiff', 100.1, 'CN01');" },
          { name: 'Chặn CanNang âm = -1', sql: "INSERT INTO THUCUNG VALUES ('TC905', N'Mèo Lỗi', N'Mèo', N'Mướp', -1, 'CN01');" },
          { name: 'Chặn UPDATE CanNang = 0 trên TC01', sql: "UPDATE THUCUNG SET CanNang = 0 WHERE MaTC = 'TC01';" },
          { name: 'Chấp nhận UPDATE CanNang = 15.5 trên TC01', sql: "UPDATE THUCUNG SET CanNang = 15.5 WHERE MaTC = 'TC01';" },
        ],
      },
      {
        id: 'LT09_22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['THUCUNG'],
        strictNull: false,
        title: "Ràng buộc loại thú cưng ('Chó', 'Mèo', 'Thỏ', 'Chim')",
        prompt: "Loại thú cưng (LoaiTC) chỉ nhận một trong các giá trị ‘Chó’, ‘Mèo’, ‘Thỏ’ hoặc ‘Chim’.",
        starterSql: '',
        solutionSql: `ALTER TABLE THUCUNG
ADD CONSTRAINT CK_THUCUNG_LoaiTC CHECK (LoaiTC IN (N'Chó', N'Mèo', N'Thỏ', N'Chim'));`,
        hint: "Dùng CHECK (LoaiTC IN (N'Chó', N'Mèo', N'Thỏ', N'Chim')) trên bảng THUCUNG.",
        trapWarning:
          'Luôn thêm tiền tố N trước chuỗi tiếng Việt có dấu (N\'Chó\', N\'Mèo\', N\'Thỏ\', N\'Chim\') trong SQL Server để tránh lỗi mã hóa Unicode.',
        checkTests: [
          { name: "Chấp nhận LoaiTC = 'Chó'", sql: "INSERT INTO THUCUNG VALUES ('TC911', N'Cún', N'Chó', N'Shiba', 10.0, 'CN01');" },
          { name: "Chấp nhận LoaiTC = 'Mèo'", sql: "INSERT INTO THUCUNG VALUES ('TC912', N'Mun', N'Mèo', N'Ba Tư', 4.5, 'CN01');" },
          { name: "Chấp nhận LoaiTC = 'Thỏ'", sql: "INSERT INTO THUCUNG VALUES ('TC913', N'Bông', N'Thỏ', N'Tai Cụp', 2.1, 'CN01');" },
          { name: "Chấp nhận LoaiTC = 'Chim'", sql: "INSERT INTO THUCUNG VALUES ('TC914', N'Vẹt', N'Chim', N'Macaw', 0.8, 'CN01');" },
          { name: "Chặn LoaiTC = 'Hamster' (ngoài danh mục)", sql: "INSERT INTO THUCUNG VALUES ('TC915', N'Chuột', N'Hamster', N'Bear', 0.3, 'CN01');" },
          { name: "Chặn UPDATE LoaiTC = 'Rùa' trên TC02", sql: "UPDATE THUCUNG SET LoaiTC = N'Rùa' WHERE MaTC = 'TC02';" },
        ],
      },
      {
        id: 'LT09_23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger INSERT: Cập nhật TienThuoc = SUM(ThanhTien) khi thêm chi tiết thuốc',
        prompt:
          'Tổng tiền thuốc (TienThuoc) trong phiếu khám được tính bằng tổng thành tiền của các chi tiết thuốc (ThanhTien) thuộc phiếu khám đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới một chi tiết thuốc.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETTHUOC_Insert
ON CHITIETTHUOC
FOR INSERT
AS
BEGIN
    UPDATE PHIEUKHAM
    SET TienThuoc = ISNULL((
        SELECT SUM(ct.ThanhTien)
        FROM CHITIETTHUOC ct
        WHERE ct.MaPK = PHIEUKHAM.MaPK
    ), 0)
    WHERE MaPK IN (SELECT MaPK FROM INSERTED);
END;`,
        hint: 'Viết Trigger FOR INSERT trên bảng CHITIETTHUOC, tự động tính lại tổng SUM(ThanhTien) của các chi tiết thuốc theo từng MaPK xuất hiện trong bảng ảo INSERTED.',
        trapWarning:
          'Không dùng biến đơn (SELECT @MaPK = MaPK, @TT = ThanhTien FROM INSERTED) vì khi INSERT nhiều dòng cùng lúc (batch) biến đơn chỉ giữ 1 dòng cuối cùng, làm bỏ sót các phiếu khám và thuốc khác!',
        triggerTests: [
          {
            name: 'Thêm 1 thuốc mới vào phiếu khám đã có thuốc (PK01 thêm TH04 = 160,000 -> TienThuoc = 530,000)',
            category: 'Đơn dòng hợp lệ',
            actions: ["INSERT INTO CHITIETTHUOC VALUES ('PK01', 'TH04', 2, 160000);"],
          },
          {
            name: 'Thêm thuốc đầu tiên vào phiếu khám chưa có thuốc nào (PK08 vốn TienThuoc = 0 -> cập nhật 100,000)',
            category: 'Biên từ 0',
            actions: ["INSERT INTO CHITIETTHUOC VALUES ('PK08', 'TH01', 2, 100000);"],
          },
          {
            name: 'Biên ThanhTien = 0 (thuốc miễn phí thêm vào PK02 -> TienThuoc giữ nguyên 290,000)',
            category: 'Biên giá trị 0',
            actions: ["INSERT INTO CHITIETTHUOC VALUES ('PK02', 'TH04', 1, 0);"],
          },
          {
            name: 'Batch đa dòng: thêm đồng thời 2 thuốc vào CÙNG 1 phiếu khám PK04 (50,000 + 80,000 + 90,000 = 220,000)',
            category: 'Đa dòng cùng phiếu',
            actions: [
              "INSERT INTO CHITIETTHUOC VALUES ('PK04', 'TH04', 1, 80000), ('PK04', 'TH05', 1, 90000);",
            ],
          },
          {
            name: 'Batch đa dòng: thêm thuốc đồng thời vào 2 phiếu khám KHÁC NHAU (PK03 và PK05)',
            category: 'Đa dòng khác phiếu',
            actions: [
              "INSERT INTO CHITIETTHUOC VALUES ('PK03', 'TH01', 2, 100000), ('PK05', 'TH02', 1, 120000);",
            ],
          },
          {
            name: 'Thêm 2 lượt liên tiếp vào cùng phiếu khám PK08 (100,000 rồi cộng thêm 120,000 = 220,000)',
            category: 'Tích lũy liên tiếp',
            actions: [
              "INSERT INTO CHITIETTHUOC VALUES ('PK08', 'TH01', 2, 100000);",
              "INSERT INTO CHITIETTHUOC VALUES ('PK08', 'TH02', 1, 120000);",
            ],
          },
        ],
      },
      {
        id: 'LT09_31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Bác sĩ chuyên khoa 'Phẫu thuật' và thú cưng đã khám trong năm 2025",
        prompt:
          "Liệt kê thông tin các bác sĩ thú y (mã, họ tên) thuộc chuyên khoa ‘Phẫu thuật’ cùng với thông tin thú cưng (mã thú cưng, tên thú cưng, loại thú cưng) mà bác sĩ đó đã khám trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT bs.MaBS, bs.HoTenBS, tc.MaTC, tc.TenTC, tc.LoaiTC
FROM BACSITY bs
JOIN PHIEUKHAM pk ON bs.MaBS = pk.MaBS
JOIN THUCUNG tc ON pk.MaTC = tc.MaTC
WHERE bs.ChuyenKhoa = N'Phẫu thuật'
  AND YEAR(pk.NgayKham) = 2025;`,
        hint: "Kết 3 bảng BACSITY - PHIEUKHAM - THUCUNG, lọc ChuyenKhoa = N'Phẫu thuật' và YEAR(NgayKham) = 2025, dùng DISTINCT để tránh lặp nếu bác sĩ khám cùng thú cưng nhiều lần.",
        trapWarning:
          'Nếu bác sĩ Phẫu thuật khám cùng một thú cưng 2 lần trong năm 2025 mà quên DISTINCT thì cặp (MaBS, MaTC) sẽ bị lặp dòng!',
      },
      {
        id: 'LT09_32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP',
        ordered: false,
        title: "Phép giao: Chó >= 10 kg được khám bởi CẢ 'Nội khoa' và 'Da liễu' năm 2025",
        prompt:
          "Liệt kê các thú cưng (mã, tên thú cưng) thuộc loại ‘Chó’ có cân nặng từ 10 kg trở lên và được khám bởi bác sĩ thuộc cả hai chuyên khoa ‘Nội khoa’ và ‘Da liễu’ trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT tc.MaTC, tc.TenTC
FROM THUCUNG tc
JOIN PHIEUKHAM pk ON tc.MaTC = pk.MaTC
JOIN BACSITY bs ON pk.MaBS = bs.MaBS
WHERE tc.LoaiTC = N'Chó'
  AND tc.CanNang >= 10
  AND YEAR(pk.NgayKham) = 2025
  AND bs.ChuyenKhoa = N'Nội khoa'
INTERSECT
SELECT tc.MaTC, tc.TenTC
FROM THUCUNG tc
JOIN PHIEUKHAM pk ON tc.MaTC = pk.MaTC
JOIN BACSITY bs ON pk.MaBS = bs.MaBS
WHERE tc.LoaiTC = N'Chó'
  AND tc.CanNang >= 10
  AND YEAR(pk.NgayKham) = 2025
  AND bs.ChuyenKhoa = N'Da liễu';`,
        hint: "Dùng INTERSECT giữa hai nhánh cùng lọc LoaiTC = N'Chó', CanNang >= 10 và YEAR(NgayKham) = 2025, khác nhau ở bs.ChuyenKhoa.",
        trapWarning:
          'Chú ý giữ YEAR(pk.NgayKham) = 2025 ở CẢ hai nhánh INTERSECT và mốc biên "từ 10 kg trở lên" là CanNang >= 10 (không phải > 10)!',
      },
      {
        id: 'LT09_33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Thuốc 'Kháng sinh' có trong TẤT CẢ phiếu khám ngày 05/09/2025 đã thanh toán",
        prompt:
          "Tìm thông tin các thuốc (mã, tên thuốc) thuộc loại ‘Kháng sinh’ có trong chi tiết của tất cả các phiếu khám vào ngày 05/09/2025 và đã được thanh toán.",
        starterSql: '',
        solutionSql: `SELECT t.MaThuoc, t.TenThuoc
FROM THUOC t
WHERE t.LoaiThuoc = N'Kháng sinh'
  AND EXISTS (
      SELECT 1
      FROM PHIEUKHAM pk0
      WHERE pk0.NgayKham = '05/09/2025'
        AND pk0.TinhTrangTT = N'Đã thanh toán'
  )
  AND NOT EXISTS (
      SELECT 1
      FROM PHIEUKHAM pk
      WHERE pk.NgayKham = '05/09/2025'
        AND pk.TinhTrangTT = N'Đã thanh toán'
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETTHUOC ct
            WHERE ct.MaThuoc = t.MaThuoc
              AND ct.MaPK = pk.MaPK
        )
  );`,
        hint: "Tập bị chia là THUOC (LoaiThuoc = N'Kháng sinh'), tập chia là PHIEUKHAM (NgayKham = '05/09/2025' AND TinhTrangTT = N'Đã thanh toán'), quan hệ nối là CHITIETTHUOC.",
        trapWarning:
          "Nếu quên lọc TinhTrangTT = N'Đã thanh toán' trên tập chia PHIEUKHAM, phiếu khám ngày 05/09/2025 ở trạng thái 'Chưa thanh toán' sẽ làm mất thuốc đáp án!",
      },
      {
        id: 'LT09_34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY',
        ordered: false,
        title: "Với mỗi chủ nuôi ở 'Tp.HCM', đếm số lượt khám đã thanh toán năm 2025",
        prompt:
          "Với mỗi chủ nuôi có địa chỉ ở ‘Tp.HCM’, hãy cho biết số lượt khám bệnh đã thanh toán của các thú cưng thuộc chủ nuôi đó trong năm 2025. Thông tin hiển thị: Mã chủ nuôi, họ tên chủ nuôi, số lượt.",
        starterSql: '',
        solutionSql: `SELECT cn.MaCN, cn.HoTenCN, COUNT(pk.MaPK) AS SoLuot
FROM CHUNUOI cn
LEFT JOIN THUCUNG tc ON cn.MaCN = tc.MaCN
LEFT JOIN PHIEUKHAM pk
  ON tc.MaTC = pk.MaTC
  AND pk.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(pk.NgayKham) = 2025
WHERE cn.DiaChi = N'Tp.HCM'
GROUP BY cn.MaCN, cn.HoTenCN;`,
        hint: "Dùng chuỗi LEFT JOIN từ CHUNUOI -> THUCUNG -> PHIEUKHAM, đặt điều kiện lọc của PHIEUKHAM vào mệnh đề ON và điều kiện cn.DiaChi = N'Tp.HCM' ở WHERE.",
        trapWarning:
          'Phải LEFT JOIN ở CẢ hai bước (CHUNUOI -> THUCUNG và THUCUNG -> PHIEUKHAM) và đếm COUNT(pk.MaPK) để chủ nuôi chưa có thú cưng hoặc chưa có phiếu đã thanh toán năm 2025 vẫn hiện số lượt = 0!',
      },
      {
        id: 'LT09_35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Trong các thú cưng khám ít nhất, tìm thú cưng đã thanh toán < 500,000 VNĐ năm 2025',
        prompt:
          'Trong các thú cưng có số lần khám bệnh ít nhất, tìm thú cưng (mã, tên thú cưng) có tổng số tiền đã thanh toán cho các phiếu khám trong năm 2025 ít hơn 500,000 VNĐ.',
        starterSql: '',
        solutionSql: `SELECT tc.MaTC, tc.TenTC
FROM THUCUNG tc
LEFT JOIN PHIEUKHAM pk
  ON tc.MaTC = pk.MaTC
  AND YEAR(pk.NgayKham) = 2025
  AND pk.TinhTrangTT = N'Đã thanh toán'
WHERE tc.MaTC IN (
    SELECT TOP 1 WITH TIES tc2.MaTC
    FROM THUCUNG tc2
    LEFT JOIN PHIEUKHAM pk2 ON tc2.MaTC = pk2.MaTC
    GROUP BY tc2.MaTC
    ORDER BY COUNT(pk2.MaPK) ASC
)
GROUP BY tc.MaTC, tc.TenTC
HAVING ISNULL(SUM(pk.TongTienTT), 0) < 500000;`,
        hint: 'Tầng trong tìm các MaTC có số lần khám ít nhất (TOP 1 WITH TIES ... ORDER BY COUNT(pk2.MaPK) ASC); tầng ngoài dùng LEFT JOIN + ISNULL(SUM(pk.TongTienTT), 0) < 500000.',
        trapWarning:
          'Thú cưng có ít lần khám nhất nhưng phiếu chưa thanh toán hoặc khám năm 2024 sẽ có tổng tiền ĐÃ thanh toán năm 2025 = 0 (< 500,000). Nếu dùng INNER JOIN ở tầng ngoài sẽ bỏ sót ngay!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT10 — QLTV (Quản lý thư viện cho thuê sách)
  // =========================================================================
  {
    id: 'LT10',
    code: 'ĐỀ LT10',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý thư viện cho thuê sách',
    dbName: 'QLTV',
    highlights: [
      'CHECK NgayMuon <= HanTra & 3 loại độc giả',
      'Trigger DELETE cập nhật TongTienThue về 0 an toàn',
      'EXCEPT loại độc giả mượn sách Mỹ & Phép chia sách KHMT 2024',
      'LEFT JOIN NXB Việt Nam & Cực trị lồng 2 tầng Kinh tế',
    ],
    pdfPath: 'Bo_De_Luyen_Tap_UIT/De_Luyen_Tap_CSDL_TH_UIT_DeLT10_QLTV.pdf',
    schema: {
      id: 'QLTV',
      name: 'Quản lý thư viện cho thuê sách (QLTV)',
      description:
        'Lưu trữ thông tin độc giả, thủ thư, nhà xuất bản, đầu sách, phiếu mượn sách và chi tiết sách mượn theo số ngày thuê.',
      leafTables: ['CHITIETPM', 'PHIEUMUON'],
      derivedColumns: ['TongTienThue', 'ThanhTien'],
      tables: [
        {
          name: 'DOCGIA',
          description: 'Lưu trữ thông tin Độc giả thư viện',
          columns: [
            { name: 'MaDG', type: 'char(5)', pk: true, desc: 'Mã độc giả' },
            { name: 'HoTenDG', type: 'nvarchar(50)', desc: 'Họ tên độc giả' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'CCCD', type: 'nvarchar(12)', desc: 'Số căn cước công dân' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên lạc' },
            { name: 'LoaiDG', type: 'nvarchar(20)', desc: 'Loại độc giả (Sinh viên, Giảng viên, Khách ngoài)' },
          ],
        },
        {
          name: 'THUTHU',
          description: 'Lưu trữ thông tin Thủ thư quản lý',
          columns: [
            { name: 'MaTT', type: 'char(5)', pk: true, desc: 'Mã thủ thư' },
            { name: 'HoTenTT', type: 'nvarchar(50)', desc: 'Họ tên thủ thư' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'NgayVL', type: 'smalldatetime', desc: 'Ngày vào làm' },
            { name: 'CaTruc', type: 'nvarchar(15)', desc: 'Ca trực làm việc (Sáng, Chiều, Tối)' },
          ],
        },
        {
          name: 'NHAXUATBAN',
          description: 'Lưu trữ thông tin Nhà xuất bản',
          columns: [
            { name: 'MaNXB', type: 'char(5)', pk: true, desc: 'Mã nhà xuất bản' },
            { name: 'TenNXB', type: 'nvarchar(50)', desc: 'Tên nhà xuất bản' },
            { name: 'QuocGia', type: 'nvarchar(50)', desc: 'Quốc gia đặt trụ sở (Việt Nam, Mỹ, Anh,...)' },
            { name: 'DiaChi', type: 'nvarchar(100)', desc: 'Địa chỉ nhà xuất bản' },
          ],
        },
        {
          name: 'SACH',
          description: 'Lưu trữ thông tin Sách trong thư viện',
          columns: [
            { name: 'MaSach', type: 'char(5)', pk: true, desc: 'Mã sách' },
            { name: 'TenSach', type: 'nvarchar(100)', desc: 'Tên sách' },
            { name: 'MaNXB', type: 'char(5)', fk: 'NHAXUATBAN(MaNXB)', desc: 'Mã nhà xuất bản' },
            { name: 'TheLoai', type: 'nvarchar(30)', desc: 'Thể loại (Khoa học máy tính, Kinh tế, Văn học)' },
            { name: 'NamXB', type: 'int', desc: 'Năm xuất bản' },
            { name: 'GiaThue', type: 'money', desc: 'Giá thuê mỗi ngày (VNĐ)' },
          ],
        },
        {
          name: 'PHIEUMUON',
          description: 'Lưu trữ thông tin Phiếu mượn sách',
          columns: [
            { name: 'MaPM', type: 'char(5)', pk: true, desc: 'Mã phiếu mượn' },
            { name: 'MaDG', type: 'char(5)', fk: 'DOCGIA(MaDG)', desc: 'Mã độc giả mượn sách' },
            { name: 'MaTT', type: 'char(5)', fk: 'THUTHU(MaTT)', desc: 'Mã thủ thư lập phiếu' },
            { name: 'NgayMuon', type: 'smalldatetime', desc: 'Ngày mượn sách' },
            { name: 'HanTra', type: 'smalldatetime', desc: 'Ngày hẹn trả sách' },
            { name: 'TongTienThue', type: 'money', desc: 'Tổng tiền thuê sách của phiếu (VNĐ)' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)' },
          ],
        },
        {
          name: 'CHITIETPM',
          description: 'Lưu trữ thông tin chi tiết sách mượn trong phiếu',
          columns: [
            { name: 'MaPM', type: 'char(5)', pk: true, fk: 'PHIEUMUON(MaPM)', desc: 'Mã phiếu mượn' },
            { name: 'MaSach', type: 'char(5)', pk: true, fk: 'SACH(MaSach)', desc: 'Mã sách được mượn' },
            { name: 'SoNgayThue', type: 'int', desc: 'Số ngày thuê sách' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền thuê cuốn sách' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE DOCGIA (
    MaDG char(5) PRIMARY KEY,
    HoTenDG nvarchar(50),
    NgaySinh smalldatetime,
    CCCD nvarchar(12),
    SoDT varchar(15),
    LoaiDG nvarchar(20)
);

CREATE TABLE THUTHU (
    MaTT char(5) PRIMARY KEY,
    HoTenTT nvarchar(50),
    NgaySinh smalldatetime,
    NgayVL smalldatetime,
    CaTruc nvarchar(15)
);

CREATE TABLE NHAXUATBAN (
    MaNXB char(5) PRIMARY KEY,
    TenNXB nvarchar(50),
    QuocGia nvarchar(50),
    DiaChi nvarchar(100)
);

CREATE TABLE SACH (
    MaSach char(5) PRIMARY KEY,
    TenSach nvarchar(100),
    MaNXB char(5),
    TheLoai nvarchar(30),
    NamXB int,
    GiaThue money,
    FOREIGN KEY (MaNXB) REFERENCES NHAXUATBAN(MaNXB)
);

CREATE TABLE PHIEUMUON (
    MaPM char(5) PRIMARY KEY,
    MaDG char(5),
    MaTT char(5),
    NgayMuon smalldatetime,
    HanTra smalldatetime,
    TongTienThue money,
    TinhTrangTT nvarchar(20),
    FOREIGN KEY (MaDG) REFERENCES DOCGIA(MaDG),
    FOREIGN KEY (MaTT) REFERENCES THUTHU(MaTT)
);

CREATE TABLE CHITIETPM (
    MaPM char(5),
    MaSach char(5),
    SoNgayThue int,
    ThanhTien money,
    PRIMARY KEY (MaPM, MaSach),
    FOREIGN KEY (MaPM) REFERENCES PHIEUMUON(MaPM),
    FOREIGN KEY (MaSach) REFERENCES SACH(MaSach)
);`,
      sampleSeedSql: `INSERT INTO DOCGIA VALUES
  ('DG01', N'Nguyễn Hữu Đạt', '2003-04-12', '079203001111', '0901112201', N'Sinh viên'),
  ('DG02', N'Trần Ngọc Hà', '2004-08-21', '079204002222', '0902223302', N'Sinh viên'),
  ('DG03', N'Lê Quang Khải', '1985-02-15', '079085003333', '0913334403', N'Giảng viên'),
  ('DG04', N'Phạm Thu Lan', '1995-11-30', '079095004444', '0934445504', N'Khách ngoài'),
  ('DG05', N'Vũ Đình Nam', '2002-07-09', '079202005555', '0985556605', N'Sinh viên');

INSERT INTO THUTHU VALUES
  ('TT01', N'Đỗ Minh Anh', '1992-05-10', '2018-09-01', N'Sáng'),
  ('TT02', N'Bùi Quốc Bảo', '1990-09-22', '2019-03-15', N'Chiều'),
  ('TT03', N'Hoàng Thùy Chi', '1996-12-03', '2021-06-01', N'Tối');

INSERT INTO NHAXUATBAN VALUES
  ('NXB01', N'NXB Trẻ', N'Việt Nam', N'Tp.HCM'),
  ('NXB02', N'NXB ĐHQG TP.HCM', N'Việt Nam', N'Tp.HCM'),
  ('NXB03', N'NXB Kim Đồng', N'Việt Nam', N'Hà Nội'),
  ('NXB04', N'O''Reilly Media', N'Mỹ', N'California');

INSERT INTO SACH VALUES
  ('SA01', N'Cấu trúc dữ liệu và Giải thuật', 'NXB02', N'Khoa học máy tính', 2024, 15000),
  ('SA02', N'Hệ quản trị CSDL SQL Server', 'NXB02', N'Khoa học máy tính', 2024, 20000),
  ('SA03', N'Designing Data-Intensive Applications', 'NXB04', N'Khoa học máy tính', 2023, 25000),
  ('SA04', N'Kinh tế học vi mô', 'NXB01', N'Kinh tế', 2024, 10000),
  ('SA05', N'Quản trị tài chính doanh nghiệp', 'NXB01', N'Kinh tế', 2023, 12000),
  ('SA06', N'Cho tôi xin một vé đi tuổi thơ', 'NXB03', N'Văn học', 2022, 8000);

INSERT INTO PHIEUMUON VALUES
  ('PM01', 'DG01', 'TT01', '2025-02-10', '2025-02-20', 450000, N'Đã thanh toán'),
  ('PM02', 'DG01', 'TT02', '2025-05-05', '2025-05-20', 180000, N'Đã thanh toán'),
  ('PM03', 'DG02', 'TT01', '2025-03-12', '2025-03-22', 280000, N'Đã thanh toán'),
  ('PM04', 'DG02', 'TT03', '2025-06-01', '2025-06-15', 120000, N'Đã thanh toán'),
  ('PM05', 'DG03', 'TT01', '2025-04-01', '2025-04-15', 175000, N'Đã thanh toán'),
  ('PM06', 'DG04', 'TT02', '2025-07-01', '2025-07-25', 380000, N'Đã thanh toán'),
  ('PM07', 'DG05', 'TT01', '2024-11-10', '2024-11-20', 80000, N'Đã thanh toán'),
  ('PM08', 'DG03', 'TT02', '2025-08-10', '2025-08-18', 64000, N'Chưa thanh toán');

INSERT INTO CHITIETPM VALUES
  ('PM01', 'SA01', 10, 150000),
  ('PM01', 'SA02', 10, 200000),
  ('PM01', 'SA04', 10, 100000),
  ('PM02', 'SA05', 15, 180000),
  ('PM03', 'SA01', 7, 105000),
  ('PM03', 'SA03', 7, 175000),
  ('PM04', 'SA04', 12, 120000),
  ('PM05', 'SA01', 5, 75000),
  ('PM05', 'SA02', 5, 100000),
  ('PM06', 'SA04', 20, 200000),
  ('PM06', 'SA05', 15, 180000),
  ('PM07', 'SA06', 10, 80000),
  ('PM08', 'SA06', 8, 64000);`,
      hiddenSeedSql: `INSERT INTO DOCGIA VALUES
  ('DG01', N'Nguyễn Hữu Đạt', '2003-04-12', '079203001111', '0901112201', N'Sinh viên'),
  ('DG02', N'Trần Ngọc Hà', '2004-08-21', '079204002222', '0902223302', N'Sinh viên'),
  ('DG03', N'Lê Quang Khải', '1985-02-15', '079085003333', '0913334403', N'Giảng viên'),
  ('DG04', N'Phạm Thu Lan', '1995-11-30', '079095004444', '0934445504', N'Khách ngoài'),
  ('DG05', N'Vũ Đình Nam', '2002-07-09', '079202005555', '0985556605', N'Sinh viên'),
  ('DG06', N'Đặng Thảo Nhi', '2003-09-18', '079203006666', '0976667706', N'Sinh viên'),
  ('DG07', N'Ngô Gia Bảo', '1991-01-25', '079091007777', '0967778807', N'Giảng viên');

INSERT INTO THUTHU VALUES
  ('TT01', N'Đỗ Minh Anh', '1992-05-10', '2018-09-01', N'Sáng'),
  ('TT02', N'Bùi Quốc Bảo', '1990-09-22', '2019-03-15', N'Chiều'),
  ('TT03', N'Hoàng Thùy Chi', '1996-12-03', '2021-06-01', N'Tối');

INSERT INTO NHAXUATBAN VALUES
  ('NXB01', N'NXB Trẻ', N'Việt Nam', N'Tp.HCM'),
  ('NXB02', N'NXB ĐHQG TP.HCM', N'Việt Nam', N'Tp.HCM'),
  ('NXB03', N'NXB Kim Đồng', N'Việt Nam', N'Hà Nội'),
  ('NXB04', N'O''Reilly Media', N'Mỹ', N'California'),
  ('NXB05', N'NXB Giáo Dục', N'Việt Nam', N'Hà Nội'),
  ('NXB06', N'Oxford Press', N'Anh', N'Oxford');

INSERT INTO SACH VALUES
  ('SA01', N'Cấu trúc dữ liệu và Giải thuật', 'NXB02', N'Khoa học máy tính', 2024, 15000),
  ('SA02', N'Hệ quản trị CSDL SQL Server', 'NXB02', N'Khoa học máy tính', 2024, 20000),
  ('SA03', N'Designing Data-Intensive Applications', 'NXB04', N'Khoa học máy tính', 2023, 25000),
  ('SA04', N'Kinh tế học vi mô', 'NXB01', N'Kinh tế', 2024, 10000),
  ('SA05', N'Quản trị tài chính doanh nghiệp', 'NXB01', N'Kinh tế', 2023, 12000),
  ('SA06', N'Cho tôi xin một vé đi tuổi thơ', 'NXB03', N'Văn học', 2022, 8000),
  ('SA07', N'Mạng máy tính hiện đại', 'NXB02', N'Khoa học máy tính', 2024, 18000),
  ('SA08', N'Thương mại quốc tế', 'NXB06', N'Kinh tế', 2024, 14000);

INSERT INTO PHIEUMUON VALUES
  ('PM01', 'DG01', 'TT01', '2025-01-15', '2025-01-30', 630000, N'Đã thanh toán'),
  ('PM02', 'DG01', 'TT02', '2025-04-10', '2025-04-30', 240000, N'Đã thanh toán'),
  ('PM03', 'DG02', 'TT01', '2025-02-20', '2025-03-02', 410000, N'Đã thanh toán'),
  ('PM04', 'DG02', 'TT03', '2025-06-05', '2025-06-20', 120000, N'Đã thanh toán'),
  ('PM05', 'DG03', 'TT01', '2025-03-10', '2025-03-20', 265000, N'Đã thanh toán'),
  ('PM06', 'DG03', 'TT02', '2025-07-01', '2025-07-10', 265000, N'Chưa thanh toán'),
  ('PM07', 'DG04', 'TT02', '2025-05-01', '2025-05-30', 580000, N'Đã thanh toán'),
  ('PM08', 'DG04', 'TT03', '2025-08-01', '2025-08-15', 80000, N'Chưa thanh toán'),
  ('PM09', 'DG05', 'TT01', '2024-11-05', '2024-11-20', 265000, N'Đã thanh toán'),
  ('PM10', 'DG06', 'TT01', '2025-02-12', '2025-02-28', 160000, N'Đã thanh toán'),
  ('PM11', 'DG06', 'TT02', '2025-06-15', '2025-07-01', 196000, N'Đã thanh toán'),
  ('PM12', 'DG07', 'TT01', '2025-09-01', '2025-09-10', 270000, N'Đã thanh toán'),
  ('PM13', 'DG07', 'TT03', '2024-10-10', '2024-10-20', 80000, N'Đã thanh toán');

INSERT INTO CHITIETPM VALUES
  ('PM01', 'SA01', 10, 150000),
  ('PM01', 'SA02', 10, 200000),
  ('PM01', 'SA07', 10, 180000),
  ('PM01', 'SA04', 10, 100000),
  ('PM02', 'SA05', 20, 240000),
  ('PM03', 'SA01', 6, 90000),
  ('PM03', 'SA02', 6, 120000),
  ('PM03', 'SA03', 8, 200000),
  ('PM04', 'SA04', 12, 120000),
  ('PM05', 'SA01', 5, 75000),
  ('PM05', 'SA02', 5, 100000),
  ('PM05', 'SA07', 5, 90000),
  ('PM06', 'SA01', 5, 75000),
  ('PM06', 'SA02', 5, 100000),
  ('PM06', 'SA07', 5, 90000),
  ('PM07', 'SA04', 25, 250000),
  ('PM07', 'SA05', 20, 240000),
  ('PM07', 'SA01', 6, 90000),
  ('PM08', 'SA06', 10, 80000),
  ('PM09', 'SA01', 5, 75000),
  ('PM09', 'SA02', 5, 100000),
  ('PM09', 'SA07', 5, 90000),
  ('PM10', 'SA04', 16, 160000),
  ('PM11', 'SA08', 14, 196000),
  ('PM12', 'SA01', 6, 90000),
  ('PM12', 'SA07', 10, 180000),
  ('PM13', 'SA06', 10, 80000);`,
      zeroInjectSql: `INSERT INTO NHAXUATBAN VALUES ('NX901', N'NXB Tổng Hợp', N'Việt Nam', NULL);
INSERT INTO DOCGIA VALUES ('DG901', N'Trịnh Văn Mới', '2005-01-01', '079205009901', NULL, N'Sinh viên');
INSERT INTO THUTHU VALUES ('TT901', N'Lý Thị Nhàn', '1998-03-03', '2025-01-01', N'Sáng');`,
    },
    questions: [
      {
        id: 'LT10_1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý thư viện cho thuê sách (QLTV)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLTV gồm 6 quan hệ: DOCGIA, THUTHU, NHAXUATBAN, SACH, PHIEUMUON và CHITIETPM theo đúng mô tả thuộc tính, kiểu dữ liệu, khóa chính (chú ý khóa chính tổ hợp trên CHITIETPM) và các khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE DOCGIA (
    MaDG char(5) PRIMARY KEY,
    HoTenDG nvarchar(50),
    NgaySinh smalldatetime,
    CCCD nvarchar(12),
    SoDT varchar(15),
    LoaiDG nvarchar(20)
);

CREATE TABLE THUTHU (
    MaTT char(5) PRIMARY KEY,
    HoTenTT nvarchar(50),
    NgaySinh smalldatetime,
    NgayVL smalldatetime,
    CaTruc nvarchar(15)
);

CREATE TABLE NHAXUATBAN (
    MaNXB char(5) PRIMARY KEY,
    TenNXB nvarchar(50),
    QuocGia nvarchar(50),
    DiaChi nvarchar(100)
);

CREATE TABLE SACH (
    MaSach char(5) PRIMARY KEY,
    TenSach nvarchar(100),
    MaNXB char(5) FOREIGN KEY REFERENCES NHAXUATBAN(MaNXB),
    TheLoai nvarchar(30),
    NamXB int,
    GiaThue money
);

CREATE TABLE PHIEUMUON (
    MaPM char(5) PRIMARY KEY,
    MaDG char(5) FOREIGN KEY REFERENCES DOCGIA(MaDG),
    MaTT char(5) FOREIGN KEY REFERENCES THUTHU(MaTT),
    NgayMuon smalldatetime,
    HanTra smalldatetime,
    TongTienThue money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETPM (
    MaPM char(5) FOREIGN KEY REFERENCES PHIEUMUON(MaPM),
    MaSach char(5) FOREIGN KEY REFERENCES SACH(MaSach),
    SoNgayThue int,
    ThanhTien money,
    PRIMARY KEY (MaPM, MaSach)
);`,
        hint: 'Tạo DOCGIA, THUTHU, NHAXUATBAN trước; tiếp theo tạo SACH -> PHIEUMUON -> CHITIETPM với PRIMARY KEY (MaPM, MaSach).',
        trapWarning:
          'Kiểm tra kỹ tên khóa ngoại MaNXB của SACH (tham chiếu NHAXUATBAN) và cặp khóa chính (MaPM, MaSach) của CHITIETPM.',
      },
      {
        id: 'LT10_21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['PHIEUMUON'],
        strictNull: false,
        title: 'Ràng buộc ngày mượn sách không lớn hơn ngày hẹn trả',
        prompt: 'Ngày mượn sách (NgayMuon) không được lớn hơn ngày hẹn trả sách (HanTra).',
        starterSql: '',
        solutionSql: `ALTER TABLE PHIEUMUON
ADD CONSTRAINT CK_PHIEUMUON_Ngay CHECK (NgayMuon <= HanTra);`,
        hint: '"Không được lớn hơn" tương đương với NgayMuon <= HanTra trên bảng PHIEUMUON.',
        trapWarning:
          'Phải cho phép trường hợp mượn và trả trong cùng ngày (NgayMuon = HanTra). Viết dấu < thay vì <= sẽ bị chấm sai ngay tại mốc biên bằng nhau!',
        checkTests: [
          { name: 'Chấp nhận NgayMuon < HanTra', sql: "INSERT INTO PHIEUMUON VALUES ('PM901', 'DG01', 'TT01', '2025-09-01', '2025-09-10', 0, N'Chưa thanh toán');" },
          { name: 'Chấp nhận mốc biên NgayMuon = HanTra (mượn trả trong ngày)', sql: "INSERT INTO PHIEUMUON VALUES ('PM902', 'DG01', 'TT01', '2025-09-10', '2025-09-10', 0, N'Chưa thanh toán');" },
          { name: 'Chặn NgayMuon > HanTra lệch 1 ngày', sql: "INSERT INTO PHIEUMUON VALUES ('PM903', 'DG01', 'TT01', '2025-09-11', '2025-09-10', 0, N'Chưa thanh toán');" },
          { name: 'Chặn NgayMuon > HanTra lệch 1 tháng', sql: "INSERT INTO PHIEUMUON VALUES ('PM904', 'DG01', 'TT01', '2025-10-10', '2025-09-10', 0, N'Chưa thanh toán');" },
          { name: 'Chặn UPDATE làm HanTra nhỏ hơn NgayMuon trên PM01', sql: "UPDATE PHIEUMUON SET HanTra = '2025-02-09' WHERE MaPM = 'PM01';" },
          { name: 'Chấp nhận UPDATE HanTra = NgayMuon trên PM01', sql: "UPDATE PHIEUMUON SET HanTra = '2025-02-10' WHERE MaPM = 'PM01';" },
        ],
      },
      {
        id: 'LT10_22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['DOCGIA'],
        strictNull: false,
        title: "Ràng buộc loại độc giả ('Sinh viên', 'Giảng viên', 'Khách ngoài')",
        prompt: "Loại độc giả (LoaiDG) chỉ nhận một trong các giá trị ‘Sinh viên’, ‘Giảng viên’ hoặc ‘Khách ngoài’.",
        starterSql: '',
        solutionSql: `ALTER TABLE DOCGIA
ADD CONSTRAINT CK_DOCGIA_LoaiDG CHECK (LoaiDG IN (N'Sinh viên', N'Giảng viên', N'Khách ngoài'));`,
        hint: "Đặt ràng buộc CHECK (LoaiDG IN (N'Sinh viên', N'Giảng viên', N'Khách ngoài')) trên bảng DOCGIA.",
        trapWarning:
          'Kiểm tra chính tả và viết hoa đúng chữ cái đầu mỗi giá trị (Sinh viên, Giảng viên, Khách ngoài).',
        checkTests: [
          { name: "Chấp nhận LoaiDG = 'Sinh viên'", sql: "INSERT INTO DOCGIA VALUES ('DG911', N'Test SV', '2004-01-01', '079000111111', '0909000001', N'Sinh viên');" },
          { name: "Chấp nhận LoaiDG = 'Giảng viên'", sql: "INSERT INTO DOCGIA VALUES ('DG912', N'Test GV', '1988-01-01', '079000222222', '0909000002', N'Giảng viên');" },
          { name: "Chấp nhận LoaiDG = 'Khách ngoài'", sql: "INSERT INTO DOCGIA VALUES ('DG913', N'Test KN', '1995-01-01', '079000333333', '0909000003', N'Khách ngoài');" },
          { name: "Chặn LoaiDG = 'Học sinh'", sql: "INSERT INTO DOCGIA VALUES ('DG914', N'Test HS', '2009-01-01', '079000444444', '0909000004', N'Học sinh');" },
          { name: "Chặn LoaiDG = 'Cán bộ'", sql: "INSERT INTO DOCGIA VALUES ('DG915', N'Test CB', '1985-01-01', '079000555555', '0909000005', N'Cán bộ');" },
          { name: "Chặn UPDATE LoaiDG = 'Nghiên cứu sinh' trên DG01", sql: "UPDATE DOCGIA SET LoaiDG = N'Nghiên cứu sinh' WHERE MaDG = 'DG01';" },
        ],
      },
      {
        id: 'LT10_23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger DELETE: Cập nhật TongTienThue = SUM(ThanhTien) khi xóa chi tiết phiếu mượn',
        prompt:
          'Tổng tiền thuê sách (TongTienThue) trong phiếu mượn được tính bằng tổng thành tiền của các chi tiết phiếu mượn (ThanhTien) thuộc phiếu mượn đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác xóa một chi tiết phiếu mượn.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETPM_Delete
ON CHITIETPM
FOR DELETE
AS
BEGIN
    UPDATE PHIEUMUON
    SET TongTienThue = ISNULL((
        SELECT SUM(ct.ThanhTien)
        FROM CHITIETPM ct
        WHERE ct.MaPM = PHIEUMUON.MaPM
    ), 0)
    WHERE MaPM IN (SELECT MaPM FROM DELETED);
END;`,
        hint: 'Trong Trigger FOR DELETE trên CHITIETPM, các dòng vừa xóa nằm trong bảng ảo DELETED (INSERTED luôn rỗng!). Dùng ISNULL(SUM(...), 0) để khi xóa hết chi tiết thì TongTienThue về 0.',
        trapWarning:
          'Bẫy kinh điển nhất của Trigger DELETE: quên bọc ISNULL(SUM(ct.ThanhTien), 0) khiến TongTienThue bị gán thành NULL khi xóa sạch toàn bộ chi tiết của một phiếu mượn!',
        triggerTests: [
          {
            name: 'Xóa 1 chi tiết khỏi PM01 (xóa SA04 = 100,000 -> TongTienThue còn 350,000)',
            category: 'Đơn dòng còn dư chi tiết',
            actions: ["DELETE FROM CHITIETPM WHERE MaPM = 'PM01' AND MaSach = 'SA04';"],
          },
          {
            name: 'Xóa chi tiết duy nhất của PM02 (xóa SA05 = 180,000 -> TongTienThue phải về 0, KHÔNG phải NULL)',
            category: 'Xóa sạch về 0 (ISNULL)',
            actions: ["DELETE FROM CHITIETPM WHERE MaPM = 'PM02' AND MaSach = 'SA05';"],
          },
          {
            name: 'Xóa sạch toàn bộ 3 chi tiết của PM01 trong 1 lệnh DELETE -> TongTienThue = 0',
            category: 'Batch xóa sạch 1 phiếu',
            actions: ["DELETE FROM CHITIETPM WHERE MaPM = 'PM01';"],
          },
          {
            name: 'Batch đa dòng: xóa 2 sách (SA01 và SA02) khỏi CÙNG phiếu PM01 -> TongTienThue còn 100,000',
            category: 'Đa dòng cùng phiếu',
            actions: ["DELETE FROM CHITIETPM WHERE MaPM = 'PM01' AND MaSach IN ('SA01', 'SA02');"],
          },
          {
            name: 'Batch đa dòng: xóa toàn bộ chi tiết mượn sách SA01 trên 3 phiếu KHÁC NHAU (PM01, PM03, PM05)',
            category: 'Đa dòng khác phiếu',
            actions: ["DELETE FROM CHITIETPM WHERE MaSach = 'SA01';"],
          },
          {
            name: 'Xóa liên tiếp từng chi tiết của PM05 cho đến khi rỗng (175,000 -> 100,000 -> 0)',
            category: 'Xóa liên tiếp về 0',
            actions: [
              "DELETE FROM CHITIETPM WHERE MaPM = 'PM05' AND MaSach = 'SA01';",
              "DELETE FROM CHITIETPM WHERE MaPM = 'PM05' AND MaSach = 'SA02';",
            ],
          },
        ],
      },
      {
        id: 'LT10_31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Độc giả 'Sinh viên' và phiếu mượn năm 2025 do thủ thư ca 'Sáng' lập",
        prompt:
          "Liệt kê thông tin các độc giả (mã, họ tên) thuộc loại ‘Sinh viên’ cùng với thông tin phiếu mượn (mã phiếu mượn, ngày mượn, tổng tiền thuê) lập trong năm 2025 bởi thủ thư có ca trực ‘Sáng’.",
        starterSql: '',
        solutionSql: `SELECT dg.MaDG, dg.HoTenDG, pm.MaPM, pm.NgayMuon, pm.TongTienThue
FROM DOCGIA dg
JOIN PHIEUMUON pm ON dg.MaDG = pm.MaDG
JOIN THUTHU tt ON pm.MaTT = tt.MaTT
WHERE dg.LoaiDG = N'Sinh viên'
  AND YEAR(pm.NgayMuon) = 2025
  AND tt.CaTruc = N'Sáng';`,
        hint: "Kết 3 bảng DOCGIA - PHIEUMUON - THUTHU và lọc đủ 3 điều kiện: LoaiDG = N'Sinh viên', YEAR(NgayMuon) = 2025, CaTruc = N'Sáng'.",
        trapWarning:
          'Kiểm tra đúng thứ tự 5 cột kết quả: MaDG, HoTenDG, MaPM, NgayMuon, TongTienThue và lọc trên NgayMuon (không phải HanTra).',
      },
      {
        id: 'LT10_32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP',
        ordered: false,
        title: "Phép hiệu: Độc giả mượn sách năm 2025 nhưng không mượn sách NXB 'Mỹ'",
        prompt:
          "Liệt kê các độc giả (mã, họ tên) đã mượn sách trong năm 2025 nhưng không mượn cuốn sách nào của nhà xuất bản thuộc quốc gia ‘Mỹ’.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT dg.MaDG, dg.HoTenDG
FROM DOCGIA dg
JOIN PHIEUMUON pm ON dg.MaDG = pm.MaDG
WHERE YEAR(pm.NgayMuon) = 2025
  AND NOT EXISTS (
      SELECT 1
      FROM PHIEUMUON pm2
      JOIN CHITIETPM ct ON pm2.MaPM = ct.MaPM
      JOIN SACH s ON ct.MaSach = s.MaSach
      JOIN NHAXUATBAN nxb ON s.MaNXB = nxb.MaNXB
      WHERE pm2.MaDG = dg.MaDG
        AND nxb.QuocGia = N'Mỹ'
  );`,
        hint: "Lấy tập độc giả có phiếu mượn trong năm 2025, sau đó dùng NOT EXISTS (hoặc EXCEPT) loại đi những độc giả có mượn sách của NXB có QuocGia = N'Mỹ'.",
        trapWarning:
          "Nếu viết JOIN đến NHAXUATBAN rồi lọc WHERE nxb.QuocGia <> N'Mỹ', độc giả vừa mượn 1 cuốn sách Việt Nam vừa mượn 1 cuốn sách Mỹ vẫn lọt sai vào kết quả!",
      },
      {
        id: 'LT10_33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Phiếu mượn 2025 đã thanh toán mượn TẤT CẢ sách 'Khoa học máy tính' năm 2024",
        prompt:
          "Tìm thông tin các phiếu mượn (mã phiếu mượn, mã độc giả) lập trong năm 2025 đã được thanh toán và trong chi tiết phiếu mượn có mượn tất cả các cuốn sách thuộc thể loại ‘Khoa học máy tính’ xuất bản năm 2024.",
        starterSql: '',
        solutionSql: `SELECT pm.MaPM, pm.MaDG
FROM PHIEUMUON pm
WHERE YEAR(pm.NgayMuon) = 2025
  AND pm.TinhTrangTT = N'Đã thanh toán'
  AND EXISTS (
      SELECT 1
      FROM SACH
      WHERE TheLoai = N'Khoa học máy tính'
        AND NamXB = 2024
  )
  AND NOT EXISTS (
      SELECT 1
      FROM SACH s
      WHERE s.TheLoai = N'Khoa học máy tính'
        AND s.NamXB = 2024
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETPM ct
            WHERE ct.MaPM = pm.MaPM
              AND ct.MaSach = s.MaSach
        )
  );`,
        hint: "Tập bị chia là PHIEUMUON (YEAR(NgayMuon) = 2025 AND TinhTrangTT = N'Đã thanh toán'); tập chia là SACH (TheLoai = N'Khoa học máy tính' AND NamXB = 2024).",
        trapWarning:
          'Chú ý cột NamXB đã là kiểu int (so sánh trực tiếp NamXB = 2024, KHÔNG bọc hàm YEAR(NamXB)!). Nếu dùng GROUP BY đếm số sách thì phải lọc đúng cả TheLoai lẫn NamXB = 2024 trước khi đếm.',
      },
      {
        id: 'LT10_34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY',
        ordered: false,
        title: "Với mỗi NXB 'Việt Nam', đếm số lượt sách được mượn đã thanh toán năm 2025",
        prompt:
          "Với mỗi nhà xuất bản thuộc quốc gia ‘Việt Nam’, hãy cho biết số lượt sách của nhà xuất bản đó được mượn trong các phiếu mượn đã thanh toán năm 2025. Thông tin hiển thị: Mã nhà xuất bản, tên nhà xuất bản, số lượt.",
        starterSql: '',
        solutionSql: `SELECT nxb.MaNXB, nxb.TenNXB, COUNT(d.MaPM) AS SoLuot
FROM NHAXUATBAN nxb
LEFT JOIN (
    SELECT s.MaNXB, ct.MaPM, ct.MaSach
    FROM SACH s
    JOIN CHITIETPM ct ON s.MaSach = ct.MaSach
    JOIN PHIEUMUON pm ON ct.MaPM = pm.MaPM
    WHERE pm.TinhTrangTT = N'Đã thanh toán'
      AND YEAR(pm.NgayMuon) = 2025
) AS d ON nxb.MaNXB = d.MaNXB
WHERE nxb.QuocGia = N'Việt Nam'
GROUP BY nxb.MaNXB, nxb.TenNXB;`,
        hint: "Gom SACH - CHITIETPM - PHIEUMUON (lọc Đã thanh toán & năm 2025) vào subquery rồi LEFT JOIN từ NHAXUATBAN sang, lọc nxb.QuocGia = N'Việt Nam' ở WHERE.",
        trapWarning:
          'Nếu dùng chuỗi LEFT JOIN SACH -> CHITIETPM -> PHIEUMUON rồi đếm nhầm COUNT(ct.MaSach) thay vì COUNT(pm.MaPM), các lượt mượn chưa thanh toán hoặc năm 2024 sẽ bị đếm nhầm vào tổng!',
      },
      {
        id: 'LT10_35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: "Trong các độc giả có >= 2 phiếu đã thanh toán, tìm người thuê sách 'Kinh tế' nhiều ngày nhất",
        prompt:
          "Trong các độc giả có số lượng phiếu mượn đã thanh toán từ 2 phiếu trở lên, tìm độc giả (mã, họ tên) có tổng số ngày thuê (SoNgayThue) của các sách thuộc thể loại ‘Kinh tế’ nhiều nhất.",
        starterSql: '',
        solutionSql: `SELECT TOP 1 WITH TIES dg.MaDG, dg.HoTenDG
FROM DOCGIA dg
JOIN PHIEUMUON pm ON dg.MaDG = pm.MaDG
JOIN CHITIETPM ct ON pm.MaPM = ct.MaPM
JOIN SACH s ON ct.MaSach = s.MaSach
WHERE s.TheLoai = N'Kinh tế'
  AND dg.MaDG IN (
      SELECT MaDG
      FROM PHIEUMUON
      WHERE TinhTrangTT = N'Đã thanh toán'
      GROUP BY MaDG
      HAVING COUNT(MaPM) >= 2
  )
GROUP BY dg.MaDG, dg.HoTenDG
ORDER BY SUM(ct.SoNgayThue) DESC;`,
        hint: "Tách 2 tầng: Subquery lọc tập MaDG có COUNT(MaPM) >= 2 với TinhTrangTT = N'Đã thanh toán'; tầng ngoài tính SUM(ct.SoNgayThue) cho sách TheLoai = N'Kinh tế' và lấy TOP 1 WITH TIES ... DESC.",
        trapWarning:
          'Không gộp chung JOIN CHITIETPM khi đếm số phiếu mượn >= 2 (1 phiếu có 3 cuốn sách sẽ bị đếm thành 3!), và bắt buộc dùng WITH TIES (hoặc >= ALL) để không sót độc giả đồng hạng!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT11 — QLGM (Quản lý trung tâm thể hình (Gym))
  // =========================================================================
  {
    id: 'LT11',
    code: 'ĐỀ LT11',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý trung tâm thể hình (Gym)',
    dbName: 'QLGM',
    highlights: [
      'CHECK thời hạn gói 1–36 tháng & 3 trạng thái hội viên',
      'Trigger INSERT kiểm tra NgayKy >= HLV.NgayBDLV',
      'INTERSECT Yoga & Gym + Phép chia VIP >= 12 tháng',
      'LEFT JOIN đếm hợp đồng nữ & Cực trị lồng 2 tầng > 12 triệu',
    ],
    pdfPath: 'Bo_De_Luyen_Tap_UIT/De_Luyen_Tap_CSDL_TH_UIT_DeLT11_QLGM.pdf',
    schema: {
      id: 'QLGM',
      name: 'Quản lý trung tâm thể hình (QLGM)',
      description:
        'Lưu trữ thông tin hội viên, huấn luyện viên, gói tập, tiện ích đi kèm, hợp đồng đăng ký tập luyện và chi tiết tiện ích sử dụng.',
      leafTables: ['CHITIETTI', 'HOPDONGTAP'],
      derivedColumns: ['TienTienIch', 'TongTienTT', 'ThanhTien'],
      tables: [
        {
          name: 'HOIVIEN',
          description: 'Lưu trữ thông tin Hội viên phòng tập',
          columns: [
            { name: 'MaHV', type: 'char(5)', pk: true, desc: 'Mã hội viên' },
            { name: 'HoTenHV', type: 'nvarchar(50)', desc: 'Họ tên hội viên' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'GioiTinh', type: 'nvarchar(10)', desc: 'Giới tính (Nam, Nữ)' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên lạc' },
            { name: 'TrangThaiHV', type: 'nvarchar(20)', desc: 'Trạng thái (Đang hoạt động, Tạm ngưng, Hết hạn)' },
          ],
        },
        {
          name: 'HLV',
          description: 'Lưu trữ thông tin Huấn luyện viên',
          columns: [
            { name: 'MaHLV', type: 'char(5)', pk: true, desc: 'Mã huấn luyện viên' },
            { name: 'HoTenHLV', type: 'nvarchar(50)', desc: 'Họ tên huấn luyện viên' },
            { name: 'NgayBDLV', type: 'smalldatetime', desc: 'Ngày bắt đầu làm việc' },
            { name: 'ChuyenMon', type: 'nvarchar(30)', desc: 'Chuyên môn (Gym, Yoga, Boxing, Pilates)' },
            { name: 'MucLuong', type: 'money', desc: 'Mức lương cơ bản (VNĐ)' },
          ],
        },
        {
          name: 'GOITAP',
          description: 'Lưu trữ thông tin Các gói tập luyện',
          columns: [
            { name: 'MaGT', type: 'char(5)', pk: true, desc: 'Mã gói tập' },
            { name: 'TenGT', type: 'nvarchar(50)', desc: 'Tên gói tập' },
            { name: 'LoaiGT', type: 'nvarchar(20)', desc: 'Loại gói tập (Gym, Yoga, Boxing, VIP)' },
            { name: 'ThoiHanThang', type: 'int', desc: 'Thời hạn của gói tập (tháng)' },
            { name: 'GiaGoi', type: 'money', desc: 'Giá niêm yết của gói tập (VNĐ)' },
          ],
        },
        {
          name: 'TIENICH',
          description: 'Lưu trữ thông tin Tiện ích phòng tập đi kèm',
          columns: [
            { name: 'MaTI', type: 'char(5)', pk: true, desc: 'Mã tiện ích' },
            { name: 'TenTI', type: 'nvarchar(50)', desc: 'Tên tiện ích (Xông hơi, Tủ đồ riêng, Khăn tập,...)' },
            { name: 'LoaiTI', type: 'nvarchar(30)', desc: 'Loại tiện ích (Thư giãn, Cá nhân, Dinh dưỡng)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá mỗi lần sử dụng (VNĐ)' },
          ],
        },
        {
          name: 'HOPDONGTAP',
          description: 'Lưu trữ thông tin Hợp đồng đăng ký tập luyện',
          columns: [
            { name: 'MaHDT', type: 'char(5)', pk: true, desc: 'Mã hợp đồng tập' },
            { name: 'MaHV', type: 'char(5)', fk: 'HOIVIEN(MaHV)', desc: 'Mã hội viên ký hợp đồng' },
            { name: 'MaGT', type: 'char(5)', fk: 'GOITAP(MaGT)', desc: 'Mã gói tập đăng ký' },
            { name: 'MaHLV', type: 'char(5)', fk: 'HLV(MaHLV)', desc: 'Mã huấn luyện viên phụ trách' },
            { name: 'NgayKy', type: 'smalldatetime', desc: 'Ngày ký hợp đồng' },
            { name: 'TienTienIch', type: 'money', desc: 'Tổng tiền tiện ích đăng ký thêm (VNĐ)' },
            { name: 'TongTienTT', type: 'money', desc: 'Tổng tiền thanh toán = Giá gói + Tiền tiện ích' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)' },
          ],
        },
        {
          name: 'CHITIETTI',
          description: 'Lưu trữ thông tin chi tiết tiện ích trong hợp đồng tập',
          columns: [
            { name: 'MaHDT', type: 'char(5)', pk: true, fk: 'HOPDONGTAP(MaHDT)', desc: 'Mã hợp đồng tập' },
            { name: 'MaTI', type: 'char(5)', pk: true, fk: 'TIENICH(MaTI)', desc: 'Mã tiện ích đăng ký' },
            { name: 'SoLan', type: 'int', desc: 'Số lần sử dụng tiện ích' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền tiện ích' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE HOIVIEN (
    MaHV char(5) PRIMARY KEY,
    HoTenHV nvarchar(50),
    NgaySinh smalldatetime,
    GioiTinh nvarchar(10),
    SoDT varchar(15),
    TrangThaiHV nvarchar(20)
);

CREATE TABLE HLV (
    MaHLV char(5) PRIMARY KEY,
    HoTenHLV nvarchar(50),
    NgayBDLV smalldatetime,
    ChuyenMon nvarchar(30),
    MucLuong money
);

CREATE TABLE GOITAP (
    MaGT char(5) PRIMARY KEY,
    TenGT nvarchar(50),
    LoaiGT nvarchar(20),
    ThoiHanThang int,
    GiaGoi money
);

CREATE TABLE TIENICH (
    MaTI char(5) PRIMARY KEY,
    TenTI nvarchar(50),
    LoaiTI nvarchar(30),
    DonGia money
);

CREATE TABLE HOPDONGTAP (
    MaHDT char(5) PRIMARY KEY,
    MaHV char(5),
    MaGT char(5),
    MaHLV char(5),
    NgayKy smalldatetime,
    TienTienIch money,
    TongTienTT money,
    TinhTrangTT nvarchar(20),
    FOREIGN KEY (MaHV) REFERENCES HOIVIEN(MaHV),
    FOREIGN KEY (MaGT) REFERENCES GOITAP(MaGT),
    FOREIGN KEY (MaHLV) REFERENCES HLV(MaHLV)
);

CREATE TABLE CHITIETTI (
    MaHDT char(5),
    MaTI char(5),
    SoLan int,
    ThanhTien money,
    PRIMARY KEY (MaHDT, MaTI),
    FOREIGN KEY (MaHDT) REFERENCES HOPDONGTAP(MaHDT),
    FOREIGN KEY (MaTI) REFERENCES TIENICH(MaTI)
);`,
      sampleSeedSql: `INSERT INTO HOIVIEN VALUES
  ('HV01', N'Nguyễn Minh Quân', '1996-05-12', N'Nam', '0901113301', N'Đang hoạt động'),
  ('HV02', N'Trần Thị Lan', '1998-09-20', N'Nữ', '0902223302', N'Đang hoạt động'),
  ('HV03', N'Lê Anh Tuấn', '1994-03-14', N'Nam', '0913333303', N'Đang hoạt động'),
  ('HV04', N'Phạm Ngọc Mai', '1999-11-08', N'Nữ', '0934443304', N'Tạm ngưng'),
  ('HV05', N'Võ Hoàng Long', '1992-07-25', N'Nam', '0985553305', N'Hết hạn'),
  ('HV06', N'Đặng Thùy Trang', '2000-01-19', N'Nữ', '0976663306', N'Đang hoạt động');

INSERT INTO HLV VALUES
  ('HLV01', N'Phan Trọng Nghĩa', '2021-01-10', N'Boxing', 15000000),
  ('HLV02', N'Nguyễn Kim Ngân', '2022-03-15', N'Yoga', 14000000),
  ('HLV03', N'Trần Quốc Hùng', '2020-05-01', N'Gym', 16000000),
  ('HLV04', N'Lý Thanh Sơn', '2023-08-01', N'Pilates', 13000000);

INSERT INTO GOITAP VALUES
  ('GT01', N'Gym Tiêu chuẩn 6T', N'Gym', 6, 4000000),
  ('GT02', N'Yoga Thư giãn 6T', N'Yoga', 6, 3500000),
  ('GT03', N'Boxing Chuyên sâu 3T', N'Boxing', 3, 3000000),
  ('GT04', N'VIP Gold 12T', N'VIP', 12, 8000000),
  ('GT05', N'VIP Diamond 24T', N'VIP', 24, 14000000),
  ('GT06', N'VIP Trial 6T', N'VIP', 6, 5000000);

INSERT INTO TIENICH VALUES
  ('TI01', N'Xông hơi đá muối', N'Thư giãn', 100000),
  ('TI02', N'Tủ đồ riêng tháng', N'Cá nhân', 200000),
  ('TI03', N'Whey Protein Shake', N'Dinh dưỡng', 50000);

INSERT INTO HOPDONGTAP VALUES
  ('HDT01', 'HV01', 'GT04', 'HLV01', '2025-01-15', 500000, 8500000, N'Đã thanh toán'),
  ('HDT02', 'HV01', 'GT05', 'HLV03', '2025-06-10', 400000, 14400000, N'Đã thanh toán'),
  ('HDT03', 'HV01', 'GT02', 'HLV02', '2025-03-01', 0, 3500000, N'Đã thanh toán'),
  ('HDT04', 'HV02', 'GT01', 'HLV03', '2025-02-01', 200000, 4200000, N'Đã thanh toán'),
  ('HDT05', 'HV02', 'GT02', 'HLV02', '2025-04-01', 100000, 3600000, N'Đã thanh toán'),
  ('HDT06', 'HV02', 'GT03', 'HLV01', '2025-07-01', 150000, 3150000, N'Đã thanh toán'),
  ('HDT07', 'HV03', 'GT01', 'HLV03', '2025-02-15', 0, 4000000, N'Đã thanh toán'),
  ('HDT08', 'HV03', 'GT02', 'HLV02', '2025-05-15', 0, 3500000, N'Đã thanh toán'),
  ('HDT09', 'HV04', 'GT04', 'HLV04', '2025-03-10', 0, 8000000, N'Chưa thanh toán'),
  ('HDT10', 'HV06', 'GT02', 'HLV04', '2024-10-10', 0, 3500000, N'Đã thanh toán');

INSERT INTO CHITIETTI VALUES
  ('HDT01', 'TI01', 5, 500000),
  ('HDT02', 'TI02', 2, 400000),
  ('HDT04', 'TI02', 1, 200000),
  ('HDT05', 'TI01', 1, 100000),
  ('HDT06', 'TI03', 3, 150000);`,
      hiddenSeedSql: `INSERT INTO HOIVIEN VALUES
  ('HV01', N'Nguyễn Minh Quân', '1996-05-12', N'Nam', '0901113301', N'Đang hoạt động'),
  ('HV02', N'Trần Thị Lan', '1998-09-20', N'Nữ', '0902223302', N'Đang hoạt động'),
  ('HV03', N'Lê Anh Tuấn', '1994-03-14', N'Nam', '0913333303', N'Đang hoạt động'),
  ('HV04', N'Phạm Ngọc Mai', '1999-11-08', N'Nữ', '0934443304', N'Tạm ngưng'),
  ('HV05', N'Võ Hoàng Long', '1992-07-25', N'Nam', '0985553305', N'Hết hạn'),
  ('HV06', N'Đặng Thùy Trang', '2000-01-19', N'Nữ', '0976663306', N'Đang hoạt động'),
  ('HV07', N'Bùi Quang Huy', '1995-04-02', N'Nam', '0967773307', N'Đang hoạt động'),
  ('HV08', N'Hoàng Minh Khôi', '1997-08-18', N'Nam', '0948883308', N'Đang hoạt động');

INSERT INTO HLV VALUES
  ('HLV01', N'Phan Trọng Nghĩa', '2021-01-10', N'Boxing', 15000000),
  ('HLV02', N'Nguyễn Kim Ngân', '2022-03-15', N'Yoga', 14000000),
  ('HLV03', N'Trần Quốc Hùng', '2020-05-01', N'Gym', 16000000),
  ('HLV04', N'Lý Thanh Sơn', '2023-08-01', N'Pilates', 13000000),
  ('HLV05', N'Đỗ Văn Mạnh', '2024-02-01', N'Boxing', 14500000);

INSERT INTO GOITAP VALUES
  ('GT01', N'Gym Tiêu chuẩn 6T', N'Gym', 6, 4000000),
  ('GT02', N'Yoga Thư giãn 6T', N'Yoga', 6, 3500000),
  ('GT03', N'Boxing Chuyên sâu 3T', N'Boxing', 3, 3000000),
  ('GT04', N'VIP Gold 12T', N'VIP', 12, 8000000),
  ('GT05', N'VIP Diamond 24T', N'VIP', 24, 14000000),
  ('GT06', N'VIP Trial 6T', N'VIP', 6, 5000000),
  ('GT07', N'Gym Pro 12T', N'Gym', 12, 6000000);

INSERT INTO TIENICH VALUES
  ('TI01', N'Xông hơi đá muối', N'Thư giãn', 100000),
  ('TI02', N'Tủ đồ riêng tháng', N'Cá nhân', 200000),
  ('TI03', N'Whey Protein Shake', N'Dinh dưỡng', 50000);

INSERT INTO HOPDONGTAP VALUES
  ('HDT01', 'HV01', 'GT04', 'HLV01', '2025-01-15', 500000, 8500000, N'Đã thanh toán'),
  ('HDT02', 'HV01', 'GT03', 'HLV01', '2025-03-20', 0, 3000000, N'Đã thanh toán'),
  ('HDT03', 'HV01', 'GT05', 'HLV03', '2025-06-10', 400000, 14400000, N'Đã thanh toán'),
  ('HDT04', 'HV01', 'GT02', 'HLV02', '2025-08-01', 0, 3500000, N'Đã thanh toán'),
  ('HDT05', 'HV02', 'GT01', 'HLV03', '2025-02-01', 0, 4000000, N'Đã thanh toán'),
  ('HDT06', 'HV02', 'GT02', 'HLV02', '2025-04-01', 0, 3500000, N'Đã thanh toán'),
  ('HDT07', 'HV02', 'GT01', 'HLV03', '2025-07-01', 500000, 4500000, N'Đã thanh toán'),
  ('HDT08', 'HV02', 'GT06', 'HLV01', '2025-09-01', 0, 5000000, N'Chưa thanh toán'),
  ('HDT09', 'HV03', 'GT01', 'HLV03', '2025-02-15', 0, 4000000, N'Đã thanh toán'),
  ('HDT10', 'HV03', 'GT07', 'HLV03', '2025-05-15', 0, 6000000, N'Đã thanh toán'),
  ('HDT11', 'HV03', 'GT04', 'HLV01', '2025-07-10', 0, 8000000, N'Đã thanh toán'),
  ('HDT12', 'HV03', 'GT04', 'HLV01', '2024-11-10', 0, 8000000, N'Đã thanh toán'),
  ('HDT13', 'HV04', 'GT01', 'HLV03', '2025-01-20', 0, 4000000, N'Đã thanh toán'),
  ('HDT14', 'HV04', 'GT02', 'HLV02', '2025-03-20', 0, 3500000, N'Đã thanh toán'),
  ('HDT15', 'HV06', 'GT04', 'HLV02', '2025-02-10', 0, 8000000, N'Đã thanh toán'),
  ('HDT16', 'HV06', 'GT05', 'HLV04', '2024-10-10', 0, 14000000, N'Đã thanh toán'),
  ('HDT17', 'HV07', 'GT01', 'HLV03', '2025-01-12', 200000, 4200000, N'Đã thanh toán'),
  ('HDT18', 'HV07', 'GT02', 'HLV02', '2025-04-12', 300000, 3800000, N'Đã thanh toán'),
  ('HDT19', 'HV07', 'GT04', 'HLV04', '2025-06-12', 0, 8000000, N'Đã thanh toán'),
  ('HDT20', 'HV07', 'GT06', 'HLV04', '2024-09-12', 0, 5000000, N'Đã thanh toán'),
  ('HDT21', 'HV08', 'GT02', 'HLV02', '2024-12-01', 0, 3500000, N'Đã thanh toán'),
  ('HDT22', 'HV08', 'GT01', 'HLV03', '2025-05-01', 0, 4000000, N'Đã thanh toán'),
  ('HDT23', 'HV05', 'GT05', 'HLV03', '2025-02-20', 600000, 14600000, N'Đã thanh toán'),
  ('HDT24', 'HV05', 'GT05', 'HLV03', '2025-08-20', 200000, 14200000, N'Đã thanh toán');

INSERT INTO CHITIETTI VALUES
  ('HDT01', 'TI01', 5, 500000),
  ('HDT03', 'TI02', 2, 400000),
  ('HDT07', 'TI01', 3, 300000),
  ('HDT07', 'TI02', 1, 200000),
  ('HDT17', 'TI02', 1, 200000),
  ('HDT18', 'TI01', 3, 300000),
  ('HDT23', 'TI01', 2, 200000),
  ('HDT23', 'TI02', 1, 200000),
  ('HDT23', 'TI03', 4, 200000),
  ('HDT24', 'TI02', 1, 200000);`,
      zeroInjectSql: `INSERT INTO HLV VALUES ('HL901', N'Nguyễn Văn Chưa Nhận Lớp', '2025-01-01', N'Boxing', 12000000);
INSERT INTO HOIVIEN VALUES ('HV901', N'Tạ Minh Trống', '2001-06-01', N'Nam', NULL, N'Đang hoạt động');
INSERT INTO TIENICH VALUES ('TI901', N'Ghế massage VIP', N'Thư giãn', 150000);`,
    },
    questions: [
      {
        id: 'LT11_1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý trung tâm thể hình (QLGM)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLGM gồm 6 quan hệ: HOIVIEN, HLV, GOITAP, TIENICH, HOPDONGTAP và CHITIETTI theo đúng mô tả thuộc tính, kiểu dữ liệu, khóa chính (chú ý khóa chính tổ hợp trên CHITIETTI) và các khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE HOIVIEN (
    MaHV char(5) PRIMARY KEY,
    HoTenHV nvarchar(50),
    NgaySinh smalldatetime,
    GioiTinh nvarchar(10),
    SoDT varchar(15),
    TrangThaiHV nvarchar(20)
);

CREATE TABLE HLV (
    MaHLV char(5) PRIMARY KEY,
    HoTenHLV nvarchar(50),
    NgayBDLV smalldatetime,
    ChuyenMon nvarchar(30),
    MucLuong money
);

CREATE TABLE GOITAP (
    MaGT char(5) PRIMARY KEY,
    TenGT nvarchar(50),
    LoaiGT nvarchar(20),
    ThoiHanThang int,
    GiaGoi money
);

CREATE TABLE TIENICH (
    MaTI char(5) PRIMARY KEY,
    TenTI nvarchar(50),
    LoaiTI nvarchar(30),
    DonGia money
);

CREATE TABLE HOPDONGTAP (
    MaHDT char(5) PRIMARY KEY,
    MaHV char(5) FOREIGN KEY REFERENCES HOIVIEN(MaHV),
    MaGT char(5) FOREIGN KEY REFERENCES GOITAP(MaGT),
    MaHLV char(5) FOREIGN KEY REFERENCES HLV(MaHLV),
    NgayKy smalldatetime,
    TienTienIch money,
    TongTienTT money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETTI (
    MaHDT char(5) FOREIGN KEY REFERENCES HOPDONGTAP(MaHDT),
    MaTI char(5) FOREIGN KEY REFERENCES TIENICH(MaTI),
    SoLan int,
    ThanhTien money,
    PRIMARY KEY (MaHDT, MaTI)
);`,
        hint: 'Tạo 4 bảng danh mục HOIVIEN, HLV, GOITAP, TIENICH trước, sau đó tạo HOPDONGTAP (3 khóa ngoại) và cuối cùng tạo CHITIETTI với PRIMARY KEY (MaHDT, MaTI).',
        trapWarning:
          'Bảng HOPDONGTAP tham chiếu đồng thời 3 bảng cha (HOIVIEN, GOITAP, HLV) — đừng bỏ sót bất kỳ khóa ngoại nào!',
      },
      {
        id: 'LT11_21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['GOITAP'],
        strictNull: false,
        title: 'Ràng buộc thời hạn gói tập từ 1 đến 36 tháng',
        prompt: 'Thời hạn của mỗi gói tập (ThoiHanThang) có giá trị từ 1 đến 36 tháng.',
        starterSql: '',
        solutionSql: `ALTER TABLE GOITAP
ADD CONSTRAINT CK_GOITAP_ThoiHan CHECK (ThoiHanThang >= 1 AND ThoiHanThang <= 36);`,
        hint: 'Dùng CHECK (ThoiHanThang BETWEEN 1 AND 36) trên bảng GOITAP.',
        trapWarning:
          '"Từ 1 đến 36 tháng" bao gồm cả 1 và 36 (>= 1 AND <= 36).',
        checkTests: [
          { name: 'Chấp nhận mốc biên dưới ThoiHanThang = 1 tháng', sql: "INSERT INTO GOITAP VALUES ('GT901', N'Gym 1T', N'Gym', 1, 900000);" },
          { name: 'Chấp nhận mốc biên trên ThoiHanThang = 36 tháng', sql: "INSERT INTO GOITAP VALUES ('GT902', N'VIP 36T', N'VIP', 36, 20000000);" },
          { name: 'Chặn ThoiHanThang = 0', sql: "INSERT INTO GOITAP VALUES ('GT903', N'Gói Lỗi 0T', N'Gym', 0, 500000);" },
          { name: 'Chặn ThoiHanThang = 37 (> 36)', sql: "INSERT INTO GOITAP VALUES ('GT904', N'VIP 37T', N'VIP', 37, 22000000);" },
          { name: 'Chặn ThoiHanThang âm = -3', sql: "INSERT INTO GOITAP VALUES ('GT905', N'Gói Âm', N'Yoga', -3, 1000000);" },
          { name: 'Chặn UPDATE ThoiHanThang = 48 trên GT01', sql: "UPDATE GOITAP SET ThoiHanThang = 48 WHERE MaGT = 'GT01';" },
          { name: 'Chấp nhận UPDATE ThoiHanThang = 12 trên GT01', sql: "UPDATE GOITAP SET ThoiHanThang = 12 WHERE MaGT = 'GT01';" },
        ],
      },
      {
        id: 'LT11_22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['HOIVIEN'],
        strictNull: false,
        title: "Ràng buộc trạng thái hội viên ('Đang hoạt động', 'Tạm ngưng', 'Hết hạn')",
        prompt: "Trạng thái hội viên (TrangThaiHV) chỉ nhận một trong các giá trị ‘Đang hoạt động’, ‘Tạm ngưng’ hoặc ‘Hết hạn’.",
        starterSql: '',
        solutionSql: `ALTER TABLE HOIVIEN
ADD CONSTRAINT CK_HOIVIEN_TrangThai CHECK (TrangThaiHV IN (N'Đang hoạt động', N'Tạm ngưng', N'Hết hạn'));`,
        hint: "Dùng CHECK (TrangThaiHV IN (N'Đang hoạt động', N'Tạm ngưng', N'Hết hạn')) trên bảng HOIVIEN.",
        trapWarning:
          'Tên cột là TrangThaiHV trên bảng HOIVIEN (không nhầm sang TinhTrangTT của HOPDONGTAP).',
        checkTests: [
          { name: "Chấp nhận 'Đang hoạt động'", sql: "INSERT INTO HOIVIEN VALUES ('HV911', N'Test A', '1999-01-01', N'Nam', '0909001101', N'Đang hoạt động');" },
          { name: "Chấp nhận 'Tạm ngưng'", sql: "INSERT INTO HOIVIEN VALUES ('HV912', N'Test B', '1999-01-01', N'Nữ', '0909001102', N'Tạm ngưng');" },
          { name: "Chấp nhận 'Hết hạn'", sql: "INSERT INTO HOIVIEN VALUES ('HV913', N'Test C', '1999-01-01', N'Nam', '0909001103', N'Hết hạn');" },
          { name: "Chặn 'Đã hủy'", sql: "INSERT INTO HOIVIEN VALUES ('HV914', N'Test D', '1999-01-01', N'Nữ', '0909001104', N'Đã hủy');" },
          { name: "Chặn 'Chờ duyệt'", sql: "INSERT INTO HOIVIEN VALUES ('HV915', N'Test E', '1999-01-01', N'Nam', '0909001105', N'Chờ duyệt');" },
          { name: "Chặn UPDATE TrangThaiHV = 'Khóa' trên HV01", sql: "UPDATE HOIVIEN SET TrangThaiHV = N'Khóa' WHERE MaHV = 'HV01';" },
        ],
      },
      {
        id: 'LT11_23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger INSERT: NgayKy hợp đồng tập >= NgayBDLV của HLV phụ trách',
        prompt:
          'Ngày ký hợp đồng tập (NgayKy) phải lớn hơn hoặc bằng ngày bắt đầu làm việc (NgayBDLV) của huấn luyện viên phụ trách hợp đồng đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới một hợp đồng tập.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_HOPDONGTAP_NgayKy
ON HOPDONGTAP
FOR INSERT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN HLV h ON i.MaHLV = h.MaHLV
        WHERE i.NgayKy < h.NgayBDLV
    )
    BEGIN
        RAISERROR(N'Ngày ký hợp đồng tập phải lớn hơn hoặc bằng ngày bắt đầu làm việc của HLV!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: 'Kết bảng ảo INSERTED với HLV theo MaHLV. Điều kiện hợp lệ là NgayKy >= NgayBDLV nên điều kiện vi phạm cần chặn trong IF EXISTS là i.NgayKy < h.NgayBDLV.',
        trapWarning:
          '1) "Lớn hơn hoặc bằng" (>=) nghĩa là mốc bằng nhau NgayKy = NgayBDLV là HỢP LỆ — viết sai i.NgayKy <= h.NgayBDLV sẽ chặn nhầm! 2) Luôn dùng IF EXISTS (...) thay vì biến đơn để bắt được dòng vi phạm đầu tiên trong batch INSERT nhiều dòng.',
        triggerTests: [
          {
            name: 'Cho phép thêm hợp đồng hợp lệ (NgayKy = 2025-10-01 > HLV04.NgayBDLV = 2023-08-01)',
            category: 'Đơn dòng hợp lệ',
            actions: ["INSERT INTO HOPDONGTAP VALUES ('HDT91', 'HV01', 'GT01', 'HLV04', '2025-10-01', 0, 4000000, N'Đã thanh toán');"],
          },
          {
            name: 'Cho phép mốc biên bằng nhau (NgayKy = HLV04.NgayBDLV = 2023-08-01)',
            category: 'Mốc biên hợp lệ (=)',
            actions: ["INSERT INTO HOPDONGTAP VALUES ('HDT92', 'HV02', 'GT02', 'HLV04', '2023-08-01', 0, 3500000, N'Đã thanh toán');"],
          },
          {
            name: 'Chặn & ROLLBACK khi NgayKy nhỏ hơn NgayBDLV đúng 1 ngày (2023-07-31 < 2023-08-01)',
            category: 'Biên vi phạm (-1 ngày)',
            actions: ["INSERT INTO HOPDONGTAP VALUES ('HDT93', 'HV03', 'GT01', 'HLV04', '2023-07-31', 0, 4000000, N'Chưa thanh toán');"],
          },
          {
            name: 'Chặn & ROLLBACK khi NgayKy trước NgayBDLV nhiều năm (2019-05-01 < HLV01 2021-01-10)',
            category: 'Vi phạm rõ ràng',
            actions: ["INSERT INTO HOPDONGTAP VALUES ('HDT94', 'HV01', 'GT03', 'HLV01', '2019-05-01', 0, 3000000, N'Chưa thanh toán');"],
          },
          {
            name: 'Batch đa dòng: thêm 2 hợp đồng cùng lúc với 2 HLV khác nhau, cả 2 đều hợp lệ',
            category: 'Đa dòng hợp lệ',
            actions: [
              "INSERT INTO HOPDONGTAP VALUES ('HDT95', 'HV01', 'GT01', 'HLV03', '2025-09-01', 0, 4000000, N'Đã thanh toán'), ('HDT96', 'HV02', 'GT02', 'HLV02', '2022-03-15', 0, 3500000, N'Đã thanh toán');",
            ],
          },
          {
            name: 'Batch đa dòng bẫy biến đơn: dòng 1 VI PHẠM (2020-01-01 < HLV02 2022-03-15), dòng 2 hợp lệ -> phải ROLLBACK cả 2!',
            category: 'Đa dòng 1 sai + 1 đúng',
            actions: [
              "INSERT INTO HOPDONGTAP VALUES ('HDT97', 'HV03', 'GT02', 'HLV02', '2020-01-01', 0, 3500000, N'Chưa thanh toán'), ('HDT98', 'HV01', 'GT01', 'HLV03', '2025-09-10', 0, 4000000, N'Đã thanh toán');",
            ],
          },
        ],
      },
      {
        id: 'LT11_31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "HLV chuyên môn 'Boxing' và hội viên ký hợp đồng trong năm 2025",
        prompt:
          "Liệt kê thông tin các huấn luyện viên (mã, họ tên) thuộc chuyên môn ‘Boxing’ cùng với thông tin hội viên (mã, họ tên) đã ký hợp đồng tập với huấn luyện viên đó trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT h.MaHLV, h.HoTenHLV, hv.MaHV, hv.HoTenHV
FROM HLV h
JOIN HOPDONGTAP hdt ON h.MaHLV = hdt.MaHLV
JOIN HOIVIEN hv ON hdt.MaHV = hv.MaHV
WHERE h.ChuyenMon = N'Boxing'
  AND YEAR(hdt.NgayKy) = 2025;`,
        hint: "Kết HLV - HOPDONGTAP - HOIVIEN, lọc ChuyenMon = N'Boxing' và YEAR(NgayKy) = 2025, dùng DISTINCT tránh trùng lặp cặp (MaHLV, MaHV).",
        trapWarning:
          'Nếu một hội viên ký 2 hợp đồng tập với cùng 1 HLV Boxing trong năm 2025, thiếu DISTINCT sẽ bị lặp dòng!',
      },
      {
        id: 'LT11_32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP',
        ordered: false,
        title: "Phép giao: Hội viên đang hoạt động ký cả gói 'Yoga' và 'Gym' năm 2025",
        prompt:
          "Liệt kê các hội viên (mã, họ tên) đang hoạt động đã ký hợp đồng tập trong năm 2025 cho cả hai loại gói tập ‘Yoga’ và ‘Gym’.",
        starterSql: '',
        solutionSql: `SELECT hv.MaHV, hv.HoTenHV
FROM HOIVIEN hv
JOIN HOPDONGTAP hdt ON hv.MaHV = hdt.MaHV
JOIN GOITAP gt ON hdt.MaGT = gt.MaGT
WHERE hv.TrangThaiHV = N'Đang hoạt động'
  AND YEAR(hdt.NgayKy) = 2025
  AND gt.LoaiGT = N'Yoga'
INTERSECT
SELECT hv.MaHV, hv.HoTenHV
FROM HOIVIEN hv
JOIN HOPDONGTAP hdt ON hv.MaHV = hdt.MaHV
JOIN GOITAP gt ON hdt.MaGT = gt.MaGT
WHERE hv.TrangThaiHV = N'Đang hoạt động'
  AND YEAR(hdt.NgayKy) = 2025
  AND gt.LoaiGT = N'Gym';`,
        hint: "Dùng INTERSECT giữa hai nhánh lọc cùng TrangThaiHV = N'Đang hoạt động' và YEAR(NgayKy) = 2025, nhánh 1 lọc LoaiGT = N'Yoga' và nhánh 2 lọc LoaiGT = N'Gym'.",
        trapWarning:
          "Đừng bỏ quên điều kiện 'đang hoạt động' (TrangThaiHV = N'Đang hoạt động') và nhớ giữ YEAR(hdt.NgayKy) = 2025 trên cả 2 nhánh INTERSECT!",
      },
      {
        id: 'LT11_33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Hội viên 'Nam' đã đăng ký TẤT CẢ gói tập 'VIP' từ 12 tháng trở lên",
        prompt:
          "Tìm thông tin các hội viên (mã, họ tên) có giới tính ‘Nam’ đã ký hợp đồng đăng ký tất cả các gói tập thuộc loại ‘VIP’ có thời hạn từ 12 tháng trở lên.",
        starterSql: '',
        solutionSql: `SELECT hv.MaHV, hv.HoTenHV
FROM HOIVIEN hv
WHERE hv.GioiTinh = N'Nam'
  AND EXISTS (
      SELECT 1
      FROM GOITAP
      WHERE LoaiGT = N'VIP'
        AND ThoiHanThang >= 12
  )
  AND NOT EXISTS (
      SELECT 1
      FROM GOITAP gt
      WHERE gt.LoaiGT = N'VIP'
        AND gt.ThoiHanThang >= 12
        AND NOT EXISTS (
            SELECT 1
            FROM HOPDONGTAP hdt
            WHERE hdt.MaHV = hv.MaHV
              AND hdt.MaGT = gt.MaGT
        )
  );`,
        hint: "Tập bị chia là HOIVIEN (GioiTinh = N'Nam'); tập chia là GOITAP (LoaiGT = N'VIP' AND ThoiHanThang >= 12); bảng liên kết là HOPDONGTAP.",
        trapWarning:
          'Một hội viên có thể ký cùng 1 gói VIP 12 tháng tới 2 lần! Nếu giải bằng GROUP BY + HAVING thì BẮT BUỘC phải dùng COUNT(DISTINCT hdt.MaGT) và lọc đúng LoaiGT = N\'VIP\' AND ThoiHanThang >= 12.',
      },
      {
        id: 'LT11_34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY',
        ordered: false,
        title: "Với mỗi HLV, đếm số hợp đồng đã thanh toán năm 2025 của hội viên 'Nữ'",
        prompt:
          "Với mỗi huấn luyện viên, hãy cho biết số lượng hợp đồng tập đã thanh toán trong năm 2025 của các hội viên nữ (GioiTinh = ‘Nữ’). Thông tin hiển thị: Mã huấn luyện viên, họ tên huấn luyện viên, số lượng.",
        starterSql: '',
        solutionSql: `SELECT h.MaHLV, h.HoTenHLV, COUNT(d.MaHDT) AS SoLuong
FROM HLV h
LEFT JOIN (
    SELECT hdt.MaHLV, hdt.MaHDT
    FROM HOPDONGTAP hdt
    JOIN HOIVIEN hv ON hdt.MaHV = hv.MaHV
    WHERE hdt.TinhTrangTT = N'Đã thanh toán'
      AND YEAR(hdt.NgayKy) = 2025
      AND hv.GioiTinh = N'Nữ'
) AS d ON h.MaHLV = d.MaHLV
GROUP BY h.MaHLV, h.HoTenHLV;`,
        hint: "Bọc HOPDONGTAP JOIN HOIVIEN (lọc Đã thanh toán, năm 2025, GioiTinh = N'Nữ') thành subquery rồi LEFT JOIN từ bảng HLV sang để mọi HLV không có hợp đồng nữ nào vẫn hiển thị số lượng = 0.",
        trapWarning:
          'Nếu viết chuỗi LEFT JOIN HLV -> HOPDONGTAP -> HOIVIEN rồi đếm nhầm COUNT(hdt.MaHDT) thay vì COUNT(hv.MaHV), hợp đồng của hội viên Nam cũng sẽ bị đếm nhầm!',
      },
      {
        id: 'LT11_35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Trong các hội viên ký nhiều hợp đồng nhất, tìm người đã thanh toán > 12,000,000 năm 2025',
        prompt:
          'Trong các hội viên có số lượng hợp đồng tập nhiều nhất, tìm hội viên (mã, họ tên) có tổng số tiền đã thanh toán cho các hợp đồng ký trong năm 2025 nhiều hơn 12,000,000 VNĐ.',
        starterSql: '',
        solutionSql: `SELECT hv.MaHV, hv.HoTenHV
FROM HOIVIEN hv
JOIN HOPDONGTAP hdt ON hv.MaHV = hdt.MaHV
WHERE hdt.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(hdt.NgayKy) = 2025
  AND hv.MaHV IN (
      SELECT TOP 1 WITH TIES MaHV
      FROM HOPDONGTAP
      GROUP BY MaHV
      ORDER BY COUNT(MaHDT) DESC
  )
GROUP BY hv.MaHV, hv.HoTenHV
HAVING SUM(hdt.TongTienTT) > 12000000;`,
        hint: 'Subquery tìm tập MaHV có số lượng hợp đồng nhiều nhất (TOP 1 WITH TIES ... ORDER BY COUNT(MaHDT) DESC); tầng ngoài tính SUM(hdt.TongTienTT) cho các hợp đồng Đã thanh toán ký năm 2025 và lọc HAVING > 12000000.',
        trapWarning:
          '1) "Nhiều hơn 12,000,000" là > 12000000 (không có dấu =). 2) Phải dùng WITH TIES (hoặc >= ALL) ở subquery vì có nhiều hội viên đồng hạng số hợp đồng nhiều nhất!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ LT12 — QLDL (Quản lý tour du lịch)
  // =========================================================================
  {
    id: 'LT12',
    code: 'ĐỀ LT12',
    tier: 'standard',
    durationMinutes: 75,
    title: 'Quản lý tour du lịch',
    dbName: 'QLDL',
    highlights: [
      'CHECK kéo theo (Tour Quốc tế => SoNgay >= 3) & Loại tour',
      'Trigger UPDATE trên CHITIETDVT xử lý cả INSERTED & DELETED',
      'NOT EXISTS loại khách có dịch vụ >= 3 & Phép chia Bảo hiểm <= 500k',
      'LEFT JOIN HDV thâm niên >= 3 & Cực trị Xe đưa đón ít nhất',
    ],
    pdfPath: 'Bo_De_Luyen_Tap_UIT/De_Luyen_Tap_CSDL_TH_UIT_DeLT12_QLDL.pdf',
    schema: {
      id: 'QLDL',
      name: 'Quản lý tour du lịch (QLDL)',
      description:
        'Lưu trữ thông tin khách hàng, hướng dẫn viên, tour du lịch, dịch vụ thêm, phiếu đặt tour và chi tiết dịch vụ thêm trong phiếu đặt tour.',
      leafTables: ['CHITIETDVT', 'PHIEUDATTOUR'],
      derivedColumns: ['TienDichVu', 'TongTienTT', 'ThanhTien'],
      tables: [
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng đặt tour',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'CCCD', type: 'nvarchar(15)', desc: 'Số căn cước công dân / Hộ chiếu' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên lạc' },
            { name: 'HangTV', type: 'nvarchar(20)', desc: 'Hạng thành viên (Phổ thông, Thân thiết, VIP)' },
          ],
        },
        {
          name: 'HUONGDANVIEN',
          description: 'Lưu trữ thông tin Hướng dẫn viên du lịch',
          columns: [
            { name: 'MaHDV', type: 'char(5)', pk: true, desc: 'Mã hướng dẫn viên' },
            { name: 'HoTenHDV', type: 'nvarchar(50)', desc: 'Họ tên hướng dẫn viên' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'NgoaiNgu', type: 'nvarchar(30)', desc: 'Ngoại ngữ chính (Tiếng Anh, Tiếng Nhật, Tiếng Hàn)' },
            { name: 'ThamNien', type: 'int', desc: 'Số năm kinh nghiệm (năm)' },
          ],
        },
        {
          name: 'TOUR',
          description: 'Lưu trữ thông tin Các tour du lịch',
          columns: [
            { name: 'MaTour', type: 'char(5)', pk: true, desc: 'Mã tour du lịch' },
            { name: 'TenTour', type: 'nvarchar(100)', desc: 'Tên tour du lịch' },
            { name: 'LoaiTour', type: 'nvarchar(20)', desc: 'Loại tour (Nội địa, Quốc tế)' },
            { name: 'DiaDiem', type: 'nvarchar(50)', desc: 'Địa điểm du lịch chính' },
            { name: 'SoNgay', type: 'int', desc: 'Số ngày của hành trình tour' },
            { name: 'GiaTour', type: 'money', desc: 'Giá niêm yết của tour (VNĐ)' },
          ],
        },
        {
          name: 'DICHVUTHEM',
          description: 'Lưu trữ thông tin Dịch vụ bổ sung cho tour',
          columns: [
            { name: 'MaDV', type: 'char(5)', pk: true, desc: 'Mã dịch vụ thêm' },
            { name: 'TenDV', type: 'nvarchar(50)', desc: 'Tên dịch vụ (Xe đưa đón, Bảo hiểm, Vé VIP,...)' },
            { name: 'LoaiDV', type: 'nvarchar(30)', desc: 'Loại dịch vụ (Di chuyển, Bảo hiểm, Lưu trú)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá dịch vụ (VNĐ)' },
          ],
        },
        {
          name: 'PHIEUDATTOUR',
          description: 'Lưu trữ thông tin Phiếu đặt tour du lịch',
          columns: [
            { name: 'MaPDT', type: 'char(5)', pk: true, desc: 'Mã phiếu đặt tour' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng đặt tour' },
            { name: 'MaTour', type: 'char(5)', fk: 'TOUR(MaTour)', desc: 'Mã tour được đặt' },
            { name: 'MaHDV', type: 'char(5)', fk: 'HUONGDANVIEN(MaHDV)', desc: 'Mã hướng dẫn viên phụ trách' },
            { name: 'NgayDat', type: 'smalldatetime', desc: 'Ngày đặt tour' },
            { name: 'NgayKhoiHanh', type: 'smalldatetime', desc: 'Ngày khởi hành tour' },
            { name: 'TienDichVu', type: 'money', desc: 'Tổng tiền các dịch vụ thêm (VNĐ)' },
            { name: 'TongTienTT', type: 'money', desc: 'Tổng tiền thanh toán = Giá tour + Tiền dịch vụ' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)' },
          ],
        },
        {
          name: 'CHITIETDVT',
          description: 'Lưu trữ thông tin chi tiết dịch vụ thêm trong phiếu đặt tour',
          columns: [
            { name: 'MaPDT', type: 'char(5)', pk: true, fk: 'PHIEUDATTOUR(MaPDT)', desc: 'Mã phiếu đặt tour' },
            { name: 'MaDV', type: 'char(5)', pk: true, fk: 'DICHVUTHEM(MaDV)', desc: 'Mã dịch vụ thêm' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng dịch vụ sử dụng' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền dịch vụ thêm' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(15),
    SoDT varchar(15),
    HangTV nvarchar(20)
);

CREATE TABLE HUONGDANVIEN (
    MaHDV char(5) PRIMARY KEY,
    HoTenHDV nvarchar(50),
    NgaySinh smalldatetime,
    NgoaiNgu nvarchar(30),
    ThamNien int
);

CREATE TABLE TOUR (
    MaTour char(5) PRIMARY KEY,
    TenTour nvarchar(100),
    LoaiTour nvarchar(20),
    DiaDiem nvarchar(50),
    SoNgay int,
    GiaTour money
);

CREATE TABLE DICHVUTHEM (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money
);

CREATE TABLE PHIEUDATTOUR (
    MaPDT char(5) PRIMARY KEY,
    MaKH char(5),
    MaTour char(5),
    MaHDV char(5),
    NgayDat smalldatetime,
    NgayKhoiHanh smalldatetime,
    TienDichVu money,
    TongTienTT money,
    TinhTrangTT nvarchar(20),
    FOREIGN KEY (MaKH) REFERENCES KHACHHANG(MaKH),
    FOREIGN KEY (MaTour) REFERENCES TOUR(MaTour),
    FOREIGN KEY (MaHDV) REFERENCES HUONGDANVIEN(MaHDV)
);

CREATE TABLE CHITIETDVT (
    MaPDT char(5),
    MaDV char(5),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaPDT, MaDV),
    FOREIGN KEY (MaPDT) REFERENCES PHIEUDATTOUR(MaPDT),
    FOREIGN KEY (MaDV) REFERENCES DICHVUTHEM(MaDV)
);`,
      sampleSeedSql: `INSERT INTO KHACHHANG VALUES
  ('KH01', N'Nguyễn Minh Trí', '079090004401', '0901114401', N'VIP'),
  ('KH02', N'Trần Hoàng Yến', '079092004402', '0902224402', N'VIP'),
  ('KH03', N'Lê Quốc Khánh', '079088004403', '0913334403', N'Thân thiết'),
  ('KH04', N'Phạm Bảo Ngọc', '079096004404', '0934444404', N'Phổ thông'),
  ('KH05', N'Vũ Gia Huy', '079091004405', '0985554405', N'VIP');

INSERT INTO HUONGDANVIEN VALUES
  ('HDV01', N'Đỗ Quang Vinh', '1990-04-12', N'Tiếng Nhật', 6),
  ('HDV02', N'Ngô Mỹ Linh', '1993-08-20', N'Tiếng Anh', 4),
  ('HDV03', N'Bùi Thành Đạt', '1996-11-05', N'Tiếng Hàn', 3),
  ('HDV04', N'Trương Bảo Châu', '1999-02-18', N'Tiếng Anh', 2);

INSERT INTO TOUR VALUES
  ('TR01', N'Khám phá Tokyo – Phú Sĩ', N'Quốc tế', N'Nhật Bản', 5, 25000000),
  ('TR02', N'Seoul – Đảo Nami Mùa Thu', N'Quốc tế', N'Hàn Quốc', 4, 18000000),
  ('TR03', N'Bangkok – Pattaya 3N2Đ', N'Quốc tế', N'Thái Lan', 3, 9000000),
  ('TR04', N'Nghỉ dưỡng Phú Quốc 2N1Đ', N'Nội địa', N'Phú Quốc', 2, 4500000);

INSERT INTO DICHVUTHEM VALUES
  ('DV01', N'Xe đưa đón', N'Di chuyển', 300000),
  ('DV02', N'Bảo hiểm cơ bản', N'Bảo hiểm', 200000),
  ('DV03', N'Bảo hiểm tiêu chuẩn', N'Bảo hiểm', 500000),
  ('DV04', N'Bảo hiểm toàn diện VIP', N'Bảo hiểm', 900000),
  ('DV05', N'Nâng hạng phòng Suite', N'Lưu trú', 1500000);

INSERT INTO PHIEUDATTOUR VALUES
  ('PDT01', 'KH01', 'TR01', 'HDV01', '2025-01-10', '2025-02-15', 1200000, 26200000, N'Đã thanh toán'),
  ('PDT02', 'KH02', 'TR01', 'HDV01', '2025-03-05', '2025-04-10', 900000, 25900000, N'Đã thanh toán'),
  ('PDT03', 'KH03', 'TR02', 'HDV02', '2025-02-20', '2025-05-01', 1300000, 19300000, N'Đã thanh toán'),
  ('PDT04', 'KH04', 'TR02', 'HDV02', '2025-06-01', '2025-07-10', 6600000, 24600000, N'Chưa thanh toán'),
  ('PDT05', 'KH01', 'TR03', 'HDV04', '2025-07-05', '2025-08-15', 600000, 9600000, N'Đã thanh toán'),
  ('PDT06', 'KH03', 'TR04', 'HDV03', '2025-04-10', '2025-05-20', 1500000, 6000000, N'Đã thanh toán'),
  ('PDT07', 'KH05', 'TR04', 'HDV03', '2024-10-01', '2024-11-15', 600000, 5100000, N'Đã thanh toán'),
  ('PDT08', 'KH05', 'TR01', 'HDV03', '2024-12-20', '2025-01-10', 200000, 25200000, N'Chưa thanh toán');

INSERT INTO CHITIETDVT VALUES
  ('PDT01', 'DV01', 1, 300000),
  ('PDT01', 'DV02', 2, 400000),
  ('PDT01', 'DV03', 1, 500000),
  ('PDT02', 'DV01', 1, 300000),
  ('PDT02', 'DV02', 3, 600000),
  ('PDT03', 'DV01', 2, 600000),
  ('PDT03', 'DV02', 1, 200000),
  ('PDT03', 'DV03', 1, 500000),
  ('PDT04', 'DV01', 2, 600000),
  ('PDT04', 'DV05', 4, 6000000),
  ('PDT05', 'DV01', 2, 600000),
  ('PDT06', 'DV01', 2, 600000),
  ('PDT06', 'DV04', 1, 900000),
  ('PDT07', 'DV01', 2, 600000),
  ('PDT08', 'DV02', 1, 200000);`,
      hiddenSeedSql: `INSERT INTO KHACHHANG VALUES
  ('KH01', N'Nguyễn Minh Trí', '079090004401', '0901114401', N'VIP'),
  ('KH02', N'Trần Hoàng Yến', '079092004402', '0902224402', N'VIP'),
  ('KH03', N'Lê Quốc Khánh', '079088004403', '0913334403', N'Thân thiết'),
  ('KH04', N'Phạm Bảo Ngọc', '079096004404', '0934444404', N'Phổ thông'),
  ('KH05', N'Vũ Gia Huy', '079091004405', '0985554405', N'VIP'),
  ('KH06', N'Đinh Ngọc Hân', '079094004406', '0976664406', N'VIP'),
  ('KH07', N'Huỳnh Quốc Bảo', '079087004407', '0967774407', N'Phổ thông'),
  ('KH08', N'Cao Thanh Tùng', '079093004408', '0958884408', N'Phổ thông');

INSERT INTO HUONGDANVIEN VALUES
  ('HDV01', N'Đỗ Quang Vinh', '1990-04-12', N'Tiếng Nhật', 6),
  ('HDV02', N'Ngô Mỹ Linh', '1993-08-20', N'Tiếng Anh', 4),
  ('HDV03', N'Bùi Thành Đạt', '1996-11-05', N'Tiếng Hàn', 3),
  ('HDV04', N'Trương Bảo Châu', '1999-02-18', N'Tiếng Anh', 2),
  ('HDV05', N'Phan Nhật Minh', '1991-06-10', N'Tiếng Nhật', 5);

INSERT INTO TOUR VALUES
  ('TR01', N'Khám phá Tokyo – Phú Sĩ', N'Quốc tế', N'Nhật Bản', 5, 25000000),
  ('TR02', N'Seoul – Đảo Nami Mùa Thu', N'Quốc tế', N'Hàn Quốc', 4, 18000000),
  ('TR03', N'Bangkok – Pattaya 3N2Đ', N'Quốc tế', N'Thái Lan', 3, 9000000),
  ('TR04', N'Nghỉ dưỡng Phú Quốc 2N1Đ', N'Nội địa', N'Phú Quốc', 2, 4500000),
  ('TR05', N'Singapore – Malaysia 4N3Đ', N'Quốc tế', N'Singapore', 4, 14000000);

INSERT INTO DICHVUTHEM VALUES
  ('DV01', N'Xe đưa đón', N'Di chuyển', 300000),
  ('DV02', N'Bảo hiểm cơ bản', N'Bảo hiểm', 200000),
  ('DV03', N'Bảo hiểm tiêu chuẩn', N'Bảo hiểm', 500000),
  ('DV04', N'Bảo hiểm toàn diện VIP', N'Bảo hiểm', 900000),
  ('DV05', N'Nâng hạng phòng Suite', N'Lưu trú', 1500000);

INSERT INTO PHIEUDATTOUR VALUES
  ('PDT01', 'KH01', 'TR01', 'HDV01', '2025-01-10', '2025-02-15', 1200000, 26200000, N'Đã thanh toán'),
  ('PDT02', 'KH01', 'TR01', 'HDV01', '2025-05-10', '2025-06-20', 0, 25000000, N'Đã thanh toán'),
  ('PDT03', 'KH02', 'TR01', 'HDV04', '2025-03-05', '2025-04-10', 900000, 25900000, N'Đã thanh toán'),
  ('PDT04', 'KH03', 'TR02', 'HDV02', '2025-02-20', '2025-05-01', 1300000, 19300000, N'Đã thanh toán'),
  ('PDT05', 'KH04', 'TR02', 'HDV02', '2025-06-01', '2025-07-10', 8400000, 26400000, N'Chưa thanh toán'),
  ('PDT06', 'KH03', 'TR02', 'HDV04', '2025-07-05', '2025-08-12', 1100000, 19100000, N'Đã thanh toán'),
  ('PDT07', 'KH05', 'TR03', 'HDV04', '2024-12-20', '2025-01-15', 1300000, 10300000, N'Đã thanh toán'),
  ('PDT08', 'KH05', 'TR03', 'HDV05', '2025-03-10', '2025-04-20', 700000, 9700000, N'Chưa thanh toán'),
  ('PDT09', 'KH07', 'TR03', 'HDV01', '2024-09-01', '2024-10-10', 700000, 9700000, N'Đã thanh toán'),
  ('PDT10', 'KH06', 'TR04', 'HDV05', '2025-04-10', '2025-05-20', 1200000, 5700000, N'Đã thanh toán'),
  ('PDT11', 'KH06', 'TR04', 'HDV05', '2025-08-01', '2025-09-01', 0, 4500000, N'Đã thanh toán'),
  ('PDT12', 'KH06', 'TR05', 'HDV01', '2025-02-01', '2025-03-01', 300000, 14300000, N'Đã thanh toán'),
  ('PDT13', 'KH04', 'TR05', 'HDV02', '2025-04-15', '2025-05-25', 300000, 14300000, N'Đã thanh toán'),
  ('PDT14', 'KH01', 'TR05', 'HDV02', '2025-09-01', '2025-10-05', 0, 14000000, N'Đã thanh toán'),
  ('PDT15', 'KH08', 'TR02', 'HDV02', '2025-07-01', '2025-08-05', 0, 18000000, N'Đã thanh toán');

INSERT INTO CHITIETDVT VALUES
  ('PDT01', 'DV01', 1, 300000),
  ('PDT01', 'DV02', 2, 400000),
  ('PDT01', 'DV03', 1, 500000),
  ('PDT03', 'DV01', 1, 300000),
  ('PDT03', 'DV02', 3, 600000),
  ('PDT04', 'DV01', 2, 600000),
  ('PDT04', 'DV02', 1, 200000),
  ('PDT04', 'DV03', 1, 500000),
  ('PDT05', 'DV01', 3, 900000),
  ('PDT05', 'DV05', 5, 7500000),
  ('PDT06', 'DV02', 1, 200000),
  ('PDT06', 'DV04', 1, 900000),
  ('PDT07', 'DV01', 2, 600000),
  ('PDT07', 'DV02', 1, 200000),
  ('PDT07', 'DV03', 1, 500000),
  ('PDT08', 'DV02', 1, 200000),
  ('PDT08', 'DV03', 1, 500000),
  ('PDT09', 'DV02', 1, 200000),
  ('PDT09', 'DV03', 1, 500000),
  ('PDT10', 'DV01', 4, 1200000),
  ('PDT12', 'DV01', 1, 300000),
  ('PDT13', 'DV01', 1, 300000);`,
      zeroInjectSql: `INSERT INTO HUONGDANVIEN VALUES ('HD901', N'Lâm Quốc Trống', '1992-05-05', N'Tiếng Anh', 5);
INSERT INTO KHACHHANG VALUES ('KH901', N'Tô Minh Chưa Đặt', '079099009901', NULL, N'VIP');
INSERT INTO DICHVUTHEM VALUES ('DV901', N'Phòng chờ Thương gia', N'Lưu trú', 1200000);`,
    },
    questions: [
      {
        id: 'LT12_1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý tour du lịch (QLDL)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLDL gồm 6 quan hệ: KHACHHANG, HUONGDANVIEN, TOUR, DICHVUTHEM, PHIEUDATTOUR và CHITIETDVT theo đúng mô tả thuộc tính, kiểu dữ liệu, khóa chính (chú ý khóa chính tổ hợp trên CHITIETDVT) và các khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(15),
    SoDT varchar(15),
    HangTV nvarchar(20)
);

CREATE TABLE HUONGDANVIEN (
    MaHDV char(5) PRIMARY KEY,
    HoTenHDV nvarchar(50),
    NgaySinh smalldatetime,
    NgoaiNgu nvarchar(30),
    ThamNien int
);

CREATE TABLE TOUR (
    MaTour char(5) PRIMARY KEY,
    TenTour nvarchar(100),
    LoaiTour nvarchar(20),
    DiaDiem nvarchar(50),
    SoNgay int,
    GiaTour money
);

CREATE TABLE DICHVUTHEM (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money
);

CREATE TABLE PHIEUDATTOUR (
    MaPDT char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaTour char(5) FOREIGN KEY REFERENCES TOUR(MaTour),
    MaHDV char(5) FOREIGN KEY REFERENCES HUONGDANVIEN(MaHDV),
    NgayDat smalldatetime,
    NgayKhoiHanh smalldatetime,
    TienDichVu money,
    TongTienTT money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETDVT (
    MaPDT char(5) FOREIGN KEY REFERENCES PHIEUDATTOUR(MaPDT),
    MaDV char(5) FOREIGN KEY REFERENCES DICHVUTHEM(MaDV),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaPDT, MaDV)
);`,
        hint: 'Tạo 4 bảng danh mục KHACHHANG, HUONGDANVIEN, TOUR, DICHVUTHEM trước; sau đó tạo PHIEUDATTOUR (3 khóa ngoại) và CHITIETDVT với PRIMARY KEY (MaPDT, MaDV).',
        trapWarning:
          'Chú ý độ dài CCCD của KHACHHANG là nvarchar(15) (hỗ trợ cả số hộ chiếu) và khóa chính tổ hợp (MaPDT, MaDV) trên CHITIETDVT.',
      },
      {
        id: 'LT12_21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['TOUR'],
        strictNull: false,
        title: "Ràng buộc kéo theo: Tour loại 'Quốc tế' phải có SoNgay >= 3",
        prompt: "Các tour thuộc loại ‘Quốc tế’ phải có số ngày của hành trình (SoNgay) từ 3 ngày trở lên.",
        starterSql: '',
        solutionSql: `ALTER TABLE TOUR
ADD CONSTRAINT CK_TOUR_QuocTe_SoNgay CHECK (LoaiTour <> N'Quốc tế' OR SoNgay >= 3);`,
        hint: "Đây là ràng buộc điều kiện kéo theo (Nếu LoaiTour = N'Quốc tế' thì SoNgay >= 3), trong SQL viết là: CHECK (LoaiTour <> N'Quốc tế' OR SoNgay >= 3) hoặc CHECK (NOT (LoaiTour = N'Quốc tế' AND SoNgay < 3)).",
        trapWarning:
          "Bẫy kinh điển: KHÔNG viết CHECK (LoaiTour = N'Quốc tế' AND SoNgay >= 3) vì biểu thức AND sẽ chặn sạch toàn bộ tour 'Nội địa' hợp lệ (như Phú Quốc 2N1Đ)!",
        checkTests: [
          { name: "Chấp nhận tour 'Quốc tế' biên SoNgay = 3 ngày", sql: "INSERT INTO TOUR VALUES ('TR901', N'Singapore 3N2Đ', N'Quốc tế', N'Singapore', 3, 10000000);" },
          { name: "Chấp nhận tour 'Quốc tế' SoNgay = 7 ngày", sql: "INSERT INTO TOUR VALUES ('TR902', N'Châu Âu 7N6Đ', N'Quốc tế', N'Pháp', 7, 45000000);" },
          { name: "Chấp nhận tour 'Nội địa' có SoNgay = 2 ngày (< 3)", sql: "INSERT INTO TOUR VALUES ('TR903', N'Vũng Tàu 2N1Đ', N'Nội địa', N'Vũng Tàu', 2, 2000000);" },
          { name: "Chặn tour 'Quốc tế' có SoNgay = 2 (< 3)", sql: "INSERT INTO TOUR VALUES ('TR904', N'Campuchia 2N1Đ', N'Quốc tế', N'Campuchia', 2, 5000000);" },
          { name: "Chặn tour 'Quốc tế' có SoNgay = 1", sql: "INSERT INTO TOUR VALUES ('TR905', N'Lào 1N', N'Quốc tế', N'Lào', 1, 3000000);" },
          { name: "Chặn UPDATE đổi TR04 (Nội địa, 2 ngày) sang 'Quốc tế'", sql: "UPDATE TOUR SET LoaiTour = N'Quốc tế' WHERE MaTour = 'TR04';" },
          { name: "Chặn UPDATE giảm SoNgay của TR01 (Quốc tế) xuống 2", sql: "UPDATE TOUR SET SoNgay = 2 WHERE MaTour = 'TR01';" },
        ],
      },
      {
        id: 'LT12_22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['TOUR'],
        strictNull: false,
        title: "Ràng buộc loại tour chỉ nhận 'Nội địa' hoặc 'Quốc tế'",
        prompt: "Loại tour du lịch (LoaiTour) chỉ nhận một trong hai giá trị ‘Nội địa’ hoặc ‘Quốc tế’.",
        starterSql: '',
        solutionSql: `ALTER TABLE TOUR
ADD CONSTRAINT CK_TOUR_LoaiTour CHECK (LoaiTour IN (N'Nội địa', N'Quốc tế'));`,
        hint: "Dùng CHECK (LoaiTour IN (N'Nội địa', N'Quốc tế')) trên bảng TOUR.",
        trapWarning:
          "Viết đúng dấu tiếng Việt với tiền tố N: N'Nội địa' và N'Quốc tế'.",
        checkTests: [
          { name: "Chấp nhận LoaiTour = 'Nội địa'", sql: "INSERT INTO TOUR VALUES ('TR911', N'Đà Lạt 3N2Đ', N'Nội địa', N'Đà Lạt', 3, 3500000);" },
          { name: "Chấp nhận LoaiTour = 'Quốc tế'", sql: "INSERT INTO TOUR VALUES ('TR912', N'Đài Loan 5N4Đ', N'Quốc tế', N'Đài Loan', 5, 15000000);" },
          { name: "Chặn LoaiTour = 'Liên tuyến'", sql: "INSERT INTO TOUR VALUES ('TR913', N'Tour Liên tuyến', N'Liên tuyến', N'Đông Nam Á', 6, 20000000);" },
          { name: "Chặn LoaiTour = 'Nước ngoài'", sql: "INSERT INTO TOUR VALUES ('TR914', N'Tour Mỹ', N'Nước ngoài', N'Mỹ', 8, 60000000);" },
          { name: "Chặn UPDATE LoaiTour = 'Biển đảo' trên TR04", sql: "UPDATE TOUR SET LoaiTour = N'Biển đảo' WHERE MaTour = 'TR04';" },
          { name: "Chấp nhận UPDATE LoaiTour = 'Nội địa' trên TR03", sql: "UPDATE TOUR SET LoaiTour = N'Nội địa' WHERE MaTour = 'TR03';" },
        ],
      },
      {
        id: 'LT12_23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger UPDATE: Cập nhật TienDichVu = SUM(ThanhTien) khi sửa chi tiết dịch vụ thêm',
        prompt:
          'Tổng tiền dịch vụ thêm (TienDichVu) trong phiếu đặt tour được tính bằng tổng thành tiền của các chi tiết dịch vụ thêm (ThanhTien) thuộc phiếu đặt tour đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác sửa một chi tiết dịch vụ thêm.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETDVT_Update
ON CHITIETDVT
FOR UPDATE
AS
BEGIN
    UPDATE PHIEUDATTOUR
    SET TienDichVu = ISNULL((
        SELECT SUM(ct.ThanhTien)
        FROM CHITIETDVT ct
        WHERE ct.MaPDT = PHIEUDATTOUR.MaPDT
    ), 0)
    WHERE MaPDT IN (
        SELECT MaPDT FROM INSERTED
        UNION
        SELECT MaPDT FROM DELETED
    );
END;`,
        hint: 'Trong Trigger FOR UPDATE trên CHITIETDVT, một lệnh UPDATE có thể vừa đổi ThanhTien vừa đổi MaPDT sang phiếu khác. Cần cập nhật lại TienDichVu cho TẤT CẢ MaPDT nằm trong cả INSERTED lẫn DELETED (kết hợp UNION) và bọc ISNULL(..., 0).',
        trapWarning:
          'Nếu chỉ lọc WHERE MaPDT IN (SELECT MaPDT FROM INSERTED), khi người dùng sửa cột MaPDT để chuyển chi tiết dịch vụ từ phiếu A sang phiếu B, phiếu A cũ (nằm trong DELETED) sẽ KHÔNG được trừ tiền lại (hoặc không về 0 khi trống)!',
        triggerTests: [
          {
            name: 'Sửa tăng ThanhTien 1 chi tiết của PDT01 (DV02 từ 400,000 -> 800,000 => TienDichVu = 1,600,000)',
            category: 'Đơn dòng tăng tiền',
            actions: ["UPDATE CHITIETDVT SET SoLuong = 4, ThanhTien = 800000 WHERE MaPDT = 'PDT01' AND MaDV = 'DV02';"],
          },
          {
            name: 'Biên giảm ThanhTien về 0 trên chi tiết duy nhất của PDT08 (200,000 -> 0 => TienDichVu = 0)',
            category: 'Biên về 0',
            actions: ["UPDATE CHITIETDVT SET SoLuong = 0, ThanhTien = 0 WHERE MaPDT = 'PDT08' AND MaDV = 'DV02';"],
          },
          {
            name: 'Batch đa dòng: sửa đồng thời tất cả chi tiết của CÙNG phiếu PDT01 (+100,000 mỗi dòng -> tăng 300,000)',
            category: 'Đa dòng cùng phiếu',
            actions: ["UPDATE CHITIETDVT SET ThanhTien = ThanhTien + 100000 WHERE MaPDT = 'PDT01';"],
          },
          {
            name: 'Batch đa dòng: sửa đồng thời giá dịch vụ DV01 trên TẤT CẢ các phiếu đặt tour có dùng DV01',
            category: 'Đa dòng nhiều phiếu',
            actions: ["UPDATE CHITIETDVT SET ThanhTien = SoLuong * 350000 WHERE MaDV = 'DV01';"],
          },
          {
            name: 'Chuyển chi tiết DV05 (6,000,000) từ PDT04 sang PDT05 -> CẢ phiếu cũ PDT04 lẫn phiếu mới PDT05 đều cập nhật đúng',
            category: 'Đổi MaPDT (INSERTED + DELETED)',
            actions: ["UPDATE CHITIETDVT SET MaPDT = 'PDT05' WHERE MaPDT = 'PDT04' AND MaDV = 'DV05';"],
          },
          {
            name: 'Chuyển chi tiết DUY NHẤT (DV02 = 200,000) của PDT08 sang PDT05 -> PDT08 trống phải về 0 (ISNULL) và PDT05 tăng thành 800,000',
            category: 'Đổi MaPDT làm phiếu cũ về 0',
            actions: ["UPDATE CHITIETDVT SET MaPDT = 'PDT05' WHERE MaPDT = 'PDT08' AND MaDV = 'DV02';"],
          },
        ],
      },
      {
        id: 'LT12_31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Khách hàng hạng 'VIP' và các tour 'Quốc tế' đã đặt trong năm 2025",
        prompt:
          "Liệt kê thông tin các khách hàng (mã, họ tên) có hạng thành viên ‘VIP’ cùng với thông tin các tour (mã tour, tên tour, địa điểm) thuộc loại ‘Quốc tế’ mà khách hàng đó đã đặt trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT kh.MaKH, kh.HoTen, t.MaTour, t.TenTour, t.DiaDiem
FROM KHACHHANG kh
JOIN PHIEUDATTOUR pdt ON kh.MaKH = pdt.MaKH
JOIN TOUR t ON pdt.MaTour = t.MaTour
WHERE kh.HangTV = N'VIP'
  AND t.LoaiTour = N'Quốc tế'
  AND YEAR(pdt.NgayDat) = 2025;`,
        hint: "Kết KHACHHANG - PHIEUDATTOUR - TOUR, lọc HangTV = N'VIP', LoaiTour = N'Quốc tế', và YEAR(pdt.NgayDat) = 2025 (lưu ý ngày ĐẶT tour!). Dùng DISTINCT tránh lặp nếu đặt cùng tour nhiều lần.",
        trapWarning:
          'Câu 3.1 hỏi "đã đặt trong năm 2025" nên phải lọc YEAR(pdt.NgayDat) = 2025 — khác với các câu 3.2–3.5 lọc theo NgayKhoiHanh!',
      },
      {
        id: 'LT12_32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP',
        ordered: false,
        title: 'Phép hiệu: Khách hàng đặt tour khởi hành 2025 không có phiếu đã thanh toán dùng DV số lượng >= 3',
        prompt:
          'Tìm các khách hàng (mã, họ tên) đã đặt tour khởi hành trong năm 2025 nhưng không có phiếu đặt tour nào đã thanh toán có sử dụng dịch vụ thêm với số lượng từ 3 trở lên.',
        starterSql: '',
        solutionSql: `SELECT DISTINCT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN PHIEUDATTOUR pdt ON kh.MaKH = pdt.MaKH
WHERE YEAR(pdt.NgayKhoiHanh) = 2025
  AND NOT EXISTS (
      SELECT 1
      FROM PHIEUDATTOUR pdt2
      JOIN CHITIETDVT ct ON pdt2.MaPDT = ct.MaPDT
      WHERE pdt2.MaKH = kh.MaKH
        AND pdt2.TinhTrangTT = N'Đã thanh toán'
        AND ct.SoLuong >= 3
  );`,
        hint: "Lọc các khách hàng có phiếu đặt tour khởi hành năm 2025, sau đó dùng NOT EXISTS (hoặc EXCEPT) loại đi những khách hàng tồn tại phiếu đặt tour Đã thanh toán có chi tiết dịch vụ SoLuong >= 3.",
        trapWarning:
          "1) Khách hàng có phiếu CHƯA thanh toán dùng dịch vụ SoLuong >= 3 vẫn THỎA MÃN đề bài! 2) Khách hàng không đặt dịch vụ thêm nào cũng thỏa mãn — đừng INNER JOIN trực tiếp vào CHITIETDVT rồi lọc SoLuong < 3!",
      },
      {
        id: 'LT12_33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Phiếu đặt tour khởi hành 2025 đã thanh toán dùng TẤT CẢ 'Bảo hiểm' <= 500,000",
        prompt:
          "Tìm thông tin các phiếu đặt tour (mã phiếu đặt tour, mã khách hàng) khởi hành trong năm 2025 đã được thanh toán và trong chi tiết dịch vụ thêm có sử dụng tất cả các dịch vụ thuộc loại ‘Bảo hiểm’ có đơn giá từ 500,000 VNĐ trở xuống.",
        starterSql: '',
        solutionSql: `SELECT pdt.MaPDT, pdt.MaKH
FROM PHIEUDATTOUR pdt
WHERE YEAR(pdt.NgayKhoiHanh) = 2025
  AND pdt.TinhTrangTT = N'Đã thanh toán'
  AND EXISTS (
      SELECT 1
      FROM DICHVUTHEM
      WHERE LoaiDV = N'Bảo hiểm'
        AND DonGia <= 500000
  )
  AND NOT EXISTS (
      SELECT 1
      FROM DICHVUTHEM dv
      WHERE dv.LoaiDV = N'Bảo hiểm'
        AND dv.DonGia <= 500000
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETDVT ct
            WHERE ct.MaPDT = pdt.MaPDT
              AND ct.MaDV = dv.MaDV
        )
  );`,
        hint: "Tập bị chia là PHIEUDATTOUR (YEAR(NgayKhoiHanh) = 2025 AND TinhTrangTT = N'Đã thanh toán'); tập chia là DICHVUTHEM (LoaiDV = N'Bảo hiểm' AND DonGia <= 500000).",
        trapWarning:
          'Chú ý: 1) "Khởi hành trong năm 2025" là YEAR(NgayKhoiHanh) = 2025 (có phiếu đặt tháng 12/2024 nhưng khởi hành tháng 01/2025!). 2) "Từ 500,000 VNĐ trở xuống" là DonGia <= 500000.',
      },
      {
        id: 'LT12_34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY',
        ordered: false,
        title: "Với mỗi HDV thâm niên >= 3 năm, đếm phiếu đặt tour 'Quốc tế' đã thanh toán khởi hành 2025",
        prompt:
          "Với mỗi hướng dẫn viên có thâm niên từ 3 năm trở lên, hãy cho biết số lượng phiếu đặt tour loại ‘Quốc tế’ đã thanh toán có ngày khởi hành trong năm 2025. Thông tin hiển thị: Mã hướng dẫn viên, họ tên hướng dẫn viên, số lượng.",
        starterSql: '',
        solutionSql: `SELECT hdv.MaHDV, hdv.HoTenHDV, COUNT(d.MaPDT) AS SoLuong
FROM HUONGDANVIEN hdv
LEFT JOIN (
    SELECT pdt.MaHDV, pdt.MaPDT
    FROM PHIEUDATTOUR pdt
    JOIN TOUR t ON pdt.MaTour = t.MaTour
    WHERE t.LoaiTour = N'Quốc tế'
      AND pdt.TinhTrangTT = N'Đã thanh toán'
      AND YEAR(pdt.NgayKhoiHanh) = 2025
) AS d ON hdv.MaHDV = d.MaHDV
WHERE hdv.ThamNien >= 3
GROUP BY hdv.MaHDV, hdv.HoTenHDV;`,
        hint: "Gom PHIEUDATTOUR JOIN TOUR (lọc LoaiTour = N'Quốc tế', TinhTrangTT = N'Đã thanh toán', YEAR(NgayKhoiHanh) = 2025) thành subquery rồi LEFT JOIN từ HUONGDANVIEN sang, đặt hdv.ThamNien >= 3 ở WHERE.",
        trapWarning:
          'HDV có ThamNien >= 3 nhưng chỉ dẫn tour Nội địa hoặc tour chưa thanh toán vẫn phải xuất hiện với số lượng = 0; còn HDV có ThamNien < 3 phải bị loại ở WHERE!',
      },
      {
        id: 'LT12_35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: "Trong các tour dùng ít 'Xe đưa đón' nhất, tìm tour có >= 2 phiếu đã thanh toán khởi hành 2025",
        prompt:
          "Trong các tour có tổng số lượng dịch vụ thêm có tên là ‘Xe đưa đón’ đã sử dụng ít nhất, tìm tour (mã tour, tên tour) có số lượng phiếu đặt tour đã thanh toán trong năm 2025 (theo ngày khởi hành) từ 2 phiếu trở lên.",
        starterSql: '',
        solutionSql: `SELECT t.MaTour, t.TenTour
FROM TOUR t
JOIN PHIEUDATTOUR pdt ON t.MaTour = pdt.MaTour
WHERE pdt.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(pdt.NgayKhoiHanh) = 2025
  AND t.MaTour IN (
      SELECT TOP 1 WITH TIES pdt2.MaTour
      FROM PHIEUDATTOUR pdt2
      JOIN CHITIETDVT ct ON pdt2.MaPDT = ct.MaPDT
      JOIN DICHVUTHEM dv ON ct.MaDV = dv.MaDV
      WHERE dv.TenDV = N'Xe đưa đón'
      GROUP BY pdt2.MaTour
      ORDER BY SUM(ct.SoLuong) ASC
  )
GROUP BY t.MaTour, t.TenTour
HAVING COUNT(pdt.MaPDT) >= 2;`,
        hint: "Tầng trong tìm các MaTour có tổng SUM(ct.SoLuong) của dịch vụ TenDV = N'Xe đưa đón' nhỏ nhất (nhớ TOP 1 WITH TIES ... ORDER BY SUM(ct.SoLuong) ASC); tầng ngoài lọc các tour đó có COUNT(pdt.MaPDT) >= 2 trong năm 2025 (NgayKhoiHanh) đã thanh toán.",
        trapWarning:
          'Bẫy chết người: Có nhiều tour ĐỒNG HẠNG tổng số lượng Xe đưa đón nhỏ nhất, trong đó có tour chỉ có 1 phiếu đã thanh toán năm 2025! Nếu dùng TOP 1 (thiếu WITH TIES) hoặc LIMIT 1, subquery có thể bốc trúng tour 1 phiếu làm tầng ngoài trả về RỖNG!',
      },
    ],
  },
];
