/**
 * Bộ 4 Đề Khó Điển Hình UIT (HC09 – HC12):
 * - ĐỀ HC09 (QLNK): Quản lý phòng khám nha khoa
 * - ĐỀ HC10 (QLEL): Quản lý nền tảng học trực tuyến (E-Learning)
 * - ĐỀ HC11 (QLCC): Quản lý chung cư cao cấp
 * - ĐỀ HC12 (QLCB): Quản lý cảng biển và vận tải container
 */

export const EXAMS = [
  // =========================================================================
  // ĐỀ HC09 — QLNK: QUẢN LÝ PHÒNG KHÁM NHA KHOA
  // =========================================================================
  {
    id: 'HC09',
    code: 'ĐỀ HC09',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý phòng khám nha khoa',
    dbName: 'QLNK',
    highlights: [
      'Self-FK BACSI.MaTruongNhom -> BACSI(MaBS) & Self-JOIN khác chuyên môn',
      'CHECK 2 bảng: TyLeGiam [0, 0.3] & Implant BaoHanhNam >= 5',
      'Trigger FOR DELETE chặn xóa chi tiết cuối của phiếu Đã thanh toán & tính lại TongTienTT',
      'Phép chia Implant > 15 triệu & Fan-trap doanh thu theo chuyên môn',
      'Top-1 đồng hạng tổng số răng theo từng loại dịch vụ (RANK OVER PARTITION BY)',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC09_QLNK.pdf',
    schema: {
      id: 'QLNK',
      name: 'Quản lý phòng khám nha khoa (QLNK)',
      description:
        'Lưu trữ thông tin bác sĩ (có trưởng nhóm tự tham chiếu), bệnh nhân, phòng điều trị, danh mục dịch vụ nha khoa, phiếu điều trị và chi tiết dịch vụ theo số răng.',
      leafTables: ['CHITIETDT', 'PHIEUDIEUTRI'],
      derivedColumns: ['TongTienTT', 'ThanhTien'],
      tables: [
        {
          name: 'BACSI',
          description: 'Lưu trữ thông tin Bác sĩ nha khoa',
          columns: [
            { name: 'MaBS', type: 'char(5)', pk: true, desc: 'Mã bác sĩ' },
            { name: 'HoTenBS', type: 'nvarchar(50)', desc: 'Họ tên bác sĩ' },
            { name: 'ChuyenMon', type: 'nvarchar(30)', desc: 'Chuyên môn (Chỉnh nha, Implant, Thẩm mỹ, Tổng quát)' },
            { name: 'MaTruongNhom', type: 'char(5)', fk: 'BACSI(MaBS)', desc: 'Mã bác sĩ trưởng nhóm chuyên môn (FK -> BACSI)' },
            { name: 'NgayVaoLam', type: 'smalldatetime', desc: 'Ngày bắt đầu làm việc' },
          ],
        },
        {
          name: 'BENHNHAN',
          description: 'Lưu trữ thông tin Bệnh nhân nha khoa',
          columns: [
            { name: 'MaBN', type: 'char(5)', pk: true, desc: 'Mã bệnh nhân' },
            { name: 'HoTenBN', type: 'nvarchar(50)', desc: 'Họ tên bệnh nhân' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'GioiTinh', type: 'nvarchar(10)', desc: 'Giới tính (Nam, Nữ)' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'NhomKH', type: 'nvarchar(20)', desc: 'Nhóm khách hàng (Mới, Thân thiết, VIP)' },
          ],
        },
        {
          name: 'PHONGKHAM',
          description: 'Lưu trữ thông tin Ghế / Phòng điều trị',
          columns: [
            { name: 'MaPK', type: 'char(5)', pk: true, desc: 'Mã phòng điều trị' },
            { name: 'TenPK', type: 'nvarchar(50)', desc: 'Tên phòng điều trị' },
            { name: 'LoaiPK', type: 'nvarchar(20)', desc: 'Loại phòng (Tiêu chuẩn, Phẫu thuật, VIP)' },
          ],
        },
        {
          name: 'DICHVUNK',
          description: 'Lưu trữ thông tin Dịch vụ nha khoa',
          columns: [
            { name: 'MaDV', type: 'char(5)', pk: true, desc: 'Mã dịch vụ nha khoa' },
            { name: 'TenDV', type: 'nvarchar(50)', desc: 'Tên dịch vụ (Cạo vôi, Niềng răng, Cấy Implant,...)' },
            { name: 'LoaiDV', type: 'nvarchar(30)', desc: 'Loại dịch vụ (Chỉnh nha, Implant, Thẩm mỹ, Tổng quát)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá niêm yết (VNĐ)' },
            { name: 'BaoHanhNam', type: 'int', desc: 'Thời gian bảo hành (năm)' },
          ],
        },
        {
          name: 'PHIEUDIEUTRI',
          description: 'Lưu trữ thông tin Phiếu điều trị của bệnh nhân',
          columns: [
            { name: 'MaPDT', type: 'char(5)', pk: true, desc: 'Mã phiếu điều trị' },
            { name: 'MaBN', type: 'char(5)', fk: 'BENHNHAN(MaBN)', desc: 'Mã bệnh nhân' },
            { name: 'MaBS', type: 'char(5)', fk: 'BACSI(MaBS)', desc: 'Mã bác sĩ thực hiện' },
            { name: 'MaPK', type: 'char(5)', fk: 'PHONGKHAM(MaPK)', desc: 'Mã phòng điều trị' },
            { name: 'NgayDieuTri', type: 'smalldatetime', desc: 'Ngày điều trị' },
            { name: 'TyLeGiam', type: 'float', desc: 'Tỷ lệ giảm giá áp dụng (từ 0 đến 0.3)' },
            { name: 'TongTienTT', type: 'money', desc: 'Tổng tiền sau giảm giá (VNĐ)' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)' },
          ],
        },
        {
          name: 'CHITIETDT',
          description: 'Lưu trữ thông tin chi tiết dịch vụ điều trị trong phiếu',
          columns: [
            { name: 'MaPDT', type: 'char(5)', pk: true, fk: 'PHIEUDIEUTRI(MaPDT)', desc: 'Mã phiếu điều trị' },
            { name: 'MaDV', type: 'char(5)', pk: true, fk: 'DICHVUNK(MaDV)', desc: 'Mã dịch vụ nha khoa' },
            { name: 'SoRang', type: 'int', desc: 'Số lượng răng / đơn vị thực hiện' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền dịch vụ' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE BACSI (
    MaBS char(5) PRIMARY KEY,
    HoTenBS nvarchar(50),
    ChuyenMon nvarchar(30),
    MaTruongNhom char(5),
    NgayVaoLam smalldatetime,
    FOREIGN KEY (MaTruongNhom) REFERENCES BACSI(MaBS)
);

CREATE TABLE BENHNHAN (
    MaBN char(5) PRIMARY KEY,
    HoTenBN nvarchar(50),
    NgaySinh smalldatetime,
    GioiTinh nvarchar(10),
    SoDT varchar(15),
    NhomKH nvarchar(20)
);

CREATE TABLE PHONGKHAM (
    MaPK char(5) PRIMARY KEY,
    TenPK nvarchar(50),
    LoaiPK nvarchar(20)
);

CREATE TABLE DICHVUNK (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money,
    BaoHanhNam int
);

CREATE TABLE PHIEUDIEUTRI (
    MaPDT char(5) PRIMARY KEY,
    MaBN char(5),
    MaBS char(5),
    MaPK char(5),
    NgayDieuTri smalldatetime,
    TyLeGiam float,
    TongTienTT money,
    TinhTrangTT nvarchar(20),
    FOREIGN KEY (MaBN) REFERENCES BENHNHAN(MaBN),
    FOREIGN KEY (MaBS) REFERENCES BACSI(MaBS),
    FOREIGN KEY (MaPK) REFERENCES PHONGKHAM(MaPK)
);

CREATE TABLE CHITIETDT (
    MaPDT char(5),
    MaDV char(5),
    SoRang int,
    ThanhTien money,
    PRIMARY KEY (MaPDT, MaDV),
    FOREIGN KEY (MaPDT) REFERENCES PHIEUDIEUTRI(MaPDT),
    FOREIGN KEY (MaDV) REFERENCES DICHVUNK(MaDV)
);`,
      sampleSeedSql: `INSERT INTO BACSI VALUES
  ('BS01', N'BS. Nguyễn Minh Khang', N'Implant', NULL, '2018-03-01'),
  ('BS02', N'BS. Trần Thị Lan', N'Chỉnh nha', 'BS01', '2020-05-15'),
  ('BS03', N'BS. Lê Hoàng Nam', N'Thẩm mỹ', 'BS01', '2021-01-10'),
  ('BS04', N'BS. Phạm Thu Hà', N'Implant', 'BS01', '2022-06-20'),
  ('BS05', N'BS. Võ Quốc Dũng', N'Tổng quát', NULL, '2023-02-01');

INSERT INTO BENHNHAN VALUES
  ('BN01', N'Nguyễn Văn Hùng', '1990-04-12', N'Nam', '0901112201', N'VIP'),
  ('BN02', N'Trần Ngọc Mai', '1995-08-22', N'Nữ', '0901112202', N'Thân thiết'),
  ('BN03', N'Lê Minh Tuấn', '1988-11-05', N'Nam', '0901112203', N'Mới'),
  ('BN04', N'Phạm Thị Yến', '1992-02-14', N'Nữ', '0901112204', N'Thân thiết'),
  ('BN05', N'Đỗ Gia Bảo', '1985-07-30', N'Nam', '0901112205', N'VIP');

INSERT INTO PHONGKHAM VALUES
  ('PK01', N'Phòng Tiêu Chuẩn 1', N'Tiêu chuẩn'),
  ('PK02', N'Phòng Phẫu Thuật 1', N'Phẫu thuật'),
  ('PK03', N'Phòng VIP 1', N'VIP');

INSERT INTO DICHVUNK VALUES
  ('DV01', N'Cấy Implant Straumann', N'Implant', 20000000, 10),
  ('DV02', N'Cấy Implant Nobel Biocare', N'Implant', 25000000, 15),
  ('DV03', N'Cấy Implant Osstem', N'Implant', 15000000, 5),
  ('DV04', N'Niềng răng mắc cài sứ', N'Chỉnh nha', 3000000, 2),
  ('DV05', N'Dán sứ Veneer Emax', N'Thẩm mỹ', 6000000, 5),
  ('DV06', N'Cạo vôi đánh bóng', N'Tổng quát', 500000, 0);

INSERT INTO PHIEUDIEUTRI VALUES
  ('PDT01', 'BN01', 'BS01', 'PK02', '2025-02-10', 0.1, 40500000, N'Đã thanh toán'),
  ('PDT02', 'BN02', 'BS02', 'PK01', '2025-03-15', 0.0, 12000000, N'Đã thanh toán'),
  ('PDT03', 'BN02', 'BS03', 'PK03', '2025-04-20', 0.2, 28800000, N'Đã thanh toán'),
  ('PDT04', 'BN03', 'BS01', 'PK02', '2025-05-05', 0.1, 18900000, N'Chưa thanh toán'),
  ('PDT05', 'BN04', 'BS04', 'PK02', '2025-06-10', 0.0, 42000000, N'Đã thanh toán'),
  ('PDT06', 'BN05', 'BS02', 'PK02', '2025-07-01', 0.2, 4800000, N'Chưa thanh toán'),
  ('PDT07', 'BN05', 'BS05', 'PK01', '2024-11-12', 0.0, 1500000, N'Đã thanh toán'),
  ('PDT08', 'BN01', 'BS03', 'PK01', '2025-08-18', 0.0, 6000000, N'Đã thanh toán');

INSERT INTO CHITIETDT VALUES
  ('PDT01', 'DV01', 1, 20000000),
  ('PDT01', 'DV02', 1, 25000000),
  ('PDT02', 'DV04', 4, 12000000),
  ('PDT03', 'DV05', 6, 36000000),
  ('PDT04', 'DV01', 1, 20000000),
  ('PDT04', 'DV06', 2, 1000000),
  ('PDT05', 'DV01', 2, 40000000),
  ('PDT05', 'DV06', 4, 2000000),
  ('PDT06', 'DV04', 2, 6000000),
  ('PDT07', 'DV06', 3, 1500000),
  ('PDT08', 'DV04', 2, 6000000);`,
      hiddenSeedSql: `INSERT INTO BACSI VALUES
  ('BS01', N'BS. Nguyễn Minh Khang', N'Implant', NULL, '2018-03-01'),
  ('BS02', N'BS. Trần Thị Lan', N'Chỉnh nha', 'BS01', '2020-05-15'),
  ('BS03', N'BS. Lê Hoàng Nam', N'Thẩm mỹ', 'BS01', '2021-01-10'),
  ('BS04', N'BS. Phạm Thu Hà', N'Implant', 'BS01', '2022-06-20'),
  ('BS05', N'BS. Võ Quốc Dũng', N'Tổng quát', NULL, '2020-02-01'),
  ('BS06', N'BS. Đặng Hải Yến', N'Chỉnh nha', 'BS05', '2023-04-01'),
  ('BS07', N'BS. Huỳnh Tấn Lộc', N'Implant', 'BS02', '2022-08-15'),
  ('BS08', N'BS. Bùi Quang Huy', N'Tổng quát', 'BS05', '2024-01-10');

INSERT INTO BENHNHAN VALUES
  ('BN01', N'Nguyễn Văn Hùng', '1990-04-12', N'Nam', '0901112201', N'VIP'),
  ('BN02', N'Trần Ngọc Mai', '1995-08-22', N'Nữ', '0901112202', N'Thân thiết'),
  ('BN03', N'Lê Minh Tuấn', '1988-11-05', N'Nam', '0901112203', N'Mới'),
  ('BN04', N'Phạm Thị Yến', '1992-02-14', N'Nữ', '0901112204', N'Thân thiết'),
  ('BN05', N'Đỗ Gia Bảo', '1985-07-30', N'Nam', '0901112205', N'VIP'),
  ('BN06', N'Vũ Thanh Trúc', '1996-09-18', N'Nữ', '0901112206', N'Mới'),
  ('BN07', N'Ngô Đức Thành', '1991-12-03', N'Nam', '0901112207', N'VIP');

INSERT INTO PHONGKHAM VALUES
  ('PK01', N'Phòng Tiêu Chuẩn 1', N'Tiêu chuẩn'),
  ('PK02', N'Phòng Phẫu Thuật 1', N'Phẫu thuật'),
  ('PK03', N'Phòng VIP 1', N'VIP'),
  ('PK04', N'Phòng Phẫu Thuật 2', N'Phẫu thuật');

INSERT INTO DICHVUNK VALUES
  ('DV01', N'Cấy Implant Straumann', N'Implant', 18000000, 10),
  ('DV02', N'Cấy Implant Nobel Biocare', N'Implant', 25000000, 15),
  ('DV03', N'Cấy Implant Osstem', N'Implant', 15000000, 5),
  ('DV04', N'Niềng răng mắc cài sứ', N'Chỉnh nha', 4000000, 2),
  ('DV05', N'Dán sứ Veneer Emax', N'Thẩm mỹ', 7000000, 5),
  ('DV06', N'Cạo vôi đánh bóng', N'Tổng quát', 500000, 0),
  ('DV07', N'Tẩy trắng răng Laser', N'Thẩm mỹ', 5000000, 1);

INSERT INTO PHIEUDIEUTRI VALUES
  ('PDT01', 'BN01', 'BS01', 'PK02', '2025-01-15', 0.1, 32400000, N'Đã thanh toán'),
  ('PDT02', 'BN01', 'BS01', 'PK04', '2025-02-20', 0.0, 25000000, N'Đã thanh toán'),
  ('PDT03', 'BN02', 'BS07', 'PK02', '2025-03-10', 0.1, 38700000, N'Đã thanh toán'),
  ('PDT04', 'BN02', 'BS07', 'PK03', '2025-04-05', 0.0, 35000000, N'Đã thanh toán'),
  ('PDT05', 'BN03', 'BS04', 'PK02', '2025-03-22', 0.0, 18000000, N'Đã thanh toán'),
  ('PDT06', 'BN03', 'BS04', 'PK02', '2025-05-11', 0.2, 52000000, N'Chưa thanh toán'),
  ('PDT07', 'BN01', 'BS02', 'PK01', '2025-04-18', 0.0, 12000000, N'Đã thanh toán'),
  ('PDT08', 'BN01', 'BS02', 'PK01', '2025-06-12', 0.0, 30000000, N'Đã thanh toán'),
  ('PDT09', 'BN06', 'BS06', 'PK01', '2025-07-08', 0.0, 24000000, N'Đã thanh toán'),
  ('PDT10', 'BN05', 'BS02', 'PK04', '2025-08-14', 0.0, 21000000, N'Đã thanh toán'),
  ('PDT11', 'BN07', 'BS06', 'PK03', '2025-09-02', 0.1, 22500000, N'Đã thanh toán'),
  ('PDT12', 'BN04', 'BS03', 'PK02', '2024-10-15', 0.0, 18000000, N'Đã thanh toán'),
  ('PDT13', 'BN04', 'BS05', 'PK01', '2024-11-20', 0.0, 6000000, N'Đã thanh toán'),
  ('PDT14', 'BN06', 'BS02', 'PK02', '2024-12-10', 0.0, 25000000, N'Đã thanh toán'),
  ('PDT15', 'BN06', 'BS08', 'PK01', '2025-10-05', 0.0, 1000000, N'Chưa thanh toán');

INSERT INTO CHITIETDT VALUES
  ('PDT01', 'DV01', 2, 36000000),
  ('PDT02', 'DV02', 1, 25000000),
  ('PDT03', 'DV01', 1, 18000000),
  ('PDT03', 'DV02', 1, 25000000),
  ('PDT04', 'DV05', 5, 35000000),
  ('PDT05', 'DV01', 1, 18000000),
  ('PDT06', 'DV02', 1, 25000000),
  ('PDT06', 'DV04', 10, 40000000),
  ('PDT07', 'DV04', 3, 12000000),
  ('PDT08', 'DV04', 3, 12000000),
  ('PDT08', 'DV01', 1, 18000000),
  ('PDT09', 'DV04', 6, 24000000),
  ('PDT10', 'DV01', 1, 18000000),
  ('PDT10', 'DV06', 6, 3000000),
  ('PDT11', 'DV07', 5, 25000000),
  ('PDT12', 'DV01', 1, 18000000),
  ('PDT13', 'DV06', 12, 6000000),
  ('PDT14', 'DV02', 1, 25000000),
  ('PDT15', 'DV06', 2, 1000000);`,
      zeroInjectSql: `INSERT INTO BACSI VALUES ('BS901', N'BS. Vũ Thanh Mới', N'Thẩm mỹ', NULL, '2025-01-01');
INSERT INTO BENHNHAN VALUES ('BN901', N'Lâm Thị Trống', '1999-01-01', N'Nữ', NULL, N'Mới');
INSERT INTO PHONGKHAM VALUES ('PK901', N'Phòng Mới Trống', N'VIP');`,
    },
    questions: [
      {
        id: 'HC09_1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL + Self-FK',
        title: 'Cài đặt lược đồ CSDL Quản lý phòng khám nha khoa (QLNK)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLNK gồm 6 quan hệ: BACSI, BENHNHAN, PHONGKHAM, DICHVUNK, PHIEUDIEUTRI và CHITIETDT theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính tổ hợp trên CHITIETDT, khóa ngoại tự tham chiếu BACSI.MaTruongNhom -> BACSI(MaBS) và các khóa ngoại còn lại.',
        starterSql: '',
        solutionSql: `CREATE TABLE BACSI (
    MaBS char(5) PRIMARY KEY,
    HoTenBS nvarchar(50),
    ChuyenMon nvarchar(30),
    MaTruongNhom char(5) FOREIGN KEY REFERENCES BACSI(MaBS),
    NgayVaoLam smalldatetime
);

CREATE TABLE BENHNHAN (
    MaBN char(5) PRIMARY KEY,
    HoTenBN nvarchar(50),
    NgaySinh smalldatetime,
    GioiTinh nvarchar(10),
    SoDT varchar(15),
    NhomKH nvarchar(20)
);

CREATE TABLE PHONGKHAM (
    MaPK char(5) PRIMARY KEY,
    TenPK nvarchar(50),
    LoaiPK nvarchar(20)
);

CREATE TABLE DICHVUNK (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money,
    BaoHanhNam int
);

CREATE TABLE PHIEUDIEUTRI (
    MaPDT char(5) PRIMARY KEY,
    MaBN char(5) FOREIGN KEY REFERENCES BENHNHAN(MaBN),
    MaBS char(5) FOREIGN KEY REFERENCES BACSI(MaBS),
    MaPK char(5) FOREIGN KEY REFERENCES PHONGKHAM(MaPK),
    NgayDieuTri smalldatetime,
    TyLeGiam float,
    TongTienTT money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETDT (
    MaPDT char(5) FOREIGN KEY REFERENCES PHIEUDIEUTRI(MaPDT),
    MaDV char(5) FOREIGN KEY REFERENCES DICHVUNK(MaDV),
    SoRang int,
    ThanhTien money,
    PRIMARY KEY (MaPDT, MaDV)
);`,
        hint: 'Tạo BACSI (với khóa ngoại tự tham chiếu MaTruongNhom -> BACSI(MaBS) cho phép NULL), BENHNHAN, PHONGKHAM, DICHVUNK trước; sau đó tạo PHIEUDIEUTRI và cuối cùng là CHITIETDT với PRIMARY KEY (MaPDT, MaDV).',
        trapWarning:
          'Không đặt NOT NULL lên cột tự tham chiếu MaTruongNhom vì bác sĩ trưởng nhóm cấp cao nhất có MaTruongNhom = NULL; và đừng quên khóa chính tổ hợp (MaPDT, MaDV) trên CHITIETDT.',
      },
      {
        id: 'HC09_21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK 2 bảng',
        targetTables: ['PHIEUDIEUTRI', 'DICHVUNK'],
        strictNull: false,
        title: 'Ràng buộc TyLeGiam [0, 0.3] và dịch vụ Implant bảo hành >= 5 năm',
        prompt:
          'Tỷ lệ giảm giá (TyLeGiam) từ 0 đến 0.3; đồng thời dịch vụ loại ‘Implant’ phải có thời gian bảo hành (BaoHanhNam) từ 5 năm trở lên.',
        starterSql: '',
        solutionSql: `ALTER TABLE PHIEUDIEUTRI
ADD CONSTRAINT CK_PHIEUDIEUTRI_TyLeGiam CHECK (TyLeGiam >= 0 AND TyLeGiam <= 0.3);

ALTER TABLE DICHVUNK
ADD CONSTRAINT CK_DICHVUNK_ImplantBH CHECK (LoaiDV <> N'Implant' OR BaoHanhNam >= 5);`,
        hint: "Viết 2 lệnh ALTER TABLE trên 2 bảng PHIEUDIEUTRI (TyLeGiam BETWEEN 0 AND 0.3) và DICHVUNK (phép kéo theo A -> B viết thành NOT A OR B: LoaiDV <> N'Implant' OR BaoHanhNam >= 5).",
        trapWarning:
          "Sai lầm kinh điển ở phép kéo theo: viết CHECK (LoaiDV = N'Implant' AND BaoHanhNam >= 5) sẽ chặn sạch mọi dịch vụ Chỉnh nha, Thẩm mỹ và Tổng quát! Phải dùng OR: (LoaiDV <> N'Implant' OR BaoHanhNam >= 5).",
        checkTests: [
          {
            name: 'Chấp nhận mốc biên dưới TyLeGiam = 0 trên PHIEUDIEUTRI',
            sql: "INSERT INTO PHIEUDIEUTRI VALUES ('PD901', 'BN01', 'BS01', 'PK01', '2025-10-01', 0, 500000, N'Chưa thanh toán');",
          },
          {
            name: 'Chấp nhận mốc biên trên TyLeGiam = 0.3 trên PHIEUDIEUTRI',
            sql: "INSERT INTO PHIEUDIEUTRI VALUES ('PD902', 'BN01', 'BS01', 'PK01', '2025-10-02', 0.3, 350000, N'Chưa thanh toán');",
          },
          {
            name: 'Chặn TyLeGiam = -0.01 (< 0) trên PHIEUDIEUTRI',
            sql: "INSERT INTO PHIEUDIEUTRI VALUES ('PD903', 'BN01', 'BS01', 'PK01', '2025-10-03', -0.01, 500000, N'Chưa thanh toán');",
          },
          {
            name: 'Chặn TyLeGiam = 0.31 (> 0.3) trên PHIEUDIEUTRI',
            sql: "INSERT INTO PHIEUDIEUTRI VALUES ('PD904', 'BN01', 'BS01', 'PK01', '2025-10-04', 0.31, 345000, N'Chưa thanh toán');",
          },
          {
            name: "Chấp nhận Implant có BaoHanhNam = 5 (đúng biên >= 5)",
            sql: "INSERT INTO DICHVUNK VALUES ('DV901', N'Implant Dentium', N'Implant', 16000000, 5);",
          },
          {
            name: "Chặn Implant có BaoHanhNam = 4 (< 5)",
            sql: "INSERT INTO DICHVUNK VALUES ('DV902', N'Implant Lỗi', N'Implant', 16000000, 4);",
          },
          {
            name: "Chấp nhận dịch vụ không phải Implant (Tổng quát) có BaoHanhNam = 0",
            sql: "INSERT INTO DICHVUNK VALUES ('DV903', N'Nhổ răng sữa', N'Tổng quát', 200000, 0);",
          },
          {
            name: "Chặn UPDATE BaoHanhNam = 3 trên dịch vụ Implant DV01",
            sql: "UPDATE DICHVUNK SET BaoHanhNam = 3 WHERE MaDV = 'DV01';",
          },
        ],
      },
      {
        id: 'HC09_22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK miền giá trị',
        targetTables: ['PHONGKHAM'],
        strictNull: false,
        title: "Ràng buộc loại phòng điều trị ('Tiêu chuẩn', 'Phẫu thuật', 'VIP')",
        prompt:
          'Loại phòng điều trị (LoaiPK) chỉ nhận một trong các giá trị ‘Tiêu chuẩn’, ‘Phẫu thuật’ hoặc ‘VIP’.',
        starterSql: '',
        solutionSql: `ALTER TABLE PHONGKHAM
ADD CONSTRAINT CK_PHONGKHAM_LoaiPK CHECK (LoaiPK IN (N'Tiêu chuẩn', N'Phẫu thuật', N'VIP'));`,
        hint: "Dùng CHECK (LoaiPK IN (N'Tiêu chuẩn', N'Phẫu thuật', N'VIP')) trên bảng PHONGKHAM.",
        trapWarning:
          "Luôn ghi đúng dấu tiếng Việt và tiền tố Unicode N'...' (ví dụ: N'Tiêu chuẩn', N'Phẫu thuật', N'VIP').",
        checkTests: [
          { name: "Chấp nhận LoaiPK = 'Tiêu chuẩn'", sql: "INSERT INTO PHONGKHAM VALUES ('PK911', N'Phòng TC 9', N'Tiêu chuẩn');" },
          { name: "Chấp nhận LoaiPK = 'Phẫu thuật'", sql: "INSERT INTO PHONGKHAM VALUES ('PK912', N'Phòng PT 9', N'Phẫu thuật');" },
          { name: "Chấp nhận LoaiPK = 'VIP'", sql: "INSERT INTO PHONGKHAM VALUES ('PK913', N'Phòng VIP 9', N'VIP');" },
          { name: "Chặn LoaiPK = 'Đặc biệt' (ngoài danh mục)", sql: "INSERT INTO PHONGKHAM VALUES ('PK914', N'Phòng Lạ', N'Đặc biệt');" },
          { name: "Chặn LoaiPK không dấu 'Phau thuat'", sql: "INSERT INTO PHONGKHAM VALUES ('PK915', N'Phòng Sai Dấu', N'Phau thuat');" },
          { name: "Chặn UPDATE LoaiPK = 'Thường' trên PK01", sql: "UPDATE PHONGKHAM SET LoaiPK = N'Thường' WHERE MaPK = 'PK01';" },
        ],
      },
      {
        id: 'HC09_23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER DELETE',
        title: 'Trigger FOR DELETE: Chặn xóa chi tiết cuối của phiếu Đã thanh toán & cập nhật TongTienTT',
        prompt:
          'Mỗi phiếu điều trị đã thanh toán (TinhTrangTT = ‘Đã thanh toán’) phải có ít nhất 1 chi tiết dịch vụ (không được phép xóa chi tiết cuối cùng của phiếu đã thanh toán); nếu xóa chi tiết còn lại của phiếu chưa thanh toán thì cập nhật lại TongTienTT = SUM(ThanhTien) * (1 - TyLeGiam). Hãy viết trigger cho thao tác xóa một chi tiết điều trị.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETDT_Delete
ON CHITIETDT
FOR DELETE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM PHIEUDIEUTRI pdt
        WHERE pdt.MaPDT IN (SELECT MaPDT FROM DELETED)
          AND pdt.TinhTrangTT = N'Đã thanh toán'
          AND NOT EXISTS (
              SELECT 1
              FROM CHITIETDT ct
              WHERE ct.MaPDT = pdt.MaPDT
          )
    )
    BEGIN
        RAISERROR(N'Không được xóa chi tiết cuối cùng của phiếu điều trị đã thanh toán!', 16, 1);
        ROLLBACK TRAN;
        RETURN;
    END;

    UPDATE PHIEUDIEUTRI
    SET TongTienTT = ISNULL((
        SELECT SUM(ct.ThanhTien)
        FROM CHITIETDT ct
        WHERE ct.MaPDT = PHIEUDIEUTRI.MaPDT
    ), 0) * (1 - TyLeGiam)
    WHERE MaPDT IN (SELECT MaPDT FROM DELETED)
      AND TinhTrangTT = N'Chưa thanh toán';
END;`,
        alternateOracleSqls: [
          `CREATE TRIGGER TRG_CHITIETDT_Delete_AllUpdate
ON CHITIETDT
FOR DELETE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM PHIEUDIEUTRI pdt
        WHERE pdt.MaPDT IN (SELECT MaPDT FROM DELETED)
          AND pdt.TinhTrangTT = N'Đã thanh toán'
          AND NOT EXISTS (
              SELECT 1
              FROM CHITIETDT ct
              WHERE ct.MaPDT = pdt.MaPDT
          )
    )
    BEGIN
        RAISERROR(N'Không được xóa chi tiết cuối cùng của phiếu điều trị đã thanh toán!', 16, 1);
        ROLLBACK TRAN;
        RETURN;
    END;

    UPDATE PHIEUDIEUTRI
    SET TongTienTT = ISNULL((
        SELECT SUM(ct.ThanhTien)
        FROM CHITIETDT ct
        WHERE ct.MaPDT = PHIEUDIEUTRI.MaPDT
    ), 0) * (1 - TyLeGiam)
    WHERE MaPDT IN (SELECT MaPDT FROM DELETED);
END;`,
        ],
        hint: "Viết Trigger FOR DELETE trên CHITIETDT: (1) Kiểm tra IF EXISTS phiếu trong DELETED có TinhTrangTT = N'Đã thanh toán' mà NOT EXISTS chi tiết nào còn lại trong CHITIETDT thì RAISERROR + ROLLBACK TRAN; (2) Cập nhật TongTienTT = ISNULL((SELECT SUM(ThanhTien) ...), 0) * (1 - TyLeGiam) cho các phiếu chưa thanh toán thuộc DELETED.",
        trapWarning:
          '3 cái bẫy dễ mất điểm: (1) Quên ISNULL(..., 0) làm TongTienTT thành NULL khi xóa sạch chi tiết của phiếu chưa thanh toán; (2) Chặn nhầm cả khi xóa 1 trong 2 chi tiết của phiếu Đã thanh toán (vẫn còn >= 1 chi tiết); (3) Dùng biến đơn @MaPDT bỏ sót dòng khi DELETE đa dòng!',
        triggerTests: [
          {
            name: 'Xóa 1/2 chi tiết của phiếu Chưa thanh toán PDT04 (TyLeGiam = 0.1 -> TongTienTT = 1,000,000 * 0.9 = 900,000)',
            category: 'Đơn dòng hợp lệ',
            actions: ["DELETE FROM CHITIETDT WHERE MaPDT = 'PDT04' AND MaDV = 'DV01';"],
          },
          {
            name: 'Xóa chi tiết cuối cùng của phiếu Chưa thanh toán PDT06 -> Cho phép & cập nhật TongTienTT = 0 (không phải NULL)',
            category: 'Biên xóa sạch về 0',
            actions: ["DELETE FROM CHITIETDT WHERE MaPDT = 'PDT06' AND MaDV = 'DV04';"],
          },
          {
            name: 'Chặn xóa chi tiết cuối cùng của phiếu Đã thanh toán PDT02 -> ROLLBACK',
            category: 'Vi phạm đơn dòng',
            actions: ["DELETE FROM CHITIETDT WHERE MaPDT = 'PDT02' AND MaDV = 'DV04';"],
          },
          {
            name: 'Biên hợp lệ: Xóa 1/2 chi tiết của phiếu Đã thanh toán PDT01 (vẫn còn lại 1 chi tiết DV02)',
            category: 'Biên phiếu đã thanh toán còn >= 1 dòng',
            actions: ["DELETE FROM CHITIETDT WHERE MaPDT = 'PDT01' AND MaDV = 'DV01';"],
          },
          {
            name: 'Batch đa dòng hợp lệ: Xóa đồng thời trên 2 phiếu Chưa thanh toán PDT04 (còn 1 dòng) và PDT06 (về 0)',
            category: 'Đa dòng khác phiếu',
            actions: [
              "DELETE FROM CHITIETDT WHERE (MaPDT = 'PDT04' AND MaDV = 'DV06') OR (MaPDT = 'PDT06' AND MaDV = 'DV04');",
            ],
          },
          {
            name: 'Batch đa dòng vi phạm: Xóa sạch cùng lúc cả 2 chi tiết của phiếu Đã thanh toán PDT01 -> ROLLBACK',
            category: 'Đa dòng xóa sạch phiếu đã thanh toán',
            actions: ["DELETE FROM CHITIETDT WHERE MaPDT = 'PDT01';"],
          },
          {
            name: 'Batch đa dòng hỗn hợp: 1 dòng hợp lệ (PDT04) + 1 dòng vi phạm (chi tiết cuối PDT02) -> ROLLBACK toàn bộ',
            category: 'Đa dòng hỗn hợp',
            actions: [
              "DELETE FROM CHITIETDT WHERE (MaPDT = 'PDT04' AND MaDV = 'DV06') OR (MaPDT = 'PDT02' AND MaDV = 'DV04');",
            ],
          },
        ],
      },
      {
        id: 'HC09_31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SELF-JOIN',
        ordered: false,
        title: 'Bác sĩ và trưởng nhóm khác chuyên môn nhưng cùng điều trị năm 2025',
        prompt:
          'Liệt kê các bác sĩ (mã, họ tên, chuyên môn) cùng họ tên bác sĩ trưởng nhóm của họ, với điều kiện bác sĩ đó và bác sĩ trưởng nhóm có khác chuyên môn nhưng cùng đã thực hiện điều trị trong năm 2025.',
        starterSql: '',
        solutionSql: `SELECT bs.MaBS, bs.HoTenBS, bs.ChuyenMon, tn.HoTenBS AS HoTenTruongNhom
FROM BACSI bs
JOIN BACSI tn ON bs.MaTruongNhom = tn.MaBS
WHERE bs.ChuyenMon <> tn.ChuyenMon
  AND EXISTS (
      SELECT 1
      FROM PHIEUDIEUTRI p1
      WHERE p1.MaBS = bs.MaBS
        AND YEAR(p1.NgayDieuTri) = 2025
  )
  AND EXISTS (
      SELECT 1
      FROM PHIEUDIEUTRI p2
      WHERE p2.MaBS = tn.MaBS
        AND YEAR(p2.NgayDieuTri) = 2025
  );`,
        hint: 'Tự kết (Self-JOIN) bảng BACSI bs với BACSI tn qua bs.MaTruongNhom = tn.MaBS, lọc bs.ChuyenMon <> tn.ChuyenMon và kiểm tra cả bs lẫn tn đều EXISTS phiếu điều trị trong năm 2025.',
        trapWarning:
          'Nếu JOIN trực tiếp 2 lần vào PHIEUDIEUTRI thay vì dùng EXISTS mà quên DISTINCT, một bác sĩ điều trị nhiều lần trong năm 2025 sẽ bị nhân bản dòng kết quả!',
      },
      {
        id: 'HC09_32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP (EXCEPT)',
        ordered: false,
        title: "Bệnh nhân điều trị phòng 'Phẫu thuật' năm 2025, không dùng 'Thẩm mỹ' & không nợ phí",
        prompt:
          'Tìm các bệnh nhân (mã, họ tên) đã điều trị trong năm 2025 tại phòng loại ‘Phẫu thuật’ nhưng không có phiếu điều trị nào sử dụng dịch vụ loại ‘Thẩm mỹ’ và không có phiếu nào chưa thanh toán.',
        starterSql: '',
        solutionSql: `SELECT bn.MaBN, bn.HoTenBN
FROM BENHNHAN bn
JOIN PHIEUDIEUTRI pdt ON bn.MaBN = pdt.MaBN
JOIN PHONGKHAM pk ON pdt.MaPK = pk.MaPK
WHERE YEAR(pdt.NgayDieuTri) = 2025
  AND pk.LoaiPK = N'Phẫu thuật'
EXCEPT
SELECT bn.MaBN, bn.HoTenBN
FROM BENHNHAN bn
JOIN PHIEUDIEUTRI pdt ON bn.MaBN = pdt.MaBN
JOIN CHITIETDT ct ON pdt.MaPDT = ct.MaPDT
JOIN DICHVUNK dv ON ct.MaDV = dv.MaDV
WHERE dv.LoaiDV = N'Thẩm mỹ'
EXCEPT
SELECT bn.MaBN, bn.HoTenBN
FROM BENHNHAN bn
JOIN PHIEUDIEUTRI pdt ON bn.MaBN = pdt.MaBN
WHERE pdt.TinhTrangTT = N'Chưa thanh toán';`,
        hint: "Dùng phép hiệu 2 tầng (EXCEPT ... EXCEPT ...) hoặc NOT EXISTS để loại bỏ hoàn toàn các bệnh nhân từng có bất kỳ phiếu dùng dịch vụ N'Thẩm mỹ' hoặc phiếu N'Chưa thanh toán'.",
        trapWarning:
          "Đừng viết WHERE dv.LoaiDV <> N'Thẩm mỹ' AND pdt.TinhTrangTT <> N'Chưa thanh toán' trên cùng 1 truy vấn! Bệnh nhân có 1 phiếu Phẫu thuật sạch và 1 phiếu khác dùng Thẩm mỹ (hoặc chưa thanh toán) sẽ bị lọt vào kết quả.",
      },
      {
        id: 'HC09_33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Bác sĩ thực hiện TẤT CẢ dịch vụ 'Implant' > 15,000,000 VNĐ năm 2025",
        prompt:
          'Tìm các bác sĩ (mã, họ tên) đã thực hiện điều trị bằng tất cả các dịch vụ thuộc loại ‘Implant’ có đơn giá trên 15,000,000 VNĐ trong các phiếu đã thanh toán năm 2025.',
        starterSql: '',
        solutionSql: `SELECT bs.MaBS, bs.HoTenBS
FROM BACSI bs
WHERE EXISTS (
    SELECT 1
    FROM DICHVUNK dv0
    WHERE dv0.LoaiDV = N'Implant'
      AND dv0.DonGia > 15000000
)
  AND NOT EXISTS (
      SELECT 1
      FROM DICHVUNK dv
      WHERE dv.LoaiDV = N'Implant'
        AND dv.DonGia > 15000000
        AND NOT EXISTS (
            SELECT 1
            FROM PHIEUDIEUTRI pdt
            JOIN CHITIETDT ct ON pdt.MaPDT = ct.MaPDT
            WHERE pdt.MaBS = bs.MaBS
              AND ct.MaDV = dv.MaDV
              AND pdt.TinhTrangTT = N'Đã thanh toán'
              AND YEAR(pdt.NgayDieuTri) = 2025
        )
  );`,
        hint: "Dùng phép chia 2 lần NOT EXISTS: tập chia là DICHVUNK có LoaiDV = N'Implant' AND DonGia > 15000000; quan hệ nối lọc pdt.TinhTrangTT = N'Đã thanh toán' AND YEAR(pdt.NgayDieuTri) = 2025.",
        trapWarning:
          'Chú ý 3 cái bẫy: (1) "trên 15,000,000" là dấu > (bộ test ẩn có dịch vụ Implant đúng 15,000,000); (2) Phải lọc Đã thanh toán và năm 2025 bên trong nhánh nối; (3) Nếu dùng GROUP BY đếm thì phải dùng COUNT(DISTINCT ct.MaDV)!',
      },
      {
        id: 'HC09_34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY + Fan-Trap',
        ordered: false,
        title: 'Thống kê số bác sĩ và tổng doanh thu thực thu năm 2025 theo chuyên môn',
        prompt:
          'Với mỗi chuyên môn của bác sĩ, hãy cho biết số lượng bác sĩ và tổng doanh thu thực thu (TongTienTT) từ các phiếu đã thanh toán trong năm 2025 (tránh nhân bản dòng, hiển thị 0 nếu chưa có). Thông tin hiển thị: Chuyên môn, số bác sĩ, tổng doanh thu.',
        starterSql: '',
        solutionSql: `SELECT
    bs.ChuyenMon,
    COUNT(DISTINCT bs.MaBS) AS SoBacSi,
    ISNULL(SUM(pdt.TongTienTT), 0) AS TongDoanhThu
FROM BACSI bs
LEFT JOIN PHIEUDIEUTRI pdt
  ON bs.MaBS = pdt.MaBS
  AND pdt.TinhTrangTT = N'Đã thanh toán'
  AND YEAR(pdt.NgayDieuTri) = 2025
GROUP BY bs.ChuyenMon;`,
        hint: "LEFT JOIN BACSI với PHIEUDIEUTRI (đặt điều kiện TinhTrangTT = N'Đã thanh toán' và YEAR(NgayDieuTri) = 2025 trong ON), dùng COUNT(DISTINCT bs.MaBS) để tránh nhân bản số bác sĩ và ISNULL(SUM(pdt.TongTienTT), 0) để hiện 0.",
        trapWarning:
          'Dùng COUNT(bs.MaBS) không có DISTINCT sẽ đếm lặp bác sĩ theo số phiếu điều trị; còn đặt điều kiện PHIEUDIEUTRI ở WHERE sẽ làm biến mất chuyên môn chưa có doanh thu năm 2025!',
      },
      {
        id: 'HC09_35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Top-1 đồng hạng theo nhóm',
        title: 'Bệnh nhân có tổng số răng nhiều nhất năm 2025 theo từng loại dịch vụ',
        prompt:
          'Với mỗi loại dịch vụ (LoaiDV), tìm bệnh nhân (mã bệnh nhân, họ tên, tổng số răng) đã thực hiện tổng số răng (SUM(SoRang)) nhiều nhất trong các phiếu đã thanh toán năm 2025.',
        starterSql: '',
        solutionSql: `WITH ThongKe AS (
    SELECT
        dv.LoaiDV,
        bn.MaBN,
        bn.HoTenBN,
        SUM(ct.SoRang) AS TongSoRang,
        RANK() OVER (
            PARTITION BY dv.LoaiDV
            ORDER BY SUM(ct.SoRang) DESC
        ) AS rnk
    FROM DICHVUNK dv
    JOIN CHITIETDT ct ON dv.MaDV = ct.MaDV
    JOIN PHIEUDIEUTRI pdt ON ct.MaPDT = pdt.MaPDT
    JOIN BENHNHAN bn ON pdt.MaBN = bn.MaBN
    WHERE pdt.TinhTrangTT = N'Đã thanh toán'
      AND YEAR(pdt.NgayDieuTri) = 2025
    GROUP BY dv.LoaiDV, bn.MaBN, bn.HoTenBN
)
SELECT MaBN, HoTenBN, TongSoRang
FROM ThongKe
WHERE rnk = 1;`,
        hint: "Tính SUM(ct.SoRang) theo (dv.LoaiDV, bn.MaBN, bn.HoTenBN) trên các phiếu Đã thanh toán năm 2025, xếp hạng bằng RANK() OVER (PARTITION BY dv.LoaiDV ORDER BY SUM(ct.SoRang) DESC) rồi chọn rnk = 1. Xuất 3 cột: MaBN, HoTenBN, TongSoRang.",
        trapWarning:
          'Bộ test ẩn có bệnh nhân đồng hạng tổng số răng cao nhất trong cùng LoaiDV và có bệnh nhân cộng dồn số răng qua nhiều phiếu khác nhau: không dùng ROW_NUMBER() và không lấy MAX(ct.SoRang) trên từng dòng!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC10 — QLEL: QUẢN LÝ NỀN TẢNG HỌC TRỰC TUYẾN (E-LEARNING)
  // =========================================================================
  {
    id: 'HC10',
    code: 'ĐỀ HC10',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý nền tảng học trực tuyến (E-Learning)',
    dbName: 'QLEL',
    highlights: [
      'Self-FK phân cấp DANHMUC.MaDMCha -> DANHMUC(MaDM)',
      'CHECK 3 bảng đồng thời (GIANGVIEN, CT_DANGKY & chống tự trỏ trên DANHMUC)',
      'Trigger FOR INSERT chặn học viên mua trùng khóa học ở 2 đơn chưa Hoàn tiền',
      'Học viên CHỈ mua trình độ Nâng cao (EXCEPT) & Phép chia hoàn thành 100%',
      'Tránh Fan-trap đếm khóa học + lượt hoàn thành >= 80% & TOP 1 WITH TIES theo AVG',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC10_QLEL.pdf',
    schema: {
      id: 'QLEL',
      name: 'Quản lý nền tảng học trực tuyến (QLEL)',
      description:
        'Lưu trữ danh mục khóa học phân cấp, giảng viên, học viên, khóa học, đơn hàng và chi tiết đăng ký kèm tiến độ hoàn thành khóa học.',
      leafTables: ['CT_DANGKY', 'DONHANG'],
      derivedColumns: ['TongTienTT'],
      tables: [
        {
          name: 'DANHMUC',
          description: 'Lưu trữ thông tin Danh mục khóa học phân cấp',
          columns: [
            { name: 'MaDM', type: 'char(5)', pk: true, desc: 'Mã danh mục' },
            { name: 'TenDM', type: 'nvarchar(50)', desc: 'Tên danh mục (CNTT, Lập trình Web, AI,...)' },
            { name: 'MaDMCha', type: 'char(5)', fk: 'DANHMUC(MaDM)', desc: 'Mã danh mục cha (NULL nếu là danh mục gốc)' },
          ],
        },
        {
          name: 'GIANGVIEN',
          description: 'Lưu trữ thông tin Giảng viên trên nền tảng',
          columns: [
            { name: 'MaGV', type: 'char(5)', pk: true, desc: 'Mã giảng viên' },
            { name: 'HoTenGV', type: 'nvarchar(50)', desc: 'Họ tên giảng viên' },
            { name: 'HocVi', type: 'nvarchar(20)', desc: 'Học vị (Cử nhân, Thạc sĩ, Tiến sĩ)' },
            { name: 'DiemDanhGia', type: 'float', desc: 'Điểm đánh giá trung bình (1.0 đến 5.0)' },
            { name: 'NgayThamGia', type: 'smalldatetime', desc: 'Ngày tham gia nền tảng' },
          ],
        },
        {
          name: 'HOCVIEN',
          description: 'Lưu trữ thông tin Học viên',
          columns: [
            { name: 'MaHV', type: 'char(5)', pk: true, desc: 'Mã học viên' },
            { name: 'HoTenHV', type: 'nvarchar(50)', desc: 'Họ tên học viên' },
            { name: 'Email', type: 'varchar(50)', desc: 'Địa chỉ email' },
            { name: 'QuocGia', type: 'nvarchar(50)', desc: 'Quốc gia' },
            { name: 'LoaiTaiKhoan', type: 'nvarchar(20)', desc: 'Loại tài khoản (Miễn phí, Plus, Pro)' },
          ],
        },
        {
          name: 'KHOAHOC',
          description: 'Lưu trữ thông tin Khóa học trực tuyến',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khóa học' },
            { name: 'TenKH', type: 'nvarchar(100)', desc: 'Tên khóa học' },
            { name: 'MaDM', type: 'char(5)', fk: 'DANHMUC(MaDM)', desc: 'Mã danh mục khóa học' },
            { name: 'MaGV', type: 'char(5)', fk: 'GIANGVIEN(MaGV)', desc: 'Mã giảng viên biên soạn' },
            { name: 'TrinhDo', type: 'nvarchar(20)', desc: 'Trình độ (Cơ bản, Trung cấp, Nâng cao)' },
            { name: 'GiaBan', type: 'money', desc: 'Giá niêm yết khóa học (VNĐ)' },
            { name: 'SoGioVideo', type: 'float', desc: 'Tổng thời lượng video (giờ)' },
          ],
        },
        {
          name: 'DONHANG',
          description: 'Lưu trữ thông tin Đơn hàng mua khóa học',
          columns: [
            { name: 'MaDH', type: 'char(5)', pk: true, desc: 'Mã đơn hàng' },
            { name: 'MaHV', type: 'char(5)', fk: 'HOCVIEN(MaHV)', desc: 'Mã học viên mua' },
            { name: 'NgayMua', type: 'smalldatetime', desc: 'Ngày mua đơn hàng' },
            { name: 'TongTienTT', type: 'money', desc: 'Tổng tiền thanh toán (VNĐ)' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng (Chưa thanh toán, Đã thanh toán, Hoàn tiền)' },
          ],
        },
        {
          name: 'CT_DANGKY',
          description: 'Lưu trữ thông tin chi tiết khóa học và tiến độ học tập',
          columns: [
            { name: 'MaDH', type: 'char(5)', pk: true, fk: 'DONHANG(MaDH)', desc: 'Mã đơn hàng' },
            { name: 'MaKH', type: 'char(5)', pk: true, fk: 'KHOAHOC(MaKH)', desc: 'Mã khóa học được mua' },
            { name: 'GiaMua', type: 'money', desc: 'Giá mua thực tế (VNĐ)' },
            { name: 'PhanTramHT', type: 'float', desc: 'Tỷ lệ hoàn thành khóa học (0 đến 100)' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE DANHMUC (
    MaDM char(5) PRIMARY KEY,
    TenDM nvarchar(50),
    MaDMCha char(5),
    FOREIGN KEY (MaDMCha) REFERENCES DANHMUC(MaDM)
);

CREATE TABLE GIANGVIEN (
    MaGV char(5) PRIMARY KEY,
    HoTenGV nvarchar(50),
    HocVi nvarchar(20),
    DiemDanhGia float,
    NgayThamGia smalldatetime
);

CREATE TABLE HOCVIEN (
    MaHV char(5) PRIMARY KEY,
    HoTenHV nvarchar(50),
    Email varchar(50),
    QuocGia nvarchar(50),
    LoaiTaiKhoan nvarchar(20)
);

CREATE TABLE KHOAHOC (
    MaKH char(5) PRIMARY KEY,
    TenKH nvarchar(100),
    MaDM char(5),
    MaGV char(5),
    TrinhDo nvarchar(20),
    GiaBan money,
    SoGioVideo float,
    FOREIGN KEY (MaDM) REFERENCES DANHMUC(MaDM),
    FOREIGN KEY (MaGV) REFERENCES GIANGVIEN(MaGV)
);

CREATE TABLE DONHANG (
    MaDH char(5) PRIMARY KEY,
    MaHV char(5),
    NgayMua smalldatetime,
    TongTienTT money,
    TinhTrangTT nvarchar(20),
    FOREIGN KEY (MaHV) REFERENCES HOCVIEN(MaHV)
);

CREATE TABLE CT_DANGKY (
    MaDH char(5),
    MaKH char(5),
    GiaMua money,
    PhanTramHT float,
    PRIMARY KEY (MaDH, MaKH),
    FOREIGN KEY (MaDH) REFERENCES DONHANG(MaDH),
    FOREIGN KEY (MaKH) REFERENCES KHOAHOC(MaKH)
);`,
      sampleSeedSql: `INSERT INTO DANHMUC VALUES
  ('DM01', N'Công nghệ thông tin', NULL),
  ('DM02', N'Kinh doanh', NULL),
  ('DM03', N'Lập trình Web', 'DM01'),
  ('DM04', N'Trí tuệ nhân tạo', 'DM01'),
  ('DM05', N'Marketing số', 'DM02');

INSERT INTO GIANGVIEN VALUES
  ('GV01', N'Nguyễn Văn An', N'Tiến sĩ', 4.8, '2021-01-10'),
  ('GV02', N'Trần Thị Bình', N'Tiến sĩ', 4.6, '2022-03-15'),
  ('GV03', N'Lê Minh Cường', N'Thạc sĩ', 4.5, '2022-09-01'),
  ('GV04', N'Phạm Thu Dung', N'Cử nhân', 4.2, '2023-05-20'),
  ('GV05', N'Hoàng Gia Bảo', N'Thạc sĩ', 4.0, '2024-02-01');

INSERT INTO HOCVIEN VALUES
  ('HV01', N'Võ Minh Anh', 'anh@qlel.vn', N'Việt Nam', N'Pro'),
  ('HV02', N'Nguyễn Thị Bích', 'bich@qlel.vn', N'Việt Nam', N'Plus'),
  ('HV03', N'Trần Quốc Đạt', 'dat@qlel.vn', N'Việt Nam', N'Miễn phí'),
  ('HV04', N'Lê Thảo Nguyên', 'nguyen@qlel.vn', N'Singapore', N'Pro'),
  ('HV05', N'Phạm Đức Duy', 'duy@qlel.vn', N'Việt Nam', N'Plus');

INSERT INTO KHOAHOC VALUES
  ('KH01', N'SQL Server Cơ bản', 'DM03', 'GV01', N'Cơ bản', 400000, 12.0),
  ('KH02', N'HTML & CSS Cơ bản', 'DM03', 'GV01', N'Cơ bản', 450000, 10.5),
  ('KH03', N'Deep Learning Nâng cao', 'DM04', 'GV01', N'Nâng cao', 1200000, 35.0),
  ('KH04', N'Kiến trúc Microservices', 'DM03', 'GV02', N'Nâng cao', 950000, 28.0),
  ('KH05', N'React & TypeScript Trung cấp', 'DM03', 'GV02', N'Trung cấp', 650000, 20.0),
  ('KH06', N'SEO & Performance Marketing', 'DM05', 'GV03', N'Nâng cao', 800000, 18.0);

INSERT INTO DONHANG VALUES
  ('DH01', 'HV01', '2025-02-10', 1200000, N'Đã thanh toán'),
  ('DH02', 'HV01', '2025-04-15', 950000, N'Đã thanh toán'),
  ('DH03', 'HV02', '2025-03-01', 850000, N'Đã thanh toán'),
  ('DH04', 'HV02', '2025-05-10', 650000, N'Đã thanh toán'),
  ('DH05', 'HV03', '2025-06-05', 400000, N'Hoàn tiền'),
  ('DH06', 'HV03', '2025-07-01', 1200000, N'Chưa thanh toán'),
  ('DH07', 'HV04', '2025-08-10', 1600000, N'Đã thanh toán'),
  ('DH08', 'HV03', '2025-09-01', 650000, N'Đã thanh toán'),
  ('DH09', 'HV05', '2025-09-10', 800000, N'Đã thanh toán');

INSERT INTO CT_DANGKY VALUES
  ('DH01', 'KH03', 1200000, 90.0),
  ('DH02', 'KH04', 950000, 95.0),
  ('DH03', 'KH01', 400000, 100.0),
  ('DH03', 'KH02', 450000, 100.0),
  ('DH04', 'KH05', 650000, 80.0),
  ('DH05', 'KH01', 400000, 20.0),
  ('DH06', 'KH03', 1200000, 0.0),
  ('DH07', 'KH04', 950000, 85.0),
  ('DH07', 'KH05', 650000, 90.0),
  ('DH08', 'KH05', 650000, 100.0),
  ('DH09', 'KH06', 800000, 90.0);`,
      hiddenSeedSql: `INSERT INTO DANHMUC VALUES
  ('DM01', N'Công nghệ thông tin', NULL),
  ('DM02', N'Kinh doanh', NULL),
  ('DM03', N'Lập trình Web', 'DM01'),
  ('DM04', N'Trí tuệ nhân tạo', 'DM01'),
  ('DM05', N'An toàn thông tin', 'DM01'),
  ('DM06', N'Tài chính doanh nghiệp', 'DM02'),
  ('DM07', N'Thiết kế đồ họa', NULL);

INSERT INTO GIANGVIEN VALUES
  ('GV01', N'Nguyễn Văn An', N'Tiến sĩ', 4.9, '2020-05-01'),
  ('GV02', N'Trần Thị Bình', N'Tiến sĩ', 4.7, '2021-03-15'),
  ('GV03', N'Lê Minh Cường', N'Thạc sĩ', 4.8, '2021-09-01'),
  ('GV04', N'Phạm Thu Dung', N'Tiến sĩ', 4.5, '2022-04-20'),
  ('GV05', N'Hoàng Gia Bảo', N'Cử nhân', 4.1, '2023-07-01'),
  ('GV06', N'Đặng Thanh Tùng', N'Thạc sĩ', 4.3, '2024-01-15');

INSERT INTO HOCVIEN VALUES
  ('HV01', N'Võ Minh Anh', 'anh@qlel.vn', N'Việt Nam', N'Pro'),
  ('HV02', N'Nguyễn Thị Bích', 'bich@qlel.vn', N'Việt Nam', N'Plus'),
  ('HV03', N'Trần Quốc Đạt', 'dat@qlel.vn', N'Việt Nam', N'Pro'),
  ('HV04', N'Lê Thảo Nguyên', 'nguyen@qlel.vn', N'Singapore', N'Plus'),
  ('HV05', N'Phạm Đức Duy', 'duy@qlel.vn', N'Việt Nam', N'Miễn phí'),
  ('HV06', N'Bùi Khánh Linh', 'linh@qlel.vn', N'Việt Nam', N'Pro'),
  ('HV07', N'Đỗ Quang Minh', 'minh@qlel.vn', N'Nhật Bản', N'Plus'),
  ('HV08', N'Huỳnh Ngọc Ánh', 'ngocanh@qlel.vn', N'Việt Nam', N'Miễn phí');

INSERT INTO KHOAHOC VALUES
  ('KH01', N'SQL Server Cơ bản', 'DM03', 'GV01', N'Cơ bản', 450000, 12.0),
  ('KH02', N'Python Cơ bản cho AI', 'DM04', 'GV01', N'Cơ bản', 500000, 14.0),
  ('KH03', N'Deep Learning Nâng cao', 'DM04', 'GV01', N'Nâng cao', 1200000, 36.0),
  ('KH04', N'Kiến trúc Microservices', 'DM03', 'GV02', N'Nâng cao', 900000, 28.0),
  ('KH05', N'Pentest & Bảo mật Web', 'DM05', 'GV02', N'Trung cấp', 700000, 22.0),
  ('KH06', N'Kiến trúc Hệ thống Tổng quát', 'DM01', 'GV02', N'Nâng cao', 1500000, 40.0),
  ('KH07', N'Frontend Performance Nâng cao', 'DM03', 'GV03', N'Nâng cao', 1100000, 25.0),
  ('KH08', N'Định giá Doanh nghiệp Nâng cao', 'DM06', 'GV04', N'Nâng cao', 1000000, 20.0),
  ('KH09', N'Nhập môn Web hiện đại', 'DM03', 'GV04', N'Cơ bản', 550000, 15.0),
  ('KH10', N'Quản trị Dòng tiền', 'DM06', 'GV05', N'Trung cấp', 600000, 16.0);

INSERT INTO DONHANG VALUES
  ('DH01', 'HV01', '2025-01-12', 1200000, N'Đã thanh toán'),
  ('DH02', 'HV01', '2025-02-18', 900000, N'Đã thanh toán'),
  ('DH03', 'HV02', '2025-02-25', 1650000, N'Đã thanh toán'),
  ('DH04', 'HV02', '2025-03-10', 1250000, N'Đã thanh toán'),
  ('DH05', 'HV03', '2025-03-20', 950000, N'Đã thanh toán'),
  ('DH06', 'HV03', '2025-04-08', 1100000, N'Đã thanh toán'),
  ('DH07', 'HV04', '2025-04-15', 950000, N'Đã thanh toán'),
  ('DH08', 'HV04', '2025-05-05', 1100000, N'Đã thanh toán'),
  ('DH09', 'HV05', '2025-05-12', 450000, N'Đã thanh toán'),
  ('DH10', 'HV05', '2025-06-01', 500000, N'Hoàn tiền'),
  ('DH11', 'HV06', '2025-06-20', 1000000, N'Đã thanh toán'),
  ('DH12', 'HV06', '2025-07-05', 900000, N'Đã thanh toán'),
  ('DH13', 'HV07', '2024-11-10', 1200000, N'Đã thanh toán'),
  ('DH14', 'HV08', '2025-08-01', 900000, N'Chưa thanh toán'),
  ('DH15', 'HV05', '2025-09-10', 600000, N'Đã thanh toán');

INSERT INTO CT_DANGKY VALUES
  ('DH01', 'KH03', 1200000, 81.0),
  ('DH02', 'KH04', 900000, 100.0),
  ('DH03', 'KH01', 450000, 100.0),
  ('DH03', 'KH03', 1200000, 80.0),
  ('DH04', 'KH05', 700000, 85.0),
  ('DH04', 'KH09', 550000, 100.0),
  ('DH05', 'KH01', 450000, 100.0),
  ('DH05', 'KH02', 500000, 100.0),
  ('DH06', 'KH07', 1100000, 100.0),
  ('DH07', 'KH01', 450000, 100.0),
  ('DH07', 'KH02', 500000, 99.0),
  ('DH08', 'KH07', 1100000, 100.0),
  ('DH09', 'KH01', 450000, 100.0),
  ('DH10', 'KH02', 500000, 100.0),
  ('DH11', 'KH08', 1000000, 85.0),
  ('DH12', 'KH04', 900000, 100.0),
  ('DH13', 'KH03', 1200000, 100.0),
  ('DH14', 'KH04', 900000, 0.0),
  ('DH15', 'KH10', 600000, 79.5);`,
      zeroInjectSql: `INSERT INTO DANHMUC VALUES ('DM901', N'Danh mục mới trống', NULL);
INSERT INTO GIANGVIEN VALUES ('GV901', N'Trịnh Văn Mới', N'Thạc sĩ', 4.5, '2025-01-01');
INSERT INTO HOCVIEN VALUES ('HV901', N'Lý Thị Trống', NULL, N'Việt Nam', N'Miễn phí');`,
    },
    questions: [
      {
        id: 'HC10_1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL + Self-FK',
        title: 'Cài đặt lược đồ CSDL Quản lý nền tảng học trực tuyến (QLEL)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLEL gồm 6 quan hệ: DANHMUC, GIANGVIEN, HOCVIEN, KHOAHOC, DONHANG và CT_DANGKY theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa ngoại tự tham chiếu DANHMUC.MaDMCha -> DANHMUC(MaDM), khóa chính tổ hợp (MaDH, MaKH) trên CT_DANGKY và các khóa ngoại còn lại.',
        starterSql: '',
        solutionSql: `CREATE TABLE DANHMUC (
    MaDM char(5) PRIMARY KEY,
    TenDM nvarchar(50),
    MaDMCha char(5) FOREIGN KEY REFERENCES DANHMUC(MaDM)
);

CREATE TABLE GIANGVIEN (
    MaGV char(5) PRIMARY KEY,
    HoTenGV nvarchar(50),
    HocVi nvarchar(20),
    DiemDanhGia float,
    NgayThamGia smalldatetime
);

CREATE TABLE HOCVIEN (
    MaHV char(5) PRIMARY KEY,
    HoTenHV nvarchar(50),
    Email varchar(50),
    QuocGia nvarchar(50),
    LoaiTaiKhoan nvarchar(20)
);

CREATE TABLE KHOAHOC (
    MaKH char(5) PRIMARY KEY,
    TenKH nvarchar(100),
    MaDM char(5) FOREIGN KEY REFERENCES DANHMUC(MaDM),
    MaGV char(5) FOREIGN KEY REFERENCES GIANGVIEN(MaGV),
    TrinhDo nvarchar(20),
    GiaBan money,
    SoGioVideo float
);

CREATE TABLE DONHANG (
    MaDH char(5) PRIMARY KEY,
    MaHV char(5) FOREIGN KEY REFERENCES HOCVIEN(MaHV),
    NgayMua smalldatetime,
    TongTienTT money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CT_DANGKY (
    MaDH char(5) FOREIGN KEY REFERENCES DONHANG(MaDH),
    MaKH char(5) FOREIGN KEY REFERENCES KHOAHOC(MaKH),
    GiaMua money,
    PhanTramHT float,
    PRIMARY KEY (MaDH, MaKH)
);`,
        hint: 'Tạo DANHMUC (khóa ngoại tự tham chiếu MaDMCha -> DANHMUC(MaDM) cho phép NULL), GIANGVIEN, HOCVIEN trước; tiếp theo tạo KHOAHOC, DONHANG và cuối cùng là CT_DANGKY với PRIMARY KEY (MaDH, MaKH).',
        trapWarning:
          'Cột MaDMCha của danh mục gốc mang giá trị NULL nên không được đặt NOT NULL; bảng CT_DANGKY có khóa chính tổ hợp 2 cột (MaDH, MaKH).',
      },
      {
        id: 'HC10_21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK 3 bảng',
        targetTables: ['GIANGVIEN', 'CT_DANGKY', 'DANHMUC'],
        strictNull: false,
        title: 'Ràng buộc DiemDanhGia [1, 5], PhanTramHT [0, 100] & DANHMUC không tự trỏ',
        prompt:
          'Điểm đánh giá giảng viên (DiemDanhGia) từ 1.0 đến 5.0; đồng thời tỷ lệ hoàn thành (PhanTramHT) từ 0 đến 100 và danh mục không được tham chiếu chính nó làm danh mục cha.',
        starterSql: '',
        solutionSql: `ALTER TABLE GIANGVIEN
ADD CONSTRAINT CK_GIANGVIEN_DiemDanhGia CHECK (DiemDanhGia >= 1.0 AND DiemDanhGia <= 5.0);

ALTER TABLE CT_DANGKY
ADD CONSTRAINT CK_CT_DANGKY_PhanTramHT CHECK (PhanTramHT >= 0 AND PhanTramHT <= 100);

ALTER TABLE DANHMUC
ADD CONSTRAINT CK_DANHMUC_KhongTuTro CHECK (MaDMCha IS NULL OR MaDMCha <> MaDM);`,
        hint: 'Tạo 3 ràng buộc CHECK trên 3 bảng khác nhau: GIANGVIEN (1.0 <= DiemDanhGia <= 5.0), CT_DANGKY (0 <= PhanTramHT <= 100) và DANHMUC (MaDMCha IS NULL OR MaDMCha <> MaDM).',
        trapWarning:
          'Cần viết đủ cả 3 lệnh ALTER TABLE trên 3 bảng (GIANGVIEN, CT_DANGKY, DANHMUC); nếu quên nhánh MaDMCha IS NULL hoặc viết sai dấu so sánh biên sẽ mất điểm.',
        checkTests: [
          {
            name: 'Chấp nhận biên dưới DiemDanhGia = 1.0 trên GIANGVIEN',
            sql: "INSERT INTO GIANGVIEN VALUES ('GV901', N'GV Biên Dưới', N'Cử nhân', 1.0, '2025-01-01');",
          },
          {
            name: 'Chấp nhận biên trên DiemDanhGia = 5.0 trên GIANGVIEN',
            sql: "INSERT INTO GIANGVIEN VALUES ('GV902', N'GV Biên Trên', N'Tiến sĩ', 5.0, '2025-01-01');",
          },
          {
            name: 'Chặn DiemDanhGia = 0.9 (< 1.0) trên GIANGVIEN',
            sql: "INSERT INTO GIANGVIEN VALUES ('GV903', N'GV Thấp', N'Cử nhân', 0.9, '2025-01-01');",
          },
          {
            name: 'Chặn DiemDanhGia = 5.1 (> 5.0) trên GIANGVIEN',
            sql: "INSERT INTO GIANGVIEN VALUES ('GV904', N'GV Cao', N'Tiến sĩ', 5.1, '2025-01-01');",
          },
          {
            name: 'Chấp nhận biên PhanTramHT = 0 trên CT_DANGKY',
            sql: "INSERT INTO CT_DANGKY VALUES ('DH01', 'KH06', 800000, 0);",
          },
          {
            name: 'Chấp nhận biên PhanTramHT = 100 trên CT_DANGKY',
            sql: "INSERT INTO CT_DANGKY VALUES ('DH02', 'KH06', 800000, 100);",
          },
          {
            name: 'Chặn PhanTramHT = -0.1 (< 0) trên CT_DANGKY',
            sql: "INSERT INTO CT_DANGKY VALUES ('DH01', 'KH05', 650000, -0.1);",
          },
          {
            name: 'Chặn PhanTramHT = 100.1 (> 100) trên CT_DANGKY',
            sql: "INSERT INTO CT_DANGKY VALUES ('DH02', 'KH05', 650000, 100.1);",
          },
          {
            name: 'Chấp nhận DANHMUC gốc có MaDMCha = NULL',
            sql: "INSERT INTO DANHMUC VALUES ('DM901', N'Ngoại ngữ', NULL);",
          },
          {
            name: 'Chấp nhận DANHMUC con trỏ danh mục cha khác chính nó',
            sql: "INSERT INTO DANHMUC VALUES ('DM902', N'Cloud Computing', 'DM01');",
          },
          {
            name: 'Chặn INSERT DANHMUC tự trỏ chính nó (MaDMCha = MaDM)',
            sql: "INSERT INTO DANHMUC VALUES ('DM903', N'Tự tham chiếu', 'DM903');",
          },
          {
            name: 'Chặn UPDATE DANHMUC DM01 tự trỏ chính nó (MaDMCha = DM01)',
            sql: "UPDATE DANHMUC SET MaDMCha = 'DM01' WHERE MaDM = 'DM01';",
          },
        ],
      },
      {
        id: 'HC10_22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK miền giá trị',
        targetTables: ['HOCVIEN'],
        strictNull: false,
        title: "Ràng buộc loại tài khoản học viên ('Miễn phí', 'Plus', 'Pro')",
        prompt:
          'Loại tài khoản học viên (LoaiTaiKhoan) chỉ nhận một trong các giá trị ‘Miễn phí’, ‘Plus’ hoặc ‘Pro’.',
        starterSql: '',
        solutionSql: `ALTER TABLE HOCVIEN
ADD CONSTRAINT CK_HOCVIEN_LoaiTK CHECK (LoaiTaiKhoan IN (N'Miễn phí', N'Plus', N'Pro'));`,
        hint: "Dùng CHECK (LoaiTaiKhoan IN (N'Miễn phí', N'Plus', N'Pro')) trên bảng HOCVIEN.",
        trapWarning:
          "Chú ý đúng chính tả có dấu N'Miễn phí' và chữ hoa/thường N'Plus', N'Pro'.",
        checkTests: [
          { name: "Chấp nhận LoaiTaiKhoan = 'Miễn phí'", sql: "INSERT INTO HOCVIEN VALUES ('HV911', N'Test Free', 'a@t.vn', N'Việt Nam', N'Miễn phí');" },
          { name: "Chấp nhận LoaiTaiKhoan = 'Plus'", sql: "INSERT INTO HOCVIEN VALUES ('HV912', N'Test Plus', 'b@t.vn', N'Việt Nam', N'Plus');" },
          { name: "Chấp nhận LoaiTaiKhoan = 'Pro'", sql: "INSERT INTO HOCVIEN VALUES ('HV913', N'Test Pro', 'c@t.vn', N'Việt Nam', N'Pro');" },
          { name: "Chặn LoaiTaiKhoan = 'VIP' (ngoài danh mục)", sql: "INSERT INTO HOCVIEN VALUES ('HV914', N'Test VIP', 'd@t.vn', N'Việt Nam', N'VIP');" },
          { name: "Chặn LoaiTaiKhoan không dấu 'Mien phi'", sql: "INSERT INTO HOCVIEN VALUES ('HV915', N'Test Sai', 'e@t.vn', N'Việt Nam', N'Mien phi');" },
          { name: "Chặn UPDATE LoaiTaiKhoan = 'Enterprise' trên HV01", sql: "UPDATE HOCVIEN SET LoaiTaiKhoan = N'Enterprise' WHERE MaHV = 'HV01';" },
        ],
      },
      {
        id: 'HC10_23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER INSERT',
        title: 'Trigger FOR INSERT: Chặn học viên mua trùng khóa học ở 2 đơn chưa Hoàn tiền',
        prompt:
          'Một học viên không được mua trùng cùng một khóa học trong hai đơn hàng khác nhau chưa bị ‘Hoàn tiền’. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới một chi tiết đăng ký.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CT_DANGKY_Insert
ON CT_DANGKY
FOR INSERT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN DONHANG dh1 ON i.MaDH = dh1.MaDH
        JOIN CT_DANGKY ct ON ct.MaKH = i.MaKH
        JOIN DONHANG dh2 ON ct.MaDH = dh2.MaDH
        WHERE dh1.MaHV = dh2.MaHV
          AND dh1.MaDH <> dh2.MaDH
          AND dh1.TinhTrangTT <> N'Hoàn tiền'
          AND dh2.TinhTrangTT <> N'Hoàn tiền'
    )
    BEGIN
        RAISERROR(N'Học viên không được mua trùng cùng một khóa học trong hai đơn hàng chưa hoàn tiền!', 16, 1);
        ROLLBACK TRAN;
    END;
END;`,
        hint: "Trên CT_DANGKY FOR INSERT, kết nối INSERTED -> DONHANG (dh1) với CT_DANGKY -> DONHANG (dh2) cùng MaHV, cùng MaKH, khác MaDH (dh1.MaDH <> dh2.MaDH) và cả hai đơn đều có TinhTrangTT <> N'Hoàn tiền'; nếu EXISTS thì ROLLBACK TRAN.",
        trapWarning:
          "3 bẫy quan trọng: (1) Nếu chỉ lọc TinhTrangTT = N'Đã thanh toán' sẽ bỏ lọt trường hợp đơn kia đang 'Chưa thanh toán' (vẫn chưa bị Hoàn tiền!); (2) Phải cho phép mua lại nếu đơn cũ đã bị 'Hoàn tiền'; (3) Phải dùng dh1.MaDH <> dh2.MaDH để không tự đụng chính bản ghi vừa chèn và vẫn bắt được batch INSERT 2 đơn trùng cùng lúc!",
        triggerTests: [
          {
            name: 'Hợp lệ: HV01 mua khóa mới KH06 trong đơn DH02 (chưa từng mua KH06)',
            category: 'Đơn dòng hợp lệ',
            actions: ["INSERT INTO CT_DANGKY VALUES ('DH02', 'KH06', 800000, 0);"],
          },
          {
            name: "Biên hợp lệ: HV03 mua lại KH01 trong đơn DH08 vì đơn cũ DH05 đã bị 'Hoàn tiền'",
            category: 'Biên đơn cũ đã hoàn tiền',
            actions: ["INSERT INTO CT_DANGKY VALUES ('DH08', 'KH01', 400000, 0);"],
          },
          {
            name: 'Hợp lệ: Học viên khác (HV05) mua cùng khóa KH03 trong đơn DH09',
            category: 'Khác học viên',
            actions: ["INSERT INTO CT_DANGKY VALUES ('DH09', 'KH03', 1200000, 0);"],
          },
          {
            name: "Chặn: HV01 mua trùng KH03 trong đơn DH02 khi đã mua KH03 ở đơn Đã thanh toán DH01",
            category: 'Vi phạm đơn đã thanh toán',
            actions: ["INSERT INTO CT_DANGKY VALUES ('DH02', 'KH03', 1200000, 0);"],
          },
          {
            name: "Chặn: HV03 mua trùng KH03 trong đơn DH08 khi đã có KH03 ở đơn Chưa thanh toán DH06 (không phải Hoàn tiền!)",
            category: 'Vi phạm đơn chưa thanh toán',
            actions: ["INSERT INTO CT_DANGKY VALUES ('DH08', 'KH03', 1200000, 0);"],
          },
          {
            name: 'Batch đa dòng hợp lệ: HV01 mua KH06 ở DH01 và HV05 mua KH04 ở DH09',
            category: 'Đa dòng hợp lệ',
            actions: [
              "INSERT INTO CT_DANGKY VALUES ('DH01', 'KH06', 800000, 10), ('DH09', 'KH04', 950000, 20);",
            ],
          },
          {
            name: 'Batch đa dòng tự xung đột: Cùng HV03 chèn đồng thời KH02 vào 2 đơn chưa hoàn tiền DH06 và DH08 -> ROLLBACK',
            category: 'Đa dòng tự xung đột',
            actions: [
              "INSERT INTO CT_DANGKY VALUES ('DH06', 'KH02', 450000, 0), ('DH08', 'KH02', 450000, 0);",
            ],
          },
          {
            name: 'Batch đa dòng hỗn hợp: 1 dòng hợp lệ (DH09-KH04) + 1 dòng trùng (DH02-KH03) -> ROLLBACK toàn bộ',
            category: 'Đa dòng hỗn hợp',
            actions: [
              "INSERT INTO CT_DANGKY VALUES ('DH09', 'KH04', 950000, 15), ('DH02', 'KH03', 1200000, 0);",
            ],
          },
        ],
      },
      {
        id: 'HC10_31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SELF-JOIN phân cấp',
        ordered: false,
        title: "Khóa học > 500,000 VNĐ thuộc danh mục con của 'Công nghệ thông tin' do 'Tiến sĩ' dạy",
        prompt:
          'Liệt kê các khóa học (mã khóa học, tên khóa học, tên danh mục, tên danh mục cha) có giá bán trên 500,000 VNĐ thuộc các danh mục con (có MaDMCha khác NULL) của danh mục gốc tên ‘Công nghệ thông tin’, do giảng viên học vị ‘Tiến sĩ’ biên soạn.',
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.TenKH, dm.TenDM, dmcha.TenDM AS TenDMCha
FROM KHOAHOC kh
JOIN DANHMUC dm ON kh.MaDM = dm.MaDM
JOIN DANHMUC dmcha ON dm.MaDMCha = dmcha.MaDM
JOIN GIANGVIEN gv ON kh.MaGV = gv.MaGV
WHERE kh.GiaBan > 500000
  AND dm.MaDMCha IS NOT NULL
  AND dmcha.TenDM = N'Công nghệ thông tin'
  AND gv.HocVi = N'Tiến sĩ';`,
        hint: "Tự kết DANHMUC dm JOIN DANHMUC dmcha ON dm.MaDMCha = dmcha.MaDM để lấy tên danh mục cha, kết thêm KHOAHOC và GIANGVIEN rồi lọc GiaBan > 500000, dmcha.TenDM = N'Công nghệ thông tin', gv.HocVi = N'Tiến sĩ'.",
        trapWarning:
          'Lưu ý "trên 500,000 VNĐ" là GiaBan > 500000 (không lấy khóa đúng 500,000 VNĐ) và khóa học gắn trực tiếp vào danh mục gốc Công nghệ thông tin (MaDMCha IS NULL) phải bị loại!',
      },
      {
        id: 'HC10_32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP (EXCEPT)',
        ordered: false,
        title: "Học viên năm 2025 CHỈ mua khóa học trình độ 'Nâng cao'",
        prompt:
          'Tìm các học viên (mã, họ tên) đã mua khóa học trong năm 2025 chỉ ở trình độ ‘Nâng cao’ (tức có mua ít nhất 1 khóa đã thanh toán trong năm 2025 và tất cả các khóa đã mua đều có trình độ ‘Nâng cao’).',
        starterSql: '',
        solutionSql: `SELECT hv.MaHV, hv.HoTenHV
FROM HOCVIEN hv
JOIN DONHANG dh ON hv.MaHV = dh.MaHV
JOIN CT_DANGKY ct ON dh.MaDH = ct.MaDH
JOIN KHOAHOC kh ON ct.MaKH = kh.MaKH
WHERE YEAR(dh.NgayMua) = 2025
  AND dh.TinhTrangTT = N'Đã thanh toán'
  AND kh.TrinhDo = N'Nâng cao'
EXCEPT
SELECT hv.MaHV, hv.HoTenHV
FROM HOCVIEN hv
JOIN DONHANG dh ON hv.MaHV = dh.MaHV
JOIN CT_DANGKY ct ON dh.MaDH = ct.MaDH
JOIN KHOAHOC kh ON ct.MaKH = kh.MaKH
WHERE YEAR(dh.NgayMua) = 2025
  AND dh.TinhTrangTT = N'Đã thanh toán'
  AND kh.TrinhDo <> N'Nâng cao';`,
        hint: "Lấy tập học viên có mua khóa 'Nâng cao' trong các đơn Đã thanh toán năm 2025, rồi EXCEPT tập học viên có mua khóa trình độ khác 'Nâng cao' trong các đơn Đã thanh toán năm 2025.",
        trapWarning:
          "Nếu chỉ lọc WHERE kh.TrinhDo = N'Nâng cao' mà không trừ đi (EXCEPT / NOT EXISTS) những học viên mua thêm khóa Cơ bản hoặc Trung cấp ở đơn khác thì sẽ bị lọt sai ngay!",
      },
      {
        id: 'HC10_33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Học viên hoàn thành 100% TẤT CẢ khóa 'Cơ bản' của GV 'Nguyễn Văn An'",
        prompt:
          'Tìm các học viên (mã, họ tên) đã hoàn thành 100% (PhanTramHT = 100) tất cả các khóa học thuộc trình độ ‘Cơ bản’ của giảng viên tên ‘Nguyễn Văn An’ (chỉ tính các đơn hàng đã thanh toán).',
        starterSql: '',
        solutionSql: `SELECT hv.MaHV, hv.HoTenHV
FROM HOCVIEN hv
WHERE EXISTS (
    SELECT 1
    FROM KHOAHOC kh0
    JOIN GIANGVIEN gv0 ON kh0.MaGV = gv0.MaGV
    WHERE kh0.TrinhDo = N'Cơ bản'
      AND gv0.HoTenGV = N'Nguyễn Văn An'
)
  AND NOT EXISTS (
      SELECT 1
      FROM KHOAHOC kh
      JOIN GIANGVIEN gv ON kh.MaGV = gv.MaGV
      WHERE kh.TrinhDo = N'Cơ bản'
        AND gv.HoTenGV = N'Nguyễn Văn An'
        AND NOT EXISTS (
            SELECT 1
            FROM DONHANG dh
            JOIN CT_DANGKY ct ON dh.MaDH = ct.MaDH
            WHERE dh.MaHV = hv.MaHV
              AND ct.MaKH = kh.MaKH
              AND dh.TinhTrangTT = N'Đã thanh toán'
              AND ct.PhanTramHT = 100
        )
  );`,
        hint: "Tập chia là các KHOAHOC có TrinhDo = N'Cơ bản' của giảng viên HoTenGV = N'Nguyễn Văn An'; quan hệ nối DONHANG - CT_DANGKY lọc dh.TinhTrangTT = N'Đã thanh toán' AND ct.PhanTramHT = 100.",
        trapWarning:
          "Bộ test ẩn có học viên hoàn thành 99% một khóa, có học viên đạt 100% nhưng đơn bị 'Hoàn tiền', và có học viên học 1 khóa của Nguyễn Văn An + 1 khóa Cơ bản của giảng viên khác — thiếu bất kỳ điều kiện nào cũng sai!",
      },
      {
        id: 'HC10_34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY + Fan-Trap',
        ordered: false,
        title: 'Thống kê số khóa học và số lượt hoàn thành >= 80% năm 2025 của mỗi giảng viên',
        prompt:
          'Với mỗi giảng viên, hãy cho biết số lượng khóa học đã xuất bản và số lượt học viên đã hoàn thành từ 80% trở lên trong các đơn hàng đã thanh toán năm 2025 (tránh nhân bản dòng). Thông tin hiển thị: Mã giảng viên, họ tên, số khóa học, số lượt hoàn thành.',
        starterSql: '',
        solutionSql: `SELECT
    gv.MaGV,
    gv.HoTenGV,
    COUNT(DISTINCT kh.MaKH) AS SoKhoaHoc,
    COUNT(ht.MaDH) AS SoLuotHoanThanh
FROM GIANGVIEN gv
LEFT JOIN KHOAHOC kh ON gv.MaGV = kh.MaGV
LEFT JOIN (
    SELECT ct.MaDH, ct.MaKH
    FROM CT_DANGKY ct
    JOIN DONHANG dh ON ct.MaDH = dh.MaDH
    WHERE ct.PhanTramHT >= 80
      AND dh.TinhTrangTT = N'Đã thanh toán'
      AND YEAR(dh.NgayMua) = 2025
) ht ON kh.MaKH = ht.MaKH
GROUP BY gv.MaGV, gv.HoTenGV;`,
        hint: "Dùng LEFT JOIN từ GIANGVIEN -> KHOAHOC -> bảng dẫn xuất lọc sẵn CT_DANGKY JOIN DONHANG (PhanTramHT >= 80, Đã thanh toán, năm 2025), rồi đếm COUNT(DISTINCT kh.MaKH) và COUNT(ht.MaDH).",
        trapWarning:
          'Cẩn thận 2 lỗi Fan-trap: (1) COUNT(kh.MaKH) không có DISTINCT sẽ bị nhân bản theo số học viên đăng ký; (2) COUNT(DISTINCT dh.MaDH) sẽ đếm thiếu nếu 1 đơn hàng mua 2 khóa khác nhau của cùng 1 giảng viên và đều đạt >= 80%!',
      },
      {
        id: 'HC10_35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'TOP WITH TIES + AVG',
        ordered: false,
        title: 'Giảng viên có >= 2 khóa bán ra năm 2025 đạt AVG(PhanTramHT) cao nhất',
        prompt:
          'Trong các giảng viên có ít nhất 2 khóa học được bán ra trong năm 2025, tìm giảng viên (mã, họ tên) có tỷ lệ hoàn thành trung bình (AVG(PhanTramHT)) của học viên trên các đơn đã thanh toán năm 2025 cao nhất.',
        starterSql: '',
        solutionSql: `SELECT TOP 1 WITH TIES gv.MaGV, gv.HoTenGV
FROM GIANGVIEN gv
JOIN KHOAHOC kh ON gv.MaGV = kh.MaGV
JOIN CT_DANGKY ct ON kh.MaKH = ct.MaKH
JOIN DONHANG dh ON ct.MaDH = dh.MaDH
WHERE YEAR(dh.NgayMua) = 2025
  AND dh.TinhTrangTT = N'Đã thanh toán'
GROUP BY gv.MaGV, gv.HoTenGV
HAVING COUNT(DISTINCT kh.MaKH) >= 2
ORDER BY AVG(ct.PhanTramHT) DESC;`,
        hint: "Lọc các đơn Đã thanh toán năm 2025, GROUP BY gv.MaGV, gv.HoTenGV, ràng buộc nhóm HAVING COUNT(DISTINCT kh.MaKH) >= 2 và dùng SELECT TOP 1 WITH TIES ... ORDER BY AVG(ct.PhanTramHT) DESC.",
        trapWarning:
          'Bộ test ẩn có 1 giảng viên chỉ bán 1 khóa duy nhất (nhưng bán 2 lượt đều 100%) — nếu dùng HAVING COUNT(kh.MaKH) >= 2 thiếu DISTINCT sẽ chọn nhầm! Ngoài ra có 2 giảng viên đồng hạng AVG cao nhất nên bắt buộc dùng WITH TIES.',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC11 — QLCC: QUẢN LÝ CHUNG CƯ CAO CẤP
  // =========================================================================
  {
    id: 'HC11',
    code: 'ĐỀ HC11',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý chung cư cao cấp',
    dbName: 'QLCC',
    highlights: [
      'CHECK 2 chiều với NULL: Chưa TT <-> NgayThanhToan IS NULL, Đã TT <-> IS NOT NULL',
      'Trigger FOR INSERT, UPDATE giới hạn tối đa 1 Chủ hộ mỗi căn hộ (kể cả batch)',
      'Tổ hợp INTERSECT (T11 & T12) + EXCEPT (không dùng Bãi xe) năm 2025',
      'Tránh Fan-trap 3 nhánh song song (CANHO 3PN, CUDAN, HOADONTHANG) theo tòa nhà',
      'Top-1 đồng hạng căn hộ đóng phí nhiều nhất năm 2025 theo từng tòa nhà',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC11_QLCC.pdf',
    schema: {
      id: 'QLCC',
      name: 'Quản lý chung cư cao cấp (QLCC)',
      description:
        'Lưu trữ thông tin tòa nhà, căn hộ, cư dân sinh sống, danh mục loại phí, hóa đơn thu phí hằng tháng và chi tiết từng khoản phí.',
      leafTables: ['CHITIETPHI', 'HOADONTHANG'],
      derivedColumns: ['TongTien', 'ThanhTien'],
      tables: [
        {
          name: 'TOANHA',
          description: 'Lưu trữ thông tin Tòa nhà trong khu chung cư',
          columns: [
            { name: 'MaToa', type: 'char(5)', pk: true, desc: 'Mã tòa nhà' },
            { name: 'TenToa', type: 'nvarchar(50)', desc: 'Tên tòa nhà (Block A, Block B, Landmark,...)' },
            { name: 'SoTang', type: 'int', desc: 'Tổng số tầng của tòa nhà' },
            { name: 'NamBanGiao', type: 'int', desc: 'Năm bàn giao đưa vào sử dụng' },
          ],
        },
        {
          name: 'CANHO',
          description: 'Lưu trữ thông tin Căn hộ chung cư',
          columns: [
            { name: 'MaCH', type: 'char(5)', pk: true, desc: 'Mã căn hộ' },
            { name: 'MaToa', type: 'char(5)', fk: 'TOANHA(MaToa)', desc: 'Mã tòa nhà chứa căn hộ' },
            { name: 'Tang', type: 'int', desc: 'Vị trí tầng của căn hộ' },
            { name: 'LoaiCH', type: 'nvarchar(20)', desc: 'Loại căn hộ (Studio, 1PN, 2PN, 3PN, Penthouse)' },
            { name: 'DienTich', type: 'float', desc: 'Diện tích thông thủy (m²)' },
            { name: 'TrangThaiCH', type: 'nvarchar(20)', desc: 'Trạng thái (Đang ở, Trống, Cho thuê)' },
          ],
        },
        {
          name: 'CUDAN',
          description: 'Lưu trữ thông tin Cư dân sinh sống tại căn hộ',
          columns: [
            { name: 'MaCD', type: 'char(5)', pk: true, desc: 'Mã cư dân' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên cư dân' },
            { name: 'CCCD', type: 'nvarchar(12)', desc: 'Số căn cước công dân' },
            { name: 'MaCH', type: 'char(5)', fk: 'CANHO(MaCH)', desc: 'Mã căn hộ đang cư trú' },
            { name: 'VaiTro', type: 'nvarchar(20)', desc: 'Vai trò trong hộ (Chủ hộ, Thành viên, Khách thuê)' },
            { name: 'NgayChuyenDen', type: 'smalldatetime', desc: 'Ngày chuyển đến' },
          ],
        },
        {
          name: 'LOAIPHI',
          description: 'Lưu trữ thông tin Các loại phí quản lý và tiện ích',
          columns: [
            { name: 'MaPhi', type: 'char(5)', pk: true, desc: 'Mã loại phí' },
            { name: 'TenPhi', type: 'nvarchar(50)', desc: 'Tên phí (Phí quản lý, Gửi ô tô, Điện, Nước,...)' },
            { name: 'NhomPhi', type: 'nvarchar(20)', desc: 'Nhóm phí (Bắt buộc, Tiện ích, Bãi xe)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá hiện hành (VNĐ)' },
          ],
        },
        {
          name: 'HOADONTHANG',
          description: 'Lưu trữ thông tin Hóa đơn thu phí hằng tháng của căn hộ',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, desc: 'Mã hóa đơn tháng' },
            { name: 'MaCH', type: 'char(5)', fk: 'CANHO(MaCH)', desc: 'Mã căn hộ' },
            { name: 'Thang', type: 'int', desc: 'Tháng tính phí (1 đến 12)' },
            { name: 'Nam', type: 'int', desc: 'Năm tính phí' },
            { name: 'TongTien', type: 'money', desc: 'Tổng tiền phải đóng (VNĐ)' },
            { name: 'NgayThanhToan', type: 'smalldatetime', desc: 'Ngày đóng tiền (NULL nếu chưa đóng)' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng (Chưa thanh toán, Đã thanh toán)' },
          ],
        },
        {
          name: 'CHITIETPHI',
          description: 'Lưu trữ thông tin chi tiết các khoản phí trong hóa đơn tháng',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, fk: 'HOADONTHANG(MaHD)', desc: 'Mã hóa đơn tháng' },
            { name: 'MaPhi', type: 'char(5)', pk: true, fk: 'LOAIPHI(MaPhi)', desc: 'Mã loại phí' },
            { name: 'ChiSo', type: 'float', desc: 'Chỉ số / Số lượng sử dụng' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền khoản phí' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE TOANHA (
    MaToa char(5) PRIMARY KEY,
    TenToa nvarchar(50),
    SoTang int,
    NamBanGiao int
);

CREATE TABLE CANHO (
    MaCH char(5) PRIMARY KEY,
    MaToa char(5),
    Tang int,
    LoaiCH nvarchar(20),
    DienTich float,
    TrangThaiCH nvarchar(20),
    FOREIGN KEY (MaToa) REFERENCES TOANHA(MaToa)
);

CREATE TABLE CUDAN (
    MaCD char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(12),
    MaCH char(5),
    VaiTro nvarchar(20),
    NgayChuyenDen smalldatetime,
    FOREIGN KEY (MaCH) REFERENCES CANHO(MaCH)
);

CREATE TABLE LOAIPHI (
    MaPhi char(5) PRIMARY KEY,
    TenPhi nvarchar(50),
    NhomPhi nvarchar(20),
    DonGia money
);

CREATE TABLE HOADONTHANG (
    MaHD char(5) PRIMARY KEY,
    MaCH char(5),
    Thang int,
    Nam int,
    TongTien money,
    NgayThanhToan smalldatetime,
    TinhTrangTT nvarchar(20),
    FOREIGN KEY (MaCH) REFERENCES CANHO(MaCH)
);

CREATE TABLE CHITIETPHI (
    MaHD char(5),
    MaPhi char(5),
    ChiSo float,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaPhi),
    FOREIGN KEY (MaHD) REFERENCES HOADONTHANG(MaHD),
    FOREIGN KEY (MaPhi) REFERENCES LOAIPHI(MaPhi)
);`,
      sampleSeedSql: `INSERT INTO TOANHA VALUES
  ('TN01', N'Block A', 25, 2020),
  ('TN02', N'Block B', 30, 2022),
  ('TN03', N'Landmark C', 20, 2024);

INSERT INTO CANHO VALUES
  ('CH01', 'TN01', 10, N'3PN', 95.5, N'Đang ở'),
  ('CH02', 'TN01', 12, N'2PN', 75.0, N'Đang ở'),
  ('CH03', 'TN02', 18, N'Penthouse', 140.0, N'Đang ở'),
  ('CH04', 'TN02', 5, N'3PN', 88.0, N'Cho thuê'),
  ('CH05', 'TN01', 3, N'Studio', 38.0, N'Trống'),
  ('CH06', 'TN02', 8, N'1PN', 52.0, N'Đang ở'),
  ('CH07', 'TN03', 15, N'3PN', 92.0, N'Trống');

INSERT INTO CUDAN VALUES
  ('CD01', N'Nguyễn Văn Hải', '079088001001', 'CH01', N'Chủ hộ', '2021-01-10'),
  ('CD02', N'Trần Thị Thu', '079090001002', 'CH01', N'Thành viên', '2021-01-10'),
  ('CD03', N'Lê Minh Quân', '079087001003', 'CH02', N'Chủ hộ', '2021-06-01'),
  ('CD04', N'Phạm Ngọc Linh', '079091001004', 'CH03', N'Chủ hộ', '2022-08-15'),
  ('CD05', N'Võ Tuấn Kiệt', '079095001005', 'CH03', N'Thành viên', '2022-08-15'),
  ('CD06', N'Đặng Hoàng Long', '079093001006', 'CH04', N'Khách thuê', '2024-03-01'),
  ('CD07', N'Bùi Mỹ Duyên', '079094001007', 'CH06', N'Chủ hộ', '2023-05-10');

INSERT INTO LOAIPHI VALUES
  ('LP01', N'Phí quản lý', N'Bắt buộc', 1500000),
  ('LP02', N'Phí bảo trì', N'Bắt buộc', 1000000),
  ('LP03', N'Tiền điện', N'Tiện ích', 3500),
  ('LP04', N'Tiền nước', N'Tiện ích', 15000),
  ('LP05', N'Gửi ô tô', N'Bãi xe', 1200000);

INSERT INTO HOADONTHANG VALUES
  ('HD01', 'CH01', 11, 2025, 3200000, '2025-11-15', N'Đã thanh toán'),
  ('HD02', 'CH01', 12, 2025, 2500000, NULL, N'Chưa thanh toán'),
  ('HD03', 'CH02', 11, 2025, 3200000, '2025-11-18', N'Đã thanh toán'),
  ('HD04', 'CH02', 12, 2025, 2800000, '2025-12-12', N'Đã thanh toán'),
  ('HD05', 'CH03', 11, 2025, 3700000, '2025-11-10', N'Đã thanh toán'),
  ('HD06', 'CH03', 12, 2025, 3700000, '2025-12-10', N'Đã thanh toán'),
  ('HD07', 'CH03', 10, 2025, 2500000, NULL, N'Chưa thanh toán'),
  ('HD08', 'CH06', 11, 2025, 2650000, '2025-11-20', N'Đã thanh toán'),
  ('HD09', 'CH06', 12, 2025, 2650000, '2025-12-20', N'Đã thanh toán');

INSERT INTO CHITIETPHI VALUES
  ('HD01', 'LP01', 1, 1500000),
  ('HD01', 'LP02', 1, 1000000),
  ('HD01', 'LP03', 200, 700000),
  ('HD02', 'LP01', 1, 1500000),
  ('HD02', 'LP02', 1, 1000000),
  ('HD03', 'LP01', 1, 1500000),
  ('HD03', 'LP02', 1, 1000000),
  ('HD03', 'LP03', 200, 700000),
  ('HD04', 'LP01', 1, 1500000),
  ('HD04', 'LP02', 1, 1000000),
  ('HD04', 'LP04', 20, 300000),
  ('HD05', 'LP01', 1, 1500000),
  ('HD05', 'LP02', 1, 1000000),
  ('HD05', 'LP05', 1, 1200000),
  ('HD06', 'LP01', 1, 1500000),
  ('HD06', 'LP02', 1, 1000000),
  ('HD06', 'LP05', 1, 1200000),
  ('HD07', 'LP01', 1, 1500000),
  ('HD07', 'LP02', 1, 1000000),
  ('HD08', 'LP01', 1, 1500000),
  ('HD08', 'LP02', 1, 1000000),
  ('HD08', 'LP04', 10, 150000),
  ('HD09', 'LP01', 1, 1500000),
  ('HD09', 'LP02', 1, 1000000),
  ('HD09', 'LP04', 10, 150000);`,
      hiddenSeedSql: `INSERT INTO TOANHA VALUES
  ('TN01', N'Block A', 25, 2020),
  ('TN02', N'Block B', 30, 2022),
  ('TN03', N'Landmark C', 20, 2023),
  ('TN04', N'Sky Tower D', 35, 2025);

INSERT INTO CANHO VALUES
  ('CH01', 'TN01', 10, N'3PN', 95.0, N'Đang ở'),
  ('CH02', 'TN01', 12, N'2PN', 80.0, N'Đang ở'),
  ('CH03', 'TN01', 15, N'3PN', 90.0, N'Đang ở'),
  ('CH04', 'TN02', 20, N'Penthouse', 130.0, N'Đang ở'),
  ('CH05', 'TN02', 14, N'3PN', 100.0, N'Đang ở'),
  ('CH06', 'TN02', 6, N'1PN', 55.0, N'Cho thuê'),
  ('CH07', 'TN03', 8, N'3PN', 85.0, N'Đang ở'),
  ('CH08', 'TN01', 4, N'Studio', 40.0, N'Đang ở');

INSERT INTO CUDAN VALUES
  ('CD01', N'Nguyễn Văn Hải', '079088001001', 'CH01', N'Chủ hộ', '2021-01-10'),
  ('CD02', N'Trần Thị Thu', '079090001002', 'CH01', N'Thành viên', '2021-01-10'),
  ('CD03', N'Nguyễn Gia Huy', '079012001003', 'CH01', N'Thành viên', '2021-01-10'),
  ('CD04', N'Lê Minh Quân', '079087001004', 'CH02', N'Chủ hộ', '2021-06-01'),
  ('CD05', N'Phạm Ngọc Linh', '079091001005', 'CH03', N'Chủ hộ', '2022-03-15'),
  ('CD06', N'Võ Tuấn Kiệt', '079089001006', 'CH04', N'Chủ hộ', '2022-08-15'),
  ('CD07', N'Đặng Hoàng Long', '079092001007', 'CH05', N'Chủ hộ', '2023-02-01'),
  ('CD08', N'Bùi Mỹ Duyên', '079094001008', 'CH05', N'Thành viên', '2023-02-01'),
  ('CD09', N'Hoàng Quốc Bảo', '079093001009', 'CH06', N'Khách thuê', '2024-01-10'),
  ('CD10', N'Ngô Thị Lan', '079095001010', 'CH07', N'Chủ hộ', '2023-09-01'),
  ('CD11', N'Ngô Văn Thành', '079096001011', 'CH07', N'Thành viên', '2023-09-01'),
  ('CD12', N'Vũ Minh Tâm', '079097001012', 'CH08', N'Chủ hộ', '2024-05-01'),
  ('CD13', N'Vũ Ngọc Hà', '079098001013', 'CH08', N'Thành viên', '2024-05-01');

INSERT INTO LOAIPHI VALUES
  ('LP01', N'Phí quản lý', N'Bắt buộc', 1200000),
  ('LP02', N'Phí bảo trì', N'Bắt buộc', 800000),
  ('LP03', N'Phí vệ sinh', N'Bắt buộc', 500000),
  ('LP04', N'Tiền điện', N'Tiện ích', 3500),
  ('LP05', N'Tiền nước', N'Tiện ích', 25000),
  ('LP06', N'Gửi ô tô', N'Bãi xe', 1200000);

INSERT INTO HOADONTHANG VALUES
  ('HD01', 'CH01', 8, 2025, 3200000, '2025-08-15', N'Đã thanh toán'),
  ('HD02', 'CH01', 9, 2025, 3600000, '2025-09-14', N'Đã thanh toán'),
  ('HD03', 'CH01', 10, 2025, 2500000, NULL, N'Chưa thanh toán'),
  ('HD04', 'CH01', 11, 2025, 3700000, NULL, N'Chưa thanh toán'),
  ('HD05', 'CH02', 10, 2025, 2500000, NULL, N'Chưa thanh toán'),
  ('HD06', 'CH02', 11, 2025, 3000000, '2025-11-18', N'Đã thanh toán'),
  ('HD07', 'CH02', 12, 2025, 3800000, '2025-12-15', N'Đã thanh toán'),
  ('HD08', 'CH02', 6, 2024, 3700000, '2024-06-15', N'Đã thanh toán'),
  ('HD09', 'CH03', 5, 2025, 3700000, '2025-05-12', N'Đã thanh toán'),
  ('HD10', 'CH03', 11, 2025, 1500000, '2025-11-12', N'Đã thanh toán'),
  ('HD11', 'CH03', 12, 2025, 1500000, '2025-12-12', N'Đã thanh toán'),
  ('HD12', 'CH04', 9, 2025, 2500000, NULL, N'Chưa thanh toán'),
  ('HD13', 'CH04', 11, 2025, 3200000, '2025-11-10', N'Đã thanh toán'),
  ('HD14', 'CH04', 12, 2025, 3000000, '2025-12-10', N'Đã thanh toán'),
  ('HD15', 'CH05', 10, 2025, 9500000, NULL, N'Chưa thanh toán'),
  ('HD16', 'CH05', 12, 2024, 8500000, '2024-12-18', N'Đã thanh toán'),
  ('HD17', 'CH05', 11, 2025, 3400000, '2025-11-20', N'Đã thanh toán'),
  ('HD18', 'CH06', 11, 2024, 2500000, '2024-11-15', N'Đã thanh toán'),
  ('HD19', 'CH06', 12, 2025, 2500000, '2025-12-15', N'Đã thanh toán'),
  ('HD20', 'CH07', 12, 2024, 3200000, '2024-12-12', N'Đã thanh toán'),
  ('HD21', 'CH08', 11, 2025, 2000000, '2025-11-11', N'Đã thanh toán'),
  ('HD22', 'CH08', 12, 2025, 2000000, '2025-12-11', N'Đã thanh toán');

INSERT INTO CHITIETPHI VALUES
  ('HD01', 'LP01', 1, 1200000),
  ('HD01', 'LP02', 1, 800000),
  ('HD01', 'LP03', 1, 500000),
  ('HD01', 'LP04', 200, 700000),
  ('HD02', 'LP01', 1, 1200000),
  ('HD02', 'LP02', 1, 800000),
  ('HD02', 'LP04', 457.14, 1600000),
  ('HD03', 'LP01', 1, 1200000),
  ('HD03', 'LP02', 1, 800000),
  ('HD03', 'LP03', 1, 500000),
  ('HD04', 'LP01', 1, 1200000),
  ('HD04', 'LP02', 1, 800000),
  ('HD04', 'LP03', 1, 500000),
  ('HD04', 'LP06', 1, 1200000),
  ('HD05', 'LP01', 1, 1200000),
  ('HD05', 'LP02', 1, 800000),
  ('HD05', 'LP03', 1, 500000),
  ('HD06', 'LP01', 1, 1200000),
  ('HD06', 'LP02', 1, 800000),
  ('HD06', 'LP03', 1, 500000),
  ('HD06', 'LP05', 20, 500000),
  ('HD07', 'LP01', 1, 1200000),
  ('HD07', 'LP02', 1, 800000),
  ('HD07', 'LP03', 1, 500000),
  ('HD07', 'LP05', 52, 1300000),
  ('HD08', 'LP01', 1, 1200000),
  ('HD08', 'LP02', 1, 800000),
  ('HD08', 'LP03', 1, 500000),
  ('HD08', 'LP06', 1, 1200000),
  ('HD09', 'LP01', 1, 1200000),
  ('HD09', 'LP02', 1, 800000),
  ('HD09', 'LP03', 1, 500000),
  ('HD09', 'LP06', 1, 1200000),
  ('HD10', 'LP01', 1, 1200000),
  ('HD10', 'LP05', 12, 300000),
  ('HD11', 'LP01', 1, 1200000),
  ('HD11', 'LP05', 12, 300000),
  ('HD12', 'LP01', 1, 1200000),
  ('HD12', 'LP02', 1, 800000),
  ('HD12', 'LP03', 1, 500000),
  ('HD13', 'LP01', 1, 1200000),
  ('HD13', 'LP02', 1, 800000),
  ('HD13', 'LP03', 1, 500000),
  ('HD13', 'LP04', 200, 700000),
  ('HD14', 'LP01', 1, 1200000),
  ('HD14', 'LP02', 1, 800000),
  ('HD14', 'LP03', 1, 500000),
  ('HD14', 'LP05', 20, 500000),
  ('HD15', 'LP01', 1, 1200000),
  ('HD15', 'LP02', 1, 800000),
  ('HD15', 'LP03', 1, 500000),
  ('HD15', 'LP04', 2000, 7000000),
  ('HD16', 'LP01', 1, 1200000),
  ('HD16', 'LP02', 1, 800000),
  ('HD16', 'LP03', 1, 500000),
  ('HD16', 'LP05', 240, 6000000),
  ('HD17', 'LP01', 1, 1200000),
  ('HD17', 'LP02', 1, 800000),
  ('HD17', 'LP04', 400, 1400000),
  ('HD18', 'LP01', 1, 1200000),
  ('HD18', 'LP02', 1, 800000),
  ('HD18', 'LP03', 1, 500000),
  ('HD19', 'LP01', 1, 1200000),
  ('HD19', 'LP02', 1, 800000),
  ('HD19', 'LP03', 1, 500000),
  ('HD20', 'LP01', 1, 1200000),
  ('HD20', 'LP02', 1, 800000),
  ('HD20', 'LP03', 1, 500000),
  ('HD20', 'LP04', 200, 700000),
  ('HD21', 'LP01', 1, 1200000),
  ('HD21', 'LP02', 1, 800000),
  ('HD22', 'LP01', 1, 1200000),
  ('HD22', 'LP02', 1, 800000);`,
      zeroInjectSql: `INSERT INTO TOANHA VALUES ('TN901', N'Block Z Mới', 18, 2025);
INSERT INTO CANHO VALUES ('CH901', 'TN901', 1, N'3PN', 86.0, N'Trống');`,
    },
    questions: [
      {
        id: 'HC11_1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý chung cư cao cấp (QLCC)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLCC gồm 6 quan hệ: TOANHA, CANHO, CUDAN, LOAIPHI, HOADONTHANG và CHITIETPHI theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính (lưu ý khóa chính tổ hợp trên CHITIETPHI) và các khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE TOANHA (
    MaToa char(5) PRIMARY KEY,
    TenToa nvarchar(50),
    SoTang int,
    NamBanGiao int
);

CREATE TABLE CANHO (
    MaCH char(5) PRIMARY KEY,
    MaToa char(5) FOREIGN KEY REFERENCES TOANHA(MaToa),
    Tang int,
    LoaiCH nvarchar(20),
    DienTich float,
    TrangThaiCH nvarchar(20)
);

CREATE TABLE CUDAN (
    MaCD char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(12),
    MaCH char(5) FOREIGN KEY REFERENCES CANHO(MaCH),
    VaiTro nvarchar(20),
    NgayChuyenDen smalldatetime
);

CREATE TABLE LOAIPHI (
    MaPhi char(5) PRIMARY KEY,
    TenPhi nvarchar(50),
    NhomPhi nvarchar(20),
    DonGia money
);

CREATE TABLE HOADONTHANG (
    MaHD char(5) PRIMARY KEY,
    MaCH char(5) FOREIGN KEY REFERENCES CANHO(MaCH),
    Thang int,
    Nam int,
    TongTien money,
    NgayThanhToan smalldatetime,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETPHI (
    MaHD char(5) FOREIGN KEY REFERENCES HOADONTHANG(MaHD),
    MaPhi char(5) FOREIGN KEY REFERENCES LOAIPHI(MaPhi),
    ChiSo float,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaPhi)
);`,
        hint: 'Tạo TOANHA và LOAIPHI trước, rồi đến CANHO -> CUDAN và HOADONTHANG -> cuối cùng là CHITIETPHI với PRIMARY KEY (MaHD, MaPhi).',
        trapWarning:
          'Không đặt NOT NULL trên cột NgayThanhToan của HOADONTHANG vì hóa đơn chưa thanh toán phải lưu NgayThanhToan = NULL.',
      },
      {
        id: 'HC11_21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK 2 chiều NULL',
        targetTables: ['HOADONTHANG'],
        strictNull: true,
        title: 'Ràng buộc Thang [1, 12] và đồng bộ 2 chiều TinhTrangTT <-> NgayThanhToan NULL',
        prompt:
          'Tháng tính phí (Thang) từ 1 đến 12; đồng thời nếu Tình trạng là ‘Chưa thanh toán’ thì NgayThanhToan phải là NULL, ngược lại nếu ‘Đã thanh toán’ thì NgayThanhToan không được NULL.',
        starterSql: '',
        solutionSql: `ALTER TABLE HOADONTHANG
ADD CONSTRAINT CK_HOADONTHANG_Thang CHECK (Thang BETWEEN 1 AND 12);

ALTER TABLE HOADONTHANG
ADD CONSTRAINT CK_HOADONTHANG_TT_NgayTT CHECK (
    (TinhTrangTT = N'Chưa thanh toán' AND NgayThanhToan IS NULL)
    OR (TinhTrangTT = N'Đã thanh toán' AND NgayThanhToan IS NOT NULL)
);`,
        hint: "Kết hợp 2 điều kiện trên HOADONTHANG: Thang BETWEEN 1 AND 12 và ((TinhTrangTT = N'Chưa thanh toán' AND NgayThanhToan IS NULL) OR (TinhTrangTT = N'Đã thanh toán' AND NgayThanhToan IS NOT NULL)).",
        trapWarning:
          'Trong SQL tuyệt đối không viết NgayThanhToan = NULL hay NgayThanhToan <> NULL (luôn ra UNKNOWN); phải dùng IS NULL và IS NOT NULL và phủ đủ cả 2 chiều!',
        checkTests: [
          {
            name: "Hợp lệ #1: Thang = 1, 'Chưa thanh toán' + NgayThanhToan IS NULL",
            sql: "INSERT INTO HOADONTHANG VALUES ('HD901', 'CH01', 1, 2025, 2500000, NULL, N'Chưa thanh toán');",
          },
          {
            name: "Hợp lệ #2: Thang = 12, 'Đã thanh toán' + NgayThanhToan NOT NULL",
            sql: "INSERT INTO HOADONTHANG VALUES ('HD902', 'CH01', 12, 2025, 2500000, '2025-12-20', N'Đã thanh toán');",
          },
          {
            name: "Chặn #3: 'Chưa thanh toán' nhưng NgayThanhToan có ngày ('2025-10-15')",
            sql: "INSERT INTO HOADONTHANG VALUES ('HD903', 'CH01', 10, 2025, 2500000, '2025-10-15', N'Chưa thanh toán');",
          },
          {
            name: "Chặn #4: 'Đã thanh toán' nhưng NgayThanhToan IS NULL",
            sql: "INSERT INTO HOADONTHANG VALUES ('HD904', 'CH01', 10, 2025, 2500000, NULL, N'Đã thanh toán');",
          },
          {
            name: 'Chặn mốc biên dưới Thang = 0 (< 1)',
            sql: "INSERT INTO HOADONTHANG VALUES ('HD905', 'CH01', 0, 2025, 2500000, NULL, N'Chưa thanh toán');",
          },
          {
            name: 'Chặn mốc biên trên Thang = 13 (> 12)',
            sql: "INSERT INTO HOADONTHANG VALUES ('HD906', 'CH01', 13, 2025, 2500000, '2025-12-25', N'Đã thanh toán');",
          },
          {
            name: "Chặn UPDATE đổi HD02 sang 'Đã thanh toán' mà quên điền NgayThanhToan",
            sql: "UPDATE HOADONTHANG SET TinhTrangTT = N'Đã thanh toán' WHERE MaHD = 'HD02';",
          },
          {
            name: "Hợp lệ UPDATE đổi HD02 sang 'Đã thanh toán' kèm NgayThanhToan = '2025-12-28'",
            sql: "UPDATE HOADONTHANG SET TinhTrangTT = N'Đã thanh toán', NgayThanhToan = '2025-12-28' WHERE MaHD = 'HD02';",
          },
          {
            name: "Chặn UPDATE đổi HD01 sang 'Chưa thanh toán' mà vẫn giữ nguyên NgayThanhToan",
            sql: "UPDATE HOADONTHANG SET TinhTrangTT = N'Chưa thanh toán' WHERE MaHD = 'HD01';",
          },
        ],
      },
      {
        id: 'HC11_22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK miền giá trị',
        targetTables: ['CANHO'],
        strictNull: false,
        title: "Ràng buộc loại căn hộ ('Studio', '1PN', '2PN', '3PN', 'Penthouse')",
        prompt:
          'Loại căn hộ (LoaiCH) chỉ nhận một trong các giá trị ‘Studio’, ‘1PN’, ‘2PN’, ‘3PN’ hoặc ‘Penthouse’.',
        starterSql: '',
        solutionSql: `ALTER TABLE CANHO
ADD CONSTRAINT CK_CANHO_LoaiCH CHECK (LoaiCH IN (N'Studio', N'1PN', N'2PN', N'3PN', N'Penthouse'));`,
        hint: "Dùng CHECK (LoaiCH IN (N'Studio', N'1PN', N'2PN', N'3PN', N'Penthouse')) trên bảng CANHO.",
        trapWarning:
          'Kiểm tra đủ cả 5 giá trị hợp lệ (không gõ thừa khoảng trắng kiểu "1 PN" hoặc thiếu "Penthouse").',
        checkTests: [
          { name: "Chấp nhận LoaiCH = 'Studio'", sql: "INSERT INTO CANHO VALUES ('CH911', 'TN01', 2, N'Studio', 35.0, N'Trống');" },
          { name: "Chấp nhận LoaiCH = '1PN'", sql: "INSERT INTO CANHO VALUES ('CH912', 'TN01', 3, N'1PN', 50.0, N'Trống');" },
          { name: "Chấp nhận LoaiCH = '2PN'", sql: "INSERT INTO CANHO VALUES ('CH913', 'TN01', 4, N'2PN', 72.0, N'Trống');" },
          { name: "Chấp nhận LoaiCH = '3PN'", sql: "INSERT INTO CANHO VALUES ('CH914', 'TN01', 5, N'3PN', 95.0, N'Trống');" },
          { name: "Chấp nhận LoaiCH = 'Penthouse'", sql: "INSERT INTO CANHO VALUES ('CH915', 'TN01', 25, N'Penthouse', 160.0, N'Trống');" },
          { name: "Chặn LoaiCH = '4PN' (ngoài danh mục)", sql: "INSERT INTO CANHO VALUES ('CH916', 'TN01', 6, N'4PN', 120.0, N'Trống');" },
          { name: "Chặn UPDATE LoaiCH = 'Duplex' trên CH01", sql: "UPDATE CANHO SET LoaiCH = N'Duplex' WHERE MaCH = 'CH01';" },
        ],
      },
      {
        id: 'HC11_23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER INSERT/UPDATE',
        title: "Trigger FOR INSERT, UPDATE: Mỗi căn hộ có tối đa 1 'Chủ hộ'",
        prompt:
          'Vị trí tầng của căn hộ (Tang) phải nằm trong phạm vi từ 1 đến tổng số tầng (SoTang) của tòa nhà chứa căn hộ đó; đồng thời mỗi căn hộ chỉ được có tối đa 1 cư dân giữ vai trò ‘Chủ hộ’. Hãy viết trigger để kiểm tra ràng buộc về vai trò ‘Chủ hộ’ trên bảng CUDAN cho thao tác thêm mới hoặc sửa cư dân.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CUDAN_ChuHo
ON CUDAN
FOR INSERT, UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT MaCH
        FROM CUDAN
        WHERE VaiTro = N'Chủ hộ'
          AND MaCH IN (SELECT MaCH FROM INSERTED)
        GROUP BY MaCH
        HAVING COUNT(*) > 1
    )
    BEGIN
        RAISERROR(N'Mỗi căn hộ chỉ được có tối đa 1 cư dân giữ vai trò Chủ hộ!', 16, 1);
        ROLLBACK TRAN;
    END;
END;`,
        hint: "Trên CUDAN FOR INSERT, UPDATE, vì Trigger chạy sau khi dữ liệu mới đã ghi vào CUDAN, chỉ cần kiểm tra IF EXISTS (SELECT MaCH FROM CUDAN WHERE VaiTro = N'Chủ hộ' AND MaCH IN (SELECT MaCH FROM INSERTED) GROUP BY MaCH HAVING COUNT(*) > 1) thì ROLLBACK TRAN.",
        trapWarning:
          '3 bẫy kinh điển: (1) Nếu quên khai báo cả UPDATE thì đổi Thành viên thành Chủ hộ sẽ lọt qua; (2) Nếu viết EXISTS (... WHERE MaCH = i.MaCH AND VaiTro = N\'Chủ hộ\') mà không loại trừ MaCD <> i.MaCD thì sửa họ tên của chính Chủ hộ hiện tại cũng bị chặn nhầm; (3) Batch chèn cùng lúc 2 Chủ hộ vào 1 căn hộ trống sẽ lọt nếu không nhóm COUNT(*) > 1 trên bảng CUDAN!',
        triggerTests: [
          {
            name: "Hợp lệ: Thêm Chủ hộ đầu tiên vào căn hộ CH04 (hiện chỉ có Khách thuê)",
            category: 'Đơn dòng hợp lệ',
            actions: ["INSERT INTO CUDAN VALUES ('CD901', N'Trần Văn Chủ', '079088009901', 'CH04', N'Chủ hộ', '2025-01-10');"],
          },
          {
            name: "Hợp lệ: Thêm Thành viên vào căn hộ CH01 vốn đã có Chủ hộ CD01",
            category: 'Vai trò không phải Chủ hộ',
            actions: ["INSERT INTO CUDAN VALUES ('CD902', N'Nguyễn Bé An', '079015009902', 'CH01', N'Thành viên', '2025-02-01');"],
          },
          {
            name: "Chặn INSERT: Thêm Chủ hộ thứ 2 vào căn hộ CH01 (đã có CD01 là Chủ hộ) -> ROLLBACK",
            category: 'Vi phạm INSERT đơn dòng',
            actions: ["INSERT INTO CUDAN VALUES ('CD903', N'Lê Trùng Chủ', '079089009903', 'CH01', N'Chủ hộ', '2025-02-05');"],
          },
          {
            name: "Biên UPDATE hợp lệ: Sửa họ tên của chính Chủ hộ CD01 tại CH01 (vẫn giữ 1 Chủ hộ)",
            category: 'Biên UPDATE chính Chủ hộ',
            actions: ["UPDATE CUDAN SET HoTen = N'Nguyễn Văn Hải (Đã đổi tên)' WHERE MaCD = 'CD01';"],
          },
          {
            name: "Chặn UPDATE vai trò: Đổi Thành viên CD02 thành 'Chủ hộ' tại CH01 (đã có CD01) -> ROLLBACK",
            category: 'Vi phạm UPDATE vai trò',
            actions: ["UPDATE CUDAN SET VaiTro = N'Chủ hộ' WHERE MaCD = 'CD02';"],
          },
          {
            name: "Chặn UPDATE chuyển căn hộ: Chuyển Chủ hộ CD03 từ CH02 sang CH01 (đã có CD01) -> ROLLBACK",
            category: 'Vi phạm UPDATE đổi căn hộ',
            actions: ["UPDATE CUDAN SET MaCH = 'CH01' WHERE MaCD = 'CD03';"],
          },
          {
            name: "Batch đa dòng hợp lệ: Thêm Chủ hộ vào 2 căn hộ trống CH04 và CH05 cùng lúc",
            category: 'Đa dòng khác căn hộ',
            actions: [
              "INSERT INTO CUDAN VALUES ('CD904', N'Chủ CH04', '079088009904', 'CH04', N'Chủ hộ', '2025-03-01'), ('CD905', N'Chủ CH05', '079088009905', 'CH05', N'Chủ hộ', '2025-03-01');",
            ],
          },
          {
            name: "Batch đa dòng tự xung đột: Chèn đồng thời 2 Chủ hộ mới vào cùng căn hộ trống CH05 -> ROLLBACK",
            category: 'Đa dòng cùng căn hộ',
            actions: [
              "INSERT INTO CUDAN VALUES ('CD906', N'Chủ A', '079088009906', 'CH05', N'Chủ hộ', '2025-03-02'), ('CD907', N'Chủ B', '079088009907', 'CH05', N'Chủ hộ', '2025-03-02');",
            ],
          },
          {
            name: "Batch đa dòng hỗn hợp: 1 dòng hợp lệ (CH05) + 1 Chủ hộ trùng (CH01) -> ROLLBACK toàn bộ",
            category: 'Đa dòng hỗn hợp',
            actions: [
              "INSERT INTO CUDAN VALUES ('CD908', N'Chủ CH05', '079088009908', 'CH05', N'Chủ hộ', '2025-03-03'), ('CD909', N'Chủ Trùng', '079088009909', 'CH01', N'Chủ hộ', '2025-03-03');",
            ],
          },
        ],
      },
      {
        id: 'HC11_31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN nhiều bảng',
        ordered: false,
        title: "Căn hộ > 80 m² có hóa đơn 'Chưa thanh toán' quý 4/2025 kèm họ tên Chủ hộ",
        prompt:
          'Liệt kê thông tin các căn hộ (mã căn hộ, tên tòa nhà, diện tích, họ tên chủ hộ) có diện tích trên 80 m² và có hóa đơn ở trạng thái ‘Chưa thanh toán’ trong quý 4 năm 2025 (tháng 10, 11, 12).',
        starterSql: '',
        solutionSql: `SELECT DISTINCT ch.MaCH, tn.TenToa, ch.DienTich, cd.HoTen
FROM CANHO ch
JOIN TOANHA tn ON ch.MaToa = tn.MaToa
JOIN CUDAN cd ON ch.MaCH = cd.MaCH AND cd.VaiTro = N'Chủ hộ'
JOIN HOADONTHANG hd ON ch.MaCH = hd.MaCH
WHERE ch.DienTich > 80
  AND hd.TinhTrangTT = N'Chưa thanh toán'
  AND hd.Nam = 2025
  AND hd.Thang IN (10, 11, 12);`,
        hint: "Kết 4 bảng CANHO - TOANHA - CUDAN (lọc cd.VaiTro = N'Chủ hộ') - HOADONTHANG (lọc TinhTrangTT = N'Chưa thanh toán', Nam = 2025, Thang IN (10, 11, 12)), thêm ch.DienTich > 80 và dùng DISTINCT.",
        trapWarning:
          'Bộ test ẩn có căn hộ diện tích đúng 80.0 m² (không thỏa "trên 80 m²") và có căn hộ nợ đồng thời cả tháng 10 lẫn tháng 11 năm 2025 (quên DISTINCT sẽ lặp dòng)!',
      },
      {
        id: 'HC11_32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'INTERSECT + EXCEPT',
        ordered: false,
        title: "Căn hộ đã đóng đủ T11 & T12/2025 nhưng không dùng phí nhóm 'Bãi xe' năm 2025",
        prompt:
          'Tìm các căn hộ (mã căn hộ, loại căn hộ) đã thanh toán đầy đủ cả hai tháng 11 và tháng 12 năm 2025 nhưng không sử dụng bất kỳ khoản phí nào thuộc nhóm ‘Bãi xe’ trong năm 2025.',
        starterSql: '',
        solutionSql: `SELECT ch.MaCH, ch.LoaiCH
FROM CANHO ch
JOIN HOADONTHANG hd ON ch.MaCH = hd.MaCH
WHERE hd.Nam = 2025
  AND hd.Thang = 11
  AND hd.TinhTrangTT = N'Đã thanh toán'
INTERSECT
SELECT ch.MaCH, ch.LoaiCH
FROM CANHO ch
JOIN HOADONTHANG hd ON ch.MaCH = hd.MaCH
WHERE hd.Nam = 2025
  AND hd.Thang = 12
  AND hd.TinhTrangTT = N'Đã thanh toán'
EXCEPT
SELECT ch.MaCH, ch.LoaiCH
FROM CANHO ch
JOIN HOADONTHANG hd ON ch.MaCH = hd.MaCH
JOIN CHITIETPHI ct ON hd.MaHD = ct.MaHD
JOIN LOAIPHI lp ON ct.MaPhi = lp.MaPhi
WHERE hd.Nam = 2025
  AND lp.NhomPhi = N'Bãi xe';`,
        hint: "Kết hợp (Căn hộ đã thanh toán T11/2025) INTERSECT (Căn hộ đã thanh toán T12/2025) EXCEPT (Căn hộ có bất kỳ hóa đơn năm 2025 nào chứa phí nhóm N'Bãi xe').",
        trapWarning:
          "Nhánh EXCEPT phải lọc hd.Nam = 2025 (không lọc chỉ tháng 11, 12 vì căn hộ gửi xe tháng 5/2025 cũng phải bị loại; ngược lại căn hộ chỉ gửi xe năm 2024 thì vẫn hợp lệ cho năm 2025!).",
      },
      {
        id: 'HC11_33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Hóa đơn năm 2025 đã thanh toán > 3,000,000 VNĐ có TẤT CẢ phí 'Bắt buộc'",
        prompt:
          'Tìm các hóa đơn tháng (mã hóa đơn, mã căn hộ) của năm 2025 đã thanh toán có ghi nhận tất cả các loại phí thuộc nhóm ‘Bắt buộc’ và có tổng tiền trên 3,000,000 VNĐ.',
        starterSql: '',
        solutionSql: `SELECT hd.MaHD, hd.MaCH
FROM HOADONTHANG hd
WHERE hd.Nam = 2025
  AND hd.TinhTrangTT = N'Đã thanh toán'
  AND hd.TongTien > 3000000
  AND EXISTS (
      SELECT 1
      FROM LOAIPHI lp0
      WHERE lp0.NhomPhi = N'Bắt buộc'
  )
  AND NOT EXISTS (
      SELECT 1
      FROM LOAIPHI lp
      WHERE lp.NhomPhi = N'Bắt buộc'
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETPHI ct
            WHERE ct.MaHD = hd.MaHD
              AND ct.MaPhi = lp.MaPhi
        )
  );`,
        hint: "Lọc tập bị chia HOADONTHANG (Nam = 2025, TinhTrangTT = N'Đã thanh toán', TongTien > 3000000), rồi dùng phép chia NOT EXISTS trên tập chia LOAIPHI (NhomPhi = N'Bắt buộc') qua bảng CHITIETPHI.",
        trapWarning:
          'Bộ test ẩn có hóa đơn đủ 3 phí Bắt buộc nhưng TongTien đúng 3,000,000 (không thỏa "trên 3,000,000") và có hóa đơn > 3,000,000 chỉ có 2 phí Bắt buộc + 1 phí Tiện ích (tổng 3 dòng chi tiết)!',
      },
      {
        id: 'HC11_34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY + Triple Fan-Trap',
        ordered: false,
        title: 'Thống kê số căn hộ 3PN, số cư dân và tổng tiền thu năm 2025 theo từng tòa nhà',
        prompt:
          'Với mỗi tòa nhà, hãy cho biết số lượng căn hộ loại ‘3PN’, số cư dân hiện đang sinh sống tại tòa nhà đó và tổng tiền phí đã thu trong năm 2025 (tránh nhân bản dòng). Thông tin hiển thị: Mã tòa, tên tòa, số căn hộ 3PN, số cư dân, tổng tiền thu.',
        starterSql: '',
        solutionSql: `SELECT
    tn.MaToa,
    tn.TenToa,
    ISNULL(ch3.SoCH3PN, 0) AS SoCH3PN,
    ISNULL(cd.SoCuDan, 0) AS SoCuDan,
    ISNULL(hd.TongTienThu, 0) AS TongTienThu
FROM TOANHA tn
LEFT JOIN (
    SELECT MaToa, COUNT(*) AS SoCH3PN
    FROM CANHO
    WHERE LoaiCH = N'3PN'
    GROUP BY MaToa
) ch3 ON tn.MaToa = ch3.MaToa
LEFT JOIN (
    SELECT ch.MaToa, COUNT(c.MaCD) AS SoCuDan
    FROM CANHO ch
    JOIN CUDAN c ON ch.MaCH = c.MaCH
    GROUP BY ch.MaToa
) cd ON tn.MaToa = cd.MaToa
LEFT JOIN (
    SELECT ch.MaToa, SUM(h.TongTien) AS TongTienThu
    FROM CANHO ch
    JOIN HOADONTHANG h ON ch.MaCH = h.MaCH
    WHERE h.Nam = 2025
      AND h.TinhTrangTT = N'Đã thanh toán'
    GROUP BY ch.MaToa
) hd ON tn.MaToa = hd.MaToa;`,
        hint: 'Gom nhóm độc lập từng nhánh (số căn hộ 3PN, số cư dân, tổng tiền hóa đơn đã thanh toán năm 2025) theo MaToa trong 3 bảng dẫn xuất / CTE rồi LEFT JOIN vào TOANHA và bọc ISNULL(..., 0).',
        trapWarning:
          'Bẫy Fan-trap cực nặng: CUDAN và HOADONTHANG là 2 nhánh con song song của CANHO! Nếu LEFT JOIN nối tiếp TOANHA -> CANHO -> CUDAN -> HOADONTHANG trong 1 truy vấn phẳng, tổng tiền thu sẽ bị nhân lên theo số cư dân trong căn hộ!',
      },
      {
        id: 'HC11_35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Top-1 đồng hạng theo Tòa nhà',
        ordered: false,
        title: 'Căn hộ đóng tổng tiền hóa đơn năm 2025 cao nhất của mỗi tòa nhà',
        prompt:
          'Với mỗi tòa nhà, tìm căn hộ (mã căn hộ, loại căn hộ, tổng tiền đã đóng) có tổng số tiền các hóa đơn đã thanh toán trong năm 2025 cao nhất của tòa nhà đó.',
        starterSql: '',
        solutionSql: `WITH ThongKe AS (
    SELECT
        ch.MaToa,
        ch.MaCH,
        ch.LoaiCH,
        SUM(hd.TongTien) AS TongTienDaDong,
        RANK() OVER (
            PARTITION BY ch.MaToa
            ORDER BY SUM(hd.TongTien) DESC
        ) AS rnk
    FROM CANHO ch
    JOIN HOADONTHANG hd ON ch.MaCH = hd.MaCH
    WHERE hd.Nam = 2025
      AND hd.TinhTrangTT = N'Đã thanh toán'
    GROUP BY ch.MaToa, ch.MaCH, ch.LoaiCH
)
SELECT MaCH, LoaiCH, TongTienDaDong
FROM ThongKe
WHERE rnk = 1;`,
        hint: "Tính SUM(hd.TongTien) theo (ch.MaToa, ch.MaCH, ch.LoaiCH) trên các hóa đơn Đã thanh toán năm 2025, xếp hạng RANK() OVER (PARTITION BY ch.MaToa ORDER BY SUM(hd.TongTien) DESC) và lọc rnk = 1. Xuất 3 cột: MaCH, LoaiCH, TongTienDaDong.",
        trapWarning:
          'Bộ test ẩn có 2 căn hộ tại Block A đồng hạng tổng tiền đóng năm 2025 (6,800,000 VNĐ) và có căn hộ tại Block B có hóa đơn Chưa thanh toán / năm 2024 rất lớn — nhớ dùng RANK() (không dùng ROW_NUMBER()) và lọc đúng Đã thanh toán năm 2025!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC12 — QLCB: QUẢN LÝ CẢNG BIỂN VÀ VẬN TẢI CONTAINER
  // =========================================================================
  {
    id: 'HC12',
    code: 'ĐỀ HC12',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý cảng biển và vận tải container',
    dbName: 'QLCB',
    highlights: [
      'CHECK 3 bảng: NgayCap <= NgayDi (CAPCANG), DoSau > 0 (BENCANG), MonNuoc > 0 (TAU)',
      'Trigger kép FOR INSERT, UPDATE: MonNuoc <= DoSau & chống trùng khoảng [NgayCap, NgayDi]',
      'DATEDIFF(DAY, NgayCap, NgayDi) >= 3 kèm ORDER BY TongCS DESC, SoIMO ASC',
      'Cảng CHỈ đón Tàu container (EXCEPT) & Phép chia cập TẤT CẢ cảng Loại 1',
      'Tránh Fan-trap TongPhiBocDo vs KhoiLuongTan & TOP 1 WITH TIES dưới mức phí thấp nhất',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC12_QLCB.pdf',
    schema: {
      id: 'QLCB',
      name: 'Quản lý cảng biển và vận tải container (QLCB)',
      description:
        'Lưu trữ thông tin cảng biển quốc gia, bến cảng trực thuộc, tàu biển, danh mục loại hàng hóa, nhật ký cập cảng và chi tiết bốc dỡ container.',
      leafTables: ['CHITIETBD', 'CAPCANG'],
      derivedColumns: ['TongPhiBocDo', 'ThanhTien'],
      tables: [
        {
          name: 'CANGBIEN',
          description: 'Lưu trữ thông tin Cảng biển quốc gia',
          columns: [
            { name: 'SHCB', type: 'char(5)', pk: true, desc: 'Số hiệu cảng biển' },
            { name: 'TenCang', type: 'nvarchar(50)', desc: 'Tên cảng biển' },
            { name: 'TinhTP', type: 'nvarchar(50)', desc: 'Tỉnh/Thành phố' },
            { name: 'LoaiCB', type: 'nvarchar(15)', desc: 'Loại cảng biển (Loại 1, Loại 2, Loại 3)' },
          ],
        },
        {
          name: 'BENCANG',
          description: 'Lưu trữ thông tin Bến cảng trực thuộc cảng biển',
          columns: [
            { name: 'MaBC', type: 'char(5)', pk: true, desc: 'Mã bến cảng' },
            { name: 'SHCB', type: 'char(5)', fk: 'CANGBIEN(SHCB)', desc: 'Số hiệu cảng biển quản lý' },
            { name: 'TenBC', type: 'nvarchar(50)', desc: 'Tên bến cảng' },
            { name: 'SLTMax', type: 'int', desc: 'Số lượng tàu tối đa có thể cập cùng lúc' },
            { name: 'DoSau', type: 'float', desc: 'Độ sâu mớn nước cho phép (mét)' },
          ],
        },
        {
          name: 'TAU',
          description: 'Lưu trữ thông tin Tàu biển',
          columns: [
            { name: 'SoIMO', type: 'char(7)', pk: true, desc: 'Số nhận dạng tàu biển quốc tế IMO' },
            { name: 'TenTau', type: 'nvarchar(50)', desc: 'Tên tàu biển' },
            { name: 'CongDung', type: 'nvarchar(30)', desc: 'Công dụng (Tàu container, Tàu dầu, Tàu khách, Tàu hàng rời)' },
            { name: 'TongCS', type: 'int', desc: 'Tổng công suất máy chính (mã lực)' },
            { name: 'MonNuoc', type: 'float', desc: 'Mớn nước yêu cầu tối thiểu của tàu (mét)' },
          ],
        },
        {
          name: 'LOAIHANG',
          description: 'Lưu trữ thông tin Danh mục nhóm hàng container',
          columns: [
            { name: 'MaLH', type: 'char(5)', pk: true, desc: 'Mã loại hàng' },
            { name: 'TenLH', type: 'nvarchar(50)', desc: 'Tên loại hàng (Hàng lạnh, Điện tử, Nông sản, Hóa chất)' },
            { name: 'PhiBocDoTan', type: 'money', desc: 'Đơn giá bốc dỡ mỗi tấn (VNĐ)' },
          ],
        },
        {
          name: 'CAPCANG',
          description: 'Lưu trữ thông tin Nhật ký cập cảng của các tàu',
          columns: [
            { name: 'MaCap', type: 'char(6)', pk: true, desc: 'Mã lượt cập cảng' },
            { name: 'SoIMO', type: 'char(7)', fk: 'TAU(SoIMO)', desc: 'Số IMO của tàu cập cảng' },
            { name: 'MaBC', type: 'char(5)', fk: 'BENCANG(MaBC)', desc: 'Mã bến cảng tàu cập vào' },
            { name: 'NgayCap', type: 'smalldatetime', desc: 'Ngày cập cảng' },
            { name: 'NgayDi', type: 'smalldatetime', desc: 'Ngày rời cảng' },
            { name: 'TongPhiBocDo', type: 'money', desc: 'Tổng phí bốc dỡ lượt cập (VNĐ)' },
          ],
        },
        {
          name: 'CHITIETBD',
          description: 'Lưu trữ thông tin chi tiết bốc dỡ hàng hóa của lượt cập cảng',
          columns: [
            { name: 'MaCap', type: 'char(6)', pk: true, fk: 'CAPCANG(MaCap)', desc: 'Mã lượt cập cảng' },
            { name: 'MaLH', type: 'char(5)', pk: true, fk: 'LOAIHANG(MaLH)', desc: 'Mã loại hàng bốc dỡ' },
            { name: 'KhoiLuongTan', type: 'float', desc: 'Khối lượng bốc dỡ (tấn)' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền bốc dỡ' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE CANGBIEN (
    SHCB char(5) PRIMARY KEY,
    TenCang nvarchar(50),
    TinhTP nvarchar(50),
    LoaiCB nvarchar(15)
);

CREATE TABLE BENCANG (
    MaBC char(5) PRIMARY KEY,
    SHCB char(5),
    TenBC nvarchar(50),
    SLTMax int,
    DoSau float,
    FOREIGN KEY (SHCB) REFERENCES CANGBIEN(SHCB)
);

CREATE TABLE TAU (
    SoIMO char(7) PRIMARY KEY,
    TenTau nvarchar(50),
    CongDung nvarchar(30),
    TongCS int,
    MonNuoc float
);

CREATE TABLE LOAIHANG (
    MaLH char(5) PRIMARY KEY,
    TenLH nvarchar(50),
    PhiBocDoTan money
);

CREATE TABLE CAPCANG (
    MaCap char(6) PRIMARY KEY,
    SoIMO char(7),
    MaBC char(5),
    NgayCap smalldatetime,
    NgayDi smalldatetime,
    TongPhiBocDo money,
    FOREIGN KEY (SoIMO) REFERENCES TAU(SoIMO),
    FOREIGN KEY (MaBC) REFERENCES BENCANG(MaBC)
);

CREATE TABLE CHITIETBD (
    MaCap char(6),
    MaLH char(5),
    KhoiLuongTan float,
    ThanhTien money,
    PRIMARY KEY (MaCap, MaLH),
    FOREIGN KEY (MaCap) REFERENCES CAPCANG(MaCap),
    FOREIGN KEY (MaLH) REFERENCES LOAIHANG(MaLH)
);`,
      sampleSeedSql: `INSERT INTO CANGBIEN VALUES
  ('CB01', N'Cảng Hải Phòng', N'Hải Phòng', N'Loại 1'),
  ('CB02', N'Cảng Cái Mép - Thị Vải', N'Bà Rịa - Vũng Tàu', N'Loại 1'),
  ('CB03', N'Cảng Đà Nẵng', N'Đà Nẵng', N'Loại 2'),
  ('CB04', N'Cảng Quy Nhơn', N'Bình Định', N'Loại 3');

INSERT INTO BENCANG VALUES
  ('BC01', 'CB01', N'Bến Lạch Huyện 1', 3, 14.0),
  ('BC02', 'CB01', N'Bến Đình Vũ', 2, 10.5),
  ('BC03', 'CB02', N'Bến CMIT', 4, 16.0),
  ('BC04', 'CB03', N'Bến Tiên Sa 1', 2, 12.0),
  ('BC05', 'CB04', N'Bến Quy Nhơn 1', 2, 11.0),
  ('BC06', 'CB02', N'Bến TCIT', 3, 15.0);

INSERT INTO TAU VALUES
  ('IMO1001', N'MSC Vietnam', N'Tàu container', 65000, 13.5),
  ('IMO1002', N'Maersk Saigon', N'Tàu container', 55000, 12.0),
  ('IMO1003', N'Evergreen Lotus', N'Tàu container', 55000, 10.0),
  ('IMO1004', N'Petrolimex 09', N'Tàu dầu', 32000, 9.5),
  ('IMO1005', N'Vinashin Bulk', N'Tàu hàng rời', 28000, 8.5);

INSERT INTO LOAIHANG VALUES
  ('LH01', N'Hàng lạnh', 800000),
  ('LH02', N'Điện tử', 1000000),
  ('LH03', N'Nông sản', 400000),
  ('LH04', N'Hóa chất', 900000);

INSERT INTO CAPCANG VALUES
  ('CC0001', 'IMO1001', 'BC01', '2025-02-01', '2025-02-05', 480000000),
  ('CC0002', 'IMO1001', 'BC03', '2025-03-01', '2025-03-04', 400000000),
  ('CC0003', 'IMO1002', 'BC01', '2025-04-01', '2025-04-05', 400000000),
  ('CC0004', 'IMO1002', 'BC06', '2025-05-01', '2025-05-04', 320000000),
  ('CC0005', 'IMO1003', 'BC02', '2025-06-01', '2025-06-04', 200000000),
  ('CC0006', 'IMO1003', 'BC04', '2025-07-01', '2025-07-05', 200000000),
  ('CC0007', 'IMO1004', 'BC02', '2025-08-01', '2025-08-03', 180000000),
  ('CC0008', 'IMO1005', 'BC05', '2025-09-01', '2025-09-03', 80000000),
  ('CC0009', 'IMO1004', 'BC04', '2024-11-10', '2024-11-14', 270000000);

INSERT INTO CHITIETBD VALUES
  ('CC0001', 'LH01', 300, 240000000),
  ('CC0001', 'LH02', 240, 240000000),
  ('CC0002', 'LH01', 500, 400000000),
  ('CC0003', 'LH02', 400, 400000000),
  ('CC0004', 'LH01', 400, 320000000),
  ('CC0005', 'LH03', 500, 200000000),
  ('CC0006', 'LH03', 500, 200000000),
  ('CC0007', 'LH04', 200, 180000000),
  ('CC0008', 'LH03', 200, 80000000),
  ('CC0009', 'LH04', 300, 270000000);`,
      hiddenSeedSql: `INSERT INTO CANGBIEN VALUES
  ('CB01', N'Cảng Hải Phòng', N'Hải Phòng', N'Loại 1'),
  ('CB02', N'Cảng Cái Mép - Thị Vải', N'Bà Rịa - Vũng Tàu', N'Loại 1'),
  ('CB03', N'Cảng Đà Nẵng', N'Đà Nẵng', N'Loại 2'),
  ('CB04', N'Cảng Nghệ Tĩnh', N'Nghệ An', N'Loại 2'),
  ('CB05', N'Cảng Quy Nhơn', N'Bình Định', N'Loại 3');

INSERT INTO BENCANG VALUES
  ('BC01', 'CB01', N'Bến Lạch Huyện 1', 3, 15.0),
  ('BC02', 'CB01', N'Bến Đình Vũ', 2, 12.0),
  ('BC03', 'CB02', N'Bến CMIT', 4, 16.0),
  ('BC04', 'CB02', N'Bến TCIT', 3, 14.0),
  ('BC05', 'CB03', N'Bến Tiên Sa 1', 2, 14.0),
  ('BC06', 'CB04', N'Bến Cửa Lò', 2, 12.0),
  ('BC07', 'CB05', N'Bến Quy Nhơn 1', 2, 11.0);

INSERT INTO TAU VALUES
  ('IMO1001', N'MSC Vietnam', N'Tàu container', 65000, 13.5),
  ('IMO1002', N'Maersk Saigon', N'Tàu container', 55000, 12.0),
  ('IMO1003', N'Evergreen Lotus', N'Tàu container', 55000, 10.5),
  ('IMO1004', N'CMA CGM Mekong', N'Tàu container', 70000, 13.0),
  ('IMO1005', N'Vinashin Bulk', N'Tàu hàng rời', 30000, 11.0),
  ('IMO1006', N'Petrolimex 09', N'Tàu dầu', 35000, 10.0);

INSERT INTO LOAIHANG VALUES
  ('LH01', N'Hàng lạnh', 800000),
  ('LH02', N'Điện tử', 1000000),
  ('LH03', N'Nông sản', 400000),
  ('LH04', N'Hóa chất', 600000);

INSERT INTO CAPCANG VALUES
  ('CC0001', 'IMO1001', 'BC01', '2025-01-10', '2025-01-14', 120000000),
  ('CC0002', 'IMO1001', 'BC01', '2025-02-10', '2025-02-15', 80000000),
  ('CC0003', 'IMO1002', 'BC02', '2025-03-01', '2025-03-05', 60000000),
  ('CC0004', 'IMO1003', 'BC01', '2025-04-01', '2025-04-05', 80000000),
  ('CC0005', 'IMO1003', 'BC02', '2025-05-01', '2025-05-04', 40000000),
  ('CC0006', 'IMO1004', 'BC01', '2025-06-01', '2025-06-03', 20000000),
  ('CC0007', 'IMO1005', 'BC02', '2025-07-01', '2025-07-04', 100000000),
  ('CC0008', 'IMO1001', 'BC03', '2025-03-10', '2025-03-14', 220000000),
  ('CC0009', 'IMO1002', 'BC04', '2025-04-10', '2025-04-13', 120000000),
  ('CC0010', 'IMO1004', 'BC03', '2025-07-10', '2025-07-12', 40000000),
  ('CC0011', 'IMO1005', 'BC04', '2025-08-01', '2025-08-04', 40000000),
  ('CC0012', 'IMO1004', 'BC05', '2025-08-10', '2025-08-15', 420000000),
  ('CC0013', 'IMO1006', 'BC05', '2024-10-01', '2024-10-05', 180000000),
  ('CC0014', 'IMO1004', 'BC05', '2024-11-01', '2024-11-06', 160000000),
  ('CC0015', 'IMO1003', 'BC06', '2025-09-01', '2025-09-04', 40000000),
  ('CC0016', 'IMO1006', 'BC06', '2025-09-10', '2025-09-13', 80000000),
  ('CC0017', 'IMO1006', 'BC07', '2024-12-01', '2024-12-05', 480000000);

INSERT INTO CHITIETBD VALUES
  ('CC0001', 'LH01', 150, 120000000),
  ('CC0002', 'LH03', 200, 80000000),
  ('CC0003', 'LH03', 150, 60000000),
  ('CC0004', 'LH01', 100, 80000000),
  ('CC0005', 'LH03', 100, 40000000),
  ('CC0006', 'LH03', 50, 20000000),
  ('CC0007', 'LH02', 100, 100000000),
  ('CC0008', 'LH01', 100, 80000000),
  ('CC0008', 'LH03', 200, 80000000),
  ('CC0008', 'LH04', 100, 60000000),
  ('CC0009', 'LH01', 150, 120000000),
  ('CC0010', 'LH03', 100, 40000000),
  ('CC0011', 'LH03', 100, 40000000),
  ('CC0012', 'LH04', 700, 420000000),
  ('CC0013', 'LH04', 300, 180000000),
  ('CC0014', 'LH01', 200, 160000000),
  ('CC0015', 'LH03', 100, 40000000),
  ('CC0016', 'LH01', 100, 80000000),
  ('CC0017', 'LH03', 1200, 480000000);`,
      zeroInjectSql: `INSERT INTO CANGBIEN VALUES ('CB901', N'Cảng Mới Trống', N'Khánh Hòa', N'Loại 1');
INSERT INTO TAU VALUES ('IMO9901', N'Tàu Chưa Cập', N'Tàu container', 40000, 9.0);
INSERT INTO LOAIHANG VALUES ('LH901', N'Vật liệu xây dựng', 350000);`,
    },
    questions: [
      {
        id: 'HC12_1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý cảng biển và vận tải container (QLCB)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLCB gồm 6 quan hệ: CANGBIEN, BENCANG, TAU, LOAIHANG, CAPCANG và CHITIETBD theo đúng đặc tả thuộc tính, kiểu dữ liệu (chú ý SoIMO char(7), MaCap char(6)), khóa chính tổ hợp (MaCap, MaLH) trên CHITIETBD và các khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE CANGBIEN (
    SHCB char(5) PRIMARY KEY,
    TenCang nvarchar(50),
    TinhTP nvarchar(50),
    LoaiCB nvarchar(15)
);

CREATE TABLE BENCANG (
    MaBC char(5) PRIMARY KEY,
    SHCB char(5) FOREIGN KEY REFERENCES CANGBIEN(SHCB),
    TenBC nvarchar(50),
    SLTMax int,
    DoSau float
);

CREATE TABLE TAU (
    SoIMO char(7) PRIMARY KEY,
    TenTau nvarchar(50),
    CongDung nvarchar(30),
    TongCS int,
    MonNuoc float
);

CREATE TABLE LOAIHANG (
    MaLH char(5) PRIMARY KEY,
    TenLH nvarchar(50),
    PhiBocDoTan money
);

CREATE TABLE CAPCANG (
    MaCap char(6) PRIMARY KEY,
    SoIMO char(7) FOREIGN KEY REFERENCES TAU(SoIMO),
    MaBC char(5) FOREIGN KEY REFERENCES BENCANG(MaBC),
    NgayCap smalldatetime,
    NgayDi smalldatetime,
    TongPhiBocDo money
);

CREATE TABLE CHITIETBD (
    MaCap char(6) FOREIGN KEY REFERENCES CAPCANG(MaCap),
    MaLH char(5) FOREIGN KEY REFERENCES LOAIHANG(MaLH),
    KhoiLuongTan float,
    ThanhTien money,
    PRIMARY KEY (MaCap, MaLH)
);`,
        hint: 'Tạo CANGBIEN, TAU, LOAIHANG trước -> BENCANG -> CAPCANG -> cuối cùng là CHITIETBD với khóa chính tổ hợp PRIMARY KEY (MaCap, MaLH).',
        trapWarning:
          'Kiểm tra kỹ độ dài kiểu dữ liệu ở các cột khóa ngoại: SoIMO là char(7), MaCap là char(6), các mã khác là char(5) để tránh lỗi lệch kiểu khóa ngoại trong SQL Server.',
      },
      {
        id: 'HC12_21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK 3 bảng',
        targetTables: ['CAPCANG', 'BENCANG', 'TAU'],
        strictNull: false,
        title: 'Ràng buộc NgayCap <= NgayDi, DoSau > 0 và MonNuoc > 0 trên 3 bảng',
        prompt:
          'Ngày cập cảng (NgayCap) phải nhỏ hơn hoặc bằng ngày rời cảng (NgayDi); đồng thời độ sâu bến cảng (DoSau) và mớn nước tàu (MonNuoc) phải lớn hơn 0.',
        starterSql: '',
        solutionSql: `ALTER TABLE CAPCANG
ADD CONSTRAINT CK_CAPCANG_Ngay CHECK (NgayCap <= NgayDi);

ALTER TABLE BENCANG
ADD CONSTRAINT CK_BENCANG_DoSau CHECK (DoSau > 0);

ALTER TABLE TAU
ADD CONSTRAINT CK_TAU_MonNuoc CHECK (MonNuoc > 0);`,
        hint: 'Viết 3 lệnh ALTER TABLE trên 3 bảng: CAPCANG (NgayCap <= NgayDi), BENCANG (DoSau > 0) và TAU (MonNuoc > 0).',
        trapWarning:
          'Phân biệt kỹ dấu biên: "nhỏ hơn hoặc bằng" là <= (tàu cập và đi cùng ngày vẫn hợp lệ), còn "lớn hơn 0" là > 0 (DoSau = 0 hoặc MonNuoc = 0 đều phải bị chặn)!',
        checkTests: [
          {
            name: 'Chấp nhận biên NgayCap = NgayDi (cập và rời trong ngày) trên CAPCANG',
            sql: "INSERT INTO CAPCANG VALUES ('CC9001', 'IMO1005', 'BC05', '2025-10-10', '2025-10-10', 0);",
          },
          {
            name: 'Chấp nhận NgayCap < NgayDi trên CAPCANG',
            sql: "INSERT INTO CAPCANG VALUES ('CC9002', 'IMO1005', 'BC05', '2025-10-12', '2025-10-15', 0);",
          },
          {
            name: 'Chặn NgayCap > NgayDi trên CAPCANG',
            sql: "INSERT INTO CAPCANG VALUES ('CC9003', 'IMO1005', 'BC05', '2025-10-20', '2025-10-19', 0);",
          },
          {
            name: 'Chặn UPDATE NgayDi < NgayCap trên CC0001',
            sql: "UPDATE CAPCANG SET NgayDi = '2025-01-31' WHERE MaCap = 'CC0001';",
          },
          {
            name: 'Chấp nhận DoSau = 0.5 (> 0) trên BENCANG',
            sql: "INSERT INTO BENCANG VALUES ('BC901', 'CB01', N'Bến Nhỏ', 1, 0.5);",
          },
          {
            name: 'Chặn mốc biên DoSau = 0 trên BENCANG',
            sql: "INSERT INTO BENCANG VALUES ('BC902', 'CB01', N'Bến Lỗi 0', 1, 0);",
          },
          {
            name: 'Chặn DoSau = -3.5 trên BENCANG',
            sql: "INSERT INTO BENCANG VALUES ('BC903', 'CB01', N'Bến Âm', 1, -3.5);",
          },
          {
            name: 'Chấp nhận MonNuoc = 0.5 (> 0) trên TAU',
            sql: "INSERT INTO TAU VALUES ('IMO9001', N'Tàu Nhỏ', N'Tàu khách', 5000, 0.5);",
          },
          {
            name: 'Chặn mốc biên MonNuoc = 0 trên TAU',
            sql: "INSERT INTO TAU VALUES ('IMO9002', N'Tàu Lỗi 0', N'Tàu khách', 5000, 0);",
          },
          {
            name: 'Chặn UPDATE MonNuoc = -1.0 trên IMO1001',
            sql: "UPDATE TAU SET MonNuoc = -1.0 WHERE SoIMO = 'IMO1001';",
          },
        ],
      },
      {
        id: 'HC12_22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK miền giá trị',
        targetTables: ['CANGBIEN'],
        strictNull: false,
        title: "Ràng buộc loại cảng biển ('Loại 1', 'Loại 2', 'Loại 3')",
        prompt:
          'Loại cảng biển (LoaiCB) chỉ nhận một trong các giá trị ‘Loại 1’, ‘Loại 2’ hoặc ‘Loại 3’.',
        starterSql: '',
        solutionSql: `ALTER TABLE CANGBIEN
ADD CONSTRAINT CK_CANGBIEN_LoaiCB CHECK (LoaiCB IN (N'Loại 1', N'Loại 2', N'Loại 3'));`,
        hint: "Dùng CHECK (LoaiCB IN (N'Loại 1', N'Loại 2', N'Loại 3')) trên bảng CANGBIEN.",
        trapWarning:
          "Đảm bảo có tiền tố Unicode N'...' và gõ đúng dấu nặng: N'Loại 1', N'Loại 2', N'Loại 3'.",
        checkTests: [
          { name: "Chấp nhận LoaiCB = 'Loại 1'", sql: "INSERT INTO CANGBIEN VALUES ('CB911', N'Cảng Test 1', N'Tp.HCM', N'Loại 1');" },
          { name: "Chấp nhận LoaiCB = 'Loại 2'", sql: "INSERT INTO CANGBIEN VALUES ('CB912', N'Cảng Test 2', N'Cần Thơ', N'Loại 2');" },
          { name: "Chấp nhận LoaiCB = 'Loại 3'", sql: "INSERT INTO CANGBIEN VALUES ('CB913', N'Cảng Test 3', N'Cà Mau', N'Loại 3');" },
          { name: "Chặn LoaiCB = 'Loại 4' (ngoài danh mục)", sql: "INSERT INTO CANGBIEN VALUES ('CB914', N'Cảng Test 4', N'Nghệ An', N'Loại 4');" },
          { name: "Chặn LoaiCB không dấu 'Loai 1'", sql: "INSERT INTO CANGBIEN VALUES ('CB915', N'Cảng Sai Dấu', N'Huế', N'Loai 1');" },
          { name: "Chặn UPDATE LoaiCB = 'Đặc biệt' trên CB01", sql: "UPDATE CANGBIEN SET LoaiCB = N'Đặc biệt' WHERE SHCB = 'CB01';" },
        ],
      },
      {
        id: 'HC12_23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER kép (Độ sâu + Overlap)',
        title: 'Trigger FOR INSERT, UPDATE: Kiểm tra MonNuoc <= DoSau và chống trùng khoảng [NgayCap, NgayDi]',
        prompt:
          'Mớn nước của tàu (MonNuoc) không được vượt quá độ sâu cho phép (DoSau) của bến cảng cập vào; đồng thời tại cùng một thời điểm, một tàu chỉ được cập vào tối đa một bến cảng duy nhất (không trùng khoảng [NgayCap, NgayDi]). Hãy viết trigger cho thao tác thêm mới hoặc sửa một lượt cập cảng.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CAPCANG_InsUpd
ON CAPCANG
FOR INSERT, UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN TAU t ON i.SoIMO = t.SoIMO
        JOIN BENCANG bc ON i.MaBC = bc.MaBC
        WHERE t.MonNuoc > bc.DoSau
    )
    BEGIN
        RAISERROR(N'Mớn nước của tàu vượt quá độ sâu cho phép của bến cảng!', 16, 1);
        ROLLBACK TRAN;
        RETURN;
    END;

    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN CAPCANG cc ON i.SoIMO = cc.SoIMO
        WHERE i.MaCap <> cc.MaCap
          AND i.NgayCap <= cc.NgayDi
          AND i.NgayDi >= cc.NgayCap
    )
    BEGIN
        RAISERROR(N'Một tàu không được cập trùng khoảng thời gian [NgayCap, NgayDi] tại nhiều bến!', 16, 1);
        ROLLBACK TRAN;
        RETURN;
    END;
END;`,
        hint: 'Viết 1 Trigger FOR INSERT, UPDATE trên CAPCANG với 2 khối IF EXISTS: (1) JOIN INSERTED - TAU - BENCANG kiểm tra t.MonNuoc > bc.DoSau; (2) JOIN INSERTED i - CAPCANG cc cùng SoIMO, khác MaCap (i.MaCap <> cc.MaCap) kiểm tra giao nhau đoạn đóng: i.NgayCap <= cc.NgayDi AND i.NgayDi >= cc.NgayCap.',
        trapWarning:
          '4 bẫy chí mạng: (1) Mớn nước ĐÚNG BẰNG độ sâu (MonNuoc = DoSau) là HỢP LỆ (chỉ chặn khi >); (2) Quên i.MaCap <> cc.MaCap sẽ tự đụng chính mình trên mọi lệnh INSERT/UPDATE; (3) Quên dấu <= / >= ở giao đoạn đóng [NgayCap, NgayDi] sẽ để lọt trường hợp chạm đúng 1 ngày biên; (4) Hai tàu KHÁC NHAU cập cùng ngày thì hoàn toàn hợp lệ!',
        triggerTests: [
          {
            name: 'Hợp lệ: IMO1001 (MonNuoc=13.5) cập BC06 (DoSau=15.0) vào khoảng ngày không trùng (2025-10-01..2025-10-05)',
            category: 'Đơn dòng hợp lệ',
            actions: ["INSERT INTO CAPCANG VALUES ('CC9001', 'IMO1001', 'BC06', '2025-10-01', '2025-10-05', 0);"],
          },
          {
            name: 'Biên hợp lệ: MonNuoc = DoSau (IMO1002 = 12.0m vào BC04 = 12.0m) và ngày sát kế tiếp không giao nhau (2025-05-05..2025-05-08)',
            category: 'Biên độ sâu = & ngày liền kề',
            actions: ["INSERT INTO CAPCANG VALUES ('CC9002', 'IMO1002', 'BC04', '2025-05-05', '2025-05-08', 0);"],
          },
          {
            name: 'Chặn độ sâu: IMO1001 (MonNuoc=13.5) cập BC04 (DoSau=12.0 < 13.5) dù không trùng ngày -> ROLLBACK',
            category: 'Vi phạm độ sâu',
            actions: ["INSERT INTO CAPCANG VALUES ('CC9003', 'IMO1001', 'BC04', '2025-11-01', '2025-11-04', 0);"],
          },
          {
            name: 'Chặn trùng khoảng: IMO1001 cập BC03 từ 2025-02-03..2025-02-07 (trùng với CC0001: 2025-02-01..2025-02-05) -> ROLLBACK',
            category: 'Vi phạm giao khoảng thời gian',
            actions: ["INSERT INTO CAPCANG VALUES ('CC9004', 'IMO1001', 'BC03', '2025-02-03', '2025-02-07', 0);"],
          },
          {
            name: 'Chặn biên chạm mốc đoạn đóng [NgayCap, NgayDi]: IMO1001 cập đúng ngày đi 2025-02-05..2025-02-09 (chạm CC0001 tại 2025-02-05) -> ROLLBACK',
            category: 'Biên chạm ngày đầu/cuối',
            actions: ["INSERT INTO CAPCANG VALUES ('CC9005', 'IMO1001', 'BC03', '2025-02-05', '2025-02-09', 0);"],
          },
          {
            name: 'UPDATE hợp lệ: Kéo dài ngày đi của CC0001 sang 2025-02-07 (không trùng CC0002, vẫn giữ BC01 đủ độ sâu)',
            category: 'UPDATE hợp lệ (tránh tự đụng)',
            actions: ["UPDATE CAPCANG SET NgayDi = '2025-02-07' WHERE MaCap = 'CC0001';"],
          },
          {
            name: 'Chặn UPDATE độ sâu: Đổi bến của CC0001 (IMO1001 = 13.5m) sang BC02 (DoSau = 10.5m) -> ROLLBACK',
            category: 'Vi phạm UPDATE độ sâu',
            actions: ["UPDATE CAPCANG SET MaBC = 'BC02' WHERE MaCap = 'CC0001';"],
          },
          {
            name: 'Chặn UPDATE trùng khoảng: Dời lịch CC0002 của IMO1001 về 2025-02-04..2025-02-08 (trùng CC0001) -> ROLLBACK',
            category: 'Vi phạm UPDATE trùng khoảng',
            actions: ["UPDATE CAPCANG SET NgayCap = '2025-02-04', NgayDi = '2025-02-08' WHERE MaCap = 'CC0002';"],
          },
          {
            name: 'Batch đa dòng hợp lệ: 2 tàu KHÁC NHAU (IMO1001 & IMO1002) cập cùng khoảng ngày 2025-11-10..2025-11-12',
            category: 'Đa dòng khác tàu',
            actions: [
              "INSERT INTO CAPCANG VALUES ('CC9006', 'IMO1001', 'BC03', '2025-11-10', '2025-11-12', 0), ('CC9007', 'IMO1002', 'BC04', '2025-11-10', '2025-11-12', 0);",
            ],
          },
          {
            name: 'Batch đa dòng tự xung đột: Chèn đồng thời 2 lượt cập giao nhau của CÙNG tàu IMO1003 -> ROLLBACK toàn bộ',
            category: 'Đa dòng tự xung đột',
            actions: [
              "INSERT INTO CAPCANG VALUES ('CC9008', 'IMO1003', 'BC01', '2025-12-01', '2025-12-05', 0), ('CC9009', 'IMO1003', 'BC04', '2025-12-04', '2025-12-08', 0);",
            ],
          },
        ],
      },
      {
        id: 'HC12_31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DATEDIFF + ORDER BY',
        ordered: true,
        title: "Tàu container cập cảng 'Loại 1' năm 2025 neo đậu >= 3 ngày (sắp xếp 2 tiêu chí)",
        prompt:
          'Liệt kê các tàu biển (SoIMO, tên tàu, công suất) có công dụng ‘Tàu container’ đã cập vào các cảng biển ‘Loại 1’ trong năm 2025 với thời gian neo đậu (DATEDIFF(DAY, NgayCap, NgayDi)) từ 3 ngày trở lên. Sắp xếp giảm dần theo tổng công suất, tăng dần theo số IMO.',
        starterSql: '',
        solutionSql: `SELECT DISTINCT t.SoIMO, t.TenTau, t.TongCS
FROM TAU t
JOIN CAPCANG cc ON t.SoIMO = cc.SoIMO
JOIN BENCANG bc ON cc.MaBC = bc.MaBC
JOIN CANGBIEN cb ON bc.SHCB = cb.SHCB
WHERE t.CongDung = N'Tàu container'
  AND cb.LoaiCB = N'Loại 1'
  AND YEAR(cc.NgayCap) = 2025
  AND DATEDIFF(DAY, cc.NgayCap, cc.NgayDi) >= 3
ORDER BY t.TongCS DESC, t.SoIMO ASC;`,
        hint: "Kết 4 bảng TAU - CAPCANG - BENCANG - CANGBIEN, lọc CongDung = N'Tàu container', LoaiCB = N'Loại 1', YEAR(NgayCap) = 2025, DATEDIFF(DAY, NgayCap, NgayDi) >= 3, dùng DISTINCT và ORDER BY t.TongCS DESC, t.SoIMO ASC.",
        trapWarning:
          'Bộ test ẩn có 2 tàu container cùng TongCS = 55000 (bắt buộc sắp xếp phụ SoIMO ASC), có tàu cập cảng Loại 1 đúng 3 ngày (biên >= 3), và có tàu cập 2 lần năm 2025 (quên DISTINCT sẽ lặp dòng)!',
      },
      {
        id: 'HC12_32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP (EXCEPT)',
        ordered: false,
        title: "Cảng biển năm 2025 CHỈ có 'Tàu container' cập vào",
        prompt:
          'Tìm các cảng biển (SHCB, tên cảng) trong năm 2025 chỉ có ‘Tàu container’ cập vào (có ít nhất 1 lượt cập và không có bất kỳ tàu thuộc công dụng nào khác cập vào).',
        starterSql: '',
        solutionSql: `SELECT cb.SHCB, cb.TenCang
FROM CANGBIEN cb
JOIN BENCANG bc ON cb.SHCB = bc.SHCB
JOIN CAPCANG cc ON bc.MaBC = cc.MaBC
JOIN TAU t ON cc.SoIMO = t.SoIMO
WHERE YEAR(cc.NgayCap) = 2025
  AND t.CongDung = N'Tàu container'
EXCEPT
SELECT cb.SHCB, cb.TenCang
FROM CANGBIEN cb
JOIN BENCANG bc ON cb.SHCB = bc.SHCB
JOIN CAPCANG cc ON bc.MaBC = cc.MaBC
JOIN TAU t ON cc.SoIMO = t.SoIMO
WHERE YEAR(cc.NgayCap) = 2025
  AND t.CongDung <> N'Tàu container';`,
        hint: "Lấy tập cảng biển có 'Tàu container' cập năm 2025 rồi EXCEPT tập cảng biển có tàu khác 'Tàu container' cập năm 2025.",
        trapWarning:
          "Nhánh EXCEPT phải có YEAR(cc.NgayCap) = 2025 (bộ test ẩn có cảng chỉ đón Tàu container năm 2025 nhưng từng đón Tàu dầu năm 2024); đồng thời cảng không có lượt cập nào năm 2025 phải bị loại!",
      },
      {
        id: 'HC12_33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION + EXISTS',
        ordered: false,
        title: "Phép chia: Tàu cập TẤT CẢ cảng 'Loại 1' và có bốc dỡ 'Hàng lạnh' năm 2025",
        prompt:
          'Tìm các tàu (SoIMO, tên tàu) đã cập vào tất cả các cảng biển ‘Loại 1’ và trong các lượt cập năm 2025 đã bốc dỡ ít nhất 1 lô hàng thuộc loại ‘Hàng lạnh’.',
        starterSql: '',
        solutionSql: `SELECT t.SoIMO, t.TenTau
FROM TAU t
WHERE EXISTS (
    SELECT 1
    FROM CANGBIEN cb0
    WHERE cb0.LoaiCB = N'Loại 1'
)
  AND NOT EXISTS (
      SELECT 1
      FROM CANGBIEN cb
      WHERE cb.LoaiCB = N'Loại 1'
        AND NOT EXISTS (
            SELECT 1
            FROM CAPCANG cc
            JOIN BENCANG bc ON cc.MaBC = bc.MaBC
            WHERE cc.SoIMO = t.SoIMO
              AND bc.SHCB = cb.SHCB
        )
  )
  AND EXISTS (
      SELECT 1
      FROM CAPCANG cc2
      JOIN CHITIETBD ct ON cc2.MaCap = ct.MaCap
      JOIN LOAIHANG lh ON ct.MaLH = lh.MaLH
      WHERE cc2.SoIMO = t.SoIMO
        AND YEAR(cc2.NgayCap) = 2025
        AND lh.TenLH = N'Hàng lạnh'
  );`,
        hint: "Kết hợp 2 điều kiện trên TAU: (1) Phép chia NOT EXISTS với tập chia CANGBIEN (LoaiCB = N'Loại 1') nối qua BENCANG - CAPCANG; (2) EXISTS lượt cập năm 2025 có bốc dỡ LOAIHANG.TenLH = N'Hàng lạnh'.",
        trapWarning:
          "Bộ test ẩn có tàu cập vào 2 BẾN khác nhau nhưng cùng 1 CẢNG Loại 1 (đếm COUNT(DISTINCT MaBC) sẽ bị lừa — phải chia theo SHCB!) và có tàu bốc dỡ Hàng lạnh ở năm 2024 chứ không phải năm 2025!",
      },
      {
        id: 'HC12_34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY + Fan-Trap',
        ordered: false,
        title: "Thống kê số bến cảng, số tàu khác nhau & tổng khối lượng bốc dỡ năm 2025 của cảng 'Loại 1'",
        prompt:
          'Với mỗi cảng biển ‘Loại 1’, hãy thống kê số lượng bến cảng trực thuộc, số lượt tàu khác nhau (COUNT(DISTINCT SoIMO)) đã cập và tổng khối lượng bốc dỡ (tấn) trong năm 2025. Thông tin hiển thị: SHCB, tên cảng, số bến cảng, số tàu khác nhau, tổng khối lượng.',
        starterSql: '',
        solutionSql: `SELECT
    cb.SHCB,
    cb.TenCang,
    COUNT(DISTINCT bc.MaBC) AS SoBenCang,
    COUNT(DISTINCT cc.SoIMO) AS SoTauKhacNhau,
    ISNULL(SUM(ct.KhoiLuongTan), 0) AS TongKhoiLuong
FROM CANGBIEN cb
LEFT JOIN BENCANG bc ON cb.SHCB = bc.SHCB
LEFT JOIN CAPCANG cc
  ON bc.MaBC = cc.MaBC
  AND YEAR(cc.NgayCap) = 2025
LEFT JOIN CHITIETBD ct ON cc.MaCap = ct.MaCap
WHERE cb.LoaiCB = N'Loại 1'
GROUP BY cb.SHCB, cb.TenCang;`,
        hint: "Dùng chuỗi LEFT JOIN: CANGBIEN -> BENCANG -> CAPCANG (đặt YEAR(cc.NgayCap) = 2025 ở ON!) -> CHITIETBD; lọc cb.LoaiCB = N'Loại 1' ở WHERE; dùng COUNT(DISTINCT bc.MaBC), COUNT(DISTINCT cc.SoIMO) và ISNULL(SUM(ct.KhoiLuongTan), 0).",
        trapWarning:
          'Không dùng COUNT(bc.MaBC) thiếu DISTINCT (sẽ bị nhân bản theo lượt cập và dòng hàng), và phải đặt YEAR(cc.NgayCap) = 2025 ở mệnh đề ON để không làm mất cảng Loại 1 chưa có lượt cập nào trong năm 2025!',
      },
      {
        id: 'HC12_35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'CTE Fan-Trap + TOP WITH TIES',
        ordered: false,
        title: 'Cảng biển có khối lượng > trung bình năm 2025 nhưng tổng phí bốc dỡ ít nhất',
        prompt:
          'Trong các cảng biển có tổng khối lượng bốc dỡ trong năm 2025 lớn hơn mức khối lượng bốc dỡ trung bình của tất cả các cảng biển năm 2025, tìm cảng biển (SHCB, tên cảng) có tổng phí bốc dỡ (TongPhiBocDo) ít nhất.',
        starterSql: '',
        solutionSql: `WITH ThongKeKL AS (
    SELECT
        cb.SHCB,
        cb.TenCang,
        ISNULL(SUM(ct.KhoiLuongTan), 0) AS TongKL
    FROM CANGBIEN cb
    LEFT JOIN BENCANG bc ON cb.SHCB = bc.SHCB
    LEFT JOIN CAPCANG cc
      ON bc.MaBC = cc.MaBC
      AND YEAR(cc.NgayCap) = 2025
    LEFT JOIN CHITIETBD ct ON cc.MaCap = ct.MaCap
    GROUP BY cb.SHCB, cb.TenCang
),
ThongKePhi AS (
    SELECT
        cb.SHCB,
        ISNULL(SUM(cc.TongPhiBocDo), 0) AS TongPhi
    FROM CANGBIEN cb
    LEFT JOIN BENCANG bc ON cb.SHCB = bc.SHCB
    LEFT JOIN CAPCANG cc
      ON bc.MaBC = cc.MaBC
      AND YEAR(cc.NgayCap) = 2025
    GROUP BY cb.SHCB
)
SELECT TOP 1 WITH TIES kl.SHCB, kl.TenCang
FROM ThongKeKL kl
JOIN ThongKePhi p ON kl.SHCB = p.SHCB
WHERE kl.TongKL > (SELECT AVG(TongKL) FROM ThongKeKL)
ORDER BY p.TongPhi ASC;`,
        hint: 'Tách thành 2 CTE độc lập theo SHCB trong năm 2025: ThongKeKL tính ISNULL(SUM(ct.KhoiLuongTan), 0) và ThongKePhi tính ISNULL(SUM(cc.TongPhiBocDo), 0) (tránh nhân bản TongPhiBocDo bởi CHITIETBD!); sau đó lọc TongKL > (SELECT AVG(TongKL) FROM ThongKeKL) và lấy TOP 1 WITH TIES ... ORDER BY TongPhi ASC.',
        trapWarning:
          '2 bẫy siêu khó: (1) Nếu JOIN thẳng CAPCANG với CHITIETBD rồi tính SUM(cc.TongPhiBocDo), một lượt cập có 3 loại hàng sẽ làm TongPhiBocDo bị cộng gấp 3 lần!; (2) Bộ test ẩn có 2 cảng vượt mức trung bình và đồng hạng TongPhi thấp nhất (420 triệu) nên bắt buộc dùng WITH TIES!',
      },
    ],
  },
];
