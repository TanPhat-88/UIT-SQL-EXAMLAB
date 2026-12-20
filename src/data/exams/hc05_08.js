/**
 * Bộ 4 Đề Khó Nâng Cao Hardcore UIT (HC05 – HC08):
 * - ĐỀ HC05 (QLDA): Quản lý dự án công ty phần mềm (Circular FK + Composite FK)
 * - ĐỀ HC06 (QLTX): Quản lý cho thuê xe tự lái (DATEDIFF CHECK + Trigger trùng lịch)
 * - ĐỀ HC07 (QLTM): Quản lý sàn thương mại điện tử (Multi-table CHECK + Trigger tồn kho đa dòng)
 * - ĐỀ HC08 (QLSK): Quản lý tổ chức sự kiện và hội nghị (Trigger sức chứa + trùng lịch)
 */

export const EXAMS = [
  // =========================================================================
  // ĐỀ HC05 — QLDA (Quản lý dự án công ty phần mềm)
  // =========================================================================
  {
    id: 'HC05',
    code: 'ĐỀ HC05',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý dự án công ty phần mềm',
    dbName: 'QLDA',
    highlights: [
      'Khóa ngoại vòng PHONGBAN ↔ NHANVIEN & Khóa ngoại tổ hợp PHANCONG → GIAIDOAN',
      'CHECK tuổi vào làm ≥ 18 & Lead lương ≥ 35 triệu',
      'Trigger UPDATE Trưởng phòng trực thuộc đúng phòng & Senior/Lead',
      'EXCEPT chỉ dùng Java Chính, Phép chia DA001 & Fan-trap giờ công',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC05_QLDA.pdf',
    schema: {
      id: 'QLDA',
      name: 'Quản lý dự án công ty phần mềm (QLDA)',
      description:
        'Lưu trữ thông tin phòng ban (khóa ngoại vòng với nhân viên trưởng phòng), nhân viên kỹ thuật, dự án phần mềm, giai đoạn dự án, phân công nhân viên theo khóa ngoại tổ hợp và công nghệ sử dụng.',
      leafTables: ['PHANCONG', 'CONGNGHE'],
      derivedColumns: [],
      tables: [
        {
          name: 'PHONGBAN',
          description: 'Lưu trữ thông tin Phòng ban — có khóa ngoại vòng với NHANVIEN',
          columns: [
            { name: 'MaPB', type: 'char(5)', pk: true, desc: 'Mã phòng ban' },
            { name: 'TenPB', type: 'nvarchar(50)', desc: 'Tên phòng ban' },
            {
              name: 'MaTruongPhong',
              type: 'char(5)',
              fk: 'NHANVIEN(MaNV)',
              desc: 'Mã nhân viên trưởng phòng (FK -> NHANVIEN)',
            },
            { name: 'NgayNhanChuc', type: 'smalldatetime', desc: 'Ngày nhận chức trưởng phòng' },
          ],
        },
        {
          name: 'NHANVIEN',
          description: 'Lưu trữ thông tin Nhân viên kỹ thuật',
          columns: [
            { name: 'MaNV', type: 'char(5)', pk: true, desc: 'Mã nhân viên' },
            { name: 'HoTenNV', type: 'nvarchar(50)', desc: 'Họ tên nhân viên' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'NgayVaoLam', type: 'smalldatetime', desc: 'Ngày vào làm' },
            { name: 'CapBac', type: 'nvarchar(20)', desc: 'Cấp bậc (Junior, Middle, Senior, Lead)' },
            { name: 'Luong', type: 'money', desc: 'Mức lương tháng (VNĐ)' },
            {
              name: 'MaPB',
              type: 'char(5)',
              fk: 'PHONGBAN(MaPB)',
              desc: 'Mã phòng ban trực thuộc (FK -> PHONGBAN)',
            },
          ],
        },
        {
          name: 'DUAN',
          description: 'Lưu trữ thông tin Dự án phần mềm',
          columns: [
            { name: 'MaDA', type: 'char(5)', pk: true, desc: 'Mã dự án' },
            { name: 'TenDA', type: 'nvarchar(100)', desc: 'Tên dự án' },
            {
              name: 'MaPBChuTri',
              type: 'char(5)',
              fk: 'PHONGBAN(MaPB)',
              desc: 'Mã phòng ban chủ trì dự án',
            },
            { name: 'NgayBD', type: 'smalldatetime', desc: 'Ngày bắt đầu dự án' },
            { name: 'NgayKT', type: 'smalldatetime', desc: 'Ngày kết thúc dự án' },
            { name: 'NganSach', type: 'money', desc: 'Ngân sách dự án (VNĐ)' },
            {
              name: 'TrangThaiDA',
              type: 'nvarchar(20)',
              desc: 'Trạng thái (Đang chạy, Hoàn thành, Tạm dừng)',
            },
          ],
        },
        {
          name: 'GIAIDOAN',
          description: 'Lưu trữ thông tin Giai đoạn của từng dự án',
          columns: [
            { name: 'MaDA', type: 'char(5)', pk: true, fk: 'DUAN(MaDA)', desc: 'Mã dự án' },
            { name: 'MaGD', type: 'char(5)', pk: true, desc: 'Mã giai đoạn (GD01, GD02,...)' },
            {
              name: 'TenGD',
              type: 'nvarchar(50)',
              desc: 'Tên giai đoạn (Phân tích, Thiết kế, Lập trình, Kiểm thử)',
            },
            { name: 'SoGioDuKien', type: 'float', desc: 'Số giờ công dự kiến cho giai đoạn' },
          ],
        },
        {
          name: 'PHANCONG',
          description: 'Lưu trữ thông tin Phân công nhân viên vào giai đoạn — FK tổ hợp',
          columns: [
            {
              name: 'MaNV',
              type: 'char(5)',
              pk: true,
              fk: 'NHANVIEN(MaNV)',
              desc: 'Mã nhân viên được phân công',
            },
            {
              name: 'MaDA',
              type: 'char(5)',
              pk: true,
              fk: 'DUAN(MaDA)',
              desc: 'Mã dự án (cùng MaGD tham chiếu GIAIDOAN)',
            },
            {
              name: 'MaGD',
              type: 'char(5)',
              pk: true,
              fk: 'GIAIDOAN(MaGD)',
              desc: 'Mã giai đoạn (cùng MaDA tham chiếu GIAIDOAN)',
            },
            { name: 'VaiTro', type: 'nvarchar(20)', desc: 'Vai trò (Developer, Tester, BA, PM)' },
            { name: 'SoGioThucTe', type: 'float', desc: 'Số giờ công đã thực hiện' },
          ],
        },
        {
          name: 'CONGNGHE',
          description: 'Lưu trữ thông tin Công nghệ sử dụng trong dự án',
          columns: [
            { name: 'MaDA', type: 'char(5)', pk: true, fk: 'DUAN(MaDA)', desc: 'Mã dự án' },
            {
              name: 'TenCN',
              type: 'nvarchar(30)',
              pk: true,
              desc: 'Tên công nghệ (SQL Server, React, Java, Python,...)',
            },
            { name: 'MucDo', type: 'nvarchar(15)', desc: 'Mức độ sử dụng (Chính, Phụ)' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE PHONGBAN (
    MaPB char(5) PRIMARY KEY,
    TenPB nvarchar(50),
    MaTruongPhong char(5),
    NgayNhanChuc smalldatetime
);

CREATE TABLE NHANVIEN (
    MaNV char(5) PRIMARY KEY,
    HoTenNV nvarchar(50),
    NgaySinh smalldatetime,
    NgayVaoLam smalldatetime,
    CapBac nvarchar(20),
    Luong money,
    MaPB char(5),
    FOREIGN KEY (MaPB) REFERENCES PHONGBAN(MaPB)
);

ALTER TABLE PHONGBAN
ADD CONSTRAINT FK_PHONGBAN_TruongPhong
FOREIGN KEY (MaTruongPhong) REFERENCES NHANVIEN(MaNV);

CREATE TABLE DUAN (
    MaDA char(5) PRIMARY KEY,
    TenDA nvarchar(100),
    MaPBChuTri char(5),
    NgayBD smalldatetime,
    NgayKT smalldatetime,
    NganSach money,
    TrangThaiDA nvarchar(20),
    FOREIGN KEY (MaPBChuTri) REFERENCES PHONGBAN(MaPB)
);

CREATE TABLE GIAIDOAN (
    MaDA char(5),
    MaGD char(5),
    TenGD nvarchar(50),
    SoGioDuKien float,
    PRIMARY KEY (MaDA, MaGD),
    FOREIGN KEY (MaDA) REFERENCES DUAN(MaDA)
);

CREATE TABLE PHANCONG (
    MaNV char(5),
    MaDA char(5),
    MaGD char(5),
    VaiTro nvarchar(20),
    SoGioThucTe float,
    PRIMARY KEY (MaNV, MaDA, MaGD),
    FOREIGN KEY (MaNV) REFERENCES NHANVIEN(MaNV),
    FOREIGN KEY (MaDA, MaGD) REFERENCES GIAIDOAN(MaDA, MaGD)
);

CREATE TABLE CONGNGHE (
    MaDA char(5),
    TenCN nvarchar(30),
    MucDo nvarchar(15),
    PRIMARY KEY (MaDA, TenCN),
    FOREIGN KEY (MaDA) REFERENCES DUAN(MaDA)
);`,
      sampleSeedSql: `INSERT INTO PHONGBAN VALUES
  ('PB01', N'Phát triển sản phẩm', NULL, NULL),
  ('PB02', N'Kỹ thuật dữ liệu', NULL, NULL),
  ('PB03', N'Kiểm thử chất lượng', NULL, NULL),
  ('PB04', N'Nghiên cứu AI', NULL, NULL);

INSERT INTO NHANVIEN VALUES
  ('NV01', N'Nguyễn Minh Quân', '1990-03-15', '2018-06-01', N'Lead', 42000000, 'PB01'),
  ('NV02', N'Trần Thị Lan', '1998-07-20', '2021-02-15', N'Middle', 22000000, 'PB01'),
  ('NV03', N'Lê Hoàng Nam', '1995-11-10', '2020-08-01', N'Senior', 32000000, 'PB01'),
  ('NV04', N'Phạm Quốc Bảo', '1992-01-25', '2019-04-10', N'Senior', 34000000, 'PB02'),
  ('NV05', N'Võ Thị Mai', '1999-05-12', '2022-09-01', N'Junior', 15000000, 'PB02'),
  ('NV06', N'Đặng Văn Hùng', '1989-09-08', '2017-03-20', N'Lead', 40000000, 'PB03'),
  ('NV07', N'Bùi Thu Trang', '2000-04-18', '2023-07-01', N'Junior', 14000000, 'PB03');

UPDATE PHONGBAN SET MaTruongPhong = 'NV01', NgayNhanChuc = '2021-01-01' WHERE MaPB = 'PB01';
UPDATE PHONGBAN SET MaTruongPhong = 'NV04', NgayNhanChuc = '2022-05-01' WHERE MaPB = 'PB02';
UPDATE PHONGBAN SET MaTruongPhong = 'NV06', NgayNhanChuc = '2020-03-15' WHERE MaPB = 'PB03';

INSERT INTO DUAN VALUES
  ('DA001', N'Hệ thống Ngân hàng số', 'PB01', '2025-01-10', '2025-09-30', 850000000, N'Hoàn thành'),
  ('DA002', N'Nền tảng Thương mại B2B', 'PB02', '2025-02-15', '2025-11-20', 620000000, N'Hoàn thành'),
  ('DA003', N'Cổng Dịch vụ công trực tuyến', 'PB01', '2025-04-01', '2025-12-15', 480000000, N'Đang chạy'),
  ('DA004', N'Kho dữ liệu Phân tích', 'PB02', '2024-03-01', '2024-11-30', 700000000, N'Hoàn thành'),
  ('DA005', N'Ứng dụng Học trực tuyến', 'PB03', '2025-05-01', '2025-10-30', 550000000, N'Hoàn thành');

INSERT INTO GIAIDOAN VALUES
  ('DA001', 'GD01', N'Phân tích', 80),
  ('DA001', 'GD02', N'Lập trình', 160),
  ('DA001', 'GD03', N'Kiểm thử', 60),
  ('DA002', 'GD01', N'Phân tích', 60),
  ('DA002', 'GD02', N'Lập trình', 120),
  ('DA003', 'GD01', N'Thiết kế', 50),
  ('DA003', 'GD02', N'Lập trình', 100),
  ('DA004', 'GD01', N'Phân tích', 100),
  ('DA005', 'GD01', N'Lập trình', 100),
  ('DA005', 'GD02', N'Kiểm thử', 50);

INSERT INTO CONGNGHE VALUES
  ('DA001', N'Java', N'Chính'),
  ('DA001', N'SQL Server', N'Phụ'),
  ('DA002', N'Java', N'Chính'),
  ('DA002', N'React', N'Phụ'),
  ('DA003', N'Python', N'Chính'),
  ('DA003', N'Java', N'Phụ'),
  ('DA004', N'SQL Server', N'Chính'),
  ('DA005', N'Java', N'Chính');

INSERT INTO PHANCONG VALUES
  ('NV01', 'DA001', 'GD01', N'PM', 90),
  ('NV01', 'DA001', 'GD02', N'Developer', 110),
  ('NV01', 'DA001', 'GD03', N'PM', 40),
  ('NV02', 'DA001', 'GD01', N'BA', 40),
  ('NV02', 'DA001', 'GD02', N'Developer', 80),
  ('NV02', 'DA002', 'GD02', N'Developer', 90),
  ('NV03', 'DA001', 'GD01', N'Developer', 30),
  ('NV03', 'DA001', 'GD02', N'Developer', 60),
  ('NV03', 'DA001', 'GD03', N'Tester', 50),
  ('NV03', 'DA003', 'GD02', N'Developer', 110),
  ('NV04', 'DA002', 'GD01', N'PM', 70),
  ('NV04', 'DA002', 'GD02', N'Developer', 60),
  ('NV04', 'DA001', 'GD02', N'Developer', 70),
  ('NV05', 'DA004', 'GD01', N'Developer', 90),
  ('NV05', 'DA005', 'GD01', N'Developer', 110),
  ('NV06', 'DA005', 'GD02', N'Tester', 60),
  ('NV06', 'DA001', 'GD03', N'Tester', 40);`,
      hiddenSeedSql: `INSERT INTO PHONGBAN VALUES
  ('PB01', N'Phát triển sản phẩm', NULL, NULL),
  ('PB02', N'Kỹ thuật dữ liệu', NULL, NULL),
  ('PB03', N'Kiểm thử chất lượng', NULL, NULL),
  ('PB04', N'Nghiên cứu AI', NULL, NULL),
  ('PB05', N'Hạ tầng đám mây', NULL, NULL);

INSERT INTO NHANVIEN VALUES
  ('NV01', N'Nguyễn Minh Quân', '1990-03-15', '2018-06-01', N'Lead', 45000000, 'PB01'),
  ('NV02', N'Trần Thị Lan', '1998-07-20', '2021-02-15', N'Middle', 22000000, 'PB01'),
  ('NV03', N'Lê Hoàng Nam', '1995-11-10', '2020-08-01', N'Senior', 33000000, 'PB01'),
  ('NV04', N'Đỗ Quang Minh', '1997-02-14', '2021-09-01', N'Middle', 24000000, 'PB01'),
  ('NV05', N'Phạm Quốc Bảo', '1992-01-25', '2019-04-10', N'Senior', 34000000, 'PB02'),
  ('NV06', N'Võ Thị Mai', '1999-05-12', '2022-09-01', N'Junior', 15000000, 'PB02'),
  ('NV07', N'Huỳnh Tấn Lộc', '1994-06-30', '2020-01-15', N'Senior', 31000000, 'PB02'),
  ('NV08', N'Đặng Văn Hùng', '1989-09-08', '2017-03-20', N'Lead', 40000000, 'PB03'),
  ('NV09', N'Bùi Thu Trang', '2000-04-18', '2023-07-01', N'Junior', 14000000, 'PB03'),
  ('NV10', N'Phan Gia Khánh', '1991-12-01', '2019-10-01', N'Lead', 35000000, 'PB04');

UPDATE PHONGBAN SET MaTruongPhong = 'NV01', NgayNhanChuc = '2021-01-01' WHERE MaPB = 'PB01';
UPDATE PHONGBAN SET MaTruongPhong = 'NV05', NgayNhanChuc = '2022-05-01' WHERE MaPB = 'PB02';
UPDATE PHONGBAN SET MaTruongPhong = 'NV08', NgayNhanChuc = '2020-03-15' WHERE MaPB = 'PB03';
UPDATE PHONGBAN SET MaTruongPhong = 'NV10', NgayNhanChuc = '2023-01-01' WHERE MaPB = 'PB04';

INSERT INTO DUAN VALUES
  ('DA001', N'Hệ thống Ngân hàng số', 'PB01', '2025-01-10', '2025-08-30', 900000000, N'Hoàn thành'),
  ('DA002', N'Nền tảng Thương mại B2B', 'PB02', '2025-02-15', '2025-10-20', 650000000, N'Hoàn thành'),
  ('DA003', N'Cổng Thanh toán Biên 500M', 'PB03', '2025-03-01', '2025-09-15', 500000000, N'Hoàn thành'),
  ('DA004', N'Hệ thống ERP Doanh nghiệp', 'PB01', '2025-04-01', '2025-11-30', 780000000, N'Hoàn thành'),
  ('DA005', N'Cổng Dịch vụ công AI', 'PB04', '2025-05-01', '2025-12-20', 600000000, N'Đang chạy'),
  ('DA006', N'Kho dữ liệu 2024', 'PB02', '2024-02-01', '2024-11-30', 800000000, N'Hoàn thành'),
  ('DA007', N'Ứng dụng Nội bộ Không CN', 'PB03', '2025-06-01', '2025-11-15', 520000000, N'Tạm dừng');

INSERT INTO GIAIDOAN VALUES
  ('DA001', 'GD01', N'Phân tích', 80),
  ('DA001', 'GD02', N'Lập trình', 140),
  ('DA001', 'GD03', N'Kiểm thử', 60),
  ('DA002', 'GD01', N'Phân tích', 70),
  ('DA002', 'GD02', N'Lập trình', 100),
  ('DA002', 'GD03', N'Kiểm thử', 50),
  ('DA003', 'GD01', N'Lập trình', 100),
  ('DA003', 'GD02', N'Kiểm thử', 100),
  ('DA004', 'GD01', N'Phân tích', 50),
  ('DA004', 'GD02', N'Thiết kế', 50),
  ('DA004', 'GD03', N'Lập trình', 50),
  ('DA005', 'GD01', N'Lập trình', 120),
  ('DA006', 'GD01', N'Lập trình', 100),
  ('DA007', 'GD01', N'Phân tích', 80);

INSERT INTO CONGNGHE VALUES
  ('DA001', N'Java', N'Chính'),
  ('DA001', N'SQL Server', N'Phụ'),
  ('DA002', N'Java', N'Chính'),
  ('DA002', N'React', N'Phụ'),
  ('DA003', N'Python', N'Chính'),
  ('DA003', N'Java', N'Phụ'),
  ('DA004', N'Java', N'Chính'),
  ('DA005', N'Python', N'Chính'),
  ('DA006', N'SQL Server', N'Chính');

INSERT INTO PHANCONG VALUES
  -- DA001 (DuKien=280): ThucTe=330 (>280), 4 distinct NVs (NV01, NV02, NV03, NV05) -> TIED MAX!
  ('NV01', 'DA001', 'GD01', N'PM', 50),
  ('NV01', 'DA001', 'GD02', N'Developer', 60),
  ('NV01', 'DA001', 'GD03', N'PM', 40),
  ('NV02', 'DA001', 'GD01', N'BA', 30),
  ('NV02', 'DA001', 'GD02', N'Developer', 40),
  ('NV03', 'DA001', 'GD01', N'Developer', 20),
  ('NV03', 'DA001', 'GD02', N'Developer', 30),
  ('NV03', 'DA001', 'GD03', N'Tester', 20),
  ('NV05', 'DA001', 'GD01', N'Developer', 10),
  ('NV05', 'DA001', 'GD02', N'Developer', 20),
  ('NV05', 'DA001', 'GD03', N'Tester', 10),
  -- DA002 (DuKien=220): ThucTe=250 (>220), 4 distinct NVs (NV02, NV04, NV06, NV08) -> TIED MAX & Fan-trap on GD02!
  ('NV02', 'DA002', 'GD02', N'Developer', 70),
  ('NV02', 'DA002', 'GD03', N'Tester', 40),
  ('NV04', 'DA002', 'GD02', N'Developer', 50),
  ('NV06', 'DA002', 'GD02', N'Developer', 45),
  ('NV08', 'DA002', 'GD01', N'PM', 45),
  -- DA003 (DuKien=200): ThucTe=200 (EXACT EQUAL, NOT >200!), 5 distinct NVs (bẫy quên >) & NganSach=500M (bẫy Q3.1)
  ('NV04', 'DA003', 'GD01', N'Developer', 40),
  ('NV06', 'DA003', 'GD01', N'Developer', 40),
  ('NV07', 'DA003', 'GD01', N'Developer', 40),
  ('NV08', 'DA003', 'GD02', N'Tester', 40),
  ('NV09', 'DA003', 'GD02', N'Tester', 40),
  -- DA004 (DuKien=150): ThucTe=180 (>150), 1 distinct NV works 3 stages (NV09: COUNT=3 vs DISTINCT=1!)
  ('NV09', 'DA004', 'GD01', N'Developer', 60),
  ('NV09', 'DA004', 'GD02', N'Developer', 60),
  ('NV09', 'DA004', 'GD03', N'Developer', 60),
  -- DA005 (DuKien=120): ThucTe=90 (not overrun), NV03 on Python project -> loại NV03 khỏi Q3.2!
  ('NV03', 'DA005', 'GD01', N'Developer', 90),
  -- DA006 (2024, 800M, PB02): NV10 (PB04) là Developer ở năm 2024 -> loại khỏi Q3.1!
  ('NV10', 'DA006', 'GD01', N'Developer', 80),
  -- DA007 (không có CONGNGHE): NV07 tham gia -> loại NV07 khỏi Q3.2!
  ('NV07', 'DA007', 'GD01', N'Developer', 60);`,
      zeroInjectSql: `INSERT INTO PHONGBAN VALUES ('PB901', N'Phòng Bảo mật mới', NULL, NULL);
INSERT INTO NHANVIEN VALUES ('NV901', N'Lâm Văn Trống', '1999-01-10', '2024-01-01', N'Junior', 15000000, 'PB01');
INSERT INTO DUAN VALUES ('DA901', N'Dự án Chờ triển khai', 'PB901', '2025-11-01', '2025-12-30', 300000000, N'Tạm dừng');`,
    },
    questions: [
      {
        id: 'HC05_1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý dự án công ty phần mềm (QLDA)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLDA gồm 6 quan hệ: PHONGBAN, NHANVIEN, DUAN, GIAIDOAN, PHANCONG và CONGNGHE theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính và khóa ngoại (lưu ý: khóa ngoại vòng giữa PHONGBAN.MaTruongPhong và NHANVIEN.MaPB cần thêm bằng ALTER TABLE, và khóa ngoại tổ hợp PHANCONG(MaDA, MaGD) tham chiếu GIAIDOAN(MaDA, MaGD)).',
        starterSql: '',
        solutionSql: `CREATE TABLE PHONGBAN (
    MaPB char(5) PRIMARY KEY,
    TenPB nvarchar(50),
    MaTruongPhong char(5),
    NgayNhanChuc smalldatetime
);

CREATE TABLE NHANVIEN (
    MaNV char(5) PRIMARY KEY,
    HoTenNV nvarchar(50),
    NgaySinh smalldatetime,
    NgayVaoLam smalldatetime,
    CapBac nvarchar(20),
    Luong money,
    MaPB char(5) FOREIGN KEY REFERENCES PHONGBAN(MaPB)
);

ALTER TABLE PHONGBAN
ADD CONSTRAINT FK_PHONGBAN_TruongPhong
FOREIGN KEY (MaTruongPhong) REFERENCES NHANVIEN(MaNV);

CREATE TABLE DUAN (
    MaDA char(5) PRIMARY KEY,
    TenDA nvarchar(100),
    MaPBChuTri char(5) FOREIGN KEY REFERENCES PHONGBAN(MaPB),
    NgayBD smalldatetime,
    NgayKT smalldatetime,
    NganSach money,
    TrangThaiDA nvarchar(20)
);

CREATE TABLE GIAIDOAN (
    MaDA char(5) FOREIGN KEY REFERENCES DUAN(MaDA),
    MaGD char(5),
    TenGD nvarchar(50),
    SoGioDuKien float,
    PRIMARY KEY (MaDA, MaGD)
);

CREATE TABLE PHANCONG (
    MaNV char(5) FOREIGN KEY REFERENCES NHANVIEN(MaNV),
    MaDA char(5),
    MaGD char(5),
    VaiTro nvarchar(20),
    SoGioThucTe float,
    PRIMARY KEY (MaNV, MaDA, MaGD),
    FOREIGN KEY (MaDA, MaGD) REFERENCES GIAIDOAN(MaDA, MaGD)
);

CREATE TABLE CONGNGHE (
    MaDA char(5) FOREIGN KEY REFERENCES DUAN(MaDA),
    TenCN nvarchar(30),
    MucDo nvarchar(15),
    PRIMARY KEY (MaDA, TenCN)
);`,
        hint: 'Tạo PHONGBAN trước (chưa gắn FK cho MaTruongPhong), tạo NHANVIEN có FK MaPB -> PHONGBAN, sau đó dùng ALTER TABLE PHONGBAN ADD CONSTRAINT ... FOREIGN KEY (MaTruongPhong) REFERENCES NHANVIEN(MaNV). Bảng PHANCONG dùng khóa ngoại tổ hợp FOREIGN KEY (MaDA, MaGD) REFERENCES GIAIDOAN(MaDA, MaGD).',
        trapWarning:
          'Không thể tham chiếu NHANVIEN ngay trong lệnh CREATE TABLE PHONGBAN khi NHANVIEN chưa tồn tại; và trên PHANCONG không được tách thành 2 khóa ngoại đơn rời rạc thay vì khóa ngoại tổ hợp (MaDA, MaGD) -> GIAIDOAN(MaDA, MaGD)!',
      },
      {
        id: 'HC05_21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['NHANVIEN'],
        strictNull: false,
        title: "Ràng buộc tuổi vào làm ≥ 18 và cấp bậc 'Lead' lương ≥ 35,000,000 VNĐ",
        prompt:
          'Nhân viên phải đủ 18 tuổi trở lên (tính theo năm) vào thời điểm vào làm (YEAR(NgayVaoLam) - YEAR(NgaySinh) >= 18); đồng thời nếu cấp bậc là ‘Lead’ thì lương phải từ 35,000,000 VNĐ trở lên.',
        starterSql: '',
        solutionSql: `ALTER TABLE NHANVIEN
ADD CONSTRAINT CK_NHANVIEN_Tuoi_Luong
CHECK (
    YEAR(NgayVaoLam) - YEAR(NgaySinh) >= 18
    AND (CapBac <> N'Lead' OR Luong >= 35000000)
);`,
        hint: "Biến phép kéo theo 'Nếu A thì B' thành (NOT A OR B): (CapBac <> N'Lead' OR Luong >= 35000000), kết hợp AND với YEAR(NgayVaoLam) - YEAR(NgaySinh) >= 18.",
        trapWarning:
          "Nếu viết sai thành (CapBac = N'Lead' AND Luong >= 35000000) sẽ chặn nhầm toàn bộ nhân viên Junior/Middle/Senior! Đồng thời mốc biên 'từ 35,000,000 trở lên' là >= 35000000.",
        checkTests: [
          {
            name: 'Chấp nhận mốc biên đủ 18 tuổi theo năm (2025 - 2007 = 18)',
            sql: "INSERT INTO NHANVIEN VALUES ('NV901', N'Nguyễn Văn Biên', '2007-12-31', '2025-01-01', N'Junior', 12000000, 'PB01');",
          },
          {
            name: 'Chặn nhân viên mới 17 tuổi theo năm (2025 - 2008 = 17)',
            sql: "INSERT INTO NHANVIEN VALUES ('NV902', N'Trần Văn Nhỏ', '2008-01-01', '2025-12-31', N'Junior', 15000000, 'PB01');",
          },
          {
            name: "Chấp nhận mốc biên Lead có lương đúng 35,000,000 VNĐ",
            sql: "INSERT INTO NHANVIEN VALUES ('NV903', N'Lê Minh Lead', '1992-05-10', '2020-01-01', N'Lead', 35000000, 'PB01');",
          },
          {
            name: "Chặn Lead có lương 34,999,999 VNĐ (< 35,000,000)",
            sql: "INSERT INTO NHANVIEN VALUES ('NV904', N'Phạm Thiếu Lương', '1992-05-10', '2020-01-01', N'Lead', 34999999, 'PB01');",
          },
          {
            name: "Chấp nhận Senior có lương 28,000,000 VNĐ (< 35 triệu vẫn hợp lệ)",
            sql: "INSERT INTO NHANVIEN VALUES ('NV905', N'Võ Văn Senior', '1994-06-15', '2020-01-01', N'Senior', 28000000, 'PB02');",
          },
          {
            name: "Chặn UPDATE thăng chức NV02 (lương 22 triệu) lên Lead mà không tăng lương",
            sql: "UPDATE NHANVIEN SET CapBac = N'Lead' WHERE MaNV = 'NV02';",
          },
          {
            name: "Chấp nhận UPDATE thăng chức NV02 lên Lead kèm lương 36,000,000 VNĐ",
            sql: "UPDATE NHANVIEN SET CapBac = N'Lead', Luong = 36000000 WHERE MaNV = 'NV02';",
          },
        ],
      },
      {
        id: 'HC05_22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['PHANCONG'],
        strictNull: false,
        title: "Ràng buộc vai trò phân công ('Developer', 'Tester', 'BA', 'PM')",
        prompt:
          'Vai trò trong bảng phân công (VaiTro) chỉ nhận một trong các giá trị ‘Developer’, ‘Tester’, ‘BA’ hoặc ‘PM’.',
        starterSql: '',
        solutionSql: `ALTER TABLE PHANCONG
ADD CONSTRAINT CK_PHANCONG_VaiTro
CHECK (VaiTro IN (N'Developer', N'Tester', N'BA', N'PM'));`,
        hint: "Dùng CHECK (VaiTro IN (N'Developer', N'Tester', N'BA', N'PM')) trên bảng PHANCONG.",
        trapWarning:
          'Đảm bảo viết đúng chính tả và chữ hoa/thường theo đặc tả: Developer, Tester, BA, PM.',
        checkTests: [
          {
            name: "Chấp nhận VaiTro = 'Developer'",
            sql: "INSERT INTO PHANCONG VALUES ('NV07', 'DA001', 'GD01', N'Developer', 20);",
          },
          {
            name: "Chấp nhận VaiTro = 'Tester'",
            sql: "INSERT INTO PHANCONG VALUES ('NV07', 'DA001', 'GD02', N'Tester', 25);",
          },
          {
            name: "Chấp nhận VaiTro = 'BA'",
            sql: "INSERT INTO PHANCONG VALUES ('NV07', 'DA001', 'GD03', N'BA', 15);",
          },
          {
            name: "Chấp nhận VaiTro = 'PM'",
            sql: "INSERT INTO PHANCONG VALUES ('NV07', 'DA002', 'GD01', N'PM', 10);",
          },
          {
            name: "Chặn VaiTro = 'DevOps' (ngoài danh mục)",
            sql: "INSERT INTO PHANCONG VALUES ('NV07', 'DA002', 'GD02', N'DevOps', 30);",
          },
          {
            name: "Chặn UPDATE VaiTro = 'QA' trên bản ghi đang tồn tại",
            sql: "UPDATE PHANCONG SET VaiTro = N'QA' WHERE MaNV = 'NV01' AND MaDA = 'DA001' AND MaGD = 'GD01';",
          },
        ],
      },
      {
        id: 'HC05_23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger UPDATE PHONGBAN: Trưởng phòng cùng phòng ban & Senior/Lead',
        prompt:
          'Trưởng phòng của một phòng ban (MaTruongPhong) bắt buộc phải là nhân viên trực thuộc chính phòng ban đó (NHANVIEN.MaPB = PHONGBAN.MaPB) và có cấp bậc là ‘Senior’ hoặc ‘Lead’. Hãy viết trigger để tạo ràng buộc trên cho thao tác sửa thông tin phòng ban.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_PHONGBAN_Update_TruongPhong
ON PHONGBAN
FOR UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        WHERE i.MaTruongPhong IS NOT NULL
          AND NOT EXISTS (
              SELECT 1
              FROM NHANVIEN nv
              WHERE nv.MaNV = i.MaTruongPhong
                AND nv.MaPB = i.MaPB
                AND nv.CapBac IN (N'Senior', N'Lead')
          )
    )
    BEGIN
        RAISERROR(N'Trưởng phòng phải là nhân viên Senior/Lead trực thuộc chính phòng ban đó!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: "Viết Trigger FOR UPDATE trên bảng PHONGBAN, kiểm tra mọi dòng có i.MaTruongPhong IS NOT NULL trong bảng ảo INSERTED: nhân viên tương ứng phải có nv.MaPB = i.MaPB và nv.CapBac IN (N'Senior', N'Lead').",
        trapWarning:
          'Cẩn thận 2 bẫy: (1) Cho phép gán MaTruongPhong = NULL khi phòng ban tạm khuyết trưởng phòng; (2) Dùng tập hợp INSERTED thay vì biến đơn @MaTP để xử lý đúng câu lệnh UPDATE nhiều phòng ban cùng lúc!',
        triggerTests: [
          {
            name: 'Đổi trưởng phòng PB01 sang NV03 (Senior cùng phòng PB01) -> Hợp lệ',
            category: 'Đơn dòng hợp lệ',
            actions: ["UPDATE PHONGBAN SET MaTruongPhong = 'NV03', NgayNhanChuc = '2025-06-01' WHERE MaPB = 'PB01';"],
          },
          {
            name: 'Gán MaTruongPhong = NULL cho PB02 (khuyết trưởng phòng) -> Hợp lệ',
            category: 'Biên NULL hợp lệ',
            actions: ["UPDATE PHONGBAN SET MaTruongPhong = NULL, NgayNhanChuc = NULL WHERE MaPB = 'PB02';"],
          },
          {
            name: 'Chặn bổ nhiệm NV02 (Middle cùng phòng PB01) làm trưởng phòng PB01',
            category: 'Vi phạm cấp bậc',
            actions: ["UPDATE PHONGBAN SET MaTruongPhong = 'NV02' WHERE MaPB = 'PB01';"],
          },
          {
            name: 'Chặn bổ nhiệm NV07 (Junior cùng phòng PB03) làm trưởng phòng PB03',
            category: 'Vi phạm cấp bậc',
            actions: ["UPDATE PHONGBAN SET MaTruongPhong = 'NV07' WHERE MaPB = 'PB03';"],
          },
          {
            name: 'Chặn bổ nhiệm NV04 (Senior nhưng thuộc PB02) làm trưởng phòng PB01',
            category: 'Vi phạm khác phòng ban',
            actions: ["UPDATE PHONGBAN SET MaTruongPhong = 'NV04' WHERE MaPB = 'PB01';"],
          },
          {
            name: 'Batch UPDATE 2 phòng ban cùng hợp lệ (PB01 -> NV03 Senior, PB03 -> NULL)',
            category: 'Đa dòng hợp lệ',
            actions: [
              "UPDATE PHONGBAN SET MaTruongPhong = CASE MaPB WHEN 'PB01' THEN 'NV03' WHEN 'PB03' THEN NULL END WHERE MaPB IN ('PB01', 'PB03');",
            ],
          },
          {
            name: 'Batch UPDATE 2 phòng ban: PB01 hợp lệ (NV03) + PB02 vi phạm (NV05 Junior) -> ROLLBACK toàn bộ',
            category: 'Đa dòng hỗn hợp (Rollback)',
            actions: [
              "UPDATE PHONGBAN SET MaTruongPhong = CASE MaPB WHEN 'PB01' THEN 'NV03' WHEN 'PB02' THEN 'NV05' END WHERE MaPB IN ('PB01', 'PB02');",
            ],
          },
        ],
      },
      {
        id: 'HC05_31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Developer tham gia dự án phòng ban khác chủ trì, ngân sách > 500 triệu (2025)",
        prompt:
          'Liệt kê các nhân viên (mã nhân viên, họ tên, tên phòng ban) tham gia với vai trò ‘Developer’ vào các dự án do phòng ban KHÁC với phòng ban trực thuộc của mình chủ trì, có ngân sách trên 500,000,000 VNĐ trong năm 2025 (theo NgayBD).',
        starterSql: '',
        solutionSql: `SELECT DISTINCT nv.MaNV, nv.HoTenNV, pb.TenPB
FROM NHANVIEN nv
JOIN PHONGBAN pb ON nv.MaPB = pb.MaPB
JOIN PHANCONG pc ON nv.MaNV = pc.MaNV
JOIN DUAN da ON pc.MaDA = da.MaDA
WHERE pc.VaiTro = N'Developer'
  AND da.MaPBChuTri <> nv.MaPB
  AND da.NganSach > 500000000
  AND YEAR(da.NgayBD) = 2025;`,
        hint: "Kết 4 bảng NHANVIEN - PHONGBAN (theo nv.MaPB) - PHANCONG - DUAN, lọc VaiTro = N'Developer', da.MaPBChuTri <> nv.MaPB, da.NganSach > 500000000 và YEAR(da.NgayBD) = 2025. Dùng DISTINCT để không lặp nhân viên tham gia nhiều giai đoạn.",
        trapWarning:
          'Phải kết PHONGBAN theo nv.MaPB (phòng ban trực thuộc của nhân viên, KHÔNG phải da.MaPBChuTri), dùng > 500000000 (không phải >=) và nhớ DISTINCT!',
      },
      {
        id: 'HC05_32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP',
        ordered: false,
        title: "Phép trừ: Nhân viên CHỈ tham gia dự án dùng công nghệ chính 'Java'",
        prompt:
          'Tìm các nhân viên (mã, họ tên) chỉ tham gia những dự án sử dụng công nghệ chính (MucDo = ‘Chính’) là ‘Java’ (tức có tham gia ít nhất 1 dự án như vậy và không tham gia dự án nào không có công nghệ chính ‘Java’).',
        starterSql: '',
        solutionSql: `SELECT nv.MaNV, nv.HoTenNV
FROM NHANVIEN nv
JOIN PHANCONG pc ON nv.MaNV = pc.MaNV
WHERE pc.MaDA IN (
    SELECT MaDA
    FROM CONGNGHE
    WHERE TenCN = N'Java' AND MucDo = N'Chính'
)
EXCEPT
SELECT nv.MaNV, nv.HoTenNV
FROM NHANVIEN nv
JOIN PHANCONG pc ON nv.MaNV = pc.MaNV
WHERE pc.MaDA NOT IN (
    SELECT MaDA
    FROM CONGNGHE
    WHERE TenCN = N'Java' AND MucDo = N'Chính'
);`,
        hint: "Xác định tập dự án đạt chuẩn Java Chính: (SELECT MaDA FROM CONGNGHE WHERE TenCN = N'Java' AND MucDo = N'Chính'). Lấy tập nhân viên có tham gia dự án thuộc tập này EXCEPT tập nhân viên có tham gia bất kỳ dự án nào KHÔNG thuộc tập này.",
        trapWarning:
          "Đừng viết EXCEPT ... JOIN CONGNGHE cn WHERE cn.TenCN <> N'Java' vì một dự án có ('Java', 'Chính') kèm ('SQL Server', 'Phụ') sẽ bị loại oan! Hãy kiểm tra ở cấp độ MaDA NOT IN (tập dự án Java Chính) để xử lý đúng cả dự án có công nghệ phụ lẫn dự án chưa khai báo công nghệ.",
      },
      {
        id: 'HC05_33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Nhân viên 'Phát triển sản phẩm' tham gia TẤT CẢ giai đoạn của DA001",
        prompt:
          'Tìm các nhân viên (mã, họ tên) thuộc phòng ban tên ‘Phát triển sản phẩm’ đã tham gia tất cả các giai đoạn của dự án có mã ‘DA001’.',
        starterSql: '',
        solutionSql: `SELECT nv.MaNV, nv.HoTenNV
FROM NHANVIEN nv
JOIN PHONGBAN pb ON nv.MaPB = pb.MaPB
WHERE pb.TenPB = N'Phát triển sản phẩm'
  AND EXISTS (
      SELECT 1
      FROM GIAIDOAN gd0
      WHERE gd0.MaDA = 'DA001'
  )
  AND NOT EXISTS (
      SELECT 1
      FROM GIAIDOAN gd
      WHERE gd.MaDA = 'DA001'
        AND NOT EXISTS (
            SELECT 1
            FROM PHANCONG pc
            WHERE pc.MaNV = nv.MaNV
              AND pc.MaDA = gd.MaDA
              AND pc.MaGD = gd.MaGD
        )
  );`,
        hint: "Tập bị chia là NHANVIEN thuộc phòng ban TenPB = N'Phát triển sản phẩm'; tập chia là GIAIDOAN có MaDA = 'DA001'; quan hệ nối là PHANCONG khớp cả cặp khóa ngoại tổ hợp (pc.MaDA = gd.MaDA AND pc.MaGD = gd.MaGD).",
        trapWarning:
          "Trong NOT EXISTS bên trong phải so khớp ĐỦ CẢ HAI CỘT pc.MaDA = gd.MaDA AND pc.MaGD = gd.MaGD! Nếu thiếu pc.MaDA = gd.MaDA, nhân viên làm GD03 của DA002 sẽ bị tính nhầm cho DA001!",
      },
      {
        id: 'HC05_34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY',
        ordered: false,
        title: 'Tránh Fan-trap: Thống kê số nhân viên & số dự án Hoàn thành năm 2025 theo phòng ban',
        prompt:
          'Với mỗi phòng ban, hãy thống kê số lượng nhân viên trực thuộc và số lượng dự án ‘Hoàn thành’ do phòng ban đó chủ trì trong năm 2025 (tránh nhân chéo dòng). Thông tin hiển thị: Mã phòng ban, tên phòng ban, số nhân viên, số dự án hoàn thành.',
        starterSql: '',
        solutionSql: `SELECT
    pb.MaPB,
    pb.TenPB,
    ISNULL(nv_cnt.SoNV, 0) AS SoNhanVien,
    ISNULL(da_cnt.SoDA, 0) AS SoDuAnHoanThanh
FROM PHONGBAN pb
LEFT JOIN (
    SELECT MaPB, COUNT(MaNV) AS SoNV
    FROM NHANVIEN
    GROUP BY MaPB
) nv_cnt ON pb.MaPB = nv_cnt.MaPB
LEFT JOIN (
    SELECT MaPBChuTri, COUNT(MaDA) AS SoDA
    FROM DUAN
    WHERE TrangThaiDA = N'Hoàn thành'
      AND YEAR(NgayBD) = 2025
    GROUP BY MaPBChuTri
) da_cnt ON pb.MaPB = da_cnt.MaPBChuTri;`,
        hint: "Gom nhóm riêng bảng NHANVIEN theo MaPB và bảng DUAN (lọc TrangThaiDA = N'Hoàn thành' và YEAR(NgayBD) = 2025) theo MaPBChuTri thành 2 bảng tạm/truy vấn con, rồi LEFT JOIN vào PHONGBAN và dùng ISNULL(..., 0).",
        trapWarning:
          'Nếu LEFT JOIN trực tiếp PHONGBAN -> NHANVIEN -> DUAN rồi dùng COUNT(nv.MaNV), COUNT(da.MaDA) mà không có DISTINCT sẽ bị Fan-trap nhân chéo dòng (4 nhân viên x 2 dự án = 8)!',
      },
      {
        id: 'HC05_35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Dự án vượt giờ dự kiến có nhiều nhân viên khác nhau tham gia nhất',
        prompt:
          'Trong các dự án có tổng số giờ công thực hiện (SUM(SoGioThucTe)) vượt quá tổng số giờ dự kiến của các giai đoạn (SUM(SoGioDuKien)), tìm dự án (mã dự án, tên dự án) có số lượng nhân viên khác nhau tham gia nhiều nhất.',
        starterSql: '',
        solutionSql: `WITH GioDuKien AS (
    SELECT MaDA, SUM(SoGioDuKien) AS TongDuKien
    FROM GIAIDOAN
    GROUP BY MaDA
),
GioThucTe AS (
    SELECT
        MaDA,
        SUM(SoGioThucTe) AS TongThucTe,
        COUNT(DISTINCT MaNV) AS SoNV
    FROM PHANCONG
    GROUP BY MaDA
)
SELECT TOP 1 WITH TIES da.MaDA, da.TenDA
FROM DUAN da
JOIN GioDuKien dk ON da.MaDA = dk.MaDA
JOIN GioThucTe tt ON da.MaDA = tt.MaDA
WHERE tt.TongThucTe > dk.TongDuKien
ORDER BY tt.SoNV DESC;`,
        hint: 'Tách thành 2 CTE: GioDuKien tính SUM(SoGioDuKien) theo MaDA từ GIAIDOAN; GioThucTe tính SUM(SoGioThucTe) và COUNT(DISTINCT MaNV) theo MaDA từ PHANCONG. Sau đó kết với DUAN, lọc TongThucTe > TongDuKien và lấy TOP 1 WITH TIES ORDER BY SoNV DESC.',
        trapWarning:
          'Cạm bẫy cực nặng: (1) Nếu JOIN thẳng GIAIDOAN với PHANCONG, các giai đoạn có nhiều nhân viên sẽ nhân bội SoGioDuKien làm sai điều kiện vượt giờ; (2) Phải đếm COUNT(DISTINCT MaNV) thay vì COUNT(MaNV); (3) Phải dùng WITH TIES cho các dự án đồng hạng!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC06 — QLTX (Quản lý cho thuê xe tự lái)
  // =========================================================================
  {
    id: 'HC06',
    code: 'ĐỀ HC06',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý cho thuê xe tự lái',
    dbName: 'QLTX',
    highlights: [
      'CHECK DATEDIFF(DAY, NgayNhanXe, NgayTraXe) BETWEEN 1 AND 30',
      'Trigger FOR INSERT, UPDATE chặn trùng khoảng lịch [NgayNhanXe, NgayTraXe]',
      'EXCEPT lọc xe VinFast sạch & Phép chia xe 7 chỗ Bãi Thủ Đức',
      'Cực trị 2 tầng: Tổng ngày thuê nhiều nhất → Nhiều loại phụ kiện nhất',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC06_QLTX.pdf',
    schema: {
      id: 'QLTX',
      name: 'Quản lý cho thuê xe tự lái (QLTX)',
      description:
        'Lưu trữ thông tin bãi xe, xe ô tô cho thuê, khách hàng có GPLX, danh mục phụ kiện thuê kèm, hợp đồng thuê xe và chi tiết phụ kiện trong hợp đồng.',
      leafTables: ['CHITIETPK', 'HOPDONGTHUE'],
      derivedColumns: ['ThanhTien'],
      tables: [
        {
          name: 'BAIXE',
          description: 'Lưu trữ thông tin Bãi xe / Trạm giao nhận',
          columns: [
            { name: 'MaBai', type: 'char(5)', pk: true, desc: 'Mã bãi xe' },
            { name: 'TenBai', type: 'nvarchar(50)', desc: 'Tên bãi xe' },
            { name: 'QuanHuyen', type: 'nvarchar(50)', desc: 'Quận/Huyện' },
            { name: 'SucChua', type: 'int', desc: 'Số lượng xe tối đa tại bãi' },
          ],
        },
        {
          name: 'XETHUE',
          description: 'Lưu trữ thông tin Xe ô tô cho thuê',
          columns: [
            { name: 'MaXe', type: 'char(5)', pk: true, desc: 'Mã xe' },
            { name: 'BienSo', type: 'varchar(15)', desc: 'Biển số xe' },
            { name: 'HangXe', type: 'nvarchar(30)', desc: 'Hãng xe (Toyota, Kia, Hyundai, VinFast,...)' },
            { name: 'SoCho', type: 'int', desc: 'Số chỗ ngồi (4, 5, 7, 16)' },
            { name: 'GiaThueNgay', type: 'money', desc: 'Giá thuê mỗi ngày (VNĐ)' },
            { name: 'MaBai', type: 'char(5)', fk: 'BAIXE(MaBai)', desc: 'Mã bãi xe quản lý' },
          ],
        },
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng thuê xe',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'CCCD', type: 'nvarchar(12)', desc: 'Số căn cước công dân' },
            { name: 'SoGPLX', type: 'varchar(15)', desc: 'Số giấy phép lái xe' },
            { name: 'HangGPLX', type: 'varchar(5)', desc: 'Hạng bằng lái (B1, B2, C, D)' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
          ],
        },
        {
          name: 'PHUKIEN',
          description: 'Lưu trữ thông tin Phụ kiện thuê kèm xe',
          columns: [
            { name: 'MaPK', type: 'char(5)', pk: true, desc: 'Mã phụ kiện' },
            {
              name: 'TenPK',
              type: 'nvarchar(50)',
              desc: 'Tên phụ kiện (Ghế trẻ em, Camera hành trình, Wifi,...)',
            },
            {
              name: 'LoaiPK',
              type: 'nvarchar(30)',
              desc: 'Loại phụ kiện (An toàn, Tiện nghi, Giải trí)',
            },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá thuê trọn gói (VNĐ)' },
          ],
        },
        {
          name: 'HOPDONGTHUE',
          description: 'Lưu trữ thông tin Hợp đồng thuê xe tự lái',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, desc: 'Mã hợp đồng thuê' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng thuê' },
            { name: 'MaXe', type: 'char(5)', fk: 'XETHUE(MaXe)', desc: 'Mã xe được thuê' },
            { name: 'NgayNhanXe', type: 'smalldatetime', desc: 'Ngày bắt đầu nhận xe' },
            { name: 'NgayTraXe', type: 'smalldatetime', desc: 'Ngày trả xe' },
            { name: 'TienCoc', type: 'money', desc: 'Số tiền đặt cọc (VNĐ)' },
            { name: 'TongTienTT', type: 'money', desc: 'Tổng tiền thanh toán (VNĐ)' },
            {
              name: 'TrangThaiHD',
              type: 'nvarchar(20)',
              desc: 'Trạng thái (Đang thuê, Đã hoàn thành, Đã hủy)',
            },
          ],
        },
        {
          name: 'CHITIETPK',
          description: 'Lưu trữ thông tin chi tiết phụ kiện thuê kèm trong hợp đồng',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, fk: 'HOPDONGTHUE(MaHD)', desc: 'Mã hợp đồng thuê' },
            { name: 'MaPK', type: 'char(5)', pk: true, fk: 'PHUKIEN(MaPK)', desc: 'Mã phụ kiện thuê kèm' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng phụ kiện' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền phụ kiện' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE BAIXE (
    MaBai char(5) PRIMARY KEY,
    TenBai nvarchar(50),
    QuanHuyen nvarchar(50),
    SucChua int
);

CREATE TABLE XETHUE (
    MaXe char(5) PRIMARY KEY,
    BienSo varchar(15),
    HangXe nvarchar(30),
    SoCho int,
    GiaThueNgay money,
    MaBai char(5),
    FOREIGN KEY (MaBai) REFERENCES BAIXE(MaBai)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(12),
    SoGPLX varchar(15),
    HangGPLX varchar(5),
    SoDT varchar(15)
);

CREATE TABLE PHUKIEN (
    MaPK char(5) PRIMARY KEY,
    TenPK nvarchar(50),
    LoaiPK nvarchar(30),
    DonGia money
);

CREATE TABLE HOPDONGTHUE (
    MaHD char(5) PRIMARY KEY,
    MaKH char(5),
    MaXe char(5),
    NgayNhanXe smalldatetime,
    NgayTraXe smalldatetime,
    TienCoc money,
    TongTienTT money,
    TrangThaiHD nvarchar(20),
    FOREIGN KEY (MaKH) REFERENCES KHACHHANG(MaKH),
    FOREIGN KEY (MaXe) REFERENCES XETHUE(MaXe)
);

CREATE TABLE CHITIETPK (
    MaHD char(5),
    MaPK char(5),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaPK),
    FOREIGN KEY (MaHD) REFERENCES HOPDONGTHUE(MaHD),
    FOREIGN KEY (MaPK) REFERENCES PHUKIEN(MaPK)
);`,
      sampleSeedSql: `INSERT INTO BAIXE VALUES
  ('BX01', N'Bãi Thủ Đức', N'TP. Thủ Đức', 30),
  ('BX02', N'Bãi Quận 1', N'Quận 1', 25),
  ('BX03', N'Bãi Tân Bình', N'Quận Tân Bình', 40),
  ('BX04', N'Bãi Quận 7', N'Quận 7', 20);

INSERT INTO XETHUE VALUES
  ('XE01', '51A-11101', N'Toyota', 7, 1100000, 'BX01'),
  ('XE02', '51A-22202', N'Toyota', 7, 1200000, 'BX01'),
  ('XE03', '51F-33303', N'VinFast', 5, 950000, 'BX02'),
  ('XE04', '51F-44404', N'VinFast', 7, 1150000, 'BX02'),
  ('XE05', '51G-55505', N'Hyundai', 4, 700000, 'BX01'),
  ('XE06', '51H-66606', N'Kia', 16, 1800000, 'BX03');

INSERT INTO KHACHHANG VALUES
  ('KH01', N'Nguyễn Văn Hùng', '079090001101', '790112233441', 'B2', '0901112233'),
  ('KH02', N'Trần Thị Hoa', '079092002202', '790112233442', 'B2', '0902223344'),
  ('KH03', N'Lê Minh Tuấn', '079091003303', '790112233443', 'B1', '0903334455'),
  ('KH04', N'Phạm Thanh Hải', '079089004404', '790112233444', 'C', '0904445566'),
  ('KH05', N'Võ Ngọc Linh', '079093005505', '790112233445', 'D', '0905556677');

INSERT INTO PHUKIEN VALUES
  ('PK01', N'Ghế trẻ em Isofix', N'An toàn', 150000),
  ('PK02', N'Camera hành trình 4K', N'Tiện nghi', 100000),
  ('PK03', N'Bộ phát Wifi 4G', N'Giải trí', 80000),
  ('PK04', N'Cảm biến áp suất lốp', N'An toàn', 120000);

INSERT INTO HOPDONGTHUE VALUES
  ('HD01', 'KH01', 'XE01', '2025-02-01', '2025-02-07', 2000000, 6850000, N'Đã hoàn thành'),
  ('HD02', 'KH01', 'XE02', '2025-03-10', '2025-03-16', 2000000, 7280000, N'Đã hoàn thành'),
  ('HD03', 'KH02', 'XE01', '2025-04-01', '2025-04-07', 2000000, 6700000, N'Đã hoàn thành'),
  ('HD04', 'KH02', 'XE03', '2025-05-01', '2025-05-07', 1500000, 5800000, N'Đã hoàn thành'),
  ('HD05', 'KH03', 'XE04', '2025-06-01', '2025-06-05', 1500000, 4750000, N'Đã hoàn thành'),
  ('HD06', 'KH04', 'XE05', '2025-07-01', '2025-07-04', 1000000, 2100000, N'Đã hoàn thành'),
  ('HD07', 'KH05', 'XE06', '2025-08-01', '2025-08-05', 3000000, 7200000, N'Đã hủy'),
  ('HD08', 'KH03', 'XE01', '2024-11-01', '2024-11-08', 2000000, 7700000, N'Đã hoàn thành');

INSERT INTO CHITIETPK VALUES
  ('HD01', 'PK01', 1, 150000),
  ('HD01', 'PK02', 1, 100000),
  ('HD02', 'PK03', 1, 80000),
  ('HD04', 'PK02', 1, 100000),
  ('HD05', 'PK01', 1, 150000);`,
      hiddenSeedSql: `INSERT INTO BAIXE VALUES
  ('BX01', N'Bãi Thủ Đức', N'TP. Thủ Đức', 35),
  ('BX02', N'Bãi Quận 1', N'Quận 1', 25),
  ('BX03', N'Bãi Tân Bình', N'Quận Tân Bình', 40),
  ('BX04', N'Bãi Quận 7', N'Quận 7', 20);

INSERT INTO XETHUE VALUES
  ('XE01', '51A-11101', N'Toyota', 7, 1100000, 'BX01'),
  ('XE02', '51A-22202', N'Toyota', 7, 1200000, 'BX01'),
  ('XE03', '51F-33303', N'VinFast', 5, 950000, 'BX02'),
  ('XE04', '51F-44404', N'VinFast', 7, 1150000, 'BX02'),
  ('XE05', '51G-55505', N'Hyundai', 4, 700000, 'BX01'),
  ('XE06', '51H-66606', N'Kia', 16, 1800000, 'BX03'),
  ('XE07', '51A-77707', N'Toyota', 7, 1000000, 'BX01'),
  ('XE08', '51F-88808', N'VinFast', 5, 900000, 'BX02'),
  ('XE09', '51F-99909', N'VinFast', 4, 800000, 'BX03'),
  ('XE10', '51F-10100', N'VinFast', 5, 920000, 'BX03'),
  ('XE11', '51A-11211', N'Toyota', 5, 900000, 'BX02');

INSERT INTO KHACHHANG VALUES
  ('KH01', N'Nguyễn Văn Hùng', '079090001101', '790112233441', 'B2', '0901112233'),
  ('KH02', N'Trần Thị Hoa', '079092002202', '790112233442', 'B2', '0902223344'),
  ('KH03', N'Lê Minh Tuấn', '079091003303', '790112233443', 'B1', '0903334455'),
  ('KH04', N'Phạm Thanh Hải', '079089004404', '790112233444', 'C', '0904445566'),
  ('KH05', N'Võ Ngọc Linh', '079093005505', '790112233445', 'D', '0905556677'),
  ('KH06', N'Đặng Quốc Vinh', '079094006606', '790112233446', 'B2', '0906667788'),
  ('KH07', N'Bùi Minh Khôi', '079095007707', '790112233447', 'B2', '0907778899'),
  ('KH08', N'Hoàng Anh Đức', '079096008808', '790112233448', 'B2', '0908889900');

INSERT INTO PHUKIEN VALUES
  ('PK01', N'Ghế trẻ em Isofix', N'An toàn', 150000),
  ('PK02', N'Camera hành trình 4K', N'Tiện nghi', 100000),
  ('PK03', N'Bộ phát Wifi 4G', N'Giải trí', 80000),
  ('PK04', N'Cảm biến áp suất lốp', N'An toàn', 120000);

INSERT INTO HOPDONGTHUE VALUES
  -- KH01 (B2): thuê đủ 3 xe 7 chỗ Bãi Thủ Đức (XE01, XE02, XE07) Đã hoàn thành 2025; tổng ngày = 6+7+7 = 20 (TIED MAX!)
  ('HD01', 'KH01', 'XE01', '2025-01-05', '2025-01-11', 2000000, 6850000, N'Đã hoàn thành'),
  ('HD02', 'KH01', 'XE02', '2025-02-01', '2025-02-08', 2000000, 8480000, N'Đã hoàn thành'),
  ('HD03', 'KH01', 'XE07', '2025-03-01', '2025-03-08', 2000000, 7000000, N'Đã hoàn thành'),
  -- KH08 (B2): tổng ngày 2025 Đã hoàn thành = 10+10 = 20 (TIED MAX với KH01!), cũng có 3 loại PK -> ĐỒNG HẠNG Q3.5!
  ('HD04', 'KH08', 'XE03', '2025-01-10', '2025-01-20', 2000000, 9680000, N'Đã hoàn thành'),
  ('HD05', 'KH08', 'XE05', '2025-02-10', '2025-02-20', 1500000, 7150000, N'Đã hoàn thành'),
  -- KH04 (C): tổng ngày 2025 Đã hoàn thành = 20 (TIED MAX ngày!) nhưng chỉ có 1 loại PK -> thua Q3.5!
  ('HD06', 'KH04', 'XE08', '2025-04-01', '2025-04-21', 3000000, 18100000, N'Đã hoàn thành'),
  -- KH02 (B2): thuê XE01 (5 ngày, đúng biên 5,000,000 -> loại Q3.1!), XE02 Đã hoàn thành, XE07 Đã hủy -> thiếu 1 xe cho Q3.3!
  ('HD07', 'KH02', 'XE01', '2025-03-01', '2025-03-06', 1500000, 5000000, N'Đã hoàn thành'),
  ('HD08', 'KH02', 'XE02', '2025-04-01', '2025-04-05', 1500000, 5200000, N'Đã hoàn thành'),
  ('HD09', 'KH02', 'XE07', '2025-05-01', '2025-05-04', 1500000, 3000000, N'Đã hủy'),
  -- KH03 (B1 - sai hạng GPLX cho Q3.3): thuê đủ XE01, XE02, XE07 Đã hoàn thành 2025 (XE01 5 ngày 5,500,000 -> đạt Q3.1!)
  ('HD10', 'KH03', 'XE01', '2025-05-01', '2025-05-06', 2000000, 5500000, N'Đã hoàn thành'),
  ('HD11', 'KH03', 'XE02', '2025-06-01', '2025-06-04', 1500000, 3600000, N'Đã hoàn thành'),
  ('HD12', 'KH03', 'XE07', '2025-07-01', '2025-07-04', 1500000, 3000000, N'Đã hoàn thành'),
  -- KH06 (B2): thuê XE01, XE02 năm 2025 nhưng XE07 năm 2024 -> bẫy năm Q3.3!
  ('HD13', 'KH06', 'XE01', '2025-08-01', '2025-08-05', 1500000, 4400000, N'Đã hoàn thành'),
  ('HD14', 'KH06', 'XE02', '2025-08-10', '2025-08-14', 1500000, 4800000, N'Đã hoàn thành'),
  ('HD15', 'KH06', 'XE07', '2024-12-01', '2024-12-08', 2000000, 7000000, N'Đã hoàn thành'),
  -- KH07 (B2): thuê XE01, XE02 (BX01) + XE04 (7c BX02) -> bẫy đếm không kiểm tra Bãi Thủ Đức cho Q3.3!
  ('HD16', 'KH07', 'XE01', '2025-09-01', '2025-09-04', 1500000, 3300000, N'Đã hoàn thành'),
  ('HD17', 'KH07', 'XE02', '2025-09-10', '2025-09-13', 1500000, 3600000, N'Đã hoàn thành'),
  ('HD18', 'KH07', 'XE04', '2025-09-20', '2025-09-24', 1500000, 4750000, N'Đã hoàn thành'),
  -- VinFast traps cho Q3.2:
  -- XE03 sạch (HD04 Đã hoàn thành 2025, PK02+PK03 không An toàn) -> ĐẠT Q3.2!
  -- XE08 sạch (HD06 Đã hoàn thành 2025, PK02) -> ĐẠT Q3.2!
  -- XE04 có HD18 (PK01 An toàn) -> LOẠI Q3.2!
  -- XE09 có 1 HĐ Đã hoàn thành 2025 + 1 HĐ Đã hủy 2025 -> LOẠI Q3.2!
  ('HD19', 'KH05', 'XE09', '2025-03-01', '2025-03-04', 1000000, 2400000, N'Đã hoàn thành'),
  ('HD20', 'KH05', 'XE09', '2025-04-01', '2025-04-25', 2000000, 19200000, N'Đã hủy'),
  -- XE10 chỉ thuê năm 2024 -> LOẠI Q3.2!
  ('HD21', 'KH05', 'XE10', '2024-10-01', '2024-10-10', 2000000, 9200000, N'Đã hoàn thành'),
  -- Toyota 5 chỗ >= 5 ngày > 5M (bẫy quên SoCho = 7 ở Q3.1)
  ('HD22', 'KH05', 'XE11', '2025-06-01', '2025-06-08', 2000000, 6300000, N'Đã hoàn thành');

INSERT INTO CHITIETPK VALUES
  -- KH01: 3 loại PK (An toàn, Tiện nghi, Giải trí)
  ('HD01', 'PK01', 1, 150000),
  ('HD01', 'PK02', 1, 100000),
  ('HD02', 'PK03', 1, 80000),
  -- KH08: 3 loại PK (An toàn trên HD05 Hyundai, Tiện nghi + Giải trí trên HD04 VinFast -> XE03 vẫn không có An toàn!)
  ('HD04', 'PK02', 1, 100000),
  ('HD04', 'PK03', 1, 80000),
  ('HD05', 'PK01', 1, 150000),
  -- KH04: chỉ 1 loại PK (Tiện nghi) trên XE08
  ('HD06', 'PK02', 1, 100000),
  -- XE04 có An toàn
  ('HD18', 'PK01', 1, 150000);`,
      zeroInjectSql: `INSERT INTO BAIXE VALUES ('BX901', N'Bãi Bình Thạnh mới', N'Quận Bình Thạnh', 15);
INSERT INTO XETHUE VALUES ('XE901', '51K-90101', N'VinFast', 5, 900000, 'BX901');
INSERT INTO KHACHHANG VALUES ('KH901', N'Lâm Thị Trống', '079099009901', '790999999901', 'B2', NULL);`,
    },
    questions: [
      {
        id: 'HC06_1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý cho thuê xe tự lái (QLTX)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLTX gồm 6 quan hệ: BAIXE, XETHUE, KHACHHANG, PHUKIEN, HOPDONGTHUE và CHITIETPK theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính (lưu ý khóa chính tổ hợp trên CHITIETPK) và các khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE BAIXE (
    MaBai char(5) PRIMARY KEY,
    TenBai nvarchar(50),
    QuanHuyen nvarchar(50),
    SucChua int
);

CREATE TABLE XETHUE (
    MaXe char(5) PRIMARY KEY,
    BienSo varchar(15),
    HangXe nvarchar(30),
    SoCho int,
    GiaThueNgay money,
    MaBai char(5) FOREIGN KEY REFERENCES BAIXE(MaBai)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(12),
    SoGPLX varchar(15),
    HangGPLX varchar(5),
    SoDT varchar(15)
);

CREATE TABLE PHUKIEN (
    MaPK char(5) PRIMARY KEY,
    TenPK nvarchar(50),
    LoaiPK nvarchar(30),
    DonGia money
);

CREATE TABLE HOPDONGTHUE (
    MaHD char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaXe char(5) FOREIGN KEY REFERENCES XETHUE(MaXe),
    NgayNhanXe smalldatetime,
    NgayTraXe smalldatetime,
    TienCoc money,
    TongTienTT money,
    TrangThaiHD nvarchar(20)
);

CREATE TABLE CHITIETPK (
    MaHD char(5) FOREIGN KEY REFERENCES HOPDONGTHUE(MaHD),
    MaPK char(5) FOREIGN KEY REFERENCES PHUKIEN(MaPK),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaPK)
);`,
        hint: 'Tạo theo thứ tự bảng cha trước, bảng con sau: BAIXE, KHACHHANG, PHUKIEN -> XETHUE -> HOPDONGTHUE -> CHITIETPK với PRIMARY KEY (MaHD, MaPK).',
        trapWarning:
          'Bảng CHITIETPK có khóa chính tổ hợp (MaHD, MaPK) và hai khóa ngoại trỏ về HOPDONGTHUE(MaHD) và PHUKIEN(MaPK).',
      },
      {
        id: 'HC06_21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['HOPDONGTHUE'],
        strictNull: false,
        title: 'Ràng buộc thời gian thuê xe từ 1 đến 30 ngày',
        prompt:
          'Thời gian thuê xe của mỗi hợp đồng phải kéo dài ít nhất 1 ngày và không quá 30 ngày (DATEDIFF(DAY, NgayNhanXe, NgayTraXe) từ 1 đến 30).',
        starterSql: '',
        solutionSql: `ALTER TABLE HOPDONGTHUE
ADD CONSTRAINT CK_HOPDONGTHUE_SoNgay
CHECK (DATEDIFF(DAY, NgayNhanXe, NgayTraXe) BETWEEN 1 AND 30);`,
        hint: 'Dùng DATEDIFF(DAY, NgayNhanXe, NgayTraXe) BETWEEN 1 AND 30 trên bảng HOPDONGTHUE.',
        trapWarning:
          'Chú ý thứ tự tham số của DATEDIFF(DAY, NgayNhanXe, NgayTraXe) là (ngày đầu, ngày cuối); nếu viết ngược sẽ cho kết quả âm và chặn mọi hợp đồng hợp lệ!',
        checkTests: [
          {
            name: 'Chấp nhận mốc biên dưới đúng 1 ngày',
            sql: "INSERT INTO HOPDONGTHUE VALUES ('HD901', 'KH01', 'XE05', '2025-11-01', '2025-11-02', 500000, 700000, N'Đang thuê');",
          },
          {
            name: 'Chấp nhận mốc biên trên đúng 30 ngày',
            sql: "INSERT INTO HOPDONGTHUE VALUES ('HD902', 'KH01', 'XE05', '2025-11-01', '2025-12-01', 5000000, 21000000, N'Đang thuê');",
          },
          {
            name: 'Chặn thời gian thuê 0 ngày (nhận và trả cùng ngày)',
            sql: "INSERT INTO HOPDONGTHUE VALUES ('HD903', 'KH01', 'XE05', '2025-11-01', '2025-11-01', 500000, 700000, N'Đang thuê');",
          },
          {
            name: 'Chặn ngày trả trước ngày nhận (số ngày âm)',
            sql: "INSERT INTO HOPDONGTHUE VALUES ('HD904', 'KH01', 'XE05', '2025-11-05', '2025-11-03', 500000, 700000, N'Đang thuê');",
          },
          {
            name: 'Chặn thời gian thuê 31 ngày (vượt quá 30 ngày)',
            sql: "INSERT INTO HOPDONGTHUE VALUES ('HD905', 'KH01', 'XE05', '2025-11-01', '2025-12-02', 5000000, 21700000, N'Đang thuê');",
          },
          {
            name: 'Chặn UPDATE NgayTraXe thành trùng NgayNhanXe trên HD01',
            sql: "UPDATE HOPDONGTHUE SET NgayTraXe = '2025-02-01' WHERE MaHD = 'HD01';",
          },
          {
            name: 'Chấp nhận UPDATE NgayTraXe thành 10 ngày trên HD01',
            sql: "UPDATE HOPDONGTHUE SET NgayTraXe = '2025-02-11' WHERE MaHD = 'HD01';",
          },
        ],
      },
      {
        id: 'HC06_22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['XETHUE'],
        strictNull: false,
        title: 'Ràng buộc số chỗ ngồi của xe (4, 5, 7, 16)',
        prompt: 'Số chỗ ngồi của xe (SoCho) chỉ nhận một trong các giá trị 4, 5, 7 hoặc 16.',
        starterSql: '',
        solutionSql: `ALTER TABLE XETHUE
ADD CONSTRAINT CK_XETHUE_SoCho
CHECK (SoCho IN (4, 5, 7, 16));`,
        hint: 'Dùng CHECK (SoCho IN (4, 5, 7, 16)) trên bảng XETHUE.',
        trapWarning:
          'Không dùng BETWEEN 4 AND 16 vì sẽ cho lọt các giá trị không hợp lệ như 6, 8, 9, 12 chỗ!',
        checkTests: [
          { name: 'Chấp nhận SoCho = 4', sql: "INSERT INTO XETHUE VALUES ('XE901', '51A-901', N'Kia', 4, 650000, 'BX01');" },
          { name: 'Chấp nhận SoCho = 5', sql: "INSERT INTO XETHUE VALUES ('XE902', '51A-902', N'Hyundai', 5, 800000, 'BX01');" },
          { name: 'Chấp nhận SoCho = 7', sql: "INSERT INTO XETHUE VALUES ('XE903', '51A-903', N'Toyota', 7, 1100000, 'BX01');" },
          { name: 'Chấp nhận SoCho = 16', sql: "INSERT INTO XETHUE VALUES ('XE904', '51A-904', N'Ford', 16, 1900000, 'BX01');" },
          { name: 'Chặn SoCho = 9 (nằm giữa 7 và 16)', sql: "INSERT INTO XETHUE VALUES ('XE905', '51A-905', N'Kia', 9, 1300000, 'BX01');" },
          { name: 'Chặn SoCho = 2 (nhỏ hơn 4)', sql: "INSERT INTO XETHUE VALUES ('XE906', '51A-906', N'VinFast', 2, 500000, 'BX01');" },
          { name: 'Chặn UPDATE SoCho = 29 trên XE01', sql: "UPDATE XETHUE SET SoCho = 29 WHERE MaXe = 'XE01';" },
        ],
      },
      {
        id: 'HC06_23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger INSERT/UPDATE: Chặn trùng lịch thuê xe [NgayNhanXe, NgayTraXe]',
        prompt:
          'Tại cùng một thời điểm, một xe không thể tồn tại trong hai hợp đồng chưa bị hủy có khoảng thời gian [NgayNhanXe, NgayTraXe] giao nhau (trùng lịch). Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới hoặc sửa một hợp đồng thuê xe.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_HOPDONGTHUE_TrungLich
ON HOPDONGTHUE
FOR INSERT, UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN HOPDONGTHUE h
          ON i.MaXe = h.MaXe
         AND i.MaHD <> h.MaHD
        WHERE i.TrangThaiHD <> N'Đã hủy'
          AND h.TrangThaiHD <> N'Đã hủy'
          AND i.NgayNhanXe <= h.NgayTraXe
          AND i.NgayTraXe >= h.NgayNhanXe
    )
    BEGIN
        RAISERROR(N'Xe đã có hợp đồng chưa bị hủy trùng khoảng thời gian thuê!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: "Hai đoạn đóng [A1, B1] và [A2, B2] giao nhau khi và chỉ khi A1 <= B2 AND B1 >= A2. Kết INSERTED i với HOPDONGTHUE h theo i.MaXe = h.MaXe AND i.MaHD <> h.MaHD và loại bỏ các hợp đồng có TrangThaiHD = N'Đã hủy'.",
        trapWarning:
          "3 bẫy kinh điển: (1) Quên i.MaHD <> h.MaHD sẽ khiến mọi thao tác INSERT/UPDATE tự đụng chính bản ghi vừa ghi vào bảng!; (2) Quên loại trừ TrangThaiHD <> N'Đã hủy' ở CẢ hai phía i và h; (3) Dùng < và > thay vì <= và >= sẽ bỏ lọt trường hợp trùng ngày đầu-cuối!",
        triggerTests: [
          {
            name: 'Thêm hợp đồng mới sát ngày kế tiếp (2025-02-08 -> 2025-02-12, không giao HD01 kết thúc 02-07) -> Hợp lệ',
            category: 'Biên không trùng',
            actions: [
              "INSERT INTO HOPDONGTHUE VALUES ('HD901', 'KH04', 'XE01', '2025-02-08', '2025-02-12', 1500000, 4400000, N'Đang thuê');",
            ],
          },
          {
            name: "Thêm hợp đồng mới trùng ngày với hợp đồng 'Đã hủy' (HD07 trên XE06) -> Hợp lệ",
            category: 'Bỏ qua HĐ đã hủy',
            actions: [
              "INSERT INTO HOPDONGTHUE VALUES ('HD902', 'KH04', 'XE06', '2025-08-02', '2025-08-06', 3000000, 7200000, N'Đang thuê');",
            ],
          },
          {
            name: "Thêm hợp đồng mới mang trạng thái 'Đã hủy' dù trùng ngày với HD01 -> Hợp lệ",
            category: 'Bản ghi thêm là Đã hủy',
            actions: [
              "INSERT INTO HOPDONGTHUE VALUES ('HD903', 'KH04', 'XE01', '2025-02-02', '2025-02-05', 1500000, 3300000, N'Đã hủy');",
            ],
          },
          {
            name: 'Chặn biên trùng đúng 1 ngày đầu-cuối (2025-02-07 trùng NgayTraXe của HD01 trên XE01)',
            category: 'Biên trùng điểm mút',
            actions: [
              "INSERT INTO HOPDONGTHUE VALUES ('HD904', 'KH04', 'XE01', '2025-02-07', '2025-02-10', 1500000, 3300000, N'Đang thuê');",
            ],
          },
          {
            name: 'Chặn thêm hợp đồng nằm lọt giữa khoảng ngày của HD02 trên XE02',
            category: 'Trùng lịch toàn phần',
            actions: [
              "INSERT INTO HOPDONGTHUE VALUES ('HD905', 'KH05', 'XE02', '2025-03-12', '2025-03-14', 1500000, 2400000, N'Đang thuê');",
            ],
          },
          {
            name: 'UPDATE gia hạn HD01 sang ngày trống (2025-02-10) -> Hợp lệ (kiểm tra i.MaHD <> h.MaHD)',
            category: 'UPDATE hợp lệ',
            actions: ["UPDATE HOPDONGTHUE SET NgayTraXe = '2025-02-10' WHERE MaHD = 'HD01';"],
          },
          {
            name: 'Chặn UPDATE dời ngày HD03 (XE01) sang trùng lịch với HD01 (2025-02-05 -> 2025-02-09)',
            category: 'UPDATE trùng lịch',
            actions: [
              "UPDATE HOPDONGTHUE SET NgayNhanXe = '2025-02-05', NgayTraXe = '2025-02-09' WHERE MaHD = 'HD03';",
            ],
          },
          {
            name: 'Batch INSERT 2 hợp đồng cùng XE05 có lịch giao nhau trong cùng 1 lệnh -> ROLLBACK toàn bộ',
            category: 'Đa dòng tự trùng nhau',
            actions: [
              "INSERT INTO HOPDONGTHUE VALUES ('HD906', 'KH01', 'XE05', '2025-10-01', '2025-10-05', 1000000, 2800000, N'Đang thuê'), ('HD907', 'KH02', 'XE05', '2025-10-04', '2025-10-08', 1000000, 2800000, N'Đang thuê');",
            ],
          },
          {
            name: 'Batch INSERT 2 hợp đồng hợp lệ trên 2 xe khác nhau (XE03 và XE05) -> Hợp lệ',
            category: 'Đa dòng hợp lệ',
            actions: [
              "INSERT INTO HOPDONGTHUE VALUES ('HD908', 'KH01', 'XE03', '2025-10-01', '2025-10-04', 1500000, 2850000, N'Đang thuê'), ('HD909', 'KH02', 'XE05', '2025-10-01', '2025-10-04', 1000000, 2100000, N'Đang thuê');",
            ],
          },
        ],
      },
      {
        id: 'HC06_31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Khách hàng thuê xe Toyota 7 chỗ năm 2025, ≥ 5 ngày và tổng tiền > 5 triệu",
        prompt:
          'Liệt kê các khách hàng (mã, họ tên, hạng GPLX) đã thuê xe 7 chỗ của hãng ‘Toyota’ trong năm 2025 với số ngày thuê từ 5 ngày trở lên và tổng tiền thanh toán lớn hơn 5,000,000 VNĐ.',
        starterSql: '',
        solutionSql: `SELECT DISTINCT kh.MaKH, kh.HoTen, kh.HangGPLX
FROM KHACHHANG kh
JOIN HOPDONGTHUE hd ON kh.MaKH = hd.MaKH
JOIN XETHUE x ON hd.MaXe = x.MaXe
WHERE x.SoCho = 7
  AND x.HangXe = N'Toyota'
  AND YEAR(hd.NgayNhanXe) = 2025
  AND DATEDIFF(DAY, hd.NgayNhanXe, hd.NgayTraXe) >= 5
  AND hd.TongTienTT > 5000000;`,
        hint: "Kết 3 bảng KHACHHANG - HOPDONGTHUE - XETHUE, lọc SoCho = 7, HangXe = N'Toyota', YEAR(NgayNhanXe) = 2025, DATEDIFF(DAY, NgayNhanXe, NgayTraXe) >= 5 và TongTienTT > 5000000. Dùng DISTINCT để không lặp khách hàng thuê nhiều chuyến.",
        trapWarning:
          'Mốc biên "từ 5 ngày trở lên" là >= 5, còn "lớn hơn 5,000,000 VNĐ" là > 5000000 (không lấy dấu bằng)! Nhớ dùng DISTINCT khi 1 khách hàng thuê nhiều hợp đồng Toyota 7 chỗ.',
      },
      {
        id: 'HC06_32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP',
        ordered: false,
        title: "Phép trừ: Xe VinFast được thuê năm 2025, không bị hủy & không kèm phụ kiện 'An toàn'",
        prompt:
          'Tìm các xe (mã xe, biển số) thuộc hãng ‘VinFast’ đã từng được thuê trong năm 2025 nhưng không có hợp đồng nào bị ‘Đã hủy’ và không có hợp đồng nào thuê kèm phụ kiện thuộc loại ‘An toàn’.',
        starterSql: '',
        solutionSql: `SELECT x.MaXe, x.BienSo
FROM XETHUE x
JOIN HOPDONGTHUE hd ON x.MaXe = hd.MaXe
WHERE x.HangXe = N'VinFast'
  AND YEAR(hd.NgayNhanXe) = 2025
EXCEPT
SELECT x.MaXe, x.BienSo
FROM XETHUE x
JOIN HOPDONGTHUE hd ON x.MaXe = hd.MaXe
WHERE hd.TrangThaiHD = N'Đã hủy'
EXCEPT
SELECT x.MaXe, x.BienSo
FROM XETHUE x
JOIN HOPDONGTHUE hd ON x.MaXe = hd.MaXe
JOIN CHITIETPK ct ON hd.MaHD = ct.MaHD
JOIN PHUKIEN pk ON ct.MaPK = pk.MaPK
WHERE pk.LoaiPK = N'An toàn';`,
        hint: "Lấy tập xe VinFast có hợp đồng trong năm 2025, sau đó dùng hai phép EXCEPT liên tiếp: trừ tập xe có hợp đồng 'Đã hủy' và trừ tập xe có hợp đồng thuê kèm phụ kiện loại 'An toàn'.",
        trapWarning:
          "Không được viết WHERE hd.TrangThaiHD <> N'Đã hủy' AND pk.LoaiPK <> N'An toàn' trong cùng 1 lệnh JOIN vì xe có 1 hợp đồng sạch + 1 hợp đồng bị hủy (hoặc 1 hợp đồng thuê phụ kiện 'An toàn') vẫn sẽ lọt qua!",
      },
      {
        id: 'HC06_33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Khách hàng bằng B2 thuê TẤT CẢ xe 7 chỗ của 'Bãi Thủ Đức' (2025)",
        prompt:
          'Tìm các khách hàng (mã, họ tên) có hạng bằng lái ‘B2’ đã từng thuê tất cả các xe 7 chỗ thuộc bãi xe tên ‘Bãi Thủ Đức’ trong các hợp đồng có trạng thái ‘Đã hoàn thành’ năm 2025.',
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
WHERE kh.HangGPLX = 'B2'
  AND EXISTS (
      SELECT 1
      FROM XETHUE x0
      JOIN BAIXE b0 ON x0.MaBai = b0.MaBai
      WHERE x0.SoCho = 7 AND b0.TenBai = N'Bãi Thủ Đức'
  )
  AND NOT EXISTS (
      SELECT 1
      FROM XETHUE x
      JOIN BAIXE b ON x.MaBai = b.MaBai
      WHERE x.SoCho = 7
        AND b.TenBai = N'Bãi Thủ Đức'
        AND NOT EXISTS (
            SELECT 1
            FROM HOPDONGTHUE hd
            WHERE hd.MaKH = kh.MaKH
              AND hd.MaXe = x.MaXe
              AND hd.TrangThaiHD = N'Đã hoàn thành'
              AND YEAR(hd.NgayNhanXe) = 2025
        )
  );`,
        hint: "Tập bị chia là KHACHHANG (HangGPLX = 'B2'); tập chia là các xe 7 chỗ thuộc BAIXE có TenBai = N'Bãi Thủ Đức'; quan hệ nối là HOPDONGTHUE thỏa TrangThaiHD = N'Đã hoàn thành' và YEAR(NgayNhanXe) = 2025.",
        trapWarning:
          "Điều kiện TrangThaiHD = N'Đã hoàn thành' và YEAR(NgayNhanXe) = 2025 phải đặt bên trong NOT EXISTS thứ hai (trên bảng HOPDONGTHUE). Nếu quên lọc một trong hai điều kiện, khách thuê xe năm 2024 hoặc có hợp đồng bị hủy sẽ lọt vào đáp án!",
      },
      {
        id: 'HC06_34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY',
        ordered: false,
        title: 'Thống kê số xe, số hợp đồng Đã hoàn thành & tổng doanh thu năm 2025 theo bãi xe',
        prompt:
          'Với mỗi bãi xe, hãy cho biết số lượng xe hiện quản lý, số hợp đồng ‘Đã hoàn thành’ và tổng tiền thanh toán (hiển thị 0 nếu không có) của các xe thuộc bãi đó trong năm 2025. Thông tin hiển thị: Mã bãi, tên bãi, số lượng xe, số hợp đồng, tổng doanh thu.',
        starterSql: '',
        solutionSql: `SELECT
    b.MaBai,
    b.TenBai,
    COUNT(DISTINCT x.MaXe) AS SoLuongXe,
    COUNT(hd.MaHD) AS SoHopDong,
    ISNULL(SUM(hd.TongTienTT), 0) AS TongDoanhThu
FROM BAIXE b
LEFT JOIN XETHUE x ON b.MaBai = x.MaBai
LEFT JOIN HOPDONGTHUE hd
  ON x.MaXe = hd.MaXe
 AND hd.TrangThaiHD = N'Đã hoàn thành'
 AND YEAR(hd.NgayNhanXe) = 2025
GROUP BY b.MaBai, b.TenBai;`,
        hint: "LEFT JOIN từ BAIXE -> XETHUE -> HOPDONGTHUE (đặt điều kiện TrangThaiHD = N'Đã hoàn thành' và YEAR(NgayNhanXe) = 2025 ngay trong mệnh đề ON), dùng COUNT(DISTINCT x.MaXe), COUNT(hd.MaHD) và ISNULL(SUM(hd.TongTienTT), 0).",
        trapWarning:
          'Một xe có nhiều hợp đồng thuê nên bắt buộc dùng COUNT(DISTINCT x.MaXe) để không đếm trùng số lượng xe! Đồng thời tuyệt đối không đặt bộ lọc của HOPDONGTHUE vào WHERE vì sẽ làm mất các bãi xe có 0 hợp đồng!',
      },
      {
        id: 'HC06_35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Cực trị 2 tầng: Tổng ngày thuê năm 2025 nhiều nhất → Nhiều loại phụ kiện nhất',
        prompt:
          'Trong các khách hàng có tổng số ngày thuê xe (SUM(DATEDIFF(DAY, NgayNhanXe, NgayTraXe))) trong năm 2025 nhiều nhất (chỉ tính hợp đồng ‘Đã hoàn thành’), tìm khách hàng (mã, họ tên) có số lượng loại phụ kiện khác nhau đã thuê kèm nhiều nhất.',
        starterSql: '',
        solutionSql: `WITH TopNgayThue AS (
    SELECT TOP 1 WITH TIES hd.MaKH
    FROM HOPDONGTHUE hd
    WHERE hd.TrangThaiHD = N'Đã hoàn thành'
      AND YEAR(hd.NgayNhanXe) = 2025
    GROUP BY hd.MaKH
    ORDER BY SUM(DATEDIFF(DAY, hd.NgayNhanXe, hd.NgayTraXe)) DESC
)
SELECT TOP 1 WITH TIES kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN TopNgayThue t ON kh.MaKH = t.MaKH
LEFT JOIN HOPDONGTHUE hd
  ON kh.MaKH = hd.MaKH
 AND hd.TrangThaiHD = N'Đã hoàn thành'
 AND YEAR(hd.NgayNhanXe) = 2025
LEFT JOIN CHITIETPK ct ON hd.MaHD = ct.MaHD
LEFT JOIN PHUKIEN pk ON ct.MaPK = pk.MaPK
GROUP BY kh.MaKH, kh.HoTen
ORDER BY COUNT(DISTINCT pk.LoaiPK) DESC;`,
        hint: "Dùng CTE TopNgayThue lấy TOP 1 WITH TIES khách hàng có tổng DATEDIFF(DAY, NgayNhanXe, NgayTraXe) cao nhất (chỉ tính 'Đã hoàn thành' năm 2025). Ở tầng ngoài, LEFT JOIN để đếm COUNT(DISTINCT pk.LoaiPK) và lấy TOP 1 WITH TIES.",
        trapWarning:
          'Phải dùng TOP 1 WITH TIES ở CẢ hai tầng! Nếu thiếu WITH TIES ở tầng 1 sẽ bỏ mất khách hàng đồng hạng tổng số ngày thuê nhưng thuê nhiều loại phụ kiện hơn; nếu thiếu ở tầng 2 sẽ bỏ mất khách đồng hạng phụ kiện.',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC07 — QLTM (Quản lý sàn thương mại điện tử)
  // =========================================================================
  {
    id: 'HC07',
    code: 'ĐỀ HC07',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý sàn thương mại điện tử',
    dbName: 'QLTM',
    highlights: [
      'CHECK liên bảng SANPHAM (SoLuongTon ≥ 0) & DONHANG (MaVC IS NULL)',
      'Trigger INSERT CT_DONHANG kiểm tra tồn kho & tự trừ SoLuongTon đa dòng',
      'INTERSECT + EXCEPT người mua Mall & Yêu thích không hủy đơn 2025',
      'Tỷ lệ đơn Đã giao CAST(... AS FLOAT) / COUNT(DISTINCT MaDH)',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC07_QLTM.pdf',
    schema: {
      id: 'QLTM',
      name: 'Quản lý sàn thương mại điện tử (QLTM)',
      description:
        'Lưu trữ thông tin gian hàng người bán, người mua hàng, sản phẩm đăng bán, mã giảm giá voucher toàn sàn, đơn đặt hàng và chi tiết sản phẩm trong đơn hàng.',
      leafTables: ['CT_DONHANG'],
      derivedColumns: ['TongTienHang', 'TongThanhToan', 'ThanhTien'],
      tables: [
        {
          name: 'NGUOIBAN',
          description: 'Lưu trữ thông tin Gian hàng / Người bán',
          columns: [
            { name: 'MaShop', type: 'char(5)', pk: true, desc: 'Mã gian hàng' },
            { name: 'TenShop', type: 'nvarchar(50)', desc: 'Tên gian hàng' },
            { name: 'TinhThanh', type: 'nvarchar(50)', desc: 'Tỉnh/Thành phố kho hàng' },
            { name: 'LoaiShop', type: 'nvarchar(20)', desc: 'Loại gian hàng (Thường, Yêu thích, Mall)' },
            { name: 'NgayThamGia', type: 'smalldatetime', desc: 'Ngày mở gian hàng' },
          ],
        },
        {
          name: 'NGUOIMUA',
          description: 'Lưu trữ thông tin Người mua hàng',
          columns: [
            { name: 'MaNM', type: 'char(5)', pk: true, desc: 'Mã người mua' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên người mua' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'TinhThanh', type: 'nvarchar(50)', desc: 'Tỉnh/Thành phố nhận hàng' },
            {
              name: 'HangTV',
              type: 'nvarchar(20)',
              desc: 'Hạng thành viên (Đồng, Bạc, Vàng, Bạch kim)',
            },
          ],
        },
        {
          name: 'SANPHAM',
          description: 'Lưu trữ thông tin Sản phẩm đăng bán',
          columns: [
            { name: 'MaSP', type: 'char(5)', pk: true, desc: 'Mã sản phẩm' },
            { name: 'TenSP', type: 'nvarchar(100)', desc: 'Tên sản phẩm' },
            { name: 'MaShop', type: 'char(5)', fk: 'NGUOIBAN(MaShop)', desc: 'Mã gian hàng bán sản phẩm' },
            {
              name: 'DanhMuc',
              type: 'nvarchar(30)',
              desc: 'Danh mục (Điện tử, Thời trang, Gia dụng, Sách)',
            },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá bán (VNĐ)' },
            { name: 'SoLuongTon', type: 'int', desc: 'Số lượng tồn kho hiện tại' },
          ],
        },
        {
          name: 'VOUCHER',
          description: 'Lưu trữ thông tin Mã giảm giá toàn sàn',
          columns: [
            { name: 'MaVC', type: 'char(5)', pk: true, desc: 'Mã voucher' },
            { name: 'TenVC', type: 'nvarchar(50)', desc: 'Tên chương trình voucher' },
            { name: 'GiaTriGiam', type: 'money', desc: 'Số tiền giảm tối đa (VNĐ)' },
            { name: 'DonToiThieu', type: 'money', desc: 'Giá trị đơn hàng tối thiểu áp dụng (VNĐ)' },
          ],
        },
        {
          name: 'DONHANG',
          description: 'Lưu trữ thông tin Đơn đặt hàng',
          columns: [
            { name: 'MaDH', type: 'char(5)', pk: true, desc: 'Mã đơn hàng' },
            { name: 'MaNM', type: 'char(5)', fk: 'NGUOIMUA(MaNM)', desc: 'Mã người mua' },
            {
              name: 'MaVC',
              type: 'char(5)',
              fk: 'VOUCHER(MaVC)',
              desc: 'Mã voucher áp dụng (có thể NULL)',
            },
            { name: 'NgayDat', type: 'smalldatetime', desc: 'Ngày đặt hàng' },
            { name: 'TongTienHang', type: 'money', desc: 'Tổng tiền hàng trước giảm giá (VNĐ)' },
            { name: 'TongThanhToan', type: 'money', desc: 'Tổng thanh toán sau giảm giá (VNĐ)' },
            {
              name: 'TrangThaiDH',
              type: 'nvarchar(20)',
              desc: 'Trạng thái (Chờ xác nhận, Đang giao, Đã giao, Đã hủy)',
            },
          ],
        },
        {
          name: 'CT_DONHANG',
          description: 'Lưu trữ thông tin chi tiết sản phẩm trong đơn hàng',
          columns: [
            { name: 'MaDH', type: 'char(5)', pk: true, fk: 'DONHANG(MaDH)', desc: 'Mã đơn hàng' },
            { name: 'MaSP', type: 'char(5)', pk: true, fk: 'SANPHAM(MaSP)', desc: 'Mã sản phẩm đặt mua' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng đặt mua' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền sản phẩm' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE NGUOIBAN (
    MaShop char(5) PRIMARY KEY,
    TenShop nvarchar(50),
    TinhThanh nvarchar(50),
    LoaiShop nvarchar(20),
    NgayThamGia smalldatetime
);

CREATE TABLE NGUOIMUA (
    MaNM char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    TinhThanh nvarchar(50),
    HangTV nvarchar(20)
);

CREATE TABLE SANPHAM (
    MaSP char(5) PRIMARY KEY,
    TenSP nvarchar(100),
    MaShop char(5),
    DanhMuc nvarchar(30),
    DonGia money,
    SoLuongTon int,
    FOREIGN KEY (MaShop) REFERENCES NGUOIBAN(MaShop)
);

CREATE TABLE VOUCHER (
    MaVC char(5) PRIMARY KEY,
    TenVC nvarchar(50),
    GiaTriGiam money,
    DonToiThieu money
);

CREATE TABLE DONHANG (
    MaDH char(5) PRIMARY KEY,
    MaNM char(5),
    MaVC char(5),
    NgayDat smalldatetime,
    TongTienHang money,
    TongThanhToan money,
    TrangThaiDH nvarchar(20),
    FOREIGN KEY (MaNM) REFERENCES NGUOIMUA(MaNM),
    FOREIGN KEY (MaVC) REFERENCES VOUCHER(MaVC)
);

CREATE TABLE CT_DONHANG (
    MaDH char(5),
    MaSP char(5),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaDH, MaSP),
    FOREIGN KEY (MaDH) REFERENCES DONHANG(MaDH),
    FOREIGN KEY (MaSP) REFERENCES SANPHAM(MaSP)
);`,
      sampleSeedSql: `INSERT INTO NGUOIBAN VALUES
  ('SH01', N'TechZone Official', N'TP.HCM', N'Mall', '2021-01-15'),
  ('SH02', N'Gia Dụng Việt Mall', N'Hà Nội', N'Mall', '2022-03-10'),
  ('SH03', N'Phụ Kiện Số Yêu Thích', N'Đà Nẵng', N'Yêu thích', '2022-08-20'),
  ('SH04', N'Sách Hay 247', N'TP.HCM', N'Thường', '2023-05-01'),
  ('SH05', N'Điện Máy Xanh Mall', N'Cần Thơ', N'Mall', '2024-02-01');

INSERT INTO NGUOIMUA VALUES
  ('NM01', N'Nguyễn Anh Khoa', '0901112233', N'Hà Nội', N'Bạch kim'),
  ('NM02', N'Trần Minh Thư', '0902223344', N'TP.HCM', N'Vàng'),
  ('NM03', N'Lê Quốc Đạt', '0903334455', N'Đà Nẵng', N'Bạc'),
  ('NM04', N'Phạm Ngọc Ánh', '0904445566', N'Cần Thơ', N'Vàng'),
  ('NM05', N'Vũ Tuấn Kiệt', '0905556677', N'Hà Nội', N'Đồng');

INSERT INTO SANPHAM VALUES
  ('SP01', N'Tai nghe Bluetooth Pro', 'SH01', N'Điện tử', 1200000, 10),
  ('SP02', N'Sạc dự phòng 20000mAh', 'SH01', N'Điện tử', 500000, 8),
  ('SP03', N'Nồi chiên không dầu', 'SH02', N'Gia dụng', 2000000, 12),
  ('SP04', N'Chuột không dây Gaming', 'SH03', N'Điện tử', 400000, 15),
  ('SP05', N'Áo thun Cotton Basic', 'SH03', N'Thời trang', 250000, 20),
  ('SP06', N'Giáo trình CSDL Thực hành', 'SH04', N'Sách', 150000, 30),
  ('SP07', N'Loa Mini Bluetooth', 'SH05', N'Điện tử', 800000, 5);

INSERT INTO VOUCHER VALUES
  ('VC01', N'Siêu Sale 100K', 100000, 500000),
  ('VC02', N'Ưu đãi lớn 200K', 200000, 1500000),
  ('VC03', N'Giảm nhẹ 50K', 50000, 300000);

INSERT INTO DONHANG VALUES
  ('DH01', 'NM01', 'VC01', '2025-12-12', 1700000, 1600000, N'Đã giao'),
  ('DH02', 'NM04', 'VC02', '2025-12-12', 3200000, 3000000, N'Đã giao'),
  ('DH03', 'NM01', NULL, '2025-06-10', 400000, 400000, N'Đã giao'),
  ('DH04', 'NM02', 'VC03', '2025-07-15', 1600000, 1550000, N'Đã giao'),
  ('DH05', 'NM02', NULL, '2025-08-20', 250000, 250000, N'Đã hủy'),
  ('DH06', 'NM03', 'VC01', '2025-09-05', 1200000, 1100000, N'Đã giao'),
  ('DH07', 'NM03', NULL, '2025-10-12', 500000, 500000, N'Đang giao'),
  ('DH08', 'NM04', NULL, '2025-05-18', 400000, 400000, N'Đã giao'),
  ('DH09', 'NM05', 'VC02', '2025-11-01', 2000000, 1800000, N'Đã giao'),
  ('DH10', 'NM05', NULL, '2025-12-12', 400000, 400000, N'Chờ xác nhận');

INSERT INTO CT_DONHANG VALUES
  ('DH01', 'SP01', 1, 1200000),
  ('DH01', 'SP02', 1, 500000),
  ('DH02', 'SP01', 1, 1200000),
  ('DH02', 'SP03', 1, 2000000),
  ('DH03', 'SP04', 1, 400000),
  ('DH04', 'SP01', 1, 1200000),
  ('DH04', 'SP04', 1, 400000),
  ('DH05', 'SP05', 1, 250000),
  ('DH06', 'SP01', 1, 1200000),
  ('DH07', 'SP02', 1, 500000),
  ('DH08', 'SP04', 1, 400000),
  ('DH09', 'SP03', 1, 2000000),
  ('DH10', 'SP04', 1, 400000);`,
      hiddenSeedSql: `INSERT INTO NGUOIBAN VALUES
  ('SH01', N'TechZone Official', N'TP.HCM', N'Mall', '2021-01-15'),
  ('SH02', N'Gia Dụng Việt Mall', N'Hà Nội', N'Mall', '2022-03-10'),
  ('SH03', N'Phụ Kiện Số Yêu Thích', N'Đà Nẵng', N'Yêu thích', '2022-08-20'),
  ('SH04', N'Sách Hay 247', N'TP.HCM', N'Thường', '2023-05-01'),
  ('SH05', N'Điện Máy Xanh Mall', N'Cần Thơ', N'Mall', '2024-02-01'),
  ('SH06', N'Thời Trang Mới Mall', N'Hải Phòng', N'Mall', '2025-01-05');

INSERT INTO NGUOIMUA VALUES
  ('NM01', N'Nguyễn Anh Khoa', '0901112233', N'Hà Nội', N'Bạch kim'),
  ('NM02', N'Trần Minh Thư', '0902223344', N'TP.HCM', N'Vàng'),
  ('NM03', N'Lê Quốc Đạt', '0903334455', N'Đà Nẵng', N'Bạc'),
  ('NM04', N'Phạm Ngọc Ánh', '0904445566', N'Cần Thơ', N'Vàng'),
  ('NM05', N'Vũ Tuấn Kiệt', '0905556677', N'Hà Nội', N'Đồng'),
  ('NM06', N'Đỗ Bảo Ngọc', '0906667788', N'Hải Phòng', N'Bạc');

INSERT INTO SANPHAM VALUES
  ('SP01', N'Tai nghe Bluetooth Pro', 'SH01', N'Điện tử', 1200000, 15),
  ('SP02', N'Sạc dự phòng 20000mAh', 'SH01', N'Điện tử', 500000, 12),
  ('SP03', N'Nồi chiên không dầu', 'SH02', N'Gia dụng', 2000000, 10),
  ('SP04', N'Máy lọc không khí', 'SH02', N'Điện tử', 3000000, 8),
  ('SP05', N'Chuột không dây Gaming', 'SH03', N'Điện tử', 400000, 20),
  ('SP06', N'Bàn phím cơ mini', 'SH03', N'Điện tử', 900000, 14),
  ('SP07', N'Giáo trình CSDL Thực hành', 'SH04', N'Sách', 150000, 40),
  ('SP08', N'Loa Mini Bluetooth', 'SH05', N'Điện tử', 800000, 5),
  ('SP09', N'Đèn bàn thông minh', 'SH05', N'Gia dụng', 600000, 6);

INSERT INTO VOUCHER VALUES
  ('VC01', N'Siêu Sale 100K', 100000, 500000),
  ('VC02', N'Ưu đãi lớn 200K', 200000, 1500000),
  ('VC03', N'Giảm nhẹ 99K', 99000, 300000);

INSERT INTO DONHANG VALUES
  -- 3 đơn Đã giao ngày 12/12/2025 (tập chia Q3.3) + 1 đơn Đã hủy 12/12/2025 + 1 đơn Đã giao 11/12/2025
  ('DH01', 'NM01', 'VC01', '2025-12-12', 1700000, 1600000, N'Đã giao'),
  ('DH02', 'NM04', 'VC02', '2025-12-12', 4200000, 4000000, N'Đã giao'),
  ('DH03', 'NM06', 'VC01', '2025-12-12', 4600000, 4500000, N'Đã giao'),
  ('DH04', 'NM02', NULL, '2025-12-12', 500000, 500000, N'Đã hủy'),
  ('DH05', 'NM03', 'VC03', '2025-12-11', 1700000, 1601000, N'Đã giao'),
  -- Các đơn khác trong 2025 để kiểm tra tỷ lệ Q3.5 (SH01: 4/5=80%, SH02: 4/5=80% TIED!; SH03: 4 đơn nhưng 5 dòng chi tiết -> 100% bị loại vì <5 đơn khác nhau!)
  ('DH06', 'NM01', NULL, '2025-04-10', 1300000, 1300000, N'Đã giao'),
  ('DH07', 'NM04', 'VC02', '2025-05-15', 2000000, 1800000, N'Đã giao'),
  ('DH08', 'NM05', 'VC02', '2025-06-20', 2000000, 1800000, N'Đã giao'),
  ('DH09', 'NM05', NULL, '2025-07-01', 2000000, 2000000, N'Đang giao'),
  ('DH10', 'NM03', NULL, '2025-08-10', 400000, 400000, N'Đã giao'),
  ('DH11', 'NM04', NULL, '2025-09-12', 400000, 400000, N'Đã giao'),
  -- SH04 có 5 đơn năm 2025 (3 Đã giao, 2 Chờ/Hủy = 60%) + 2 đơn Đã giao năm 2024 (bẫy quên lọc 2025)
  ('DH12', 'NM02', NULL, '2025-03-01', 150000, 150000, N'Đã giao'),
  ('DH13', 'NM03', NULL, '2025-03-10', 150000, 150000, N'Đã giao'),
  ('DH14', 'NM04', NULL, '2025-03-15', 150000, 150000, N'Đã giao'),
  ('DH15', 'NM05', NULL, '2025-03-20', 150000, 150000, N'Chờ xác nhận'),
  ('DH16', 'NM02', NULL, '2025-03-25', 950000, 950000, N'Đã hủy'),
  -- Đơn năm 2024: NM01 có đơn Đã hủy năm 2024 (vẫn ĐẠT Q3.2 vì không hủy trong 2025!); NM06 mua Mall 2024 + Yêu thích 2025? (chỉnh NM06 mua Yêu thích 2024)
  ('DH17', 'NM01', NULL, '2024-11-10', 150000, 150000, N'Đã hủy'),
  ('DH18', 'NM05', NULL, '2024-10-05', 400000, 400000, N'Đã giao'),
  ('DH19', 'NM06', NULL, '2024-09-01', 400000, 400000, N'Đã giao');

INSERT INTO CT_DONHANG VALUES
  -- DH01 (12/12 Đã giao): SP01 (SH01), SP02 (SH01)
  ('DH01', 'SP01', 1, 1200000),
  ('DH01', 'SP02', 1, 500000),
  -- DH02 (12/12 Đã giao): SP01 (SH01), SP04 (SH02 - Điện tử Mall) -> SP01 & SP04? cho SP04 chỉ ở DH02 & DH03 (thiếu DH01 -> 2/3 bẫy phép chia!)
  ('DH02', 'SP01', 1, 1200000),
  ('DH02', 'SP04', 1, 3000000),
  -- DH03 (12/12 Đã giao): SP01 (SH01), SP04 (SH02), SP05 (SH03 Yêu thích -> trong cả 3 đơn? chỉ ở DH03 + thêm DH01, DH02? Không, để DH03 có SP01, SP04, SP05)
  ('DH03', 'SP01', 1, 1200000),
  ('DH03', 'SP04', 1, 3000000),
  ('DH03', 'SP05', 1, 400000),
  -- DH04 (12/12 Đã hủy): SP02 (SH01) -> đơn thứ 5 của SH01 (4/5 = 80%!), không có SP01 -> bẫy quên lọc Đã giao ở Q3.3!
  ('DH04', 'SP02', 1, 500000),
  -- DH05 (11/12 Đã giao): SP01 (SH01), SP02 (SH01) -> đơn thứ 4 Đã giao của SH01 (tổng SH01: DH01, DH02, DH03, DH04, DH05 -> 4/5 = 80%!)
  ('DH05', 'SP01', 1, 1200000),
  ('DH05', 'SP02', 1, 500000),
  -- DH06 (NM01 mua 2 món của SH03 trong 1 đơn -> 2 dòng nhưng chỉ 1 đơn! SH03 tổng 4 đơn: DH03, DH06, DH10, DH11 nhưng 5 dòng chi tiết!)
  ('DH06', 'SP05', 1, 400000),
  ('DH06', 'SP06', 1, 900000),
  -- DH07, DH08, DH09 của SH02 -> SH02 có 5 đơn 2025: DH02(G), DH03(G), DH07(G), DH08(G), DH09(Đang giao) = 4/5 = 80% TIED với SH01!
  ('DH07', 'SP03', 1, 2000000),
  ('DH08', 'SP03', 1, 2000000),
  ('DH09', 'SP03', 1, 2000000),
  -- DH10, DH11 của SH03 (Đã giao) -> SH03: 4 đơn Đã giao / 4 đơn (100%), 5 dòng chi tiết -> bẫy COUNT(*) vs COUNT(DISTINCT MaDH)!
  ('DH10', 'SP05', 1, 400000),
  ('DH11', 'SP05', 1, 400000),
  -- SH04: 5 đơn 2025 (3 Đã giao / 5 = 60%); DH16 cũng có SP08 (SH05 Mall chỉ có đơn Đã hủy -> doanh thu 2025 = 0!)
  ('DH12', 'SP07', 1, 150000),
  ('DH13', 'SP07', 1, 150000),
  ('DH14', 'SP07', 1, 150000),
  ('DH15', 'SP07', 1, 150000),
  ('DH16', 'SP07', 1, 150000),
  ('DH16', 'SP08', 1, 800000),
  -- Đơn 2024
  ('DH17', 'SP07', 1, 150000),
  ('DH18', 'SP05', 1, 400000),
  ('DH19', 'SP05', 1, 400000);`,
      zeroInjectSql: `INSERT INTO NGUOIBAN VALUES ('SH901', N'Siêu Thị Mới Mall', N'Đà Nẵng', N'Mall', '2025-09-01');
INSERT INTO NGUOIMUA VALUES ('NM901', N'Lâm Thị Chưa Mua', NULL, N'TP.HCM', N'Đồng');
INSERT INTO SANPHAM VALUES ('SP901', N'Sạc nhanh 65W Mới', 'SH01', N'Điện tử', 450000, 0);`,
    },
    questions: [
      {
        id: 'HC07_1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý sàn thương mại điện tử (QLTM)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLTM gồm 6 quan hệ: NGUOIBAN, NGUOIMUA, SANPHAM, VOUCHER, DONHANG và CT_DONHANG theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính (lưu ý khóa chính tổ hợp trên CT_DONHANG) và các khóa ngoại (lưu ý DONHANG.MaVC có thể nhận giá trị NULL).',
        starterSql: '',
        solutionSql: `CREATE TABLE NGUOIBAN (
    MaShop char(5) PRIMARY KEY,
    TenShop nvarchar(50),
    TinhThanh nvarchar(50),
    LoaiShop nvarchar(20),
    NgayThamGia smalldatetime
);

CREATE TABLE NGUOIMUA (
    MaNM char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    SoDT varchar(15),
    TinhThanh nvarchar(50),
    HangTV nvarchar(20)
);

CREATE TABLE SANPHAM (
    MaSP char(5) PRIMARY KEY,
    TenSP nvarchar(100),
    MaShop char(5) FOREIGN KEY REFERENCES NGUOIBAN(MaShop),
    DanhMuc nvarchar(30),
    DonGia money,
    SoLuongTon int
);

CREATE TABLE VOUCHER (
    MaVC char(5) PRIMARY KEY,
    TenVC nvarchar(50),
    GiaTriGiam money,
    DonToiThieu money
);

CREATE TABLE DONHANG (
    MaDH char(5) PRIMARY KEY,
    MaNM char(5) FOREIGN KEY REFERENCES NGUOIMUA(MaNM),
    MaVC char(5) FOREIGN KEY REFERENCES VOUCHER(MaVC),
    NgayDat smalldatetime,
    TongTienHang money,
    TongThanhToan money,
    TrangThaiDH nvarchar(20)
);

CREATE TABLE CT_DONHANG (
    MaDH char(5) FOREIGN KEY REFERENCES DONHANG(MaDH),
    MaSP char(5) FOREIGN KEY REFERENCES SANPHAM(MaSP),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaDH, MaSP)
);`,
        hint: 'Tạo các bảng độc lập (NGUOIBAN, NGUOIMUA, VOUCHER) trước, rồi tạo SANPHAM, DONHANG và cuối cùng CT_DONHANG với khóa chính tổ hợp PRIMARY KEY (MaDH, MaSP).',
        trapWarning:
          'Không đặt NOT NULL cho DONHANG.MaVC vì đơn hàng không áp dụng mã giảm giá sẽ có MaVC = NULL.',
      },
      {
        id: 'HC07_21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['SANPHAM', 'DONHANG'],
        strictNull: false,
        title: 'Ràng buộc tồn kho ≥ 0 & đơn không dùng voucher thì TongThanhToan = TongTienHang',
        prompt:
          'Số lượng tồn kho (SoLuongTon) phải lớn hơn hoặc bằng 0; đồng thời nếu đơn hàng không sử dụng voucher (MaVC IS NULL) thì TongThanhToan phải bằng TongTienHang.',
        starterSql: '',
        solutionSql: `ALTER TABLE SANPHAM
ADD CONSTRAINT CK_SANPHAM_SoLuongTon
CHECK (SoLuongTon >= 0);

ALTER TABLE DONHANG
ADD CONSTRAINT CK_DONHANG_KhongVoucher
CHECK (MaVC IS NOT NULL OR TongThanhToan = TongTienHang);`,
        hint: 'Viết 2 lệnh ALTER TABLE riêng cho 2 bảng: SANPHAM kiểm tra SoLuongTon >= 0; DONHANG biểu diễn mệnh đề kéo theo "Nếu MaVC IS NULL thì TongThanhToan = TongTienHang" thành (MaVC IS NOT NULL OR TongThanhToan = TongTienHang).',
        trapWarning:
          'Rất dễ viết sai MaVC = NULL (luôn trả về UNKNOWN trong SQL) thay vì MaVC IS NULL / MaVC IS NOT NULL! Đồng thời không được viết (MaVC IS NULL AND TongThanhToan = TongTienHang) vì sẽ chặn mọi đơn có áp dụng voucher.',
        checkTests: [
          {
            name: 'Chấp nhận mốc biên SoLuongTon = 0 trên SANPHAM',
            sql: "INSERT INTO SANPHAM VALUES ('SP901', N'Cáp USB-C', 'SH01', N'Điện tử', 100000, 0);",
          },
          {
            name: 'Chặn SoLuongTon = -1 (< 0) trên SANPHAM',
            sql: "INSERT INTO SANPHAM VALUES ('SP902', N'Cáp lỗi', 'SH01', N'Điện tử', 100000, -1);",
          },
          {
            name: 'Chặn UPDATE SoLuongTon = -5 trên SP01',
            sql: "UPDATE SANPHAM SET SoLuongTon = -5 WHERE MaSP = 'SP01';",
          },
          {
            name: 'Chấp nhận đơn không voucher (MaVC IS NULL) có TongThanhToan = TongTienHang',
            sql: "INSERT INTO DONHANG VALUES ('DH901', 'NM01', NULL, '2025-11-10', 500000, 500000, N'Chờ xác nhận');",
          },
          {
            name: 'Chặn đơn không voucher (MaVC IS NULL) nhưng TongThanhToan < TongTienHang',
            sql: "INSERT INTO DONHANG VALUES ('DH902', 'NM01', NULL, '2025-11-10', 500000, 450000, N'Chờ xác nhận');",
          },
          {
            name: 'Chấp nhận đơn có voucher (MaVC = VC01) có TongThanhToan < TongTienHang',
            sql: "INSERT INTO DONHANG VALUES ('DH903', 'NM01', 'VC01', '2025-11-10', 600000, 500000, N'Chờ xác nhận');",
          },
          {
            name: 'Chặn UPDATE gỡ bỏ voucher (MaVC = NULL) trên DH01 nhưng vẫn giữ TongThanhToan < TongTienHang',
            sql: "UPDATE DONHANG SET MaVC = NULL WHERE MaDH = 'DH01';",
          },
          {
            name: 'Chấp nhận UPDATE gỡ bỏ voucher trên DH01 đồng thời khôi phục TongThanhToan = TongTienHang',
            sql: "UPDATE DONHANG SET MaVC = NULL, TongThanhToan = 1700000 WHERE MaDH = 'DH01';",
          },
        ],
      },
      {
        id: 'HC07_22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['NGUOIBAN'],
        strictNull: false,
        title: "Ràng buộc loại gian hàng ('Thường', 'Yêu thích', 'Mall')",
        prompt:
          'Loại gian hàng (LoaiShop) chỉ nhận một trong các giá trị ‘Thường’, ‘Yêu thích’ hoặc ‘Mall’.',
        starterSql: '',
        solutionSql: `ALTER TABLE NGUOIBAN
ADD CONSTRAINT CK_NGUOIBAN_LoaiShop
CHECK (LoaiShop IN (N'Thường', N'Yêu thích', N'Mall'));`,
        hint: "Dùng CHECK (LoaiShop IN (N'Thường', N'Yêu thích', N'Mall')) trên bảng NGUOIBAN.",
        trapWarning:
          "Nhớ thêm tiền tố N cho chuỗi tiếng Việt có dấu (N'Thường', N'Yêu thích') và viết đúng chữ hoa/thường.",
        checkTests: [
          {
            name: "Chấp nhận LoaiShop = 'Thường'",
            sql: "INSERT INTO NGUOIBAN VALUES ('SH901', N'Shop Thường', N'TP.HCM', N'Thường', '2025-01-01');",
          },
          {
            name: "Chấp nhận LoaiShop = 'Yêu thích'",
            sql: "INSERT INTO NGUOIBAN VALUES ('SH902', N'Shop Yêu Thích', N'Hà Nội', N'Yêu thích', '2025-01-01');",
          },
          {
            name: "Chấp nhận LoaiShop = 'Mall'",
            sql: "INSERT INTO NGUOIBAN VALUES ('SH903', N'Shop Mall', N'Đà Nẵng', N'Mall', '2025-01-01');",
          },
          {
            name: "Chặn LoaiShop = 'VIP' (ngoài danh mục)",
            sql: "INSERT INTO NGUOIBAN VALUES ('SH904', N'Shop Lỗi', N'TP.HCM', N'VIP', '2025-01-01');",
          },
          {
            name: "Chặn UPDATE LoaiShop = 'Chính hãng' trên SH01",
            sql: "UPDATE NGUOIBAN SET LoaiShop = N'Chính hãng' WHERE MaShop = 'SH01';",
          },
        ],
      },
      {
        id: 'HC07_23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger INSERT CT_DONHANG: Kiểm tra tồn kho & tự động giảm SoLuongTon',
        prompt:
          'Khi thêm mới một chi tiết đơn hàng vào đơn chưa bị hủy, số lượng đặt mua (SoLuong) không được vượt quá số lượng tồn kho (SoLuongTon) của sản phẩm đó; nếu hợp lệ thì tự động giảm SoLuongTon tương ứng trong bảng SANPHAM. Hãy viết trigger cho thao tác thêm mới một chi tiết đơn hàng.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CT_DONHANG_Insert_TonKho
ON CT_DONHANG
FOR INSERT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM SANPHAM sp
        JOIN (
            SELECT i.MaSP, SUM(i.SoLuong) AS TongDat
            FROM INSERTED i
            JOIN DONHANG dh ON i.MaDH = dh.MaDH
            WHERE dh.TrangThaiDH <> N'Đã hủy'
            GROUP BY i.MaSP
        ) t ON sp.MaSP = t.MaSP
        WHERE t.TongDat > sp.SoLuongTon
    )
    BEGIN
        RAISERROR(N'Số lượng đặt mua vượt quá số lượng tồn kho hiện tại!', 16, 1);
        ROLLBACK TRANSACTION;
        RETURN;
    END

    UPDATE SANPHAM
    SET SoLuongTon = SoLuongTon - (
        SELECT SUM(i.SoLuong)
        FROM INSERTED i
        JOIN DONHANG dh ON i.MaDH = dh.MaDH
        WHERE i.MaSP = SANPHAM.MaSP
          AND dh.TrangThaiDH <> N'Đã hủy'
    )
    WHERE MaSP IN (
        SELECT i.MaSP
        FROM INSERTED i
        JOIN DONHANG dh ON i.MaDH = dh.MaDH
        WHERE dh.TrangThaiDH <> N'Đã hủy'
    );
END;`,
        hint: "Viết Trigger FOR INSERT trên CT_DONHANG. Bước 1: gom SUM(i.SoLuong) theo i.MaSP cho các đơn chưa bị hủy (dh.TrangThaiDH <> N'Đã hủy') rồi kiểm tra nếu > sp.SoLuongTon thì RAISERROR + ROLLBACK + RETURN. Bước 2: trừ tổng SUM(i.SoLuong) tương ứng vào SANPHAM.SoLuongTon.",
        trapWarning:
          "3 bẫy rất hay mất điểm: (1) Chèn cùng lúc 2 dòng cho CÙNG 1 MaSP vào 2 đơn khác nhau (ví dụ tồn 5, mỗi đơn mua 3 -> tổng 6 > 5) phải gom SUM(SoLuong) theo MaSP cả khi kiểm tra lẫn khi trừ kho!; (2) Đơn 'Đã hủy' không kiểm tra và không trừ tồn kho; (3) Nhớ RETURN sau ROLLBACK.",
        triggerTests: [
          {
            name: 'Thêm chi tiết hợp lệ vào đơn chưa hủy (DH03 mua 3 SP01, tồn 10 -> còn 7)',
            category: 'Đơn dòng hợp lệ',
            actions: ["INSERT INTO CT_DONHANG VALUES ('DH03', 'SP01', 3, 3600000);"],
          },
          {
            name: 'Biên mua sạch kho (DH03 mua đúng 5 SP07, tồn 5 -> giảm về 0)',
            category: 'Biên tồn kho về 0',
            actions: ["INSERT INTO CT_DONHANG VALUES ('DH03', 'SP07', 5, 4000000);"],
          },
          {
            name: 'Chặn đặt vượt tồn kho 1 đơn vị (DH03 mua 6 SP07 khi tồn chỉ 5 -> ROLLBACK)',
            category: 'Biên vượt tồn kho',
            actions: ["INSERT INTO CT_DONHANG VALUES ('DH03', 'SP07', 6, 4800000);"],
          },
          {
            name: "Thêm chi tiết vào đơn 'Đã hủy' (DH05 đặt 99 SP07) -> Chấp nhận và KHÔNG trừ tồn kho SP07",
            category: 'Đơn đã hủy không trừ kho',
            actions: ["INSERT INTO CT_DONHANG VALUES ('DH05', 'SP07', 99, 79200000);"],
          },
          {
            name: 'Batch INSERT 2 sản phẩm khác nhau cùng hợp lệ (SP01: 10-2=8, SP02: 8-3=5)',
            category: 'Đa dòng khác sản phẩm',
            actions: [
              "INSERT INTO CT_DONHANG VALUES ('DH03', 'SP01', 2, 2400000), ('DH03', 'SP02', 3, 1500000);",
            ],
          },
          {
            name: 'Batch INSERT CÙNG 1 sản phẩm SP07 vào 2 đơn chưa hủy (2 + 3 = 5 <= tồn 5 -> giảm về 0)',
            category: 'Đa dòng cùng MaSP (hợp lệ)',
            actions: [
              "INSERT INTO CT_DONHANG VALUES ('DH03', 'SP07', 2, 1600000), ('DH06', 'SP07', 3, 2400000);",
            ],
          },
          {
            name: 'Batch INSERT CÙNG 1 sản phẩm SP07 vào 2 đơn chưa hủy (3 + 3 = 6 > tồn 5 -> ROLLBACK toàn bộ)',
            category: 'Đa dòng cùng MaSP (vượt tổng)',
            actions: [
              "INSERT INTO CT_DONHANG VALUES ('DH03', 'SP07', 3, 2400000), ('DH06', 'SP07', 3, 2400000);",
            ],
          },
          {
            name: 'Batch INSERT 1 dòng hợp lệ (SP01) + 1 dòng vượt tồn (SP07) -> ROLLBACK không trừ SP01',
            category: 'Đa dòng hỗn hợp (Rollback)',
            actions: [
              "INSERT INTO CT_DONHANG VALUES ('DH03', 'SP01', 2, 2400000), ('DH03', 'SP07', 10, 8000000);",
            ],
          },
        ],
      },
      {
        id: 'HC07_31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Đơn Đã giao 2025 dùng voucher ≥ 100K & mua từ gian hàng khác tỉnh người mua",
        prompt:
          'Liệt kê các đơn hàng (mã đơn hàng, tên người mua, ngày đặt, tổng thanh toán) có trạng thái ‘Đã giao’ trong năm 2025 sử dụng voucher có mức giảm từ 100,000 VNĐ trở lên nhưng mua sản phẩm từ các gian hàng ở khác tỉnh/thành phố với người mua.',
        starterSql: '',
        solutionSql: `SELECT DISTINCT dh.MaDH, nm.HoTen, dh.NgayDat, dh.TongThanhToan
FROM DONHANG dh
JOIN NGUOIMUA nm ON dh.MaNM = nm.MaNM
JOIN VOUCHER vc ON dh.MaVC = vc.MaVC
JOIN CT_DONHANG ct ON dh.MaDH = ct.MaDH
JOIN SANPHAM sp ON ct.MaSP = sp.MaSP
JOIN NGUOIBAN nb ON sp.MaShop = nb.MaShop
WHERE dh.TrangThaiDH = N'Đã giao'
  AND YEAR(dh.NgayDat) = 2025
  AND vc.GiaTriGiam >= 100000
  AND nb.TinhThanh <> nm.TinhThanh;`,
        hint: "Kết chuỗi 6 bảng DONHANG - NGUOIMUA - VOUCHER - CT_DONHANG - SANPHAM - NGUOIBAN, lọc TrangThaiDH = N'Đã giao', YEAR(NgayDat) = 2025, GiaTriGiam >= 100000 và nb.TinhThanh <> nm.TinhThanh. Dùng DISTINCT để mỗi đơn hàng chỉ xuất hiện 1 lần.",
        trapWarning:
          'Một đơn hàng có thể mua nhiều sản phẩm khác tỉnh, nếu quên DISTINCT sẽ lặp mã đơn hàng! Đồng thời "từ 100,000 VNĐ trở lên" là >= 100000.',
      },
      {
        id: 'HC07_32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP',
        ordered: false,
        title: "Giao + Trừ: Người mua mua CẢ 'Mall' và 'Yêu thích' (2025) và không có đơn hủy 2025",
        prompt:
          'Tìm các người mua (mã, họ tên) đã từng mua hàng tại cả hai loại gian hàng ‘Mall’ và ‘Yêu thích’ trong năm 2025 nhưng không có đơn hàng nào bị ‘Đã hủy’ trong năm 2025.',
        starterSql: '',
        solutionSql: `SELECT nm.MaNM, nm.HoTen
FROM NGUOIMUA nm
JOIN DONHANG dh ON nm.MaNM = dh.MaNM
JOIN CT_DONHANG ct ON dh.MaDH = ct.MaDH
JOIN SANPHAM sp ON ct.MaSP = sp.MaSP
JOIN NGUOIBAN nb ON sp.MaShop = nb.MaShop
WHERE YEAR(dh.NgayDat) = 2025
  AND nb.LoaiShop = N'Mall'
INTERSECT
SELECT nm.MaNM, nm.HoTen
FROM NGUOIMUA nm
JOIN DONHANG dh ON nm.MaNM = dh.MaNM
JOIN CT_DONHANG ct ON dh.MaDH = ct.MaDH
JOIN SANPHAM sp ON ct.MaSP = sp.MaSP
JOIN NGUOIBAN nb ON sp.MaShop = nb.MaShop
WHERE YEAR(dh.NgayDat) = 2025
  AND nb.LoaiShop = N'Yêu thích'
EXCEPT
SELECT nm.MaNM, nm.HoTen
FROM NGUOIMUA nm
JOIN DONHANG dh ON nm.MaNM = dh.MaNM
WHERE YEAR(dh.NgayDat) = 2025
  AND dh.TrangThaiDH = N'Đã hủy';`,
        hint: "Dùng chuỗi phép toán tập hợp: (người mua Mall năm 2025) INTERSECT (người mua Yêu thích năm 2025) EXCEPT (người có đơn 'Đã hủy' trong năm 2025).",
        trapWarning:
          "Bẫy năm ở nhánh EXCEPT: đề chỉ loại người có đơn bị hủy TRONG NĂM 2025 (YEAR(dh.NgayDat) = 2025). Người mua từng hủy đơn năm 2024 nhưng năm 2025 không hủy đơn nào vẫn phải được giữ lại!",
      },
      {
        id: 'HC07_33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Sản phẩm 'Điện tử' của 'Mall' có trong TẤT CẢ đơn 'Đã giao' ngày 12/12/2025",
        prompt:
          'Tìm các sản phẩm (mã, tên sản phẩm) thuộc danh mục ‘Điện tử’ của các gian hàng loại ‘Mall’ xuất hiện trong tất cả các đơn hàng ‘Đã giao’ đặt vào ngày 12/12/2025.',
        starterSql: '',
        solutionSql: `SELECT sp.MaSP, sp.TenSP
FROM SANPHAM sp
JOIN NGUOIBAN nb ON sp.MaShop = nb.MaShop
WHERE sp.DanhMuc = N'Điện tử'
  AND nb.LoaiShop = N'Mall'
  AND EXISTS (
      SELECT 1
      FROM DONHANG dh0
      WHERE dh0.TrangThaiDH = N'Đã giao'
        AND dh0.NgayDat = '12/12/2025'
  )
  AND NOT EXISTS (
      SELECT 1
      FROM DONHANG dh
      WHERE dh.TrangThaiDH = N'Đã giao'
        AND dh.NgayDat = '12/12/2025'
        AND NOT EXISTS (
            SELECT 1
            FROM CT_DONHANG ct
            WHERE ct.MaSP = sp.MaSP
              AND ct.MaDH = dh.MaDH
        )
  );`,
        hint: "Tập bị chia là SANPHAM kết NGUOIBAN (DanhMuc = N'Điện tử' AND LoaiShop = N'Mall'); tập chia là DONHANG (TrangThaiDH = N'Đã giao' AND NgayDat = '12/12/2025'); quan hệ nối là CT_DONHANG.",
        trapWarning:
          "Nếu quên lọc TrangThaiDH = N'Đã giao' trên tập chia DONHANG, một đơn ngày 12/12/2025 bị 'Đã hủy' hoặc 'Chờ xác nhận' không chứa sản phẩm đáp án sẽ làm rỗng kết quả!",
      },
      {
        id: 'HC07_34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY',
        ordered: false,
        title: "Tránh Fan-trap: Số sản phẩm & doanh thu Đã giao năm 2025 của mỗi gian hàng 'Mall'",
        prompt:
          'Với mỗi gian hàng loại ‘Mall’, hãy cho biết tổng số sản phẩm đang kinh doanh và tổng doanh thu thực tế (SUM(CT_DONHANG.ThanhTien)) từ các đơn hàng ‘Đã giao’ trong năm 2025 (tránh nhân chéo dòng, hiển thị 0 nếu chưa có doanh thu). Thông tin hiển thị: Mã gian hàng, tên gian hàng, số sản phẩm, tổng doanh thu.',
        starterSql: '',
        solutionSql: `SELECT
    nb.MaShop,
    nb.TenShop,
    ISNULL(sp_cnt.SoSanPham, 0) AS SoSanPham,
    ISNULL(dt.TongDoanhThu, 0) AS TongDoanhThu
FROM NGUOIBAN nb
LEFT JOIN (
    SELECT MaShop, COUNT(MaSP) AS SoSanPham
    FROM SANPHAM
    GROUP BY MaShop
) sp_cnt ON nb.MaShop = sp_cnt.MaShop
LEFT JOIN (
    SELECT sp.MaShop, SUM(ct.ThanhTien) AS TongDoanhThu
    FROM SANPHAM sp
    JOIN CT_DONHANG ct ON sp.MaSP = ct.MaSP
    JOIN DONHANG dh ON ct.MaDH = dh.MaDH
    WHERE dh.TrangThaiDH = N'Đã giao'
      AND YEAR(dh.NgayDat) = 2025
    GROUP BY sp.MaShop
) dt ON nb.MaShop = dt.MaShop
WHERE nb.LoaiShop = N'Mall';`,
        hint: "Tách thành 2 truy vấn con gom nhóm theo MaShop: một bảng đếm COUNT(MaSP) từ SANPHAM và một bảng tính SUM(ct.ThanhTien) từ SANPHAM JOIN CT_DONHANG JOIN DONHANG (lọc 'Đã giao' năm 2025), rồi LEFT JOIN cả hai vào NGUOIBAN (WHERE LoaiShop = N'Mall').",
        trapWarning:
          "Nếu dùng chuỗi LEFT JOIN NGUOIBAN -> SANPHAM -> CT_DONHANG -> DONHANG (lọc TrangThaiDH = N'Đã giao' ở ON của DONHANG) rồi SUM(ct.ThanhTien), tiền hàng của các đơn 'Đã hủy' vẫn bị cộng nhầm vì CT_DONHANG đã kết thành công!",
      },
      {
        id: 'HC07_35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: "Gian hàng (≥ 5 đơn 2025) có tỷ lệ đơn 'Đã giao' năm 2025 cao nhất",
        prompt:
          'Trong các gian hàng có ít nhất 5 đơn hàng khác nhau trong năm 2025 (tính mọi trạng thái), tìm gian hàng (mã gian hàng, tên gian hàng) có tỷ lệ đơn hàng ‘Đã giao’ trên tổng số đơn hàng của gian hàng đó trong năm 2025 cao nhất.',
        starterSql: '',
        solutionSql: `WITH ShopDonHang2025 AS (
    SELECT DISTINCT sp.MaShop, dh.MaDH, dh.TrangThaiDH
    FROM SANPHAM sp
    JOIN CT_DONHANG ct ON sp.MaSP = ct.MaSP
    JOIN DONHANG dh ON ct.MaDH = dh.MaDH
    WHERE YEAR(dh.NgayDat) = 2025
)
SELECT TOP 1 WITH TIES nb.MaShop, nb.TenShop
FROM NGUOIBAN nb
JOIN ShopDonHang2025 s ON nb.MaShop = s.MaShop
GROUP BY nb.MaShop, nb.TenShop
HAVING COUNT(s.MaDH) >= 5
ORDER BY CAST(SUM(CASE WHEN s.TrangThaiDH = N'Đã giao' THEN 1 ELSE 0 END) AS FLOAT) / COUNT(s.MaDH) DESC;`,
        hint: "Khử trùng cặp (MaShop, MaDH, TrangThaiDH) trong năm 2025 bằng CTE với DISTINCT trước (vì 1 đơn hàng có thể chứa nhiều sản phẩm cùng shop). Sau đó GROUP BY theo gian hàng, HAVING COUNT(MaDH) >= 5, và sắp xếp bằng phép chia số thực CAST(... AS FLOAT) / COUNT(...) kèm TOP 1 WITH TIES.",
        trapWarning:
          '3 bẫy chí mạng: (1) Chia nguyên (INT / INT) trong SQL Server làm 4/5 = 0, bắt buộc ép kiểu FLOAT hoặc nhân 1.0!; (2) 1 đơn có 2 sản phẩm cùng shop sẽ làm COUNT(*) bị đếm thành 2 đơn nếu không DISTINCT MaDH; (3) Phải dùng WITH TIES cho gian hàng đồng hạng tỷ lệ cao nhất!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC08 — QLSK (Quản lý tổ chức sự kiện và hội nghị)
  // =========================================================================
  {
    id: 'HC08',
    code: 'ĐỀ HC08',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý tổ chức sự kiện và hội nghị',
    dbName: 'QLSK',
    highlights: [
      'CHECK NgayBD ≤ NgayKT, TongGiaTri > 0 & SoKhachDuKien ≥ 20',
      'Trigger kép: SoKhachDuKien ≤ SucChua & chặn trùng lịch [NgayBD, NgayKT]',
      'EXCEPT loại địa điểm từng tổ chức sự kiện > 3 ngày & Phép chia Ven biển ≥ 500',
      'Fan-trap đếm sự kiện & tổng thiết bị Ánh sáng; Cực trị tỷ trọng thiết bị > 40%',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC08_QLSK.pdf',
    schema: {
      id: 'QLSK',
      name: 'Quản lý tổ chức sự kiện và hội nghị (QLSK)',
      description:
        'Lưu trữ thông tin địa điểm/sảnh tổ chức sự kiện, khách hàng đặt sự kiện, nhân sự điều phối, thiết bị sự kiện cho thuê, hợp đồng tổ chức sự kiện và chi tiết thiết bị sử dụng.',
      leafTables: ['CHITIETTB', 'HOPDONGSK'],
      derivedColumns: ['TongGiaTri', 'ThanhTien'],
      tables: [
        {
          name: 'DIADIEM',
          description: 'Lưu trữ thông tin Địa điểm / Sảnh tổ chức sự kiện',
          columns: [
            { name: 'MaDD', type: 'char(5)', pk: true, desc: 'Mã địa điểm' },
            { name: 'TenDD', type: 'nvarchar(50)', desc: 'Tên sảnh / Trung tâm sự kiện' },
            { name: 'KhuVuc', type: 'nvarchar(30)', desc: 'Khu vực (Trung tâm, Ngoại ô, Ven biển)' },
            { name: 'SucChua', type: 'int', desc: 'Sức chứa khách tối đa (người)' },
            { name: 'GiaThueNgay', type: 'money', desc: 'Giá thuê mỗi ngày (VNĐ)' },
          ],
        },
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng đặt sự kiện',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'TenKH', type: 'nvarchar(100)', desc: 'Tên cá nhân / Tổ chức' },
            {
              name: 'LoaiKH',
              type: 'nvarchar(30)',
              desc: 'Loại khách hàng (Cá nhân, Doanh nghiệp, Tổ chức phi lợi nhuận)',
            },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại liên hệ' },
          ],
        },
        {
          name: 'NHANSU',
          description: 'Lưu trữ thông tin Nhân sự điều phối sự kiện',
          columns: [
            { name: 'MaNS', type: 'char(5)', pk: true, desc: 'Mã nhân sự' },
            { name: 'HoTenNS', type: 'nvarchar(50)', desc: 'Họ tên nhân sự' },
            {
              name: 'VaiTro',
              type: 'nvarchar(30)',
              desc: 'Vai trò chính (Đạo diễn, Kỹ thuật âm thanh, Điều phối)',
            },
            { name: 'ThamNien', type: 'int', desc: 'Số năm kinh nghiệm' },
          ],
        },
        {
          name: 'THIETBI',
          description: 'Lưu trữ thông tin Thiết bị sự kiện cho thuê',
          columns: [
            { name: 'MaTB', type: 'char(5)', pk: true, desc: 'Mã thiết bị' },
            {
              name: 'TenTB',
              type: 'nvarchar(50)',
              desc: 'Tên thiết bị (Màn hình LED, Dàn âm thanh, Đèn sân khấu,...)',
            },
            {
              name: 'LoaiTB',
              type: 'nvarchar(30)',
              desc: 'Loại thiết bị (Âm thanh, Ánh sáng, Trình chiếu)',
            },
            { name: 'SoLuongKho', type: 'int', desc: 'Tổng số lượng thiết bị hiện có trong kho' },
            { name: 'DonGiaThue', type: 'money', desc: 'Đơn giá thuê mỗi sự kiện (VNĐ)' },
          ],
        },
        {
          name: 'HOPDONGSK',
          description: 'Lưu trữ thông tin Hợp đồng tổ chức sự kiện',
          columns: [
            { name: 'MaHDSK', type: 'char(5)', pk: true, desc: 'Mã hợp đồng sự kiện' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng' },
            { name: 'MaDD', type: 'char(5)', fk: 'DIADIEM(MaDD)', desc: 'Mã địa điểm tổ chức' },
            { name: 'MaNS', type: 'char(5)', fk: 'NHANSU(MaNS)', desc: 'Mã nhân sự điều phối chính' },
            { name: 'NgayBD', type: 'smalldatetime', desc: 'Ngày bắt đầu sự kiện' },
            { name: 'NgayKT', type: 'smalldatetime', desc: 'Ngày kết thúc sự kiện' },
            { name: 'SoKhachDuKien', type: 'int', desc: 'Số lượng khách tham dự dự kiến' },
            { name: 'TongGiaTri', type: 'money', desc: 'Tổng giá trị hợp đồng (VNĐ)' },
            {
              name: 'TrangThaiHD',
              type: 'nvarchar(20)',
              desc: 'Trạng thái (Đã ký, Đã hoàn thành, Đã hủy)',
            },
          ],
        },
        {
          name: 'CHITIETTB',
          description: 'Lưu trữ thông tin chi tiết thiết bị sử dụng trong sự kiện',
          columns: [
            {
              name: 'MaHDSK',
              type: 'char(5)',
              pk: true,
              fk: 'HOPDONGSK(MaHDSK)',
              desc: 'Mã hợp đồng sự kiện',
            },
            { name: 'MaTB', type: 'char(5)', pk: true, fk: 'THIETBI(MaTB)', desc: 'Mã thiết bị' },
            { name: 'SoLuongThue', type: 'int', desc: 'Số lượng thiết bị thuê' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền thuê thiết bị' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE DIADIEM (
    MaDD char(5) PRIMARY KEY,
    TenDD nvarchar(50),
    KhuVuc nvarchar(30),
    SucChua int,
    GiaThueNgay money
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    TenKH nvarchar(100),
    LoaiKH nvarchar(30),
    SoDT varchar(15)
);

CREATE TABLE NHANSU (
    MaNS char(5) PRIMARY KEY,
    HoTenNS nvarchar(50),
    VaiTro nvarchar(30),
    ThamNien int
);

CREATE TABLE THIETBI (
    MaTB char(5) PRIMARY KEY,
    TenTB nvarchar(50),
    LoaiTB nvarchar(30),
    SoLuongKho int,
    DonGiaThue money
);

CREATE TABLE HOPDONGSK (
    MaHDSK char(5) PRIMARY KEY,
    MaKH char(5),
    MaDD char(5),
    MaNS char(5),
    NgayBD smalldatetime,
    NgayKT smalldatetime,
    SoKhachDuKien int,
    TongGiaTri money,
    TrangThaiHD nvarchar(20),
    FOREIGN KEY (MaKH) REFERENCES KHACHHANG(MaKH),
    FOREIGN KEY (MaDD) REFERENCES DIADIEM(MaDD),
    FOREIGN KEY (MaNS) REFERENCES NHANSU(MaNS)
);

CREATE TABLE CHITIETTB (
    MaHDSK char(5),
    MaTB char(5),
    SoLuongThue int,
    ThanhTien money,
    PRIMARY KEY (MaHDSK, MaTB),
    FOREIGN KEY (MaHDSK) REFERENCES HOPDONGSK(MaHDSK),
    FOREIGN KEY (MaTB) REFERENCES THIETBI(MaTB)
);`,
      sampleSeedSql: `INSERT INTO DIADIEM VALUES
  ('DD01', N'Sảnh Biển Xanh', N'Ven biển', 600, 45000000),
  ('DD02', N'Trung tâm Hội nghị Đại Dương', N'Ven biển', 500, 40000000),
  ('DD03', N'Sảnh Hoàng Gia', N'Trung tâm', 800, 60000000),
  ('DD04', N'Khu Sinh thái Xanh', N'Ngoại ô', 300, 25000000),
  ('DD05', N'Resort Cát Trắng', N'Ven biển', 400, 30000000);

INSERT INTO KHACHHANG VALUES
  ('KH01', N'Tập đoàn Công nghệ Sao Mai', N'Doanh nghiệp', '02838112233'),
  ('KH02', N'Công ty Cổ phần Ánh Dương', N'Doanh nghiệp', '02838223344'),
  ('KH03', N'Nguyễn Thị Thanh Thảo', N'Cá nhân', '0909112233'),
  ('KH04', N'Quỹ Trái Tim Xanh', N'Tổ chức phi lợi nhuận', '02838445566');

INSERT INTO NHANSU VALUES
  ('NS01', N'Trần Quốc Việt', N'Đạo diễn', 7),
  ('NS02', N'Lê Minh Châu', N'Đạo diễn', 5),
  ('NS03', N'Phạm Hoàng Long', N'Điều phối', 6),
  ('NS04', N'Võ Gia Huy', N'Đạo diễn', 3);

INSERT INTO THIETBI VALUES
  ('TB01', N'Hệ thống loa Line Array', N'Âm thanh', 20, 15000000),
  ('TB02', N'Đèn Moving Head Beam', N'Ánh sáng', 50, 2000000),
  ('TB03', N'Đèn LED Par Sân khấu', N'Ánh sáng', 80, 1000000),
  ('TB04', N'Màn hình LED P3', N'Trình chiếu', 15, 25000000),
  ('TB05', N'Micro không dây Shure', N'Âm thanh', 30, 1500000);

INSERT INTO HOPDONGSK VALUES
  ('SK01', 'KH01', 'DD01', 'NS01', '2025-03-10', '2025-03-12', 500, 200000000, N'Đã hoàn thành'),
  ('SK02', 'KH02', 'DD02', 'NS01', '2025-04-05', '2025-04-06', 420, 150000000, N'Đã hoàn thành'),
  ('SK03', 'KH01', 'DD03', 'NS02', '2025-05-01', '2025-05-04', 640, 300000000, N'Đã hoàn thành'),
  ('SK04', 'KH03', 'DD01', 'NS03', '2025-06-10', '2025-06-10', 350, 100000000, N'Đã hoàn thành'),
  ('SK05', 'KH04', 'DD02', 'NS04', '2025-07-15', '2025-07-16', 450, 120000000, N'Đã hủy'),
  ('SK06', 'KH02', 'DD05', 'NS02', '2025-08-20', '2025-08-21', 350, 110000000, N'Đã hoàn thành'),
  ('SK07', 'KH01', 'DD04', 'NS01', '2024-11-10', '2024-11-11', 260, 90000000, N'Đã hoàn thành');

INSERT INTO CHITIETTB VALUES
  ('SK01', 'TB01', 2, 30000000),
  ('SK01', 'TB02', 10, 20000000),
  ('SK01', 'TB03', 15, 15000000),
  ('SK01', 'TB04', 1, 25000000),
  ('SK02', 'TB01', 2, 30000000),
  ('SK02', 'TB04', 2, 50000000),
  ('SK03', 'TB01', 4, 60000000),
  ('SK03', 'TB02', 10, 20000000),
  ('SK03', 'TB04', 1, 25000000),
  ('SK03', 'TB05', 10, 15000000),
  ('SK04', 'TB02', 5, 10000000),
  ('SK05', 'TB02', 20, 40000000),
  ('SK06', 'TB03', 10, 10000000),
  ('SK06', 'TB04', 1, 25000000);`,
      hiddenSeedSql: `INSERT INTO DIADIEM VALUES
  ('DD01', N'Sảnh Biển Xanh', N'Ven biển', 600, 45000000),
  ('DD02', N'Trung tâm Hội nghị Đại Dương', N'Ven biển', 500, 40000000),
  ('DD03', N'Sảnh Hoàng Gia', N'Trung tâm', 800, 60000000),
  ('DD04', N'Khu Sinh thái Xanh', N'Ngoại ô', 300, 25000000),
  ('DD05', N'Resort Cát Trắng', N'Ven biển', 499, 32000000),
  ('DD06', N'Cung Hội nghị Sóng Biển', N'Ven biển', 700, 55000000),
  ('DD07', N'Trung tâm Sự kiện Bình Minh', N'Trung tâm', 500, 38000000),
  ('DD08', N'Nhà hát Ngoại ô Mới', N'Ngoại ô', 400, 28000000);

INSERT INTO KHACHHANG VALUES
  ('KH01', N'Tập đoàn Công nghệ Sao Mai', N'Doanh nghiệp', '02838112233'),
  ('KH02', N'Công ty Cổ phần Ánh Dương', N'Doanh nghiệp', '02838223344'),
  ('KH03', N'Nguyễn Thị Thanh Thảo', N'Cá nhân', '0909112233'),
  ('KH04', N'Quỹ Trái Tim Xanh', N'Tổ chức phi lợi nhuận', '02838445566'),
  ('KH05', N'Tập đoàn Tài chính Đông Á', N'Doanh nghiệp', '02838556677');

INSERT INTO NHANSU VALUES
  ('NS01', N'Trần Quốc Việt', N'Đạo diễn', 8),
  ('NS02', N'Lê Minh Châu', N'Đạo diễn', 5),
  ('NS03', N'Phạm Hoàng Long', N'Điều phối', 6),
  ('NS04', N'Võ Gia Huy', N'Đạo diễn', 4),
  ('NS05', N'Nguyễn Thanh Bình', N'Kỹ thuật âm thanh', 7);

INSERT INTO THIETBI VALUES
  ('TB01', N'Hệ thống loa Line Array', N'Âm thanh', 20, 15000000),
  ('TB02', N'Đèn Moving Head Beam', N'Ánh sáng', 60, 2000000),
  ('TB03', N'Đèn LED Par Sân khấu', N'Ánh sáng', 100, 1000000),
  ('TB04', N'Màn hình LED P3', N'Trình chiếu', 15, 25000000),
  ('TB05', N'Micro không dây Shure', N'Âm thanh', 40, 1500000);

INSERT INTO HOPDONGSK VALUES
  -- NS01 (Đạo diễn, 8 năm): Đã hoàn thành tại cả 3 địa điểm Ven biển >= 500 (DD01, DD02, DD06) -> ĐẠT Q3.3!
  -- SK01 (DD01, 3 ngày = biên <=3, 481 > 480=80%): TongGiaTri 250M, TB=115M (>100M=40%) -> TIED MAX Q3.5 & ĐẠT Q3.1!
  ('SK01', 'KH01', 'DD01', 'NS01', '2025-02-10', '2025-02-12', 481, 250000000, N'Đã hoàn thành'),
  -- SK02 (DD02, 2 ngày, 400 = đúng 80% -> LOẠI Q3.1!): TongGiaTri 250M, TB=105M (>100M=40%) -> TIED MAX Q3.5!
  ('SK02', 'KH02', 'DD02', 'NS01', '2025-03-05', '2025-03-06', 400, 250000000, N'Đã hoàn thành'),
  -- SK03 (DD06, 2 ngày, 600 > 560=80%): NS01 -> ĐẠT Q3.1! TongGiaTri 350M, TB=140M (= đúng 40% -> LOẠI Q3.5!)
  ('SK03', 'KH05', 'DD06', 'NS01', '2025-04-10', '2025-04-11', 600, 350000000, N'Đã hoàn thành'),
  -- NS02 (Đạo diễn, 5 năm - biên): hoàn thành DD01, DD02 nhưng DD06 bị Đã hủy -> thiếu 1 cho Q3.3!
  ('SK04', 'KH01', 'DD01', 'NS02', '2025-05-01', '2025-05-02', 520, 180000000, N'Đã hoàn thành'),
  ('SK05', 'KH02', 'DD02', 'NS02', '2025-06-01', '2025-06-01', 420, 160000000, N'Đã hoàn thành'),
  ('SK06', 'KH05', 'DD06', 'NS02', '2025-07-01', '2025-07-02', 600, 400000000, N'Đã hủy'),
  -- NS03 (Điều phối, 6 năm - sai vai trò Q3.1): hoàn thành DD01, DD02, DD05 (499 < 500!), DD03 (Trung tâm) -> thiếu DD06 (bẫy đếm không lọc Ven biển >= 500 ở Q3.3!)
  ('SK07', 'KH03', 'DD01', 'NS03', '2025-08-01', '2025-08-02', 550, 140000000, N'Đã hoàn thành'),
  ('SK08', 'KH03', 'DD02', 'NS03', '2025-08-10', '2025-08-11', 450, 130000000, N'Đã hoàn thành'),
  ('SK09', 'KH01', 'DD05', 'NS03', '2025-08-20', '2025-08-21', 420, 120000000, N'Đã hoàn thành'),
  -- DD03 có sự kiện 4 ngày cho Doanh nghiệp -> LOẠI DD03 khỏi Q3.2!
  ('SK10', 'KH01', 'DD03', 'NS03', '2025-09-01', '2025-09-04', 700, 320000000, N'Đã hoàn thành'),
  -- DD07 có sự kiện 2 ngày cho Doanh nghiệp năm 2025 NHƯNG có sự kiện 4 ngày cho Cá nhân năm 2025 -> LOẠI DD07 khỏi Q3.2 (bẫy WHERE thay EXCEPT)!
  ('SK11', 'KH02', 'DD07', 'NS04', '2025-03-10', '2025-03-11', 450, 150000000, N'Đã hoàn thành'),
  ('SK12', 'KH03', 'DD07', 'NS05', '2025-10-01', '2025-10-04', 300, 190000000, N'Đã hoàn thành'),
  -- SK13: TongGiaTri 400M, TB=200M (50% > 40%) nhưng TrangThaiHD = 'Đã ký' -> LOẠI Q3.5 & Q3.4!
  ('SK13', 'KH05', 'DD03', 'NS01', '2025-11-10', '2025-11-11', 700, 400000000, N'Đã ký'),
  -- SK14: DD04 chỉ có sự kiện năm 2024 (TongGiaTri 380M, TB > 40% năm 2024 -> LOẠI Q3.5 & DD04 hiện 0, 0 ở Q3.4!)
  ('SK14', 'KH01', 'DD04', 'NS01', '2024-11-05', '2024-11-06', 280, 380000000, N'Đã hoàn thành');

INSERT INTO CHITIETTB VALUES
  -- SK01 (250M): TB = 30+20+15+50 = 115M (>100M=40%) -> TIED MAX Q3.5; Ánh sáng = 10+15 = 25 (2 dòng fan-trap!)
  ('SK01', 'TB01', 2, 30000000),
  ('SK01', 'TB02', 10, 20000000),
  ('SK01', 'TB03', 15, 15000000),
  ('SK01', 'TB04', 2, 50000000),
  -- SK02 (250M): TB = 30+75 = 105M (>100M=40%) -> TIED MAX Q3.5; Ánh sáng = 0!
  ('SK02', 'TB01', 2, 30000000),
  ('SK02', 'TB04', 3, 75000000),
  -- SK03 (350M): TB = 60+20+10+50 = 140M (= đúng 40% -> LOẠI Q3.5!); DD06 Ánh sáng = 10+10 = 20
  ('SK03', 'TB01', 4, 60000000),
  ('SK03', 'TB02', 10, 20000000),
  ('SK03', 'TB03', 10, 10000000),
  ('SK03', 'TB04', 2, 50000000),
  -- SK04 (180M): TB = 120M (66.7% tỷ lệ cao hơn nhưng TongGiaTri 180M < 250M -> bẫy sắp xếp theo tỷ lệ!)
  ('SK04', 'TB01', 4, 60000000),
  ('SK04', 'TB02', 5, 10000000),
  ('SK04', 'TB04', 2, 50000000),
  -- SK06 (Đã hủy): thuê 30 đèn Ánh sáng -> không được cộng vào DD06 ở Q3.4!
  ('SK06', 'TB02', 30, 60000000),
  -- SK07 (DD01): thuê 8 đèn Ánh sáng -> tổng DD01 Ánh sáng = 25+5+8 = 38
  ('SK07', 'TB03', 8, 8000000),
  -- SK10 (DD03): thuê 12 đèn Ánh sáng
  ('SK10', 'TB02', 12, 24000000),
  -- SK13 (Đã ký, 400M): TB = 200M -> không vào Q3.5 vì chưa hoàn thành!
  ('SK13', 'TB04', 8, 200000000),
  -- SK14 (2024, 380M): TB = 180M -> không vào Q3.5 vì năm 2024!
  ('SK14', 'TB04', 6, 150000000),
  ('SK14', 'TB02', 15, 30000000);`,
      zeroInjectSql: `INSERT INTO DIADIEM VALUES ('DD901', N'Sảnh Ven Sông Mới', N'Ngoại ô', 250, 20000000);
INSERT INTO KHACHHANG VALUES ('KH901', N'Công ty TNHH Mới Thành Lập', N'Doanh nghiệp', NULL);
INSERT INTO NHANSU VALUES ('NS901', N'Lâm Thị Mới', N'Đạo diễn', 5);`,
    },
    questions: [
      {
        id: 'HC08_1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý tổ chức sự kiện và hội nghị (QLSK)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLSK gồm 6 quan hệ: DIADIEM, KHACHHANG, NHANSU, THIETBI, HOPDONGSK và CHITIETTB theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính (lưu ý khóa chính tổ hợp trên CHITIETTB) và các khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE DIADIEM (
    MaDD char(5) PRIMARY KEY,
    TenDD nvarchar(50),
    KhuVuc nvarchar(30),
    SucChua int,
    GiaThueNgay money
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    TenKH nvarchar(100),
    LoaiKH nvarchar(30),
    SoDT varchar(15)
);

CREATE TABLE NHANSU (
    MaNS char(5) PRIMARY KEY,
    HoTenNS nvarchar(50),
    VaiTro nvarchar(30),
    ThamNien int
);

CREATE TABLE THIETBI (
    MaTB char(5) PRIMARY KEY,
    TenTB nvarchar(50),
    LoaiTB nvarchar(30),
    SoLuongKho int,
    DonGiaThue money
);

CREATE TABLE HOPDONGSK (
    MaHDSK char(5) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaDD char(5) FOREIGN KEY REFERENCES DIADIEM(MaDD),
    MaNS char(5) FOREIGN KEY REFERENCES NHANSU(MaNS),
    NgayBD smalldatetime,
    NgayKT smalldatetime,
    SoKhachDuKien int,
    TongGiaTri money,
    TrangThaiHD nvarchar(20)
);

CREATE TABLE CHITIETTB (
    MaHDSK char(5) FOREIGN KEY REFERENCES HOPDONGSK(MaHDSK),
    MaTB char(5) FOREIGN KEY REFERENCES THIETBI(MaTB),
    SoLuongThue int,
    ThanhTien money,
    PRIMARY KEY (MaHDSK, MaTB)
);`,
        hint: 'Tạo 4 bảng danh mục (DIADIEM, KHACHHANG, NHANSU, THIETBI) trước, rồi tạo HOPDONGSK (3 FK) và CHITIETTB với khóa chính tổ hợp PRIMARY KEY (MaHDSK, MaTB).',
        trapWarning:
          'Kiểm tra kỹ 3 khóa ngoại trên HOPDONGSK (MaKH, MaDD, MaNS) và khóa chính tổ hợp (MaHDSK, MaTB) trên CHITIETTB.',
      },
      {
        id: 'HC08_21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['HOPDONGSK'],
        strictNull: false,
        title: 'Ràng buộc NgayBD ≤ NgayKT, TongGiaTri > 0 và SoKhachDuKien ≥ 20',
        prompt:
          'Ngày bắt đầu sự kiện (NgayBD) không được lớn hơn ngày kết thúc (NgayKT); đồng thời giá trị hợp đồng (TongGiaTri) phải lớn hơn 0 và số khách dự kiến (SoKhachDuKien) từ 20 người trở lên.',
        starterSql: '',
        solutionSql: `ALTER TABLE HOPDONGSK
ADD CONSTRAINT CK_HOPDONGSK_DieuKien
CHECK (NgayBD <= NgayKT AND TongGiaTri > 0 AND SoKhachDuKien >= 20);`,
        hint: 'Gộp 3 điều kiện bằng toán tử AND trên bảng HOPDONGSK: NgayBD <= NgayKT AND TongGiaTri > 0 AND SoKhachDuKien >= 20.',
        trapWarning:
          'Lưu ý dấu biên: "không được lớn hơn" là NgayBD <= NgayKT (cho phép sự kiện diễn ra trong 1 ngày NgayBD = NgayKT), "lớn hơn 0" là > 0, và "từ 20 người trở lên" là >= 20!',
        checkTests: [
          {
            name: 'Chấp nhận mốc biên NgayBD = NgayKT, TongGiaTri = 1, SoKhachDuKien = 20',
            sql: "INSERT INTO HOPDONGSK VALUES ('SK901', 'KH01', 'DD04', 'NS01', '2025-12-01', '2025-12-01', 20, 1, N'Đã ký');",
          },
          {
            name: 'Chặn NgayBD > NgayKT (ngày bắt đầu sau ngày kết thúc)',
            sql: "INSERT INTO HOPDONGSK VALUES ('SK902', 'KH01', 'DD04', 'NS01', '2025-12-05', '2025-12-03', 50, 50000000, N'Đã ký');",
          },
          {
            name: 'Chặn TongGiaTri = 0 (phải > 0)',
            sql: "INSERT INTO HOPDONGSK VALUES ('SK903', 'KH01', 'DD04', 'NS01', '2025-12-01', '2025-12-02', 50, 0, N'Đã ký');",
          },
          {
            name: 'Chặn TongGiaTri âm (-5000000)',
            sql: "INSERT INTO HOPDONGSK VALUES ('SK904', 'KH01', 'DD04', 'NS01', '2025-12-01', '2025-12-02', 50, -5000000, N'Đã ký');",
          },
          {
            name: 'Chặn SoKhachDuKien = 19 (< 20)',
            sql: "INSERT INTO HOPDONGSK VALUES ('SK905', 'KH01', 'DD04', 'NS01', '2025-12-01', '2025-12-02', 19, 50000000, N'Đã ký');",
          },
          {
            name: 'Chặn UPDATE SoKhachDuKien = 15 trên SK01',
            sql: "UPDATE HOPDONGSK SET SoKhachDuKien = 15 WHERE MaHDSK = 'SK01';",
          },
          {
            name: 'Chặn UPDATE TongGiaTri = 0 trên SK01',
            sql: "UPDATE HOPDONGSK SET TongGiaTri = 0 WHERE MaHDSK = 'SK01';",
          },
          {
            name: 'Chấp nhận UPDATE NgayKT = NgayBD và SoKhachDuKien = 20 trên SK01',
            sql: "UPDATE HOPDONGSK SET NgayKT = NgayBD, SoKhachDuKien = 20 WHERE MaHDSK = 'SK01';",
          },
        ],
      },
      {
        id: 'HC08_22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK',
        targetTables: ['THIETBI'],
        strictNull: false,
        title: "Ràng buộc loại thiết bị ('Âm thanh', 'Ánh sáng', 'Trình chiếu')",
        prompt:
          'Loại thiết bị (LoaiTB) chỉ nhận một trong các giá trị ‘Âm thanh’, ‘Ánh sáng’ hoặc ‘Trình chiếu’.',
        starterSql: '',
        solutionSql: `ALTER TABLE THIETBI
ADD CONSTRAINT CK_THIETBI_LoaiTB
CHECK (LoaiTB IN (N'Âm thanh', N'Ánh sáng', N'Trình chiếu'));`,
        hint: "Dùng CHECK (LoaiTB IN (N'Âm thanh', N'Ánh sáng', N'Trình chiếu')) trên bảng THIETBI.",
        trapWarning:
          'Luôn thêm tiền tố N trước các chuỗi Unicode tiếng Việt để tránh lỗi so sánh dấu trong SQL Server.',
        checkTests: [
          {
            name: "Chấp nhận LoaiTB = 'Âm thanh'",
            sql: "INSERT INTO THIETBI VALUES ('TB901', N'Loa Sub', N'Âm thanh', 10, 5000000);",
          },
          {
            name: "Chấp nhận LoaiTB = 'Ánh sáng'",
            sql: "INSERT INTO THIETBI VALUES ('TB902', N'Đèn Follow', N'Ánh sáng', 15, 3000000);",
          },
          {
            name: "Chấp nhận LoaiTB = 'Trình chiếu'",
            sql: "INSERT INTO THIETBI VALUES ('TB903', N'Máy chiếu 4K', N'Trình chiếu', 8, 8000000);",
          },
          {
            name: "Chặn LoaiTB = 'Sân khấu' (ngoài danh mục)",
            sql: "INSERT INTO THIETBI VALUES ('TB904', N'Bục gỗ', N'Sân khấu', 5, 4000000);",
          },
          {
            name: "Chặn UPDATE LoaiTB = 'Trang trí' trên TB01",
            sql: "UPDATE THIETBI SET LoaiTB = N'Trang trí' WHERE MaTB = 'TB01';",
          },
        ],
      },
      {
        id: 'HC08_23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER',
        title: 'Trigger INSERT/UPDATE HOPDONGSK: Kiểm tra sức chứa & chặn trùng lịch địa điểm',
        prompt:
          'Số khách dự kiến (SoKhachDuKien) của hợp đồng không được vượt quá sức chứa (SucChua) của địa điểm tổ chức, đồng thời tại cùng một thời điểm một địa điểm không được có hai hợp đồng chưa bị hủy có khoảng ngày [NgayBD, NgayKT] trùng nhau. Hãy viết trigger cho thao tác thêm mới hoặc sửa một hợp đồng sự kiện.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_HOPDONGSK_SucChua_TrungLich
ON HOPDONGSK
FOR INSERT, UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN DIADIEM dd ON i.MaDD = dd.MaDD
        WHERE i.SoKhachDuKien > dd.SucChua
    )
    BEGIN
        RAISERROR(N'Số khách dự kiến vượt quá sức chứa của địa điểm tổ chức!', 16, 1);
        ROLLBACK TRANSACTION;
        RETURN;
    END

    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN HOPDONGSK h
          ON i.MaDD = h.MaDD
         AND i.MaHDSK <> h.MaHDSK
        WHERE i.TrangThaiHD <> N'Đã hủy'
          AND h.TrangThaiHD <> N'Đã hủy'
          AND i.NgayBD <= h.NgayKT
          AND i.NgayKT >= h.NgayBD
    )
    BEGIN
        RAISERROR(N'Địa điểm đã có hợp đồng chưa bị hủy trùng khoảng ngày tổ chức!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: "Kiểm tra đồng thời 2 điều kiện trong Trigger FOR INSERT, UPDATE trên HOPDONGSK: (1) INSERTED JOIN DIADIEM có SoKhachDuKien > SucChua; (2) INSERTED i JOIN HOPDONGSK h cùng MaDD, khác MaHDSK, cả hai khác 'Đã hủy' và i.NgayBD <= h.NgayKT AND i.NgayKT >= h.NgayBD.",
        trapWarning:
          "Đừng quên 3 chi tiết then chốt: (1) Cho phép SoKhachDuKien = SucChua (chỉ chặn khi >); (2) Loại trừ chính hợp đồng đang sửa bằng i.MaHDSK <> h.MaHDSK; (3) Loại trừ trạng thái 'Đã hủy' ở cả i lẫn h và kiểm tra trùng điểm mút bằng <= / >=!",
        triggerTests: [
          {
            name: 'Thêm hợp đồng biên đúng sức chứa (SoKhachDuKien = SucChua = 600) và ngày kề sau SK01 (2025-03-13) -> Hợp lệ',
            category: 'Biên sức chứa & ngày kế tiếp',
            actions: [
              "INSERT INTO HOPDONGSK VALUES ('SK901', 'KH01', 'DD01', 'NS01', '2025-03-13', '2025-03-14', 600, 180000000, N'Đã ký');",
            ],
          },
          {
            name: 'Chặn vượt sức chứa 1 khách (DD01 sức chứa 600, đặt 601 khách vào ngày trống)',
            category: 'Vi phạm sức chứa',
            actions: [
              "INSERT INTO HOPDONGSK VALUES ('SK902', 'KH01', 'DD01', 'NS01', '2025-10-01', '2025-10-02', 601, 200000000, N'Đã ký');",
            ],
          },
          {
            name: 'Chặn trùng đúng ngày mút (2025-03-12 trùng NgayKT của SK01 tại DD01 dù sức chứa hợp lệ)',
            category: 'Biên trùng điểm mút',
            actions: [
              "INSERT INTO HOPDONGSK VALUES ('SK903', 'KH02', 'DD01', 'NS02', '2025-03-12', '2025-03-14', 300, 150000000, N'Đã ký');",
            ],
          },
          {
            name: "Thêm hợp đồng mới trùng ngày với hợp đồng 'Đã hủy' (SK05 tại DD02) -> Hợp lệ",
            category: 'Bỏ qua HĐ đã hủy',
            actions: [
              "INSERT INTO HOPDONGSK VALUES ('SK904', 'KH02', 'DD02', 'NS02', '2025-07-15', '2025-07-17', 480, 170000000, N'Đã ký');",
            ],
          },
          {
            name: "Thêm hợp đồng trạng thái 'Đã hủy' dù trùng ngày với SK01 (DD01) -> Hợp lệ",
            category: 'Bản ghi thêm là Đã hủy',
            actions: [
              "INSERT INTO HOPDONGSK VALUES ('SK905', 'KH02', 'DD01', 'NS02', '2025-03-11', '2025-03-12', 400, 150000000, N'Đã hủy');",
            ],
          },
          {
            name: 'UPDATE chỉnh ngày kết thúc SK01 sang ngày trống (2025-03-13) và giữ sức chứa <= 600 -> Hợp lệ',
            category: 'UPDATE hợp lệ',
            actions: ["UPDATE HOPDONGSK SET NgayKT = '2025-03-13', SoKhachDuKien = 580 WHERE MaHDSK = 'SK01';"],
          },
          {
            name: 'Chặn UPDATE tăng SoKhachDuKien của SK02 (DD02 sức chứa 500) lên 520',
            category: 'UPDATE vượt sức chứa',
            actions: ["UPDATE HOPDONGSK SET SoKhachDuKien = 520 WHERE MaHDSK = 'SK02';"],
          },
          {
            name: 'Chặn UPDATE dời ngày SK04 (DD01) sang trùng lịch SK01 (2025-03-11)',
            category: 'UPDATE trùng lịch',
            actions: [
              "UPDATE HOPDONGSK SET NgayBD = '2025-03-11', NgayKT = '2025-03-11' WHERE MaHDSK = 'SK04';",
            ],
          },
          {
            name: 'Batch INSERT 2 hợp đồng cùng DD04 giao ngày nhau trong 1 lệnh -> ROLLBACK toàn bộ',
            category: 'Đa dòng tự trùng lịch',
            actions: [
              "INSERT INTO HOPDONGSK VALUES ('SK906', 'KH01', 'DD04', 'NS01', '2025-11-01', '2025-11-03', 200, 80000000, N'Đã ký'), ('SK907', 'KH02', 'DD04', 'NS02', '2025-11-03', '2025-11-05', 250, 90000000, N'Đã ký');",
            ],
          },
          {
            name: 'Batch INSERT 2 hợp đồng hợp lệ tại 2 địa điểm khác nhau (DD03 và DD04) -> Hợp lệ',
            category: 'Đa dòng hợp lệ',
            actions: [
              "INSERT INTO HOPDONGSK VALUES ('SK908', 'KH01', 'DD03', 'NS01', '2025-11-01', '2025-11-02', 750, 220000000, N'Đã ký'), ('SK909', 'KH02', 'DD04', 'NS02', '2025-11-01', '2025-11-02', 250, 80000000, N'Đã ký');",
            ],
          },
        ],
      },
      {
        id: 'HC08_31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Hợp đồng Đã hoàn thành 2025 do Đạo diễn ≥ 5 năm phụ trách & khách > 80% sức chứa",
        prompt:
          'Liệt kê các hợp đồng sự kiện (mã hợp đồng, tên khách hàng, tên địa điểm, tổng giá trị) đã hoàn thành trong năm 2025 do nhân sự có vai trò ‘Đạo diễn’ và thâm niên từ 5 năm trở lên phụ trách, có số khách dự kiến lớn hơn 80% sức chứa của địa điểm.',
        starterSql: '',
        solutionSql: `SELECT hd.MaHDSK, kh.TenKH, dd.TenDD, hd.TongGiaTri
FROM HOPDONGSK hd
JOIN KHACHHANG kh ON hd.MaKH = kh.MaKH
JOIN DIADIEM dd ON hd.MaDD = dd.MaDD
JOIN NHANSU ns ON hd.MaNS = ns.MaNS
WHERE hd.TrangThaiHD = N'Đã hoàn thành'
  AND YEAR(hd.NgayBD) = 2025
  AND ns.VaiTro = N'Đạo diễn'
  AND ns.ThamNien >= 5
  AND hd.SoKhachDuKien > 0.8 * dd.SucChua;`,
        hint: "Kết 4 bảng HOPDONGSK - KHACHHANG - DIADIEM - NHANSU, lọc TrangThaiHD = N'Đã hoàn thành', YEAR(NgayBD) = 2025, VaiTro = N'Đạo diễn', ThamNien >= 5 và SoKhachDuKien > 0.8 * dd.SucChua.",
        trapWarning:
          'Cẩn thận phép chia nguyên: nếu viết (80 / 100) * dd.SucChua thì 80 / 100 = 0! Hãy viết 0.8 * dd.SucChua hoặc hd.SoKhachDuKien * 100 > 80 * dd.SucChua (dấu >, không lấy bằng 80%).',
      },
      {
        id: 'HC08_32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'SET-OP',
        ordered: false,
        title: "Phép trừ: Địa điểm tổ chức cho 'Doanh nghiệp' năm 2025 & chưa từng có sự kiện > 3 ngày",
        prompt:
          'Tìm các địa điểm (mã, tên địa điểm) đã tổ chức sự kiện trong năm 2025 cho khách hàng ‘Doanh nghiệp’ nhưng chưa từng tổ chức sự kiện nào kéo dài trên 3 ngày (DATEDIFF(DAY, NgayBD, NgayKT) + 1 > 3).',
        starterSql: '',
        solutionSql: `SELECT dd.MaDD, dd.TenDD
FROM DIADIEM dd
JOIN HOPDONGSK hd ON dd.MaDD = hd.MaDD
JOIN KHACHHANG kh ON hd.MaKH = kh.MaKH
WHERE YEAR(hd.NgayBD) = 2025
  AND kh.LoaiKH = N'Doanh nghiệp'
EXCEPT
SELECT dd.MaDD, dd.TenDD
FROM DIADIEM dd
JOIN HOPDONGSK hd ON dd.MaDD = hd.MaDD
WHERE DATEDIFF(DAY, hd.NgayBD, hd.NgayKT) + 1 > 3;`,
        hint: "Dùng EXCEPT: nhánh 1 tìm các địa điểm có sự kiện năm 2025 của khách 'Doanh nghiệp'; nhánh 2 loại toàn bộ các địa điểm có bất kỳ hợp đồng nào thỏa DATEDIFF(DAY, NgayBD, NgayKT) + 1 > 3.",
        trapWarning:
          'Không được gộp điều kiện DATEDIFF(...) + 1 <= 3 vào WHERE của nhánh 1! Một địa điểm tổ chức 1 sự kiện 2 ngày cho Doanh nghiệp VÀ 1 sự kiện 4 ngày cho Cá nhân sẽ lọt sai nếu không dùng EXCEPT / NOT IN / NOT EXISTS!',
      },
      {
        id: 'HC08_33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'DIVISION',
        ordered: false,
        title: "Phép chia: Nhân sự điều phối 'Đã hoàn thành' tại TẤT CẢ địa điểm 'Ven biển' ≥ 500 khách",
        prompt:
          'Tìm các nhân sự (mã, họ tên) đã điều phối sự kiện thành công (‘Đã hoàn thành’) tại tất cả các địa điểm thuộc khu vực ‘Ven biển’ có sức chứa từ 500 người trở lên.',
        starterSql: '',
        solutionSql: `SELECT ns.MaNS, ns.HoTenNS
FROM NHANSU ns
WHERE EXISTS (
    SELECT 1
    FROM DIADIEM dd0
    WHERE dd0.KhuVuc = N'Ven biển'
      AND dd0.SucChua >= 500
)
AND NOT EXISTS (
    SELECT 1
    FROM DIADIEM dd
    WHERE dd.KhuVuc = N'Ven biển'
      AND dd.SucChua >= 500
      AND NOT EXISTS (
          SELECT 1
          FROM HOPDONGSK hd
          WHERE hd.MaNS = ns.MaNS
            AND hd.MaDD = dd.MaDD
            AND hd.TrangThaiHD = N'Đã hoàn thành'
      )
);`,
        hint: "Tập bị chia là NHANSU; tập chia là DIADIEM (KhuVuc = N'Ven biển' AND SucChua >= 500); quan hệ nối là HOPDONGSK có TrangThaiHD = N'Đã hoàn thành'.",
        trapWarning:
          'Chú ý mốc biên SucChua >= 500 (địa điểm Ven biển sức chứa đúng 500 khách vẫn nằm trong tập chia, còn 499 khách thì không) và bắt buộc lọc TrangThaiHD = N\'Đã hoàn thành\' trong NOT EXISTS thứ hai!',
      },
      {
        id: 'HC08_34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'GROUP BY',
        ordered: false,
        title: "Tránh Fan-trap: Số sự kiện Đã hoàn thành & tổng thiết bị 'Ánh sáng' năm 2025 theo địa điểm",
        prompt:
          'Với mỗi địa điểm, hãy cho biết số sự kiện ‘Đã hoàn thành’ trong năm 2025 và tổng số lượng thiết bị loại ‘Ánh sáng’ đã được thuê tại địa điểm đó trong các sự kiện nói trên (hiển thị 0 nếu không có). Thông tin hiển thị: Mã địa điểm, tên địa điểm, số sự kiện, tổng thiết bị ánh sáng.',
        starterSql: '',
        solutionSql: `SELECT
    dd.MaDD,
    dd.TenDD,
    ISNULL(sk.SoSuKien, 0) AS SoSuKien,
    ISNULL(as_tb.TongThietBiAnhSang, 0) AS TongThietBiAnhSang
FROM DIADIEM dd
LEFT JOIN (
    SELECT MaDD, COUNT(MaHDSK) AS SoSuKien
    FROM HOPDONGSK
    WHERE TrangThaiHD = N'Đã hoàn thành'
      AND YEAR(NgayBD) = 2025
    GROUP BY MaDD
) sk ON dd.MaDD = sk.MaDD
LEFT JOIN (
    SELECT hd.MaDD, SUM(ct.SoLuongThue) AS TongThietBiAnhSang
    FROM HOPDONGSK hd
    JOIN CHITIETTB ct ON hd.MaHDSK = ct.MaHDSK
    JOIN THIETBI tb ON ct.MaTB = tb.MaTB
    WHERE hd.TrangThaiHD = N'Đã hoàn thành'
      AND YEAR(hd.NgayBD) = 2025
      AND tb.LoaiTB = N'Ánh sáng'
    GROUP BY hd.MaDD
) as_tb ON dd.MaDD = as_tb.MaDD;`,
        hint: "Tách thành 2 truy vấn con gom theo MaDD: một bảng đếm COUNT(MaHDSK) sự kiện 'Đã hoàn thành' năm 2025, một bảng tính SUM(ct.SoLuongThue) các thiết bị LoaiTB = N'Ánh sáng' thuộc các sự kiện đó; rồi LEFT JOIN vào DIADIEM và bọc ISNULL(..., 0).",
        trapWarning:
          "Hai bẫy lớn: (1) Nếu LEFT JOIN thẳng DIADIEM -> HOPDONGSK -> CHITIETTB rồi COUNT(hd.MaHDSK) không có DISTINCT, sự kiện thuê nhiều dòng thiết bị sẽ bị đếm trùng; (2) Nếu LEFT JOIN THIETBI với điều kiện LoaiTB = N'Ánh sáng' ở ON nhưng lại SUM(ct.SoLuongThue) trực tiếp, số lượng thiết bị 'Âm thanh' vẫn bị cộng nhầm!",
      },
      {
        id: 'HC08_35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'EXTREMA',
        ordered: false,
        title: 'Hợp đồng Đã hoàn thành 2025 có tiền thiết bị > 40% tổng giá trị & giá trị cao nhất',
        prompt:
          'Tìm các hợp đồng sự kiện (mã hợp đồng, mã khách hàng, tổng giá trị) đã hoàn thành năm 2025 có tổng thành tiền thiết bị (SUM(ThanhTien)) chiếm hơn 40% tổng giá trị hợp đồng (TongGiaTri) và có tổng giá trị cao nhất trong nhóm đó.',
        starterSql: '',
        solutionSql: `SELECT TOP 1 WITH TIES hd.MaHDSK, hd.MaKH, hd.TongGiaTri
FROM HOPDONGSK hd
JOIN CHITIETTB ct ON hd.MaHDSK = ct.MaHDSK
WHERE hd.TrangThaiHD = N'Đã hoàn thành'
  AND YEAR(hd.NgayBD) = 2025
GROUP BY hd.MaHDSK, hd.MaKH, hd.TongGiaTri
HAVING SUM(ct.ThanhTien) > 0.4 * hd.TongGiaTri
ORDER BY hd.TongGiaTri DESC;`,
        hint: "Lọc các hợp đồng 'Đã hoàn thành' trong năm 2025, kết với CHITIETTB, GROUP BY theo (MaHDSK, MaKH, TongGiaTri), lọc HAVING SUM(ct.ThanhTien) > 0.4 * hd.TongGiaTri và dùng TOP 1 WITH TIES ORDER BY hd.TongGiaTri DESC.",
        trapWarning:
          '3 bẫy cần tránh: (1) "Chiếm hơn 40%" là > 0.4 * TongGiaTri (không lấy dấu bằng 40%); (2) Sắp xếp theo hd.TongGiaTri DESC (KHÔNG phải theo tỷ lệ phần trăm thiết bị); (3) Phải dùng TOP 1 WITH TIES cho các hợp đồng đồng hạng tổng giá trị cao nhất!',
      },
    ],
  },
];
