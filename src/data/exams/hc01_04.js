/**
 * UIT-SQL-ExamLab — Bộ Đề Hardcore (Đề HC01 – HC04)
 * - ĐỀ HC01 (QLHK): Quản lý đặt vé hàng không
 * - ĐỀ HC02 (QLNHG): Quản lý ngân hàng và khoản vay
 * - ĐỀ HC03 (QLBH): Quản lý bảo hiểm nhân thọ
 * - ĐỀ HC04 (QLCF): Quản lý chuỗi cửa hàng cà phê
 */

export const EXAMS = [
  // =========================================================================
  // ĐỀ HC01 — QLHK: QUẢN LÝ ĐẶT VÉ HÀNG KHÔNG
  // =========================================================================
  {
    id: 'HC01',
    code: 'ĐỀ HC01',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý đặt vé hàng không',
    dbName: 'QLHK',
    highlights: [
      'DATEDIFF(MINUTE) & ORDER BY đa cột',
      'Trigger kiểm soát sức chứa chuyến bay (INSERT, UPDATE)',
      'Phép chia hạng thẻ Bạch kim & Phòng chờ',
      'Thống kê sân bay đi tránh lặp COUNT(DISTINCT)',
      'Top 1 đồng hạng theo từng LoaiDV',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC01_QLHK.pdf',
    schema: {
      id: 'QLHK',
      name: 'Quản lý đặt vé hàng không (QLHK)',
      shortName: 'QL Hàng không',
      description:
        'Quản lý đội máy bay, hành khách, chuyến bay, dịch vụ cộng thêm, vé máy bay và chi tiết dịch vụ theo vé.',
      tables: [
        {
          name: 'MAYBAY',
          description: 'Lưu trữ thông tin Máy bay',
          columns: [
            { name: 'MaMB', type: 'char(5)', pk: true, desc: 'Mã máy bay' },
            { name: 'TenMB', type: 'nvarchar(50)', desc: 'Tên dòng máy bay (A321, B787,...)' },
            { name: 'HangSX', type: 'nvarchar(30)', desc: 'Hãng sản xuất (Airbus, Boeing)' },
            { name: 'SucChua', type: 'int', desc: 'Số ghế hành khách tối đa' },
            { name: 'TrangThaiMB', type: 'nvarchar(20)', desc: 'Trạng thái (Hoạt động, Bảo dưỡng)' },
          ],
        },
        {
          name: 'HANHKHACH',
          description: 'Lưu trữ thông tin Hành khách',
          columns: [
            { name: 'MaHK', type: 'char(5)', pk: true, desc: 'Mã hành khách' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên hành khách' },
            { name: 'CCCD', type: 'nvarchar(15)', desc: 'Số CCCD / Hộ chiếu' },
            { name: 'QuocTich', type: 'nvarchar(50)', desc: 'Quốc tịch' },
            { name: 'HangThe', type: 'nvarchar(20)', desc: 'Hạng thẻ (Phổ thông, Bạc, Vàng, Bạch kim)' },
          ],
        },
        {
          name: 'CHUYENBAY',
          description: 'Lưu trữ thông tin Chuyến bay',
          columns: [
            { name: 'MaCB', type: 'char(5)', pk: true, desc: 'Mã chuyến bay' },
            { name: 'MaMB', type: 'char(5)', fk: 'MAYBAY(MaMB)', desc: 'Mã máy bay thực hiện' },
            { name: 'SanBayDi', type: 'varchar(10)', desc: 'Mã sân bay khởi hành (SGN, HAN, DAD,...)' },
            { name: 'SanBayDen', type: 'varchar(10)', desc: 'Mã sân bay đến (SGN, HAN, NRT, ICN,...)' },
            { name: 'GioKhoiHanh', type: 'smalldatetime', desc: 'Thời gian khởi hành' },
            { name: 'GioHaCanh', type: 'smalldatetime', desc: 'Thời gian hạ cánh dự kiến' },
            { name: 'GiaVeCoBan', type: 'money', desc: 'Giá vé cơ bản (VNĐ)' },
          ],
        },
        {
          name: 'DICHVUBAY',
          description: 'Lưu trữ thông tin Dịch vụ cộng thêm trên chuyến bay',
          columns: [
            { name: 'MaDV', type: 'char(5)', pk: true, desc: 'Mã dịch vụ' },
            { name: 'TenDV', type: 'nvarchar(50)', desc: 'Tên dịch vụ (Hành lý 20kg, Suất ăn nóng,...)' },
            { name: 'LoaiDV', type: 'nvarchar(30)', desc: 'Loại dịch vụ (Hành lý, Ẩm thực, Phòng chờ)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá dịch vụ (VNĐ)' },
          ],
        },
        {
          name: 'VEBAY',
          description: 'Lưu trữ thông tin Vé máy bay của hành khách',
          columns: [
            { name: 'MaVe', type: 'char(5)', pk: true, desc: 'Mã vé bay' },
            { name: 'MaCB', type: 'char(5)', fk: 'CHUYENBAY(MaCB)', desc: 'Mã chuyến bay' },
            { name: 'MaHK', type: 'char(5)', fk: 'HANHKHACH(MaHK)', desc: 'Mã hành khách' },
            { name: 'HangVe', type: 'nvarchar(20)', desc: 'Hạng vé (Phổ thông, Thương gia)' },
            { name: 'NgayDatVe', type: 'smalldatetime', desc: 'Ngày đặt vé' },
            { name: 'TongTien', type: 'money', desc: 'Tổng tiền vé và dịch vụ (VNĐ)' },
            { name: 'TinhTrangVe', type: 'nvarchar(20)', desc: 'Tình trạng vé (Đã thanh toán, Chưa thanh toán, Đã hủy)' },
          ],
        },
        {
          name: 'CT_DICHVU',
          description: 'Lưu trữ thông tin chi tiết dịch vụ cộng thêm theo vé',
          columns: [
            { name: 'MaVe', type: 'char(5)', pk: true, fk: 'VEBAY(MaVe)', desc: 'Mã vé bay' },
            { name: 'MaDV', type: 'char(5)', pk: true, fk: 'DICHVUBAY(MaDV)', desc: 'Mã dịch vụ cộng thêm' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng dịch vụ đăng ký' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền dịch vụ' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE MAYBAY (
    MaMB char(5) PRIMARY KEY,
    TenMB nvarchar(50),
    HangSX nvarchar(30),
    SucChua int,
    TrangThaiMB nvarchar(20)
);

CREATE TABLE HANHKHACH (
    MaHK char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(15),
    QuocTich nvarchar(50),
    HangThe nvarchar(20)
);

CREATE TABLE CHUYENBAY (
    MaCB char(5) PRIMARY KEY,
    MaMB char(5) REFERENCES MAYBAY(MaMB),
    SanBayDi varchar(10),
    SanBayDen varchar(10),
    GioKhoiHanh smalldatetime,
    GioHaCanh smalldatetime,
    GiaVeCoBan money
);

CREATE TABLE DICHVUBAY (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money
);

CREATE TABLE VEBAY (
    MaVe char(5) PRIMARY KEY,
    MaCB char(5) REFERENCES CHUYENBAY(MaCB),
    MaHK char(5) REFERENCES HANHKHACH(MaHK),
    HangVe nvarchar(20),
    NgayDatVe smalldatetime,
    TongTien money,
    TinhTrangVe nvarchar(20)
);

CREATE TABLE CT_DICHVU (
    MaVe char(5) REFERENCES VEBAY(MaVe),
    MaDV char(5) REFERENCES DICHVUBAY(MaDV),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaVe, MaDV)
);`,
      sampleSeedSql: `INSERT INTO MAYBAY VALUES
  ('MB001', N'Boeing 787-9 Dreamliner', N'Boeing', 250, N'Hoạt động'),
  ('MB002', N'Boeing 737 MAX 8', N'Boeing', 180, N'Hoạt động'),
  ('MB003', N'Airbus A321neo', N'Airbus', 200, N'Hoạt động'),
  ('MB004', N'Cessna Citation CJ3', N'Cessna', 3, N'Hoạt động'),
  ('MB005', N'Beechcraft King Air', N'Beechcraft', 2, N'Bảo dưỡng');

INSERT INTO HANHKHACH VALUES
  ('HK001', N'Nguyễn Minh Quân', '079200001111', N'Việt Nam', N'Bạch kim'),
  ('HK002', N'Trần Thị Bảo Ngọc', '079200002222', N'Việt Nam', N'Vàng'),
  ('HK003', N'Lê Hoàng Phúc', '001199003333', N'Việt Nam', N'Bạch kim'),
  ('HK004', N'Phạm Quốc Bảo', '048201004444', N'Việt Nam', N'Bạc'),
  ('HK005', N'Võ Thị Thảo Vy', '079198005555', N'Việt Nam', N'Phổ thông'),
  ('HK006', N'Đặng Gia Huy', '079197006666', N'Việt Nam', N'Bạch kim');

INSERT INTO CHUYENBAY VALUES
  ('CB001', 'MB001', 'SGN', 'NRT', '2025-03-10 08:00:00', '2025-03-10 13:30:00', 5200000),
  ('CB002', 'MB002', 'SGN', 'ICN', '2025-04-15 09:00:00', '2025-04-15 12:00:00', 4500000),
  ('CB003', 'MB001', 'DAD', 'ICN', '2025-05-20 14:00:00', '2025-05-20 18:15:00', 4500000),
  ('CB004', 'MB003', 'HAN', 'SGN', '2025-06-05 07:00:00', '2025-06-05 09:10:00', 2200000),
  ('CB005', 'MB004', 'SGN', 'PQC', '2025-07-12 10:00:00', '2025-07-12 11:00:00', 1800000),
  ('CB006', 'MB005', 'CXR', 'SGN', '2025-08-01 15:00:00', '2025-08-01 16:15:00', 1500000),
  ('CB007', 'MB001', 'SGN', 'NRT', '2024-11-20 08:00:00', '2024-11-20 13:30:00', 5500000);

INSERT INTO DICHVUBAY VALUES
  ('DV001', N'Phòng chờ Thương gia Nội địa', N'Phòng chờ', 600000),
  ('DV002', N'Phòng chờ Bông Sen Quốc tế', N'Phòng chờ', 900000),
  ('DV003', N'Hành lý ký gửi 20kg', N'Hành lý', 350000),
  ('DV004', N'Hành lý ký gửi 30kg', N'Hành lý', 550000),
  ('DV005', N'Suất ăn nóng kiểu Á', N'Ẩm thực', 250000),
  ('DV006', N'Tiệc rượu vang & bò bít tết', N'Ẩm thực', 750000);

INSERT INTO VEBAY VALUES
  ('VE001', 'CB001', 'HK001', N'Thương gia', '2025-02-20 09:00:00', 10500000, N'Đã thanh toán'),
  ('VE002', 'CB002', 'HK001', N'Phổ thông', '2025-03-25 14:20:00', 6650000, N'Đã thanh toán'),
  ('VE003', 'CB003', 'HK002', N'Thương gia', '2025-04-20 11:10:00', 9200000, N'Đã thanh toán'),
  ('VE004', 'CB004', 'HK002', N'Phổ thông', '2025-05-10 08:30:00', 2550000, N'Đã thanh toán'),
  ('VE005', 'CB001', 'HK003', N'Thương gia', '2025-02-25 16:45:00', 9800000, N'Đã thanh toán'),
  ('VE006', 'CB005', 'HK004', N'Phổ thông', '2025-06-20 10:00:00', 2150000, N'Đã thanh toán'),
  ('VE007', 'CB005', 'HK005', N'Phổ thông', '2025-06-21 10:15:00', 2050000, N'Chưa thanh toán'),
  ('VE008', 'CB005', 'HK006', N'Phổ thông', '2025-06-22 10:30:00', 1800000, N'Đã hủy'),
  ('VE009', 'CB006', 'HK004', N'Phổ thông', '2025-07-15 12:00:00', 1500000, N'Đã hủy'),
  ('VE010', 'CB007', 'HK003', N'Phổ thông', '2024-11-01 09:00:00', 5500000, N'Đã thanh toán');

INSERT INTO CT_DICHVU VALUES
  ('VE001', 'DV001', 1, 600000),
  ('VE001', 'DV006', 2, 1500000),
  ('VE002', 'DV002', 2, 1800000),
  ('VE002', 'DV003', 1, 350000),
  ('VE003', 'DV001', 1, 600000),
  ('VE003', 'DV002', 1, 900000),
  ('VE003', 'DV004', 2, 1100000),
  ('VE005', 'DV001', 1, 600000),
  ('VE005', 'DV005', 2, 500000),
  ('VE006', 'DV003', 1, 350000);`,
      hiddenSeedSql: `INSERT INTO MAYBAY VALUES
  ('MB101', N'Boeing 787-10', N'Boeing', 280, N'Hoạt động'),
  ('MB102', N'Boeing 777-300ER', N'Boeing', 300, N'Hoạt động'),
  ('MB103', N'Airbus A350-900', N'Airbus', 260, N'Hoạt động'),
  ('MB104', N'Cessna Latitude', N'Cessna', 4, N'Hoạt động');

INSERT INTO HANHKHACH VALUES
  ('HK101', N'Nguyễn Thế Anh', '079090010001', N'Việt Nam', N'Bạch kim'),
  ('HK102', N'Trần Bảo Trâm', '079092010002', N'Việt Nam', N'Vàng'),
  ('HK103', N'Lê Đức Huy', '001088010003', N'Việt Nam', N'Bạch kim'),
  ('HK104', N'Phạm Hoài Thu', '048095010004', N'Việt Nam', N'Bạc'),
  ('HK105', N'Hoàng Minh Khang', '079091010005', N'Việt Nam', N'Phổ thông'),
  ('HK106', N'Vũ Khánh Linh', '001094010006', N'Việt Nam', N'Vàng'),
  ('HK107', N'Đỗ Nhật Minh', '079087010007', N'Việt Nam', N'Bạch kim'),
  ('HK108', N'Bùi Phương Thảo', '079089010008', N'Việt Nam', N'Bạch kim'),
  ('HK109', N'Ngô Gia Kiệt', '079086010009', N'Việt Nam', N'Bạch kim');

INSERT INTO CHUYENBAY VALUES
  ('CB105', 'MB101', 'SGN', 'NRT', '2025-03-05 08:00:00', '2025-03-05 13:30:00', 5000000),
  ('CB102', 'MB102', 'SGN', 'ICN', '2025-04-10 09:00:00', '2025-04-10 13:30:00', 5000000),
  ('CB101', 'MB101', 'DAD', 'SIN', '2025-05-12 10:00:00', '2025-05-12 13:00:00', 3100000),
  ('CB103', 'MB102', 'SGN', 'BKK', '2025-06-15 08:00:00', '2025-06-15 10:59:00', 6000000),
  ('CB104', 'MB101', 'DAD', 'ICN', '2025-07-18 12:00:00', '2025-07-18 16:00:00', 3000000),
  ('CB106', 'MB103', 'SGN', 'SYD', '2025-08-20 20:00:00', '2025-08-21 04:00:00', 7500000),
  ('CB107', 'MB103', 'HAN', 'SGN', '2025-09-01 07:00:00', '2025-09-01 09:10:00', 2200000),
  ('CB108', 'MB104', 'CXR', 'SGN', '2025-10-05 11:00:00', '2025-10-05 12:15:00', 1800000),
  ('CB109', 'MB104', 'PQC', 'SGN', '2025-10-12 14:00:00', '2025-10-12 15:10:00', 1900000),
  ('CB110', 'MB101', 'SGN', 'NRT', '2024-12-10 08:00:00', '2024-12-10 13:30:00', 5800000);

INSERT INTO DICHVUBAY VALUES
  ('DV101', N'Phòng chờ Bông Sen Nội địa', N'Phòng chờ', 600000),
  ('DV102', N'Phòng chờ Bông Sen Quốc tế', N'Phòng chờ', 900000),
  ('DV103', N'Phòng chờ VIP First Class', N'Phòng chờ', 1200000),
  ('DV104', N'Hành lý ký gửi 20kg', N'Hành lý', 400000),
  ('DV105', N'Hành lý ký gửi 32kg', N'Hành lý', 700000),
  ('DV106', N'Suất ăn Âu cao cấp', N'Ẩm thực', 500000),
  ('DV107', N'Suất ăn Nhật Bản Omakase', N'Ẩm thực', 500000);

INSERT INTO VEBAY VALUES
  ('VE101', 'CB105', 'HK101', N'Thương gia', '2025-02-15 09:00:00', 12000000, N'Đã thanh toán'),
  ('VE102', 'CB102', 'HK101', N'Phổ thông', '2025-03-20 10:00:00', 6500000, N'Đã thanh toán'),
  ('VE103', 'CB101', 'HK102', N'Thương gia', '2025-04-25 11:00:00', 9500000, N'Đã thanh toán'),
  ('VE104', 'CB106', 'HK102', N'Phổ thông', '2025-07-10 12:00:00', 8200000, N'Đã thanh toán'),
  ('VE105', 'CB105', 'HK103', N'Thương gia', '2025-02-18 09:00:00', 11000000, N'Đã thanh toán'),
  ('VE106', 'CB101', 'HK103', N'Phổ thông', '2025-04-28 09:30:00', 4000000, N'Đã thanh toán'),
  ('VE107', 'CB107', 'HK103', N'Phổ thông', '2025-08-15 10:00:00', 2200000, N'Đã hủy'),
  ('VE108', 'CB110', 'HK104', N'Phổ thông', '2024-11-20 08:00:00', 6000000, N'Đã thanh toán'),
  ('VE109', 'CB102', 'HK104', N'Thương gia', '2025-03-22 08:00:00', 9000000, N'Đã thanh toán'),
  ('VE110', 'CB101', 'HK105', N'Phổ thông', '2025-04-29 14:00:00', 3500000, N'Đã thanh toán'),
  ('VE111', 'CB102', 'HK105', N'Thương gia', '2025-03-23 15:00:00', 8800000, N'Chưa thanh toán'),
  ('VE112', 'CB105', 'HK106', N'Thương gia', '2025-02-20 16:00:00', 10500000, N'Đã thanh toán'),
  ('VE113', 'CB107', 'HK106', N'Phổ thông', '2025-08-20 16:00:00', 2500000, N'Đã thanh toán'),
  ('VE114', 'CB105', 'HK107', N'Thương gia', '2025-02-22 09:00:00', 10000000, N'Đã thanh toán'),
  ('VE115', 'CB102', 'HK107', N'Thương gia', '2025-03-28 09:00:00', 9600000, N'Đã thanh toán'),
  ('VE116', 'CB106', 'HK108', N'Thương gia', '2025-07-25 10:00:00', 13000000, N'Đã thanh toán'),
  ('VE117', 'CB109', 'HK108', N'Phổ thông', '2025-09-20 10:00:00', 2200000, N'Đã hủy'),
  ('VE118', 'CB109', 'HK105', N'Phổ thông', '2025-09-21 11:00:00', 1900000, N'Chưa thanh toán'),
  ('VE119', 'CB106', 'HK109', N'Thương gia', '2025-07-28 11:00:00', 12500000, N'Đã thanh toán'),
  ('VE120', 'CB110', 'HK109', N'Thương gia', '2024-12-01 11:00:00', 11000000, N'Đã thanh toán');

INSERT INTO CT_DICHVU VALUES
  ('VE101', 'DV101', 2, 1200000),
  ('VE101', 'DV102', 2, 1800000),
  ('VE102', 'DV103', 1, 1200000),
  ('VE102', 'DV105', 2, 1400000),
  ('VE103', 'DV101', 2, 1200000),
  ('VE103', 'DV102', 1, 900000),
  ('VE103', 'DV103', 1, 1200000),
  ('VE104', 'DV105', 1, 700000),
  ('VE104', 'DV106', 3, 1500000),
  ('VE105', 'DV107', 3, 1500000),
  ('VE114', 'DV101', 2, 1200000),
  ('VE114', 'DV102', 1, 900000),
  ('VE115', 'DV101', 1, 600000),
  ('VE115', 'DV104', 2, 800000),
  ('VE116', 'DV101', 1, 600000),
  ('VE116', 'DV102', 2, 1800000),
  ('VE117', 'DV103', 1, 1200000),
  ('VE117', 'DV104', 5, 2000000),
  ('VE119', 'DV101', 1, 600000),
  ('VE119', 'DV102', 1, 900000),
  ('VE120', 'DV103', 1, 1200000),
  ('VE120', 'DV104', 6, 2400000);`,
      zeroInjectSql: `INSERT INTO HANHKHACH VALUES ('Z901', N'Nguyễn Văn Mới', '079099999901', N'Việt Nam', N'Bạch kim');
INSERT INTO CHUYENBAY VALUES ('Z901', 'MB104', 'VCA', 'SGN', '2025-11-01 08:00:00', '2025-11-01 09:00:00', 1400000);`,
      leafTables: ['CT_DICHVU', 'VEBAY'],
      derivedColumns: ['TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'HC01_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL (6 bảng, PK & FK)',
        title: 'Tạo lược đồ CSDL Quản lý đặt vé hàng không (QLHK)',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLHK" gồm 6 quan hệ: MAYBAY, HANHKHACH, CHUYENBAY, DICHVUBAY, VEBAY và CT_DICHVU với đầy đủ thuộc tính, kiểu dữ liệu, khóa chính (chú ý khóa chính tổ hợp của CT_DICHVU) và các khóa ngoại theo đúng đặc tả lược đồ.',
        starterSql: '',
        solutionSql: `CREATE TABLE MAYBAY (
    MaMB char(5) PRIMARY KEY,
    TenMB nvarchar(50),
    HangSX nvarchar(30),
    SucChua int,
    TrangThaiMB nvarchar(20)
);

CREATE TABLE HANHKHACH (
    MaHK char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(15),
    QuocTich nvarchar(50),
    HangThe nvarchar(20)
);

CREATE TABLE CHUYENBAY (
    MaCB char(5) PRIMARY KEY,
    MaMB char(5) REFERENCES MAYBAY(MaMB),
    SanBayDi varchar(10),
    SanBayDen varchar(10),
    GioKhoiHanh smalldatetime,
    GioHaCanh smalldatetime,
    GiaVeCoBan money
);

CREATE TABLE DICHVUBAY (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money
);

CREATE TABLE VEBAY (
    MaVe char(5) PRIMARY KEY,
    MaCB char(5) REFERENCES CHUYENBAY(MaCB),
    MaHK char(5) REFERENCES HANHKHACH(MaHK),
    HangVe nvarchar(20),
    NgayDatVe smalldatetime,
    TongTien money,
    TinhTrangVe nvarchar(20)
);

CREATE TABLE CT_DICHVU (
    MaVe char(5) REFERENCES VEBAY(MaVe),
    MaDV char(5) REFERENCES DICHVUBAY(MaDV),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaVe, MaDV)
);`,
        hint: 'Tạo các bảng cha độc lập (MAYBAY, HANHKHACH, DICHVUBAY) trước, tiếp theo là CHUYENBAY -> VEBAY -> CT_DICHVU với PRIMARY KEY (MaVe, MaDV).',
        trapWarning:
          'Không đặt khóa chính đơn lẻ lên từng cột MaVe và MaDV của bảng CT_DICHVU; phải khai báo khóa chính tổ hợp PRIMARY KEY (MaVe, MaDV).',
      },
      {
        id: 'HC01_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        targetTables: ['CHUYENBAY'],
        strictNull: false,
        tag: 'CHECK (So sánh 2 cặp cột)',
        title: 'Ràng buộc sân bay đi khác sân bay đến và giờ khởi hành < giờ hạ cánh',
        prompt:
          'Sân bay đi (SanBayDi) phải khác sân bay đến (SanBayDen), đồng thời thời gian khởi hành (GioKhoiHanh) phải nhỏ hơn thời gian hạ cánh (GioHaCanh).',
        starterSql: '',
        solutionSql: `ALTER TABLE CHUYENBAY
ADD CONSTRAINT CK_CHUYENBAY_SanBay_ThoiGian
CHECK (SanBayDi <> SanBayDen AND GioKhoiHanh < GioHaCanh);`,
        hint: 'Dùng ALTER TABLE CHUYENBAY ADD CONSTRAINT ... CHECK (SanBayDi <> SanBayDen AND GioKhoiHanh < GioHaCanh).',
        trapWarning:
          'Thời gian khởi hành phải NHỎ HƠN HẲN (<) thời gian hạ cánh, không dùng <= vì chuyến bay không thể kéo dài 0 phút.',
        checkTests: [
          {
            name: 'Chấp nhận chuyến bay hợp lệ cùng ngày',
            sql: "INSERT INTO CHUYENBAY VALUES ('CB901', 'MB001', 'SGN', 'HAN', '2025-06-01 08:00:00', '2025-06-01 10:15:00', 2500000);",
          },
          {
            name: 'Chấp nhận chuyến bay qua đêm (khác ngày)',
            sql: "INSERT INTO CHUYENBAY VALUES ('CB902', 'MB001', 'SGN', 'NRT', '2025-06-01 23:00:00', '2025-06-02 06:30:00', 5200000);",
          },
          {
            name: 'Chặn chuyến bay có SanBayDi trùng SanBayDen',
            sql: "INSERT INTO CHUYENBAY VALUES ('CB903', 'MB001', 'SGN', 'SGN', '2025-06-01 08:00:00', '2025-06-01 10:00:00', 2000000);",
          },
          {
            name: 'Chặn mốc biên GioKhoiHanh = GioHaCanh',
            sql: "INSERT INTO CHUYENBAY VALUES ('CB904', 'MB001', 'SGN', 'DAD', '2025-06-01 08:00:00', '2025-06-01 08:00:00', 1800000);",
          },
          {
            name: 'Chặn GioKhoiHanh > GioHaCanh',
            sql: "INSERT INTO CHUYENBAY VALUES ('CB905', 'MB001', 'SGN', 'DAD', '2025-06-01 10:00:00', '2025-06-01 08:00:00', 1800000);",
          },
          {
            name: 'Chặn UPDATE làm SanBayDen trùng SanBayDi',
            sql: "UPDATE CHUYENBAY SET SanBayDen = 'SGN' WHERE MaCB = 'CB001';",
          },
          {
            name: 'Chặn UPDATE làm GioHaCanh bằng GioKhoiHanh',
            sql: "UPDATE CHUYENBAY SET GioHaCanh = GioKhoiHanh WHERE MaCB = 'CB001';",
          },
        ],
      },
      {
        id: 'HC01_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        targetTables: ['HANHKHACH'],
        strictNull: false,
        tag: 'CHECK (Miền giá trị)',
        title: 'Ràng buộc hạng thẻ hành khách (Phổ thông, Bạc, Vàng, Bạch kim)',
        prompt:
          "Hạng thẻ hành khách (HangThe) chỉ nhận một trong các giá trị ‘Phổ thông’, ‘Bạc’, ‘Vàng’, ‘Bạch kim’.",
        starterSql: '',
        solutionSql: `ALTER TABLE HANHKHACH
ADD CONSTRAINT CK_HANHKHACH_HangThe
CHECK (HangThe IN (N'Phổ thông', N'Bạc', N'Vàng', N'Bạch kim'));`,
        hint: "Dùng CHECK (HangThe IN (N'Phổ thông', N'Bạc', N'Vàng', N'Bạch kim')).",
        trapWarning:
          "Chú ý đúng chính tả có dấu và tiền tố N'...' trong SQL Server; chữ 'kim' trong 'Bạch kim' viết thường.",
        checkTests: [
          {
            name: "Chấp nhận HangThe = 'Phổ thông'",
            sql: "INSERT INTO HANHKHACH VALUES ('HK901', N'Test A', '079099000901', N'Việt Nam', N'Phổ thông');",
          },
          {
            name: "Chấp nhận HangThe = 'Bạc'",
            sql: "INSERT INTO HANHKHACH VALUES ('HK902', N'Test B', '079099000902', N'Việt Nam', N'Bạc');",
          },
          {
            name: "Chấp nhận HangThe = 'Vàng'",
            sql: "INSERT INTO HANHKHACH VALUES ('HK903', N'Test C', '079099000903', N'Việt Nam', N'Vàng');",
          },
          {
            name: "Chấp nhận HangThe = 'Bạch kim'",
            sql: "INSERT INTO HANHKHACH VALUES ('HK904', N'Test D', '079099000904', N'Việt Nam', N'Bạch kim');",
          },
          {
            name: "Chặn HangThe = 'Kim cương' (ngoài danh mục)",
            sql: "INSERT INTO HANHKHACH VALUES ('HK905', N'Test E', '079099000905', N'Việt Nam', N'Kim cương');",
          },
          {
            name: "Chặn UPDATE HangThe sang 'Đồng'",
            sql: "UPDATE HANHKHACH SET HangThe = N'Đồng' WHERE MaHK = 'HK001';",
          },
        ],
      },
      {
        id: 'HC01_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER (Sức chứa chuyến bay)',
        title: 'Trigger kiểm tra số vé chưa hủy không vượt quá sức chứa máy bay',
        prompt:
          "Tổng số vé chưa bị hủy (TinhTrangVe khác ‘Đã hủy’) của mỗi chuyến bay không được vượt quá sức chứa (SucChua) của máy bay thực hiện chuyến bay đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới hoặc sửa một vé bay.",
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_VEBAY_SucChua
ON VEBAY
FOR INSERT, UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT cb.MaCB
        FROM CHUYENBAY cb
        JOIN MAYBAY mb ON cb.MaMB = mb.MaMB
        JOIN VEBAY vb ON vb.MaCB = cb.MaCB
        WHERE cb.MaCB IN (SELECT MaCB FROM inserted)
          AND vb.TinhTrangVe <> N'Đã hủy'
        GROUP BY cb.MaCB, mb.SucChua
        HAVING COUNT(vb.MaVe) > mb.SucChua
    )
    BEGIN
        RAISERROR(N'Tổng số vé chưa bị hủy của chuyến bay đã vượt quá sức chứa máy bay!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: "Đếm số vé có TinhTrangVe <> N'Đã hủy' trong bảng VEBAY theo từng MaCB nằm trong bảng inserted, đối chiếu với MAYBAY.SucChua qua CHUYENBAY. Nếu HAVING COUNT(vb.MaVe) > mb.SucChua thì ROLLBACK.",
        trapWarning:
          "Trigger FOR/AFTER chạy SAU khi DML đã ghi tạm vào VEBAY: tuyệt đối không cộng thêm COUNT(*) từ inserted vì sẽ đếm trùng (nhất là khi UPDATE vé đang có trên chuyến bay đã đầy chỗ!).",
        triggerTests: [
          {
            name: 'Đơn dòng hợp lệ đúng biên: thêm vé thứ 3/3 (chạm đúng SucChua = 3) trên CB005',
            category: 'Mốc biên sức chứa',
            actions: [
              "INSERT INTO VEBAY VALUES ('VE901', 'CB005', 'HK001', N'Phổ thông', '2025-06-25 09:00:00', 1800000, N'Đã thanh toán');",
            ],
          },
          {
            name: "Đơn dòng hợp lệ khi đã đủ chỗ: thêm thêm 1 vé 'Đã hủy' vào CB005 đang đạt 3/3 vé hiệu lực",
            category: 'Lọc trạng thái Đã hủy',
            actions: [
              "INSERT INTO VEBAY VALUES ('VE901', 'CB005', 'HK001', N'Phổ thông', '2025-06-25 09:00:00', 1800000, N'Đã thanh toán');",
              "INSERT INTO VEBAY VALUES ('VE902', 'CB005', 'HK002', N'Phổ thông', '2025-06-25 10:00:00', 1800000, N'Đã hủy');",
            ],
          },
          {
            name: 'Đơn dòng vi phạm (+1 vượt biên): thêm vé thứ 4/3 trên CB005 phải ROLLBACK',
            category: 'Vi phạm vượt sức chứa',
            actions: [
              "INSERT INTO VEBAY VALUES ('VE901', 'CB005', 'HK001', N'Phổ thông', '2025-06-25 09:00:00', 1800000, N'Đã thanh toán');",
              "INSERT INTO VEBAY VALUES ('VE902', 'CB005', 'HK002', N'Phổ thông', '2025-06-25 10:00:00', 1800000, N'Chưa thanh toán');",
            ],
          },
          {
            name: "UPDATE khôi phục vé 'Đã hủy' (VE008) thành 'Đã thanh toán' khi CB005 đã đạt 3/3 chỗ phải ROLLBACK",
            category: 'UPDATE trạng thái vé',
            actions: [
              "INSERT INTO VEBAY VALUES ('VE901', 'CB005', 'HK001', N'Phổ thông', '2025-06-25 09:00:00', 1800000, N'Đã thanh toán');",
              "UPDATE VEBAY SET TinhTrangVe = N'Đã thanh toán' WHERE MaVe = 'VE008';",
            ],
          },
          {
            name: 'UPDATE đổi thông tin giá/hạng trên vé hiện hữu khi CB005 đang đúng biên 3/3 vẫn hợp lệ (chống đếm trùng)',
            category: 'UPDATE không tăng số vé',
            actions: [
              "INSERT INTO VEBAY VALUES ('VE901', 'CB005', 'HK001', N'Phổ thông', '2025-06-25 09:00:00', 1800000, N'Đã thanh toán');",
              "UPDATE VEBAY SET HangVe = N'Thương gia', TongTien = 3200000 WHERE MaVe = 'VE006';",
            ],
          },
          {
            name: 'UPDATE chuyển chuyến bay (MaCB) của vé từ CB001 sang CB005 đang đủ 3/3 chỗ phải ROLLBACK',
            category: 'UPDATE đổi chuyến bay',
            actions: [
              "INSERT INTO VEBAY VALUES ('VE901', 'CB005', 'HK001', N'Phổ thông', '2025-06-25 09:00:00', 1800000, N'Đã thanh toán');",
              "UPDATE VEBAY SET MaCB = 'CB005' WHERE MaVe = 'VE001';",
            ],
          },
          {
            name: 'Batch đa dòng hợp lệ trên 2 chuyến bay (lấp đúng 3/3 cho CB005 và 2/2 cho CB006)',
            category: 'Multi-row batch hợp lệ',
            actions: [
              "INSERT INTO VEBAY VALUES ('VE901', 'CB005', 'HK001', N'Phổ thông', '2025-06-25 09:00:00', 1800000, N'Đã thanh toán'), ('VE902', 'CB006', 'HK002', N'Phổ thông', '2025-07-20 09:00:00', 1500000, N'Đã thanh toán'), ('VE903', 'CB006', 'HK003', N'Phổ thông', '2025-07-20 09:30:00', 1500000, N'Chưa thanh toán');",
            ],
          },
          {
            name: 'Batch đa dòng 1 chuyến hợp lệ (CB005) + 1 chuyến vượt sức chứa (CB006 nhận 3 vé > 2) phải ROLLBACK toàn bộ',
            category: 'Multi-row batch vi phạm',
            actions: [
              "INSERT INTO VEBAY VALUES ('VE901', 'CB005', 'HK001', N'Phổ thông', '2025-06-25 09:00:00', 1800000, N'Đã thanh toán'), ('VE902', 'CB006', 'HK002', N'Phổ thông', '2025-07-20 09:00:00', 1500000, N'Đã thanh toán'), ('VE903', 'CB006', 'HK003', N'Phổ thông', '2025-07-20 09:10:00', 1500000, N'Đã thanh toán'), ('VE904', 'CB006', 'HK004', N'Phổ thông', '2025-07-20 09:20:00', 1500000, N'Đã thanh toán');",
            ],
          },
        ],
      },
      {
        id: 'HC01_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: true,
        tag: 'JOIN, DATEDIFF & ORDER BY',
        title: 'Chuyến bay Boeing năm 2025 bay từ 180 phút và giá vé cơ bản > 3 triệu',
        prompt:
          "Liệt kê các chuyến bay (mã chuyến bay, sân bay đi, sân bay đến) thực hiện trong năm 2025 bởi máy bay hãng ‘Boeing’ có thời gian bay thực tế (tính bằng phút từ GioKhoiHanh đến GioHaCanh) từ 180 phút trở lên và giá vé cơ bản trên 3,000,000 VNĐ. Sắp xếp giảm dần theo giá vé cơ bản, cùng giá thì tăng dần theo mã chuyến bay.",
        starterSql: '',
        solutionSql: `SELECT cb.MaCB, cb.SanBayDi, cb.SanBayDen
FROM CHUYENBAY cb
JOIN MAYBAY mb ON cb.MaMB = mb.MaMB
WHERE YEAR(cb.GioKhoiHanh) = 2025
  AND mb.HangSX = N'Boeing'
  AND DATEDIFF(MINUTE, cb.GioKhoiHanh, cb.GioHaCanh) >= 180
  AND cb.GiaVeCoBan > 3000000
ORDER BY cb.GiaVeCoBan DESC, cb.MaCB ASC;`,
        hint: 'Kết CHUYENBAY với MAYBAY, dùng DATEDIFF(MINUTE, cb.GioKhoiHanh, cb.GioHaCanh) >= 180, cb.GiaVeCoBan > 3000000 và sắp xếp ORDER BY cb.GiaVeCoBan DESC, cb.MaCB ASC.',
        trapWarning:
          'Phân biệt >= 180 phút (lấy mốc 180) với > 3,000,000 (không lấy mốc 3,000,000). Chỉ hiển thị 3 cột (MaCB, SanBayDi, SanBayDen) dù ORDER BY có dùng GiaVeCoBan!',
      },
      {
        id: 'HC01_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Tập hợp (INTERSECT / EXCEPT)',
        title: 'Hành khách mua cả 2 hạng vé năm 2025 nhưng chưa từng bay từ HAN',
        prompt:
          "Tìm các hành khách (mã, họ tên) đã mua vé đã thanh toán cho cả hai hạng vé ‘Phổ thông’ và ‘Thương gia’ trong năm 2025 nhưng chưa từng đặt chuyến bay nào khởi hành từ sân bay ‘HAN’.",
        starterSql: '',
        solutionSql: `SELECT hk.MaHK, hk.HoTen
FROM HANHKHACH hk
JOIN VEBAY vb ON hk.MaHK = vb.MaHK
WHERE vb.TinhTrangVe = N'Đã thanh toán'
  AND YEAR(vb.NgayDatVe) = 2025
  AND vb.HangVe = N'Phổ thông'
INTERSECT
SELECT hk.MaHK, hk.HoTen
FROM HANHKHACH hk
JOIN VEBAY vb ON hk.MaHK = vb.MaHK
WHERE vb.TinhTrangVe = N'Đã thanh toán'
  AND YEAR(vb.NgayDatVe) = 2025
  AND vb.HangVe = N'Thương gia'
EXCEPT
SELECT hk.MaHK, hk.HoTen
FROM HANHKHACH hk
JOIN VEBAY vb ON hk.MaHK = vb.MaHK
JOIN CHUYENBAY cb ON vb.MaCB = cb.MaCB
WHERE cb.SanBayDi = 'HAN';`,
        hint: "Dùng tập hợp: (Khách mua vé 'Phổ thông' đã thanh toán năm 2025) INTERSECT (Khách mua vé 'Thương gia' đã thanh toán năm 2025) EXCEPT (Khách từng đặt bất kỳ chuyến bay nào có SanBayDi = 'HAN').",
        trapWarning:
          "Tuyệt đối không viết WHERE cb.SanBayDi <> 'HAN' vì khách vừa bay từ SGN vừa từng đặt vé từ HAN vẫn bị lọt vào kết quả. Điều kiện chưa từng đặt chuyến từ HAN áp dụng cho mọi trạng thái vé và mọi năm!",
      },
      {
        id: 'HC01_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Phép chia (Division)',
        title: 'Hành khách Bạch kim đăng ký tất cả dịch vụ Phòng chờ năm 2025',
        prompt:
          "Tìm các hành khách (mã, họ tên) có hạng thẻ ‘Bạch kim’ đã từng đăng ký tất cả các dịch vụ thuộc loại ‘Phòng chờ’ trong các vé đã thanh toán năm 2025.",
        starterSql: '',
        solutionSql: `SELECT hk.MaHK, hk.HoTen
FROM HANHKHACH hk
WHERE hk.HangThe = N'Bạch kim'
  AND NOT EXISTS (
      SELECT *
      FROM DICHVUBAY dv
      WHERE dv.LoaiDV = N'Phòng chờ'
        AND NOT EXISTS (
            SELECT *
            FROM VEBAY vb
            JOIN CT_DICHVU ct ON vb.MaVe = ct.MaVe
            WHERE vb.MaHK = hk.MaHK
              AND ct.MaDV = dv.MaDV
              AND vb.TinhTrangVe = N'Đã thanh toán'
              AND YEAR(vb.NgayDatVe) = 2025
        )
  );`,
        hint: "Dùng phép chia 2 lần NOT EXISTS: tìm hành khách có HangThe = N'Bạch kim' sao cho không tồn tại dịch vụ 'Phòng chờ' nào mà hành khách đó chưa đăng ký trong các vé 'Đã thanh toán' năm 2025.",
        trapWarning:
          'Một hành khách có thể đăng ký các dịch vụ Phòng chờ trên nhiều vé khác nhau trong năm 2025; nếu dùng GROUP BY cần đếm COUNT(DISTINCT ct.MaDV) theo MaHK chứ không phải theo MaVe và không quên DISTINCT!',
      },
      {
        id: 'HC01_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'LEFT JOIN & COUNT(DISTINCT)',
        title: 'Thống kê số chuyến bay và tổng doanh thu năm 2025 theo sân bay đi',
        prompt:
          'Với mỗi sân bay đi (SanBayDi), hãy cho biết số lượng chuyến bay khởi hành trong năm 2025 và tổng doanh thu (TongTien) từ các vé đã thanh toán thuộc các chuyến bay đó (nếu chưa có doanh thu thì hiển thị 0). Thông tin hiển thị: Sân bay đi, số chuyến bay, tổng doanh thu.',
        starterSql: '',
        solutionSql: `SELECT cb.SanBayDi,
       COUNT(DISTINCT cb.MaCB) AS SoChuyenBay,
       ISNULL(SUM(vb.TongTien), 0) AS TongDoanhThu
FROM CHUYENBAY cb
LEFT JOIN VEBAY vb
    ON cb.MaCB = vb.MaCB
   AND vb.TinhTrangVe = N'Đã thanh toán'
WHERE YEAR(cb.GioKhoiHanh) = 2025
GROUP BY cb.SanBayDi;`,
        hint: "Lọc chuyến bay năm 2025, LEFT JOIN sang VEBAY với điều kiện TinhTrangVe = N'Đã thanh toán' đặt trong mệnh đề ON. Dùng COUNT(DISTINCT cb.MaCB) để không đếm lặp chuyến bay có nhiều vé và ISNULL(SUM(vb.TongTien), 0).",
        trapWarning:
          "3 bẫy chết người: (1) Đặt vb.TinhTrangVe = N'Đã thanh toán' vào WHERE sẽ làm mất sân bay chưa có vé thanh toán; (2) Dùng COUNT(cb.MaCB) thay vì COUNT(DISTINCT cb.MaCB) sẽ nhân bản số chuyến bay theo số vé; (3) Quên ISNULL làm hiện NULL thay vì 0.",
      },
      {
        id: 'HC01_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Top-1 đồng hạng theo nhóm',
        title: 'Dịch vụ mang lại tổng thành tiền lớn nhất theo từng loại dịch vụ năm 2025',
        prompt:
          'Với mỗi loại dịch vụ (LoaiDV), tìm dịch vụ (mã dịch vụ, tên dịch vụ, tổng thành tiền) mang lại tổng thành tiền lớn nhất trong các vé đã thanh toán năm 2025 (nếu đồng hạng thì liệt kê tất cả).',
        starterSql: '',
        solutionSql: `WITH ThongKe AS (
    SELECT dv.LoaiDV, dv.MaDV, dv.TenDV,
           SUM(ct.ThanhTien) AS TongThanhTien,
           RANK() OVER (PARTITION BY dv.LoaiDV ORDER BY SUM(ct.ThanhTien) DESC) AS rnk
    FROM DICHVUBAY dv
    JOIN CT_DICHVU ct ON dv.MaDV = ct.MaDV
    JOIN VEBAY vb ON ct.MaVe = vb.MaVe
    WHERE vb.TinhTrangVe = N'Đã thanh toán'
      AND YEAR(vb.NgayDatVe) = 2025
    GROUP BY dv.LoaiDV, dv.MaDV, dv.TenDV
)
SELECT MaDV, TenDV, TongThanhTien
FROM ThongKe
WHERE rnk = 1;`,
        hint: 'Tính SUM(ct.ThanhTien) theo (LoaiDV, MaDV, TenDV) trên các vé Đã thanh toán năm 2025, xếp hạng bằng RANK() OVER (PARTITION BY dv.LoaiDV ORDER BY SUM(ct.ThanhTien) DESC) rồi lọc rnk = 1. Xuất 3 cột: MaDV, TenDV, TongThanhTien.',
        trapWarning:
          'Không dùng ROW_NUMBER() vì bộ test ẩn có dịch vụ đồng hạng doanh thu cao nhất trong cùng một LoaiDV — phải dùng RANK() (hoặc subquery >= ALL theo cùng LoaiDV).',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC02 — QLNHG: QUẢN LÝ NGÂN HÀNG VÀ KHOẢN VAY
  // =========================================================================
  {
    id: 'HC02',
    code: 'ĐỀ HC02',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý ngân hàng và khoản vay',
    dbName: 'QLNHG',
    highlights: [
      'CHECK đồng thời trên 2 bảng (KHACHHANG & TAIKHOAN)',
      'Trigger kép: HanMucToiDa + 50x ThuNhapThang',
      'Khách hàng CHỈ ký hợp đồng Tất toán (INTERSECT/EXCEPT)',
      'Tránh Fan-Trap giữa TAIKHOAN và HOPDONGVAY',
      'So sánh AVG theo từng LoaiVay (Subquery tương quan)',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC02_QLNHG.pdf',
    schema: {
      id: 'QLNHG',
      name: 'Quản lý ngân hàng và khoản vay (QLNHG)',
      shortName: 'QL Ngân hàng',
      description:
        'Quản lý chi nhánh ngân hàng, khách hàng, tài khoản thanh toán, gói sản phẩm cho vay, hợp đồng vay vốn và lịch sử trả nợ theo kỳ.',
      tables: [
        {
          name: 'CHINHANH',
          description: 'Lưu trữ thông tin Chi nhánh ngân hàng',
          columns: [
            { name: 'MaCN', type: 'char(5)', pk: true, desc: 'Mã chi nhánh' },
            { name: 'TenCN', type: 'nvarchar(50)', desc: 'Tên chi nhánh' },
            { name: 'KhuVuc', type: 'nvarchar(20)', desc: 'Khu vực (Miền Bắc, Miền Trung, Miền Nam)' },
            { name: 'DiaChi', type: 'nvarchar(100)', desc: 'Địa chỉ chi nhánh' },
          ],
        },
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng ngân hàng',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'CCCD', type: 'nvarchar(12)', desc: 'Số căn cước công dân' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'ThuNhapThang', type: 'money', desc: 'Thu nhập hàng tháng (VNĐ)' },
            { name: 'DiemTinDung', type: 'int', desc: 'Điểm tín dụng (300 đến 850)' },
          ],
        },
        {
          name: 'TAIKHOAN',
          description: 'Lưu trữ thông tin Tài khoản thanh toán',
          columns: [
            { name: 'SoTK', type: 'char(10)', pk: true, desc: 'Số tài khoản' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng sở hữu' },
            { name: 'MaCN', type: 'char(5)', fk: 'CHINHANH(MaCN)', desc: 'Mã chi nhánh mở tài khoản' },
            { name: 'LoaiTK', type: 'nvarchar(20)', desc: 'Loại tài khoản (Thanh toán, Tiết kiệm, Doanh nghiệp)' },
            { name: 'SoDu', type: 'money', desc: 'Số dư hiện tại (VNĐ)' },
            { name: 'NgayMo', type: 'smalldatetime', desc: 'Ngày mở tài khoản' },
            { name: 'TrangThaiTK', type: 'nvarchar(20)', desc: 'Trạng thái (Hoạt động, Tạm khóa, Đã đóng)' },
          ],
        },
        {
          name: 'GOIVAY',
          description: 'Lưu trữ thông tin Gói sản phẩm cho vay',
          columns: [
            { name: 'MaGoi', type: 'char(5)', pk: true, desc: 'Mã gói vay' },
            { name: 'TenGoi', type: 'nvarchar(50)', desc: 'Tên gói vay (Mua nhà, Tín chấp, Mua ô tô,...)' },
            { name: 'LoaiVay', type: 'nvarchar(20)', desc: 'Loại vay (Thế chấp, Tín chấp)' },
            { name: 'LaiSuatNam', type: 'float', desc: 'Lãi suất năm (%)' },
            { name: 'HanMucToiDa', type: 'money', desc: 'Hạn mức vay tối đa (VNĐ)' },
          ],
        },
        {
          name: 'HOPDONGVAY',
          description: 'Lưu trữ thông tin Hợp đồng vay vốn',
          columns: [
            { name: 'MaHDV', type: 'char(5)', pk: true, desc: 'Mã hợp đồng vay' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng vay' },
            { name: 'MaCN', type: 'char(5)', fk: 'CHINHANH(MaCN)', desc: 'Mã chi nhánh giải ngân' },
            { name: 'MaGoi', type: 'char(5)', fk: 'GOIVAY(MaGoi)', desc: 'Mã gói vay áp dụng' },
            { name: 'SoTienVay', type: 'money', desc: 'Số tiền giải ngân (VNĐ)' },
            { name: 'NgayGiaiNgan', type: 'smalldatetime', desc: 'Ngày giải ngân' },
            { name: 'TrangThaiVay', type: 'nvarchar(20)', desc: 'Trạng thái (Đang trả, Tất toán, Nợ xấu)' },
          ],
        },
        {
          name: 'LICHSUTRA',
          description: 'Lưu trữ thông tin Lịch sử trả nợ theo kỳ của hợp đồng vay',
          columns: [
            { name: 'MaHDV', type: 'char(5)', pk: true, fk: 'HOPDONGVAY(MaHDV)', desc: 'Mã hợp đồng vay' },
            { name: 'KyThu', type: 'int', pk: true, desc: 'Kỳ thanh toán thứ mấy (1, 2, 3,...)' },
            { name: 'NgayTra', type: 'smalldatetime', desc: 'Ngày thanh toán thực tế' },
            { name: 'SoTienTra', type: 'money', desc: 'Số tiền đã trả kỳ này (VNĐ)' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE CHINHANH (
    MaCN char(5) PRIMARY KEY,
    TenCN nvarchar(50),
    KhuVuc nvarchar(20),
    DiaChi nvarchar(100)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(12),
    NgaySinh smalldatetime,
    ThuNhapThang money,
    DiemTinDung int
);

CREATE TABLE TAIKHOAN (
    SoTK char(10) PRIMARY KEY,
    MaKH char(5) REFERENCES KHACHHANG(MaKH),
    MaCN char(5) REFERENCES CHINHANH(MaCN),
    LoaiTK nvarchar(20),
    SoDu money,
    NgayMo smalldatetime,
    TrangThaiTK nvarchar(20)
);

CREATE TABLE GOIVAY (
    MaGoi char(5) PRIMARY KEY,
    TenGoi nvarchar(50),
    LoaiVay nvarchar(20),
    LaiSuatNam float,
    HanMucToiDa money
);

CREATE TABLE HOPDONGVAY (
    MaHDV char(5) PRIMARY KEY,
    MaKH char(5) REFERENCES KHACHHANG(MaKH),
    MaCN char(5) REFERENCES CHINHANH(MaCN),
    MaGoi char(5) REFERENCES GOIVAY(MaGoi),
    SoTienVay money,
    NgayGiaiNgan smalldatetime,
    TrangThaiVay nvarchar(20)
);

CREATE TABLE LICHSUTRA (
    MaHDV char(5) REFERENCES HOPDONGVAY(MaHDV),
    KyThu int,
    NgayTra smalldatetime,
    SoTienTra money,
    PRIMARY KEY (MaHDV, KyThu)
);`,
      sampleSeedSql: `INSERT INTO CHINHANH VALUES
  ('CN001', N'CN Hoàn Kiếm', N'Miền Bắc', N'12 Tràng Tiền, Hà Nội'),
  ('CN002', N'CN Cầu Giấy', N'Miền Bắc', N'88 Xuân Thủy, Hà Nội'),
  ('CN003', N'CN Hải Phòng', N'Miền Bắc', N'25 Lạch Tray, Hải Phòng'),
  ('CN004', N'CN Bến Thành', N'Miền Nam', N'45 Lê Lợi, Quận 1, Tp.HCM'),
  ('CN005', N'CN Đà Nẵng', N'Miền Trung', N'102 Nguyễn Văn Linh, Đà Nẵng');

INSERT INTO KHACHHANG VALUES
  ('KH001', N'Nguyễn Văn Hùng', '079085001111', '1985-04-12', 80000000, 780),
  ('KH002', N'Trần Thị Thu Hà', '001190002222', '1990-08-20', 40000000, 720),
  ('KH003', N'Lê Đức Anh', '079200003333', '2000-11-05', 60000000, 690),
  ('KH004', N'Phạm Minh Châu', '079201004444', '2001-03-18', 50000000, 750),
  ('KH005', N'Hoàng Quốc Việt', '001188005555', '1988-06-30', 20000000, 640),
  ('KH006', N'Vũ Thị Mai Phương', '031195006666', '1995-01-15', 30000000, 810);

INSERT INTO TAIKHOAN VALUES
  ('1000000001', 'KH001', 'CN004', N'Thanh toán', 250000000, '2022-03-10', N'Hoạt động'),
  ('1000000002', 'KH002', 'CN001', N'Thanh toán', 120000000, '2023-01-15', N'Hoạt động'),
  ('1000000003', 'KH005', 'CN001', N'Tiết kiệm', 80000000, '2023-06-20', N'Hoạt động'),
  ('1000000004', 'KH003', 'CN004', N'Doanh nghiệp', 500000000, '2024-02-01', N'Hoạt động'),
  ('1000000005', 'KH006', 'CN002', N'Thanh toán', 65000000, '2024-05-10', N'Hoạt động'),
  ('1000000006', 'KH004', 'CN003', N'Thanh toán', 0, '2023-04-01', N'Đã đóng'),
  ('1000000007', 'KH002', 'CN003', N'Tiết kiệm', 30000000, '2023-09-12', N'Tạm khóa');

INSERT INTO GOIVAY VALUES
  ('GV001', N'Vay mua nhà ở', N'Thế chấp', 7.5, 3000000000),
  ('GV002', N'Vay mua ô tô', N'Thế chấp', 8.5, 1500000000),
  ('GV003', N'Tín chấp lương ưu đãi', N'Tín chấp', 10.5, 500000000),
  ('GV004', N'Tín chấp tiêu dùng nhanh', N'Tín chấp', 12.0, 300000000),
  ('GV005', N'Tín chấp hạn mức mở rộng', N'Tín chấp', 14.5, 400000000);

INSERT INTO HOPDONGVAY VALUES
  ('HDV01', 'KH001', 'CN004', 'GV001', 1800000000, '2025-02-15', N'Đang trả'),
  ('HDV02', 'KH003', 'CN004', 'GV001', 1200000000, '2025-03-20', N'Đang trả'),
  ('HDV03', 'KH004', 'CN004', 'GV001', 1400000000, '2025-04-10', N'Đang trả'),
  ('HDV04', 'KH002', 'CN001', 'GV003', 300000000, '2025-05-05', N'Tất toán'),
  ('HDV05', 'KH002', 'CN004', 'GV003', 200000000, '2025-06-10', N'Tất toán'),
  ('HDV06', 'KH005', 'CN004', 'GV004', 250000000, '2025-07-12', N'Đang trả'),
  ('HDV07', 'KH005', 'CN001', 'GV005', 350000000, '2025-08-18', N'Đang trả'),
  ('HDV08', 'KH006', 'CN005', 'GV002', 900000000, '2025-09-01', N'Tất toán'),
  ('HDV09', 'KH001', 'CN002', 'GV003', 400000000, '2024-10-15', N'Tất toán');

INSERT INTO LICHSUTRA VALUES
  ('HDV01', 1, '2025-03-15', 30000000),
  ('HDV01', 2, '2025-04-15', 30000000),
  ('HDV02', 1, '2025-04-20', 22000000),
  ('HDV04', 1, '2025-06-05', 305000000),
  ('HDV06', 1, '2025-08-12', 25000000),
  ('HDV07', 1, '2025-09-18', 35000000);`,
      hiddenSeedSql: `INSERT INTO CHINHANH VALUES
  ('CN101', N'CN Ba Đình', N'Miền Bắc', N'18 Điện Biên Phủ, Hà Nội'),
  ('CN102', N'CN Tây Hồ', N'Miền Bắc', N'40 Lạc Long Quân, Hà Nội'),
  ('CN103', N'CN Quảng Ninh', N'Miền Bắc', N'99 Hạ Long, Quảng Ninh'),
  ('CN104', N'CN Sài Gòn', N'Miền Nam', N'10 Nguyễn Huệ, Quận 1, Tp.HCM'),
  ('CN105', N'CN Thủ Đức', N'Miền Nam', N'200 Võ Văn Ngân, TP. Thủ Đức'),
  ('CN106', N'CN Huế', N'Miền Trung', N'55 Hùng Vương, Huế');

INSERT INTO KHACHHANG VALUES
  ('KH101', N'Nguyễn Đình Trọng', '079082010001', '1982-05-10', 100000000, 820),
  ('KH102', N'Trần Ngọc Diệp', '079200010002', '2000-09-15', 60000000, 740),
  ('KH103', N'Lê Gia Hưng', '079201010003', '2001-01-20', 60000000, 760),
  ('KH104', N'Phạm Thanh Bình', '001089010004', '1989-12-01', 40000000, 710),
  ('KH105', N'Hoàng Mỹ Duyên', '001093010005', '1993-07-08', 35000000, 680),
  ('KH106', N'Vũ Anh Khoa', '079091010006', '1991-03-22', 30000000, 650),
  ('KH107', N'Đỗ Thị Kim Chi', '031094010007', '1994-11-11', 25000000, 790),
  ('KH108', N'Bùi Văn Tùng', '079087010008', '1987-06-14', 50000000, 700);

INSERT INTO TAIKHOAN VALUES
  ('2000000001', 'KH101', 'CN101', N'Doanh nghiệp', 800000000, '2021-01-10', N'Hoạt động'),
  ('2000000002', 'KH104', 'CN101', N'Thanh toán', 150000000, '2022-04-15', N'Hoạt động'),
  ('2000000003', 'KH105', 'CN101', N'Tiết kiệm', 200000000, '2023-02-20', N'Hoạt động'),
  ('2000000004', 'KH106', 'CN101', N'Thanh toán', 45000000, '2023-08-01', N'Tạm khóa'),
  ('2000000005', 'KH107', 'CN102', N'Thanh toán', 90000000, '2023-09-12', N'Hoạt động'),
  ('2000000006', 'KH102', 'CN102', N'Thanh toán', 110000000, '2024-01-05', N'Hoạt động'),
  ('2000000007', 'KH108', 'CN103', N'Thanh toán', 0, '2022-11-10', N'Đã đóng'),
  ('2000000008', 'KH103', 'CN104', N'Thanh toán', 70000000, '2024-03-18', N'Hoạt động'),
  ('2000000009', 'KH104', 'CN104', N'Tiết kiệm', 0, '2024-06-01', N'Đã đóng');

INSERT INTO GOIVAY VALUES
  ('GV101', N'Mua nhà phố', N'Thế chấp', 7.2, 3000000000),
  ('GV102', N'Kinh doanh tài sản đảm bảo', N'Thế chấp', 8.0, 2000000000),
  ('GV103', N'Tín chấp cán bộ', N'Tín chấp', 9.5, 500000000),
  ('GV104', N'Tín chấp tiêu dùng', N'Tín chấp', 11.0, 400000000),
  ('GV105', N'Tín chấp chuẩn 12%', N'Tín chấp', 12.0, 350000000),
  ('GV106', N'Tín chấp lãi cao', N'Tín chấp', 12.5, 450000000);

INSERT INTO HOPDONGVAY VALUES
  ('HD101', 'KH101', 'CN104', 'GV101', 1600000000, '2025-02-10', N'Đang trả'),
  ('HD102', 'KH101', 'CN105', 'GV102', 1200000000, '2025-04-15', N'Đang trả'),
  ('HD103', 'KH102', 'CN104', 'GV101', 1400000000, '2025-03-05', N'Đang trả'),
  ('HD104', 'KH103', 'CN104', 'GV101', 1800000000, '2025-05-01', N'Đang trả'),
  ('HD105', 'KH108', 'CN105', 'GV102', 1000000000, '2025-06-12', N'Tất toán'),
  ('HD106', 'KH104', 'CN101', 'GV103', 300000000, '2025-02-20', N'Tất toán'),
  ('HD107', 'KH104', 'CN101', 'GV104', 250000000, '2025-04-22', N'Tất toán'),
  ('HD108', 'KH105', 'CN101', 'GV105', 200000000, '2025-06-18', N'Tất toán'),
  ('HD109', 'KH105', 'CN104', 'GV103', 400000000, '2025-07-05', N'Nợ xấu'),
  ('HD110', 'KH106', 'CN104', 'GV104', 100000000, '2025-08-08', N'Tất toán'),
  ('HD111', 'KH106', 'CN105', 'GV103', 250000000, '2025-09-10', N'Đang trả'),
  ('HD112', 'KH102', 'CN105', 'GV104', 300000000, '2025-09-15', N'Tất toán'),
  ('HD113', 'KH104', 'CN105', 'GV103', 200000000, '2025-10-01', N'Tất toán'),
  ('HD114', 'KH105', 'CN105', 'GV104', 250000000, '2025-10-12', N'Tất toán'),
  ('HD115', 'KH108', 'CN104', 'GV105', 300000000, '2024-11-20', N'Tất toán'),
  ('HD116', 'KH101', 'CN101', 'GV101', 1500000000, '2024-12-05', N'Tất toán'),
  ('HD117', 'KH102', 'CN102', 'GV103', 500000000, '2024-10-10', N'Tất toán');

INSERT INTO LICHSUTRA VALUES
  ('HD101', 1, '2025-03-10', 25000000),
  ('HD102', 1, '2025-05-15', 20000000),
  ('HD106', 1, '2025-03-20', 305000000),
  ('HD108', 1, '2025-07-18', 204000000);`,
      zeroInjectSql: `INSERT INTO CHINHANH VALUES ('Z901', N'CN Bắc Ninh Mới', N'Miền Bắc', N'01 Lý Thái Tổ, Bắc Ninh');
INSERT INTO KHACHHANG VALUES ('Z901', N'Nguyễn Văn Không Vay', '001098999901', '1998-05-05', 25000000, 700);`,
      leafTables: ['LICHSUTRA', 'HOPDONGVAY', 'TAIKHOAN'],
      derivedColumns: [],
    },
    questions: [
      {
        id: 'HC02_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL (6 bảng, PK & FK)',
        title: 'Tạo lược đồ CSDL Quản lý ngân hàng và khoản vay (QLNHG)',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLNHG" gồm 6 quan hệ: CHINHANH, KHACHHANG, TAIKHOAN, GOIVAY, HOPDONGVAY và LICHSUTRA với đầy đủ thuộc tính, kiểu dữ liệu, khóa chính (chú ý khóa chính tổ hợp (MaHDV, KyThu) của LICHSUTRA) và các khóa ngoại theo đúng đặc tả.',
        starterSql: '',
        solutionSql: `CREATE TABLE CHINHANH (
    MaCN char(5) PRIMARY KEY,
    TenCN nvarchar(50),
    KhuVuc nvarchar(20),
    DiaChi nvarchar(100)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    CCCD nvarchar(12),
    NgaySinh smalldatetime,
    ThuNhapThang money,
    DiemTinDung int
);

CREATE TABLE TAIKHOAN (
    SoTK char(10) PRIMARY KEY,
    MaKH char(5) REFERENCES KHACHHANG(MaKH),
    MaCN char(5) REFERENCES CHINHANH(MaCN),
    LoaiTK nvarchar(20),
    SoDu money,
    NgayMo smalldatetime,
    TrangThaiTK nvarchar(20)
);

CREATE TABLE GOIVAY (
    MaGoi char(5) PRIMARY KEY,
    TenGoi nvarchar(50),
    LoaiVay nvarchar(20),
    LaiSuatNam float,
    HanMucToiDa money
);

CREATE TABLE HOPDONGVAY (
    MaHDV char(5) PRIMARY KEY,
    MaKH char(5) REFERENCES KHACHHANG(MaKH),
    MaCN char(5) REFERENCES CHINHANH(MaCN),
    MaGoi char(5) REFERENCES GOIVAY(MaGoi),
    SoTienVay money,
    NgayGiaiNgan smalldatetime,
    TrangThaiVay nvarchar(20)
);

CREATE TABLE LICHSUTRA (
    MaHDV char(5) REFERENCES HOPDONGVAY(MaHDV),
    KyThu int,
    NgayTra smalldatetime,
    SoTienTra money,
    PRIMARY KEY (MaHDV, KyThu)
);`,
        hint: 'Tạo CHINHANH, KHACHHANG, GOIVAY trước; tiếp theo tạo TAIKHOAN và HOPDONGVAY; cuối cùng tạo LICHSUTRA với PRIMARY KEY (MaHDV, KyThu).',
        trapWarning:
          'SoTK là char(10); LICHSUTRA có khóa chính kết hợp gồm MaHDV (char(5), khóa ngoại) và KyThu (int).',
      },
      {
        id: 'HC02_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        targetTables: ['KHACHHANG', 'TAIKHOAN'],
        strictNull: false,
        tag: 'CHECK (2 bảng & kéo theo)',
        title: 'Ràng buộc điểm tín dụng 300–850 và tài khoản Đã đóng phải có SoDu = 0',
        prompt:
          "Điểm tín dụng (DiemTinDung) từ 300 đến 850; đồng thời tài khoản có trạng thái ‘Đã đóng’ phải có số dư (SoDu) bằng 0.",
        starterSql: '',
        solutionSql: `ALTER TABLE KHACHHANG
ADD CONSTRAINT CK_KHACHHANG_DiemTinDung
CHECK (DiemTinDung BETWEEN 300 AND 850);

ALTER TABLE TAIKHOAN
ADD CONSTRAINT CK_TAIKHOAN_DaDong_SoDu
CHECK (TrangThaiTK <> N'Đã đóng' OR SoDu = 0);`,
        hint: "Viết 2 lệnh ALTER TABLE trên 2 bảng KHACHHANG và TAIKHOAN. Mệnh đề kéo theo 'Nếu P thì Q' trong SQL viết là (NOT P OR Q), tức (TrangThaiTK <> N'Đã đóng' OR SoDu = 0).",
        trapWarning:
          "Tuyệt đối không viết CHECK (TrangThaiTK = N'Đã đóng' AND SoDu = 0) vì sẽ chặn toàn bộ tài khoản đang 'Hoạt động'!",
        checkTests: [
          {
            name: 'Chấp nhận KHACHHANG có DiemTinDung = 300 (biên dưới)',
            sql: "INSERT INTO KHACHHANG VALUES ('KH901', N'Test A', '079090999901', '1990-01-01', 20000000, 300);",
          },
          {
            name: 'Chấp nhận KHACHHANG có DiemTinDung = 850 (biên trên)',
            sql: "INSERT INTO KHACHHANG VALUES ('KH902', N'Test B', '079090999902', '1990-01-01', 20000000, 850);",
          },
          {
            name: 'Chặn KHACHHANG có DiemTinDung = 299',
            sql: "INSERT INTO KHACHHANG VALUES ('KH903', N'Test C', '079090999903', '1990-01-01', 20000000, 299);",
          },
          {
            name: 'Chặn KHACHHANG có DiemTinDung = 851',
            sql: "INSERT INTO KHACHHANG VALUES ('KH904', N'Test D', '079090999904', '1990-01-01', 20000000, 851);",
          },
          {
            name: "Chấp nhận TAIKHOAN trạng thái 'Đã đóng' có SoDu = 0",
            sql: "INSERT INTO TAIKHOAN VALUES ('9000000001', 'KH001', 'CN001', N'Thanh toán', 0, '2025-01-10', N'Đã đóng');",
          },
          {
            name: "Chấp nhận TAIKHOAN trạng thái 'Hoạt động' có SoDu > 0",
            sql: "INSERT INTO TAIKHOAN VALUES ('9000000002', 'KH001', 'CN001', N'Thanh toán', 5000000, '2025-01-10', N'Hoạt động');",
          },
          {
            name: "Chặn TAIKHOAN trạng thái 'Đã đóng' nhưng SoDu = 1000",
            sql: "INSERT INTO TAIKHOAN VALUES ('9000000003', 'KH001', 'CN001', N'Thanh toán', 1000, '2025-01-10', N'Đã đóng');",
          },
          {
            name: "Chặn UPDATE đổi tài khoản đang còn số dư sang 'Đã đóng'",
            sql: "UPDATE TAIKHOAN SET TrangThaiTK = N'Đã đóng' WHERE SoTK = '1000000001';",
          },
        ],
      },
      {
        id: 'HC02_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        targetTables: ['HOPDONGVAY'],
        strictNull: false,
        tag: 'CHECK (Miền giá trị)',
        title: 'Ràng buộc trạng thái khoản vay (Đang trả, Tất toán, Nợ xấu)',
        prompt:
          "Trạng thái khoản vay (TrangThaiVay) chỉ nhận một trong các giá trị ‘Đang trả’, ‘Tất toán’ hoặc ‘Nợ xấu’.",
        starterSql: '',
        solutionSql: `ALTER TABLE HOPDONGVAY
ADD CONSTRAINT CK_HOPDONGVAY_TrangThaiVay
CHECK (TrangThaiVay IN (N'Đang trả', N'Tất toán', N'Nợ xấu'));`,
        hint: "Dùng ALTER TABLE HOPDONGVAY ADD CONSTRAINT ... CHECK (TrangThaiVay IN (N'Đang trả', N'Tất toán', N'Nợ xấu')).",
        trapWarning:
          "Kiểm tra đúng dấu tiếng Việt ('Đang trả', 'Tất toán', 'Nợ xấu'), không nhầm sang 'Đã hủy' hay 'Quá hạn'.",
        checkTests: [
          {
            name: "Chấp nhận TrangThaiVay = 'Đang trả'",
            sql: "INSERT INTO HOPDONGVAY VALUES ('HD901', 'KH001', 'CN001', 'GV003', 100000000, '2025-05-01', N'Đang trả');",
          },
          {
            name: "Chấp nhận TrangThaiVay = 'Tất toán'",
            sql: "INSERT INTO HOPDONGVAY VALUES ('HD902', 'KH001', 'CN001', 'GV003', 100000000, '2025-05-01', N'Tất toán');",
          },
          {
            name: "Chấp nhận TrangThaiVay = 'Nợ xấu'",
            sql: "INSERT INTO HOPDONGVAY VALUES ('HD903', 'KH001', 'CN001', 'GV003', 100000000, '2025-05-01', N'Nợ xấu');",
          },
          {
            name: "Chặn TrangThaiVay = 'Chờ duyệt'",
            sql: "INSERT INTO HOPDONGVAY VALUES ('HD904', 'KH001', 'CN001', 'GV003', 100000000, '2025-05-01', N'Chờ duyệt');",
          },
          {
            name: "Chặn UPDATE TrangThaiVay sang 'Quá hạn'",
            sql: "UPDATE HOPDONGVAY SET TrangThaiVay = N'Quá hạn' WHERE MaHDV = 'HDV01';",
          },
        ],
      },
      {
        id: 'HC02_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER (Hạn mức & 50x thu nhập)',
        title: 'Trigger kiểm tra hạn mức gói vay và tổng dư nợ chưa tất toán <= 50x thu nhập',
        prompt:
          "Số tiền giải ngân (SoTienVay) của một hợp đồng vay không được vượt quá hạn mức tối đa (HanMucToiDa) của gói vay tương ứng; đồng thời tổng số tiền vay của các hợp đồng chưa tất toán (TrangThaiVay khác ‘Tất toán’) của một khách hàng không được vượt quá 50 lần thu nhập tháng (ThuNhapThang) của khách hàng đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới hoặc sửa một hợp đồng vay.",
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_HOPDONGVAY_HanMuc_ThuNhap
ON HOPDONGVAY
FOR INSERT, UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM inserted i
        JOIN GOIVAY gv ON i.MaGoi = gv.MaGoi
        WHERE i.SoTienVay > gv.HanMucToiDa
    )
    OR EXISTS (
        SELECT kh.MaKH
        FROM KHACHHANG kh
        JOIN HOPDONGVAY hd ON kh.MaKH = hd.MaKH
        WHERE kh.MaKH IN (SELECT MaKH FROM inserted)
          AND hd.TrangThaiVay <> N'Tất toán'
        GROUP BY kh.MaKH, kh.ThuNhapThang
        HAVING SUM(hd.SoTienVay) > 50 * kh.ThuNhapThang
    )
    BEGIN
        RAISERROR(N'Vi phạm hạn mức gói vay hoặc vượt quá 50 lần thu nhập tháng của khách hàng!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: "Kiểm tra đồng thời 2 nhánh trong IF EXISTS (...) OR EXISTS (...): (1) inserted JOIN GOIVAY có i.SoTienVay > gv.HanMucToiDa; (2) nhóm theo từng khách hàng trong inserted, tính SUM(hd.SoTienVay) các hợp đồng chưa 'Tất toán' trong HOPDONGVAY so với 50 * kh.ThuNhapThang.",
        trapWarning:
          "Lưu ý: (1) Hợp đồng 'Nợ xấu' vẫn là hợp đồng chưa 'Tất toán' nên phải tính vào tổng dư nợ; (2) Điều kiện hạn mức gói vay (SoTienVay <= HanMucToiDa) áp dụng cho MỌI hợp đồng kể cả đã 'Tất toán'.",
        triggerTests: [
          {
            name: 'Đơn dòng chạm đúng 2 biên: KH005 vay thêm 400tr (gói GV005 max 400tr, tổng dư nợ = 1 tỷ = 50x20tr)',
            category: 'Đúng mốc biên kép',
            actions: [
              "INSERT INTO HOPDONGVAY VALUES ('HD901', 'KH005', 'CN001', 'GV005', 400000000, '2025-10-01', N'Đang trả');",
            ],
          },
          {
            name: "Hợp lệ: thêm hợp đồng 'Tất toán' 300tr dù KH005 đã chạm trần 50x thu nhập (không tính vào dư nợ chưa tất toán)",
            category: 'Lọc trạng thái Tất toán',
            actions: [
              "INSERT INTO HOPDONGVAY VALUES ('HD901', 'KH005', 'CN001', 'GV005', 400000000, '2025-10-01', N'Đang trả');",
              "INSERT INTO HOPDONGVAY VALUES ('HD902', 'KH005', 'CN001', 'GV004', 300000000, '2025-10-05', N'Tất toán');",
            ],
          },
          {
            name: 'Vi phạm hạn mức gói vay: KH001 thu nhập cao nhưng vay 300,000,001 VNĐ ở gói GV004 (max 300tr) phải ROLLBACK',
            category: 'Vi phạm HanMucToiDa',
            actions: [
              "INSERT INTO HOPDONGVAY VALUES ('HD903', 'KH001', 'CN004', 'GV004', 300000001, '2025-10-02', N'Đang trả');",
            ],
          },
          {
            name: "Vi phạm 50x thu nhập: KH005 thêm khoản 'Nợ xấu' 400,000,001 VNĐ (gói GV003 max 500tr nhưng tổng > 1 tỷ) phải ROLLBACK",
            category: 'Vi phạm 50x ThuNhapThang',
            actions: [
              "INSERT INTO HOPDONGVAY VALUES ('HD904', 'KH005', 'CN001', 'GV003', 400000001, '2025-10-03', N'Nợ xấu');",
            ],
          },
          {
            name: 'UPDATE tăng SoTienVay trên HDV07 từ 350tr lên 400tr (vẫn <= 400tr và tổng KH005 = 650tr <= 1 tỷ) phải hợp lệ',
            category: 'UPDATE hợp lệ không đếm trùng',
            actions: [
              "UPDATE HOPDONGVAY SET SoTienVay = 400000000 WHERE MaHDV = 'HDV07';",
            ],
          },
          {
            name: "UPDATE đổi khoản 'Tất toán' thành 'Đang trả' khiến tổng dư nợ vượt 50x thu nhập phải ROLLBACK",
            category: 'UPDATE đổi trạng thái sang chưa tất toán',
            actions: [
              "INSERT INTO HOPDONGVAY VALUES ('HD901', 'KH005', 'CN001', 'GV005', 400000000, '2025-10-01', N'Đang trả');",
              "INSERT INTO HOPDONGVAY VALUES ('HD902', 'KH005', 'CN001', 'GV004', 200000000, '2025-10-05', N'Tất toán');",
              "UPDATE HOPDONGVAY SET TrangThaiVay = N'Đang trả' WHERE MaHDV = 'HD902';",
            ],
          },
          {
            name: 'Batch đa dòng hợp lệ cho 2 khách hàng khác nhau (KH005 +200tr, KH006 +500tr)',
            category: 'Multi-row batch hợp lệ',
            actions: [
              "INSERT INTO HOPDONGVAY VALUES ('HD905', 'KH005', 'CN001', 'GV004', 200000000, '2025-10-10', N'Đang trả'), ('HD906', 'KH006', 'CN002', 'GV003', 500000000, '2025-10-10', N'Đang trả');",
            ],
          },
          {
            name: 'Batch đa dòng cùng KH005: mỗi khoản <= 300tr nhưng tổng 2 khoản (+500tr) đẩy dư nợ lên 1.1 tỷ > 1 tỷ phải ROLLBACK toàn bộ',
            category: 'Multi-row batch cộng dồn vi phạm',
            actions: [
              "INSERT INTO HOPDONGVAY VALUES ('HD907', 'KH005', 'CN001', 'GV004', 250000000, '2025-10-11', N'Đang trả'), ('HD908', 'KH005', 'CN001', 'GV004', 250000000, '2025-10-12', N'Đang trả');",
            ],
          },
          {
            name: 'Batch đa dòng 2 khách: KH006 hợp lệ nhưng KH001 vượt HanMucToiDa phải ROLLBACK toàn bộ',
            category: 'Multi-row batch 1 đúng 1 sai',
            actions: [
              "INSERT INTO HOPDONGVAY VALUES ('HD909', 'KH006', 'CN002', 'GV003', 200000000, '2025-10-15', N'Đang trả'), ('HD910', 'KH001', 'CN004', 'GV004', 350000000, '2025-10-15', N'Đang trả');",
            ],
          },
        ],
      },
      {
        id: 'HC02_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'JOIN 4 bảng & DISTINCT',
        title: 'Khách hàng đủ 25 tuổi vay Thế chấp > 1 tỷ năm 2025 tại Miền Nam',
        prompt:
          "Liệt kê thông tin các khách hàng (mã, họ tên, điểm tín dụng) đủ 25 tuổi trở lên (tính theo năm đến năm 2025) có hợp đồng vay gói loại ‘Thế chấp’ giải ngân trong năm 2025 tại các chi nhánh khu vực ‘Miền Nam’ với số tiền vay lớn hơn 1,000,000,000 VNĐ.",
        starterSql: '',
        solutionSql: `SELECT DISTINCT kh.MaKH, kh.HoTen, kh.DiemTinDung
FROM KHACHHANG kh
JOIN HOPDONGVAY hd ON kh.MaKH = hd.MaKH
JOIN GOIVAY gv ON hd.MaGoi = gv.MaGoi
JOIN CHINHANH cn ON hd.MaCN = cn.MaCN
WHERE (2025 - YEAR(kh.NgaySinh)) >= 25
  AND gv.LoaiVay = N'Thế chấp'
  AND YEAR(hd.NgayGiaiNgan) = 2025
  AND cn.KhuVuc = N'Miền Nam'
  AND hd.SoTienVay > 1000000000;`,
        hint: 'Kết 4 bảng KHACHHANG, HOPDONGVAY, GOIVAY, CHINHANH. Tính tuổi theo năm: 2025 - YEAR(kh.NgaySinh) >= 25 và dùng DISTINCT để tránh lặp khách hàng có nhiều khoản vay thỏa mãn.',
        trapWarning:
          'Bẫy lặp dòng khi một khách hàng ký 2 hợp đồng Thế chấp > 1 tỷ trong năm 2025 (cần DISTINCT) và bẫy biên 1,000,000,000 VNĐ (phải dùng > chứ không dùng >=).',
      },
      {
        id: 'HC02_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Tập hợp (CHỈ Tất toán)',
        title: 'Khách hàng có tài khoản Hoạt động và chỉ ký các hợp đồng Tất toán',
        prompt:
          "Tìm các khách hàng (mã, họ tên) có mở tài khoản đang ‘Hoạt động’ nhưng chỉ ký các hợp đồng vay có trạng thái ‘Tất toán’ (tức đã từng có ít nhất 1 hợp đồng vay và không có bất kỳ hợp đồng nào ở trạng thái khác ‘Tất toán’).",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN TAIKHOAN tk ON kh.MaKH = tk.MaKH
WHERE tk.TrangThaiTK = N'Hoạt động'
INTERSECT
SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN HOPDONGVAY hd ON kh.MaKH = hd.MaKH
WHERE hd.TrangThaiVay = N'Tất toán'
EXCEPT
SELECT kh.MaKH, kh.HoTen
FROM KHACHHANG kh
JOIN HOPDONGVAY hd ON kh.MaKH = hd.MaKH
WHERE hd.TrangThaiVay <> N'Tất toán';`,
        hint: "Dùng công thức chuẩn 'CHỈ': (Khách có tài khoản Hoạt động) INTERSECT (Khách có hợp đồng Tất toán) EXCEPT (Khách có hợp đồng trạng thái <> 'Tất toán').",
        trapWarning:
          "Nếu chỉ lọc WHERE hd.TrangThaiVay = N'Tất toán' thì khách có 1 hợp đồng Tất toán và 1 hợp đồng Nợ xấu vẫn lọt qua! Ngược lại nếu bỏ nhánh INTERSECT thì khách chưa từng vay đồng nào cũng lọt qua!",
      },
      {
        id: 'HC02_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Phép chia (Division)',
        title: 'Chi nhánh giải ngân tất cả gói Tín chấp lãi suất <= 12% năm 2025',
        prompt:
          "Tìm các chi nhánh (mã, tên chi nhánh) đã giải ngân cho tất cả các gói vay thuộc loại ‘Tín chấp’ có lãi suất năm từ 12% trở xuống trong năm 2025.",
        starterSql: '',
        solutionSql: `SELECT cn.MaCN, cn.TenCN
FROM CHINHANH cn
WHERE NOT EXISTS (
    SELECT *
    FROM GOIVAY gv
    WHERE gv.LoaiVay = N'Tín chấp'
      AND gv.LaiSuatNam <= 12
      AND NOT EXISTS (
          SELECT *
          FROM HOPDONGVAY hd
          WHERE hd.MaCN = cn.MaCN
            AND hd.MaGoi = gv.MaGoi
            AND YEAR(hd.NgayGiaiNgan) = 2025
      )
);`,
        hint: "Dùng phép chia NOT EXISTS lồng nhau: không tồn tại gói vay Tín chấp có LaiSuatNam <= 12 mà chi nhánh chưa có hợp đồng giải ngân trong năm 2025.",
        trapWarning:
          'Chú ý mốc biên <= 12 (lãi suất 12.0% được tính vào tập chia, 12.5% bị loại) và phải lọc YEAR(hd.NgayGiaiNgan) = 2025 bên trong truy vấn con.',
      },
      {
        id: 'HC02_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Fan-Trap & LEFT JOIN',
        title: 'Thống kê tài khoản hoạt động và tổng giải ngân 2025 tại Miền Bắc',
        prompt:
          "Với mỗi chi nhánh thuộc khu vực ‘Miền Bắc’, hãy thống kê số lượng tài khoản đang ‘Hoạt động’ và tổng số tiền đã giải ngân (SoTienVay) của các hợp đồng vay trong năm 2025 (lưu ý tránh lặp dòng giữa tài khoản và hợp đồng vay). Thông tin hiển thị: Mã chi nhánh, tên chi nhánh, số tài khoản hoạt động, tổng tiền giải ngân.",
        starterSql: '',
        solutionSql: `SELECT cn.MaCN, cn.TenCN,
       ISNULL(tk.SoTKHoatDong, 0) AS SoTKHoatDong,
       ISNULL(hd.TongTienGiaiNgan, 0) AS TongTienGiaiNgan
FROM CHINHANH cn
LEFT JOIN (
    SELECT MaCN, COUNT(SoTK) AS SoTKHoatDong
    FROM TAIKHOAN
    WHERE TrangThaiTK = N'Hoạt động'
    GROUP BY MaCN
) tk ON cn.MaCN = tk.MaCN
LEFT JOIN (
    SELECT MaCN, SUM(SoTienVay) AS TongTienGiaiNgan
    FROM HOPDONGVAY
    WHERE YEAR(NgayGiaiNgan) = 2025
    GROUP BY MaCN
) hd ON cn.MaCN = hd.MaCN
WHERE cn.KhuVuc = N'Miền Bắc';`,
        hint: 'Gom nhóm trước (Pre-aggregate) thành 2 bảng dẫn xuất độc lập theo MaCN cho TAIKHOAN và HOPDONGVAY, rồi LEFT JOIN từ CHINHANH sang cả hai bảng dẫn xuất và bọc ISNULL(..., 0).',
        trapWarning:
          'Lỗi Fan-Trap kinh điển: nếu LEFT JOIN trực tiếp CHINHANH với TAIKHOAN và HOPDONGVAY cùng lúc, một chi nhánh có 3 tài khoản và 3 khoản vay sẽ bị nhân chéo thành 9 dòng làm SUM(SoTienVay) tăng gấp 3 lần!',
      },
      {
        id: 'HC02_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Subquery trung bình nhóm',
        title: 'Hợp đồng vay năm 2025 lớn hơn mức trung bình của cùng loại vay',
        prompt:
          'Tìm các hợp đồng vay (mã hợp đồng, mã khách hàng, số tiền vay) giải ngân trong năm 2025 có số tiền vay lớn hơn mức số tiền vay trung bình của tất cả các hợp đồng thuộc cùng loại vay (LoaiVay) trong năm 2025.',
        starterSql: '',
        solutionSql: `SELECT hd.MaHDV, hd.MaKH, hd.SoTienVay
FROM HOPDONGVAY hd
JOIN GOIVAY gv ON hd.MaGoi = gv.MaGoi
WHERE YEAR(hd.NgayGiaiNgan) = 2025
  AND hd.SoTienVay > (
      SELECT AVG(hd2.SoTienVay)
      FROM HOPDONGVAY hd2
      JOIN GOIVAY gv2 ON hd2.MaGoi = gv2.MaGoi
      WHERE YEAR(hd2.NgayGiaiNgan) = 2025
        AND gv2.LoaiVay = gv.LoaiVay
  );`,
        hint: 'Dùng truy vấn con tương quan (hoặc CTE/AVG() OVER (PARTITION BY gv.LoaiVay)) tính mức vay trung bình của cùng LoaiVay trong năm 2025 rồi so sánh hd.SoTienVay > AVG.',
        trapWarning:
          'Đừng quên điều kiện YEAR(hd2.NgayGiaiNgan) = 2025 ngay bên trong truy vấn con tính AVG và phải dùng dấu > (không lấy các khoản vay đúng bằng mức trung bình).',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC03 — QLBH: QUẢN LÝ BẢO HIỂM NHÂN THỌ
  // =========================================================================
  {
    id: 'HC03',
    code: 'ĐỀ HC03',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý bảo hiểm nhân thọ',
    dbName: 'QLBH',
    highlights: [
      'CHECK 2 bảng (NhomRuiRo 1–4 & Hưu trí >= 10 năm)',
      '1 Trigger duy nhất FOR I/U/D cập nhật 2 cột TongPhiPhu & TongPhiNam',
      'Phép chia Sức khỏe kết hợp phủ định Tai nạn',
      'Thống kê có điều kiện cho đại lý Trưởng nhóm',
      'TOP 1 WITH TIES theo AVG(TongPhiNam) với HAVING >= 3',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC03_QLBH.pdf',
    schema: {
      id: 'QLBH',
      name: 'Quản lý bảo hiểm nhân thọ (QLBH)',
      shortName: 'QL Bảo hiểm',
      description:
        'Quản lý đại lý tư vấn, khách hàng, gói bảo hiểm chính, quyền lợi bổ trợ, hợp đồng bảo hiểm và chi tiết quyền lợi phụ.',
      tables: [
        {
          name: 'DAILY',
          description: 'Lưu trữ thông tin Đại lý / Tư vấn viên bảo hiểm',
          columns: [
            { name: 'MaDL', type: 'char(5)', pk: true, desc: 'Mã đại lý' },
            { name: 'HoTenDL', type: 'nvarchar(50)', desc: 'Họ tên đại lý' },
            { name: 'CapBac', type: 'nvarchar(30)', desc: 'Cấp bậc (Tư vấn viên, Trưởng nhóm, Giám đốc)' },
            { name: 'NgayGiaNhap', type: 'smalldatetime', desc: 'Ngày gia nhập công ty' },
            { name: 'KhuVuc', type: 'nvarchar(50)', desc: 'Khu vực phụ trách' },
          ],
        },
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng tham gia bảo hiểm',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'HoTenKH', type: 'nvarchar(50)', desc: 'Họ tên khách hàng' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'CCCD', type: 'nvarchar(12)', desc: 'Số căn cước công dân' },
            { name: 'NgheNghiep', type: 'nvarchar(50)', desc: 'Nghề nghiệp' },
            { name: 'NhomRuiRo', type: 'int', desc: 'Nhóm rủi ro nghề nghiệp (1 đến 4)' },
          ],
        },
        {
          name: 'GOIBAOHIEM',
          description: 'Lưu trữ thông tin Gói bảo hiểm chính',
          columns: [
            { name: 'MaGoi', type: 'char(5)', pk: true, desc: 'Mã gói bảo hiểm' },
            { name: 'TenGoi', type: 'nvarchar(50)', desc: 'Tên gói bảo hiểm' },
            { name: 'LoaiGoi', type: 'nvarchar(20)', desc: 'Loại gói (Tích lũy, Đầu tư, Bảo vệ, Hưu trí)' },
            { name: 'PhiCoBanNam', type: 'money', desc: 'Phí cơ bản hằng năm (VNĐ)' },
            { name: 'ThoiHanNam', type: 'int', desc: 'Thời hạn hợp đồng tối thiểu (năm)' },
          ],
        },
        {
          name: 'QUYENLOIPHU',
          description: 'Lưu trữ thông tin Quyền lợi bổ trợ đi kèm',
          columns: [
            { name: 'MaQL', type: 'char(5)', pk: true, desc: 'Mã quyền lợi phụ' },
            { name: 'TenQL', type: 'nvarchar(50)', desc: 'Tên quyền lợi (Tai nạn, Bệnh hiểm nghèo, Nội trú,...)' },
            { name: 'NhomQL', type: 'nvarchar(30)', desc: 'Nhóm quyền lợi (Sức khỏe, Tai nạn, Miễn đóng phí)' },
            { name: 'PhiNam', type: 'money', desc: 'Phí quyền lợi hằng năm (VNĐ)' },
          ],
        },
        {
          name: 'HOPDONGBH',
          description: 'Lưu trữ thông tin Hợp đồng bảo hiểm',
          columns: [
            { name: 'MaHDBH', type: 'char(5)', pk: true, desc: 'Mã hợp đồng bảo hiểm' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng tham gia' },
            { name: 'MaDL', type: 'char(5)', fk: 'DAILY(MaDL)', desc: 'Mã đại lý tư vấn' },
            { name: 'MaGoi', type: 'char(5)', fk: 'GOIBAOHIEM(MaGoi)', desc: 'Mã gói bảo hiểm chính' },
            { name: 'NgayHieuLuc', type: 'smalldatetime', desc: 'Ngày hợp đồng có hiệu lực' },
            { name: 'PhiChinh', type: 'money', desc: 'Phí bảo hiểm chính mỗi năm (VNĐ)' },
            { name: 'TongPhiPhu', type: 'money', desc: 'Tổng phí các quyền lợi phụ mỗi năm (VNĐ)' },
            { name: 'TongPhiNam', type: 'money', desc: 'Tổng phí đóng hằng năm = Phí chính + Tổng phí phụ' },
            { name: 'TrangThaiHD', type: 'nvarchar(30)', desc: 'Trạng thái (Đang hiệu lực, Tạm mất hiệu lực, Đã hủy)' },
          ],
        },
        {
          name: 'CHITIETQL',
          description: 'Lưu trữ thông tin chi tiết quyền lợi phụ trong hợp đồng',
          columns: [
            { name: 'MaHDBH', type: 'char(5)', pk: true, fk: 'HOPDONGBH(MaHDBH)', desc: 'Mã hợp đồng bảo hiểm' },
            { name: 'MaQL', type: 'char(5)', pk: true, fk: 'QUYENLOIPHU(MaQL)', desc: 'Mã quyền lợi phụ' },
            { name: 'HeSoRuiRo', type: 'float', desc: 'Hệ số tính phí theo rủi ro (>= 1.0)' },
            { name: 'PhiApDung', type: 'money', desc: 'Phí áp dụng thực tế của quyền lợi' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE DAILY (
    MaDL char(5) PRIMARY KEY,
    HoTenDL nvarchar(50),
    CapBac nvarchar(30),
    NgayGiaNhap smalldatetime,
    KhuVuc nvarchar(50)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTenKH nvarchar(50),
    NgaySinh smalldatetime,
    CCCD nvarchar(12),
    NgheNghiep nvarchar(50),
    NhomRuiRo int
);

CREATE TABLE GOIBAOHIEM (
    MaGoi char(5) PRIMARY KEY,
    TenGoi nvarchar(50),
    LoaiGoi nvarchar(20),
    PhiCoBanNam money,
    ThoiHanNam int
);

CREATE TABLE QUYENLOIPHU (
    MaQL char(5) PRIMARY KEY,
    TenQL nvarchar(50),
    NhomQL nvarchar(30),
    PhiNam money
);

CREATE TABLE HOPDONGBH (
    MaHDBH char(5) PRIMARY KEY,
    MaKH char(5) REFERENCES KHACHHANG(MaKH),
    MaDL char(5) REFERENCES DAILY(MaDL),
    MaGoi char(5) REFERENCES GOIBAOHIEM(MaGoi),
    NgayHieuLuc smalldatetime,
    PhiChinh money,
    TongPhiPhu money,
    TongPhiNam money,
    TrangThaiHD nvarchar(30)
);

CREATE TABLE CHITIETQL (
    MaHDBH char(5) REFERENCES HOPDONGBH(MaHDBH),
    MaQL char(5) REFERENCES QUYENLOIPHU(MaQL),
    HeSoRuiRo float,
    PhiApDung money,
    PRIMARY KEY (MaHDBH, MaQL)
);`,
      sampleSeedSql: `INSERT INTO DAILY VALUES
  ('DL001', N'Nguyễn Anh Tuấn', N'Trưởng nhóm', '2020-02-10', N'Tp.HCM'),
  ('DL002', N'Trần Thu Trang', N'Trưởng nhóm', '2022-03-01', N'Hà Nội'),
  ('DL003', N'Lê Hoàng Nam', N'Trưởng nhóm', '2023-05-15', N'Đà Nẵng'),
  ('DL004', N'Phạm Minh Hằng', N'Giám đốc', '2019-01-10', N'Tp.HCM'),
  ('DL005', N'Võ Quốc Khánh', N'Tư vấn viên', '2023-08-20', N'Cần Thơ'),
  ('DL006', N'Đặng Thị Hồng Nhung', N'Trưởng nhóm', '2021-06-01', N'Hải Phòng');

INSERT INTO KHACHHANG VALUES
  ('KH001', N'Bùi Quang Vinh', '1988-05-10', '079088001111', N'Kỹ sư phần mềm', 1),
  ('KH002', N'Đỗ Thị Ngọc Ánh', '1992-09-14', '001192002222', N'Kế toán trưởng', 1),
  ('KH003', N'Ngô Thanh Tùng', '1985-11-22', '048085003333', N'Kiến trúc sư', 2),
  ('KH004', N'Phan Thị Mỹ Linh', '1994-03-08', '079194004444', N'Giáo viên', 1),
  ('KH005', N'Tạ Minh Đức', '1980-07-19', '001080005555', N'Lái xe tải', 4),
  ('KH006', N'Lý Hoàng Yến', '1990-12-01', '079190006666', N'Bác sĩ', 2);

INSERT INTO GOIBAOHIEM VALUES
  ('GB001', N'An Khang Bảo Vệ', N'Bảo vệ', 15000000, 15),
  ('GB002', N'Phú Quý Tích Lũy', N'Tích lũy', 20000000, 12),
  ('GB003', N'Thịnh Vượng Đầu Tư', N'Đầu tư', 25000000, 10),
  ('GB004', N'An Nhàn Hưu Trí', N'Hưu trí', 18000000, 15),
  ('GB005', N'Bảo Vệ Ngắn Hạn', N'Bảo vệ', 10000000, 5);

INSERT INTO QUYENLOIPHU VALUES
  ('QL001', N'Bệnh hiểm nghèo toàn diện', N'Sức khỏe', 3000000),
  ('QL002', N'Chăm sóc nội trú cao cấp', N'Sức khỏe', 2000000),
  ('QL003', N'Bảo hiểm tai nạn nâng cao', N'Tai nạn', 1500000),
  ('QL004', N'Hỗ trợ viện phí do tai nạn', N'Tai nạn', 1000000),
  ('QL005', N'Miễn đóng phí bệnh hiểm nghèo', N'Miễn đóng phí', 1200000);

INSERT INTO HOPDONGBH VALUES
  ('HD001', 'KH001', 'DL001', 'GB001', '2025-03-10', 15000000, 5000000, 20000000, N'Đang hiệu lực'),
  ('HD002', 'KH002', 'DL001', 'GB002', '2025-04-15', 20000000, 6500000, 26500000, N'Đang hiệu lực'),
  ('HD003', 'KH003', 'DL001', 'GB001', '2025-05-20', 15000000, 4800000, 19800000, N'Đang hiệu lực'),
  ('HD004', 'KH004', 'DL001', 'GB005', '2025-06-01', 10000000, 0, 10000000, N'Đã hủy'),
  ('HD005', 'KH004', 'DL002', 'GB001', '2025-03-05', 15000000, 2000000, 17000000, N'Đang hiệu lực'),
  ('HD006', 'KH005', 'DL004', 'GB003', '2025-02-10', 25000000, 7500000, 32500000, N'Đang hiệu lực'),
  ('HD007', 'KH006', 'DL004', 'GB003', '2025-05-12', 25000000, 1800000, 26800000, N'Đang hiệu lực'),
  ('HD008', 'KH001', 'DL004', 'GB004', '2025-08-18', 18000000, 3000000, 21000000, N'Đang hiệu lực'),
  ('HD009', 'KH006', 'DL005', 'GB003', '2025-09-10', 40000000, 0, 40000000, N'Đang hiệu lực'),
  ('HD010', 'KH002', 'DL003', 'GB002', '2024-11-15', 20000000, 0, 20000000, N'Đang hiệu lực');

INSERT INTO CHITIETQL VALUES
  ('HD001', 'QL001', 1.0, 3000000),
  ('HD001', 'QL002', 1.0, 2000000),
  ('HD002', 'QL001', 1.0, 3000000),
  ('HD002', 'QL002', 1.0, 2000000),
  ('HD002', 'QL003', 1.0, 1500000),
  ('HD003', 'QL001', 1.2, 3600000),
  ('HD003', 'QL005', 1.0, 1200000),
  ('HD005', 'QL002', 1.0, 2000000),
  ('HD006', 'QL001', 1.5, 4500000),
  ('HD006', 'QL002', 1.5, 3000000),
  ('HD007', 'QL003', 1.2, 1800000),
  ('HD008', 'QL001', 1.0, 3000000);`,
      hiddenSeedSql: `INSERT INTO DAILY VALUES
  ('DL101', N'Nguyễn Thanh Sơn', N'Trưởng nhóm', '2020-01-15', N'Tp.HCM'),
  ('DL102', N'Trần Mỹ Hạnh', N'Giám đốc', '2022-04-01', N'Hà Nội'),
  ('DL103', N'Lê Đức Mạnh', N'Trưởng nhóm', '2023-01-10', N'Đà Nẵng'),
  ('DL104', N'Phạm Thị Thu Uyên', N'Tư vấn viên', '2019-06-01', N'Tp.HCM'),
  ('DL105', N'Hoàng Quốc Đạt', N'Trưởng nhóm', '2021-03-01', N'Cần Thơ'),
  ('DL106', N'Vũ Ngọc Mai', N'Trưởng nhóm', '2021-09-01', N'Hải Phòng');

INSERT INTO KHACHHANG VALUES
  ('KH101', N'Đoàn Minh Nhật', '1986-02-14', '079086010001', N'Giảng viên', 1),
  ('KH102', N'Trịnh Thị Thảo', '1991-06-20', '001191010002', N'Dược sĩ', 1),
  ('KH103', N'Cao Hoàng Long', '1983-10-05', '048083010003', N'Kỹ sư xây dựng', 3),
  ('KH104', N'Hà Ngọc Bích', '1995-01-18', '079195010004', N'Thiết kế đồ họa', 1),
  ('KH105', N'Đinh Văn Hải', '1989-08-30', '001089010005', N'Quản lý nhà máy', 2),
  ('KH106', N'Lâm Thị Kiều Oanh', '1993-04-12', '079193010006', N'Chuyên viên tài chính', 1);

INSERT INTO GOIBAOHIEM VALUES
  ('GB101', N'Bảo Vệ Toàn Diện', N'Bảo vệ', 20000000, 15),
  ('GB102', N'Đầu Tư Linh Hoạt', N'Đầu tư', 25000000, 12),
  ('GB103', N'Tích Lũy Giáo Dục', N'Tích lũy', 22000000, 10),
  ('GB104', N'Hưu Trí Vững Bền', N'Hưu trí', 24000000, 10);

INSERT INTO QUYENLOIPHU VALUES
  ('QL101', N'Bệnh hiểm nghèo giai đoạn sớm', N'Sức khỏe', 3000000),
  ('QL102', N'Nội trú toàn cầu', N'Sức khỏe', 2500000),
  ('QL103', N'Chăm sóc nha khoa & thai sản', N'Sức khỏe', 1500000),
  ('QL104', N'Tai nạn toàn diện 24/7', N'Tai nạn', 2000000),
  ('QL105', N'Thương tật do tai nạn', N'Tai nạn', 1000000),
  ('QL106', N'Miễn đóng phí tử vong/hiểm nghèo', N'Miễn đóng phí', 1500000);

INSERT INTO HOPDONGBH VALUES
  ('HD101', 'KH101', 'DL101', 'GB101', '2025-02-15', 23000000, 7000000, 30000000, N'Đang hiệu lực'),
  ('HD102', 'KH102', 'DL101', 'GB101', '2025-04-10', 21500000, 8500000, 30000000, N'Đang hiệu lực'),
  ('HD103', 'KH103', 'DL101', 'GB102', '2025-06-20', 21000000, 9000000, 30000000, N'Đang hiệu lực'),
  ('HD104', 'KH104', 'DL101', 'GB101', '2025-07-01', 18000000, 0, 18000000, N'Đã hủy'),
  ('HD105', 'KH105', 'DL101', 'GB103', '2025-08-05', 22000000, 0, 22000000, N'Tạm mất hiệu lực'),
  ('HD106', 'KH106', 'DL102', 'GB101', '2025-04-01', 18000000, 7000000, 25000000, N'Đang hiệu lực'),
  ('HD107', 'KH101', 'DL102', 'GB102', '2025-05-12', 24500000, 5500000, 30000000, N'Đang hiệu lực'),
  ('HD108', 'KH105', 'DL102', 'GB104', '2025-07-18', 35000000, 0, 35000000, N'Đang hiệu lực'),
  ('HD109', 'KH104', 'DL102', 'GB101', '2025-09-10', 30000000, 0, 30000000, N'Đang hiệu lực'),
  ('HD110', 'KH103', 'DL103', 'GB102', '2025-03-15', 50000000, 0, 50000000, N'Đang hiệu lực'),
  ('HD111', 'KH105', 'DL103', 'GB102', '2025-06-01', 50000000, 0, 50000000, N'Đang hiệu lực'),
  ('HD112', 'KH102', 'DL103', 'GB103', '2025-08-20', 45000000, 0, 45000000, N'Đã hủy'),
  ('HD113', 'KH101', 'DL103', 'GB102', '2024-11-10', 48000000, 0, 48000000, N'Đang hiệu lực'),
  ('HD114', 'KH101', 'DL104', 'GB103', '2025-01-20', 26000000, 0, 26000000, N'Đang hiệu lực'),
  ('HD115', 'KH102', 'DL104', 'GB103', '2025-02-22', 26000000, 0, 26000000, N'Đang hiệu lực'),
  ('HD116', 'KH103', 'DL104', 'GB103', '2025-03-25', 26000000, 0, 26000000, N'Đang hiệu lực'),
  ('HD117', 'KH105', 'DL104', 'GB103', '2025-04-28', 26000000, 0, 26000000, N'Đang hiệu lực'),
  ('HD118', 'KH106', 'DL104', 'GB104', '2025-05-30', 26000000, 0, 26000000, N'Đang hiệu lực'),
  ('HD119', 'KH106', 'DL105', 'GB101', '2024-10-15', 20000000, 7000000, 27000000, N'Đang hiệu lực'),
  ('HD120', 'KH103', 'DL101', 'GB104', '2025-09-25', 20000000, 7000000, 27000000, N'Tạm mất hiệu lực');

INSERT INTO CHITIETQL VALUES
  ('HD101', 'QL101', 1.0, 3000000),
  ('HD101', 'QL102', 1.0, 2500000),
  ('HD101', 'QL103', 1.0, 1500000),
  ('HD102', 'QL101', 1.0, 3000000),
  ('HD102', 'QL102', 1.0, 2500000),
  ('HD102', 'QL103', 1.0, 1500000),
  ('HD102', 'QL106', 1.0, 1500000),
  ('HD103', 'QL101', 1.0, 3000000),
  ('HD103', 'QL102', 1.0, 2500000),
  ('HD103', 'QL103', 1.0, 1500000),
  ('HD103', 'QL104', 1.0, 2000000),
  ('HD106', 'QL101', 1.0, 3000000),
  ('HD106', 'QL102', 1.0, 2500000),
  ('HD106', 'QL103', 1.0, 1500000),
  ('HD107', 'QL101', 1.0, 3000000),
  ('HD107', 'QL102', 1.0, 2500000),
  ('HD119', 'QL101', 1.0, 3000000),
  ('HD119', 'QL102', 1.0, 2500000),
  ('HD119', 'QL103', 1.0, 1500000),
  ('HD120', 'QL101', 1.0, 3000000),
  ('HD120', 'QL102', 1.0, 2500000),
  ('HD120', 'QL103', 1.0, 1500000);`,
      zeroInjectSql: `INSERT INTO DAILY VALUES ('Z901', N'Nguyễn Trưởng Nhóm Mới', N'Trưởng nhóm', '2025-01-05', N'Tp.HCM');
INSERT INTO KHACHHANG VALUES ('Z901', N'Trần Khách Hàng Mới', '1997-07-07', '079097999901', N'Nhân viên văn phòng', 1);`,
      leafTables: ['CHITIETQL', 'HOPDONGBH'],
      derivedColumns: ['TongPhiPhu', 'TongPhiNam', 'PhiApDung'],
    },
    questions: [
      {
        id: 'HC03_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL (6 bảng, PK & FK)',
        title: 'Tạo lược đồ CSDL Quản lý bảo hiểm nhân thọ (QLBH)',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLBH" gồm 6 quan hệ: DAILY, KHACHHANG, GOIBAOHIEM, QUYENLOIPHU, HOPDONGBH và CHITIETQL với đầy đủ thuộc tính, kiểu dữ liệu, khóa chính (chú ý khóa chính tổ hợp (MaHDBH, MaQL) của CHITIETQL) và các khóa ngoại theo đúng đặc tả.',
        starterSql: '',
        solutionSql: `CREATE TABLE DAILY (
    MaDL char(5) PRIMARY KEY,
    HoTenDL nvarchar(50),
    CapBac nvarchar(30),
    NgayGiaNhap smalldatetime,
    KhuVuc nvarchar(50)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    HoTenKH nvarchar(50),
    NgaySinh smalldatetime,
    CCCD nvarchar(12),
    NgheNghiep nvarchar(50),
    NhomRuiRo int
);

CREATE TABLE GOIBAOHIEM (
    MaGoi char(5) PRIMARY KEY,
    TenGoi nvarchar(50),
    LoaiGoi nvarchar(20),
    PhiCoBanNam money,
    ThoiHanNam int
);

CREATE TABLE QUYENLOIPHU (
    MaQL char(5) PRIMARY KEY,
    TenQL nvarchar(50),
    NhomQL nvarchar(30),
    PhiNam money
);

CREATE TABLE HOPDONGBH (
    MaHDBH char(5) PRIMARY KEY,
    MaKH char(5) REFERENCES KHACHHANG(MaKH),
    MaDL char(5) REFERENCES DAILY(MaDL),
    MaGoi char(5) REFERENCES GOIBAOHIEM(MaGoi),
    NgayHieuLuc smalldatetime,
    PhiChinh money,
    TongPhiPhu money,
    TongPhiNam money,
    TrangThaiHD nvarchar(30)
);

CREATE TABLE CHITIETQL (
    MaHDBH char(5) REFERENCES HOPDONGBH(MaHDBH),
    MaQL char(5) REFERENCES QUYENLOIPHU(MaQL),
    HeSoRuiRo float,
    PhiApDung money,
    PRIMARY KEY (MaHDBH, MaQL)
);`,
        hint: 'Tạo 4 bảng danh mục độc lập (DAILY, KHACHHANG, GOIBAOHIEM, QUYENLOIPHU) trước, sau đó tạo HOPDONGBH và cuối cùng là CHITIETQL với PRIMARY KEY (MaHDBH, MaQL).',
        trapWarning:
          'Bảng HOPDONGBH có đủ 3 cột phí (PhiChinh, TongPhiPhu, TongPhiNam) và 3 khóa ngoại (MaKH, MaDL, MaGoi).',
      },
      {
        id: 'HC03_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        targetTables: ['KHACHHANG', 'GOIBAOHIEM'],
        strictNull: false,
        tag: 'CHECK (2 bảng & kéo theo)',
        title: 'Ràng buộc nhóm rủi ro 1–4 và gói Hưu trí có thời hạn từ 10 năm',
        prompt:
          "Nhóm rủi ro (NhomRuiRo) nhận giá trị từ 1 đến 4; đồng thời nếu gói bảo hiểm thuộc loại ‘Hưu trí’ thì thời hạn (ThoiHanNam) phải từ 10 năm trở lên.",
        starterSql: '',
        solutionSql: `ALTER TABLE KHACHHANG
ADD CONSTRAINT CK_KHACHHANG_NhomRuiRo
CHECK (NhomRuiRo BETWEEN 1 AND 4);

ALTER TABLE GOIBAOHIEM
ADD CONSTRAINT CK_GOIBAOHIEM_HuuTri_ThoiHan
CHECK (LoaiGoi <> N'Hưu trí' OR ThoiHanNam >= 10);`,
        hint: "Viết 2 lệnh ALTER TABLE: KHACHHANG kiểm tra NhomRuiRo BETWEEN 1 AND 4; GOIBAOHIEM kiểm tra kéo theo (LoaiGoi <> N'Hưu trí' OR ThoiHanNam >= 10).",
        trapWarning:
          "Các gói 'Bảo vệ', 'Tích lũy', 'Đầu tư' vẫn được phép có ThoiHanNam < 10. Đừng viết nhầm LoaiGoi = N'Hưu trí' AND ThoiHanNam >= 10!",
        checkTests: [
          {
            name: 'Chấp nhận KHACHHANG có NhomRuiRo = 1',
            sql: "INSERT INTO KHACHHANG VALUES ('KH901', N'Test A', '1990-01-01', '079090999901', N'Kỹ sư', 1);",
          },
          {
            name: 'Chấp nhận KHACHHANG có NhomRuiRo = 4',
            sql: "INSERT INTO KHACHHANG VALUES ('KH902', N'Test B', '1990-01-01', '079090999902', N'Lái xe', 4);",
          },
          {
            name: 'Chặn KHACHHANG có NhomRuiRo = 0',
            sql: "INSERT INTO KHACHHANG VALUES ('KH903', N'Test C', '1990-01-01', '079090999903', N'Kỹ sư', 0);",
          },
          {
            name: 'Chặn KHACHHANG có NhomRuiRo = 5',
            sql: "INSERT INTO KHACHHANG VALUES ('KH904', N'Test D', '1990-01-01', '079090999904', N'Thợ lặn', 5);",
          },
          {
            name: "Chấp nhận gói 'Hưu trí' có ThoiHanNam = 10 (đúng biên)",
            sql: "INSERT INTO GOIBAOHIEM VALUES ('GB901', N'Hưu Trí 10', N'Hưu trí', 18000000, 10);",
          },
          {
            name: "Chấp nhận gói 'Bảo vệ' có ThoiHanNam = 5 (< 10 nhưng không phải Hưu trí)",
            sql: "INSERT INTO GOIBAOHIEM VALUES ('GB902', N'Bảo Vệ 5', N'Bảo vệ', 10000000, 5);",
          },
          {
            name: "Chặn gói 'Hưu trí' có ThoiHanNam = 9",
            sql: "INSERT INTO GOIBAOHIEM VALUES ('GB903', N'Hưu Trí 9', N'Hưu trí', 18000000, 9);",
          },
          {
            name: "Chặn UPDATE đổi gói thời hạn 5 năm sang loại 'Hưu trí'",
            sql: "UPDATE GOIBAOHIEM SET LoaiGoi = N'Hưu trí' WHERE MaGoi = 'GB005';",
          },
        ],
      },
      {
        id: 'HC03_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        targetTables: ['HOPDONGBH'],
        strictNull: false,
        tag: 'CHECK (Miền giá trị)',
        title: 'Ràng buộc trạng thái hợp đồng bảo hiểm',
        prompt:
          "Trạng thái hợp đồng (TrangThaiHD) chỉ nhận một trong các giá trị ‘Đang hiệu lực’, ‘Tạm mất hiệu lực’ hoặc ‘Đã hủy’.",
        starterSql: '',
        solutionSql: `ALTER TABLE HOPDONGBH
ADD CONSTRAINT CK_HOPDONGBH_TrangThaiHD
CHECK (TrangThaiHD IN (N'Đang hiệu lực', N'Tạm mất hiệu lực', N'Đã hủy'));`,
        hint: "Dùng CHECK (TrangThaiHD IN (N'Đang hiệu lực', N'Tạm mất hiệu lực', N'Đã hủy')).",
        trapWarning:
          "Chú ý đúng chính tả 'Tạm mất hiệu lực' (không phải 'Tạm ngưng' hay 'Hết hiệu lực').",
        checkTests: [
          {
            name: "Chấp nhận TrangThaiHD = 'Đang hiệu lực'",
            sql: "INSERT INTO HOPDONGBH VALUES ('HD901', 'KH001', 'DL001', 'GB001', '2025-05-01', 15000000, 0, 15000000, N'Đang hiệu lực');",
          },
          {
            name: "Chấp nhận TrangThaiHD = 'Tạm mất hiệu lực'",
            sql: "INSERT INTO HOPDONGBH VALUES ('HD902', 'KH001', 'DL001', 'GB001', '2025-05-01', 15000000, 0, 15000000, N'Tạm mất hiệu lực');",
          },
          {
            name: "Chấp nhận TrangThaiHD = 'Đã hủy'",
            sql: "INSERT INTO HOPDONGBH VALUES ('HD903', 'KH001', 'DL001', 'GB001', '2025-05-01', 15000000, 0, 15000000, N'Đã hủy');",
          },
          {
            name: "Chặn TrangThaiHD = 'Chờ duyệt'",
            sql: "INSERT INTO HOPDONGBH VALUES ('HD904', 'KH001', 'DL001', 'GB001', '2025-05-01', 15000000, 0, 15000000, N'Chờ duyệt');",
          },
          {
            name: "Chặn UPDATE TrangThaiHD sang 'Đáo hạn'",
            sql: "UPDATE HOPDONGBH SET TrangThaiHD = N'Đáo hạn' WHERE MaHDBH = 'HD001';",
          },
        ],
      },
      {
        id: 'HC03_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER (Auto-Update 2 cột)',
        title: 'Trigger duy nhất tự động cập nhật TongPhiPhu và TongPhiNam khi I/U/D CHITIETQL',
        prompt:
          'Tổng phí phụ (TongPhiPhu) bằng tổng PhiApDung của các quyền lợi phụ thuộc hợp đồng đó, và TongPhiNam = PhiChinh + TongPhiPhu. Hãy viết một trigger duy nhất tự động cập nhật lại cả hai cột TongPhiPhu và TongPhiNam cho thao tác thêm, sửa hoặc xóa một chi tiết quyền lợi.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETQL_CapNhatPhi
ON CHITIETQL
FOR INSERT, UPDATE, DELETE
AS
BEGIN
    UPDATE HOPDONGBH
    SET TongPhiPhu = ISNULL((
        SELECT SUM(ct.PhiApDung)
        FROM CHITIETQL ct
        WHERE ct.MaHDBH = HOPDONGBH.MaHDBH
    ), 0)
    WHERE MaHDBH IN (
        SELECT MaHDBH FROM inserted
        UNION
        SELECT MaHDBH FROM deleted
    );

    UPDATE HOPDONGBH
    SET TongPhiNam = PhiChinh + TongPhiPhu
    WHERE MaHDBH IN (
        SELECT MaHDBH FROM inserted
        UNION
        SELECT MaHDBH FROM deleted
    );
END;`,
        hint: 'Gom tập hợp đồng bị ảnh hưởng bằng (SELECT MaHDBH FROM inserted UNION SELECT MaHDBH FROM deleted). Tính lại TongPhiPhu với ISNULL(SUM(PhiApDung), 0) rồi cập nhật TongPhiNam = PhiChinh + TongPhiPhu.',
        trapWarning:
          'Bẫy chí mạng trong SQL: nếu viết SET TongPhiPhu = (SELECT ...), TongPhiNam = PhiChinh + TongPhiPhu trong CÙNG 1 câu UPDATE thì vế phải TongPhiPhu vẫn đọc giá trị CŨ trước khi cập nhật! Phải tách 2 câu UPDATE liên tiếp hoặc lặp lại biểu thức ISNULL((SELECT ...), 0) cho TongPhiNam.',
        triggerTests: [
          {
            name: 'INSERT đơn dòng: thêm quyền lợi QL003 (1.5tr) cho HD004 (đang 0 phí phụ) -> TongPhiPhu=1.5tr, TongPhiNam=11.5tr',
            category: 'INSERT đơn dòng',
            actions: [
              "INSERT INTO CHITIETQL VALUES ('HD004', 'QL003', 1.0, 1500000);",
            ],
          },
          {
            name: 'UPDATE đơn dòng: sửa PhiApDung của (HD001, QL001) từ 3tr lên 4.2tr -> TongPhiPhu=6.2tr, TongPhiNam=21.2tr',
            category: 'UPDATE phí áp dụng',
            actions: [
              "UPDATE CHITIETQL SET HeSoRuiRo = 1.4, PhiApDung = 4200000 WHERE MaHDBH = 'HD001' AND MaQL = 'QL001';",
            ],
          },
          {
            name: 'DELETE 1 trong 2 quyền lợi của HD001 -> còn lại QL002 (2tr), TongPhiNam=17tr',
            category: 'DELETE một phần',
            actions: [
              "DELETE FROM CHITIETQL WHERE MaHDBH = 'HD001' AND MaQL = 'QL001';",
            ],
          },
          {
            name: 'DELETE sạch toàn bộ quyền lợi của HD008 (xóa về 0) -> TongPhiPhu=0, TongPhiNam=PhiChinh (18tr)',
            category: 'Delete-to-zero (bắt lỗi thiếu ISNULL)',
            actions: [
              "DELETE FROM CHITIETQL WHERE MaHDBH = 'HD008';",
            ],
          },
          {
            name: 'Batch INSERT đa dòng cho 2 hợp đồng khác nhau (HD004 và HD009) cùng lúc',
            category: 'Multi-row INSERT trên 2 hợp đồng',
            actions: [
              "INSERT INTO CHITIETQL VALUES ('HD004', 'QL001', 1.0, 3000000), ('HD004', 'QL002', 1.0, 2000000), ('HD009', 'QL003', 1.2, 1800000);",
            ],
          },
          {
            name: 'Batch UPDATE đa dòng trên 2 hợp đồng khác nhau (tăng PhiApDung thêm 500k cho cả HD005 và HD007)',
            category: 'Multi-row UPDATE trên 2 hợp đồng',
            actions: [
              "UPDATE CHITIETQL SET PhiApDung = PhiApDung + 500000 WHERE MaHDBH IN ('HD005', 'HD007');",
            ],
          },
          {
            name: 'UPDATE chuyển MaHDBH của quyền lợi từ HD008 sang HD004 -> cập nhật đồng thời cả HD008 (về 0) và HD004 (+3tr)',
            category: 'UPDATE chuyển hợp đồng (inserted UNION deleted)',
            actions: [
              "UPDATE CHITIETQL SET MaHDBH = 'HD004' WHERE MaHDBH = 'HD008' AND MaQL = 'QL001';",
            ],
          },
        ],
      },
      {
        id: 'HC03_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'JOIN 3 bảng & Thâm niên',
        title: 'Hợp đồng đang hiệu lực năm 2025 do đại lý thâm niên >= 3 năm tư vấn',
        prompt:
          'Liệt kê thông tin các hợp đồng bảo hiểm (mã hợp đồng, tên khách hàng, tên đại lý, tổng phí năm) đang hiệu lực ký trong năm 2025 mà đại lý tư vấn có thâm niên ít nhất 3 năm tính đến ngày hợp đồng có hiệu lực.',
        starterSql: '',
        solutionSql: `SELECT hd.MaHDBH, kh.HoTenKH, dl.HoTenDL, hd.TongPhiNam
FROM HOPDONGBH hd
JOIN KHACHHANG kh ON hd.MaKH = kh.MaKH
JOIN DAILY dl ON hd.MaDL = dl.MaDL
WHERE hd.TrangThaiHD = N'Đang hiệu lực'
  AND YEAR(hd.NgayHieuLuc) = 2025
  AND DATEDIFF(YEAR, dl.NgayGiaNhap, hd.NgayHieuLuc) >= 3;`,
        hint: "Kết HOPDONGBH với KHACHHANG và DAILY; lọc TrangThaiHD = N'Đang hiệu lực', YEAR(hd.NgayHieuLuc) = 2025 và DATEDIFF(YEAR, dl.NgayGiaNhap, hd.NgayHieuLuc) >= 3.",
        trapWarning:
          'Chú ý dấu >= 3 (đại lý gia nhập tròn 3 năm tính đến ngày hiệu lực vẫn đạt yêu cầu) và đừng quên lọc đúng trạng thái Đang hiệu lực.',
      },
      {
        id: 'HC03_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Tập hợp (EXCEPT kép)',
        title: 'Khách hàng ký Bảo vệ năm 2025, không có HĐ Đã hủy và chưa dùng Miễn đóng phí',
        prompt:
          "Tìm các khách hàng (mã, họ tên) đã ký hợp đồng bảo hiểm loại ‘Bảo vệ’ trong năm 2025 nhưng không có hợp đồng nào bị ‘Đã hủy’ và chưa từng đăng ký quyền lợi thuộc nhóm ‘Miễn đóng phí’.",
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.HoTenKH
FROM KHACHHANG kh
JOIN HOPDONGBH hd ON kh.MaKH = hd.MaKH
JOIN GOIBAOHIEM gb ON hd.MaGoi = gb.MaGoi
WHERE gb.LoaiGoi = N'Bảo vệ'
  AND YEAR(hd.NgayHieuLuc) = 2025
EXCEPT
SELECT kh.MaKH, kh.HoTenKH
FROM KHACHHANG kh
JOIN HOPDONGBH hd ON kh.MaKH = hd.MaKH
WHERE hd.TrangThaiHD = N'Đã hủy'
EXCEPT
SELECT kh.MaKH, kh.HoTenKH
FROM KHACHHANG kh
JOIN HOPDONGBH hd ON kh.MaKH = hd.MaKH
JOIN CHITIETQL ct ON hd.MaHDBH = ct.MaHDBH
JOIN QUYENLOIPHU ql ON ct.MaQL = ql.MaQL
WHERE ql.NhomQL = N'Miễn đóng phí';`,
        hint: "Dùng 2 phép trừ tập hợp EXCEPT liên tiếp: (Khách có HĐ 'Bảo vệ' năm 2025) EXCEPT (Khách từng có HĐ 'Đã hủy') EXCEPT (Khách từng đăng ký quyền lợi nhóm 'Miễn đóng phí').",
        trapWarning:
          "Tuyệt đối không dùng WHERE hd.TrangThaiHD <> N'Đã hủy' AND ql.NhomQL <> N'Miễn đóng phí' vì khách có 2 hợp đồng (1 đang hiệu lực, 1 đã hủy) hoặc 2 quyền lợi khác nhau sẽ lọt lưới!",
      },
      {
        id: 'HC03_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Phép chia + Phủ định',
        title: 'Hợp đồng hiệu lực 2025 đủ tất cả quyền lợi Sức khỏe và không có Tai nạn',
        prompt:
          "Tìm các hợp đồng bảo hiểm (mã hợp đồng, mã khách hàng) đang hiệu lực trong năm 2025 đã đăng ký tất cả các quyền lợi phụ thuộc nhóm ‘Sức khỏe’ nhưng không đăng ký bất kỳ quyền lợi nào thuộc nhóm ‘Tai nạn’.",
        starterSql: '',
        solutionSql: `SELECT hd.MaHDBH, hd.MaKH
FROM HOPDONGBH hd
WHERE hd.TrangThaiHD = N'Đang hiệu lực'
  AND YEAR(hd.NgayHieuLuc) = 2025
  AND NOT EXISTS (
      SELECT *
      FROM QUYENLOIPHU ql
      WHERE ql.NhomQL = N'Sức khỏe'
        AND NOT EXISTS (
            SELECT *
            FROM CHITIETQL ct
            WHERE ct.MaHDBH = hd.MaHDBH
              AND ct.MaQL = ql.MaQL
        )
  )
  AND NOT EXISTS (
      SELECT *
      FROM CHITIETQL ct
      JOIN QUYENLOIPHU ql ON ct.MaQL = ql.MaQL
      WHERE ct.MaHDBH = hd.MaHDBH
        AND ql.NhomQL = N'Tai nạn'
  );`,
        hint: "Kết hợp 2 điều kiện trên HOPDONGBH (Đang hiệu lực, năm 2025): (1) Phép chia NOT EXISTS kép với nhóm 'Sức khỏe'; (2) NOT EXISTS không tồn tại quyền lợi nhóm 'Tai nạn' trong CHITIETQL của hợp đồng đó.",
        trapWarning:
          "Hợp đồng có đầy đủ nhóm 'Sức khỏe' và đăng ký thêm nhóm 'Miễn đóng phí' vẫn HỢP LỆ (chỉ cấm nhóm 'Tai nạn').",
      },
      {
        id: 'HC03_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'LEFT JOIN & Đếm có điều kiện',
        title: 'Thống kê HĐ hiệu lực và HĐ đã hủy năm 2025 theo đại lý Trưởng nhóm',
        prompt:
          "Với mỗi đại lý có cấp bậc ‘Trưởng nhóm’, hãy cho biết số lượng hợp đồng đang hiệu lực và số lượng hợp đồng đã hủy được ký trong năm 2025. Thông tin hiển thị: Mã đại lý, họ tên đại lý, số HĐ hiệu lực, số HĐ đã hủy.",
        starterSql: '',
        solutionSql: `SELECT dl.MaDL, dl.HoTenDL,
       COUNT(CASE WHEN hd.TrangThaiHD = N'Đang hiệu lực' THEN hd.MaHDBH END) AS SoHDHieuLuc,
       COUNT(CASE WHEN hd.TrangThaiHD = N'Đã hủy' THEN hd.MaHDBH END) AS SoHDDaHuy
FROM DAILY dl
LEFT JOIN HOPDONGBH hd
    ON dl.MaDL = hd.MaDL
   AND YEAR(hd.NgayHieuLuc) = 2025
WHERE dl.CapBac = N'Trưởng nhóm'
GROUP BY dl.MaDL, dl.HoTenDL;`,
        hint: "Đặt điều kiện YEAR(hd.NgayHieuLuc) = 2025 trong mệnh đề ON của LEFT JOIN, lọc dl.CapBac = N'Trưởng nhóm' trong WHERE và dùng 2 biểu thức COUNT(CASE WHEN ... THEN hd.MaHDBH END).",
        trapWarning:
          "Nếu đặt YEAR(hd.NgayHieuLuc) = 2025 vào WHERE thì các Trưởng nhóm chưa có hợp đồng trong năm 2025 sẽ biến mất thay vì hiện (0, 0)! Cẩn thận không đếm nhầm hợp đồng 'Tạm mất hiệu lực'.",
      },
      {
        id: 'HC03_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'TOP WITH TIES & AVG',
        title: 'Đại lý có >= 3 HĐ hiệu lực năm 2025 đạt AVG(TongPhiNam) cao nhất',
        prompt:
          'Trong các đại lý có từ 3 hợp đồng đang hiệu lực trở lên trong năm 2025, tìm đại lý (mã, họ tên) có tổng phí bảo hiểm năm trung bình trên mỗi hợp đồng (AVG(TongPhiNam)) cao nhất.',
        starterSql: '',
        solutionSql: `SELECT TOP 1 WITH TIES dl.MaDL, dl.HoTenDL
FROM DAILY dl
JOIN HOPDONGBH hd ON dl.MaDL = hd.MaDL
WHERE hd.TrangThaiHD = N'Đang hiệu lực'
  AND YEAR(hd.NgayHieuLuc) = 2025
GROUP BY dl.MaDL, dl.HoTenDL
HAVING COUNT(hd.MaHDBH) >= 3
ORDER BY AVG(hd.TongPhiNam) DESC;`,
        hint: "Lọc các hợp đồng Đang hiệu lực trong năm 2025, GROUP BY dl.MaDL, dl.HoTenDL, lọc nhóm HAVING COUNT(hd.MaHDBH) >= 3 rồi lấy TOP 1 WITH TIES ... ORDER BY AVG(hd.TongPhiNam) DESC.",
        trapWarning:
          'Bộ test ẩn có 2 đại lý đồng hạng AVG(TongPhiNam) cao nhất (1 người đúng 3 HĐ, 1 người 4 HĐ) và có 1 đại lý chỉ có 2 HĐ hiệu lực nhưng AVG rất cao: quên WITH TIES hoặc quên HAVING >= 3 đều sẽ sai!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC04 — QLCF: QUẢN LÝ CHUỖI CỬA HÀNG CÀ PHÊ
  // =========================================================================
  {
    id: 'HC04',
    code: 'ĐỀ HC04',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý chuỗi cửa hàng cà phê',
    dbName: 'QLCF',
    highlights: [
      'Self-FK NHANVIEN.MaNQL -> NHANVIEN(MaNV)',
      'Self-JOIN so sánh lương nhân viên với người quản lý',
      'Trigger kiểm tra đúng chi nhánh & chức vụ lập hóa đơn',
      'Đếm khách vãng lai (MaTV IS NULL) an toàn trên LEFT JOIN',
      'Top 1 đồng hạng doanh thu Q4/2025 theo từng thành phố',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC04_QLCF.pdf',
    schema: {
      id: 'QLCF',
      name: 'Quản lý chuỗi cửa hàng cà phê (QLCF)',
      shortName: 'QL Chuỗi Cà phê',
      description:
        'Quản lý chi nhánh quán cà phê, nhân viên và cây quản lý trực tiếp, khách hàng thành viên, thực đơn đồ uống, hóa đơn bán hàng và chi tiết món.',
      tables: [
        {
          name: 'CHINHANH',
          description: 'Lưu trữ thông tin Chi nhánh quán cà phê',
          columns: [
            { name: 'MaCN', type: 'char(5)', pk: true, desc: 'Mã chi nhánh' },
            { name: 'TenCN', type: 'nvarchar(50)', desc: 'Tên chi nhánh' },
            { name: 'QuanHuyen', type: 'nvarchar(50)', desc: 'Quận/Huyện đặt chi nhánh' },
            { name: 'ThanhPho', type: 'nvarchar(50)', desc: 'Tỉnh/Thành phố' },
          ],
        },
        {
          name: 'NHANVIEN',
          description: 'Lưu trữ thông tin Nhân viên và quản lý trực tiếp',
          columns: [
            { name: 'MaNV', type: 'char(5)', pk: true, desc: 'Mã nhân viên' },
            { name: 'HoTenNV', type: 'nvarchar(50)', desc: 'Họ tên nhân viên' },
            { name: 'MaCN', type: 'char(5)', fk: 'CHINHANH(MaCN)', desc: 'Mã chi nhánh làm việc' },
            { name: 'MaNQL', type: 'char(5)', fk: 'NHANVIEN(MaNV)', desc: 'Mã người quản lý trực tiếp (tham chiếu MaNV)' },
            { name: 'LuongGio', type: 'money', desc: 'Mức lương theo giờ (VNĐ)' },
            { name: 'ChucVu', type: 'nvarchar(30)', desc: 'Chức vụ (Pha chế, Thu ngân, Cửa hàng trưởng)' },
          ],
        },
        {
          name: 'THANHVIEN',
          description: 'Lưu trữ thông tin Khách hàng thành viên',
          columns: [
            { name: 'MaTV', type: 'char(5)', pk: true, desc: 'Mã thành viên' },
            { name: 'HoTenTV', type: 'nvarchar(50)', desc: 'Họ tên thành viên' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
            { name: 'HangTV', type: 'nvarchar(20)', desc: 'Hạng thẻ (Mới, Thân thiết, Kim cương)' },
            { name: 'DiemThuong', type: 'int', desc: 'Điểm thưởng tích lũy' },
          ],
        },
        {
          name: 'DOUONG',
          description: 'Lưu trữ thông tin Thực đơn đồ uống và bánh',
          columns: [
            { name: 'MaDU', type: 'char(5)', pk: true, desc: 'Mã đồ uống' },
            { name: 'TenDU', type: 'nvarchar(50)', desc: 'Tên đồ uống (Cà phê sữa, Matcha Latte,...)' },
            { name: 'NhomDU', type: 'nvarchar(30)', desc: 'Nhóm (Cà phê, Trà trái cây, Đá xay, Bánh ngọt)' },
            { name: 'KichCo', type: 'char(1)', desc: 'Kích cỡ (S, M, L)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá bán (VNĐ)' },
          ],
        },
        {
          name: 'HOADON',
          description: 'Lưu trữ thông tin Hóa đơn bán hàng',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, desc: 'Mã hóa đơn' },
            { name: 'MaCN', type: 'char(5)', fk: 'CHINHANH(MaCN)', desc: 'Mã chi nhánh bán' },
            { name: 'MaNV', type: 'char(5)', fk: 'NHANVIEN(MaNV)', desc: 'Mã nhân viên thu ngân lập hóa đơn' },
            { name: 'MaTV', type: 'char(5)', fk: 'THANHVIEN(MaTV)', desc: 'Mã thành viên (có thể NULL nếu khách vãng lai)' },
            { name: 'NgayLap', type: 'smalldatetime', desc: 'Thời điểm lập hóa đơn' },
            { name: 'TongTien', type: 'money', desc: 'Tổng tiền thanh toán (VNĐ)' },
            { name: 'PhuongThucTT', type: 'nvarchar(20)', desc: 'Phương thức (Tiền mặt, Chuyển khoản, Ví điện tử)' },
          ],
        },
        {
          name: 'CHITIETHD',
          description: 'Lưu trữ thông tin chi tiết món trong hóa đơn',
          columns: [
            { name: 'MaHD', type: 'char(5)', pk: true, fk: 'HOADON(MaHD)', desc: 'Mã hóa đơn' },
            { name: 'MaDU', type: 'char(5)', pk: true, fk: 'DOUONG(MaDU)', desc: 'Mã đồ uống' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng ly/phần' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền của món' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE CHINHANH (
    MaCN char(5) PRIMARY KEY,
    TenCN nvarchar(50),
    QuanHuyen nvarchar(50),
    ThanhPho nvarchar(50)
);

CREATE TABLE NHANVIEN (
    MaNV char(5) PRIMARY KEY,
    HoTenNV nvarchar(50),
    MaCN char(5) REFERENCES CHINHANH(MaCN),
    MaNQL char(5) REFERENCES NHANVIEN(MaNV),
    LuongGio money,
    ChucVu nvarchar(30)
);

CREATE TABLE THANHVIEN (
    MaTV char(5) PRIMARY KEY,
    HoTenTV nvarchar(50),
    SoDT varchar(15),
    HangTV nvarchar(20),
    DiemThuong int
);

CREATE TABLE DOUONG (
    MaDU char(5) PRIMARY KEY,
    TenDU nvarchar(50),
    NhomDU nvarchar(30),
    KichCo char(1),
    DonGia money
);

CREATE TABLE HOADON (
    MaHD char(5) PRIMARY KEY,
    MaCN char(5) REFERENCES CHINHANH(MaCN),
    MaNV char(5) REFERENCES NHANVIEN(MaNV),
    MaTV char(5) REFERENCES THANHVIEN(MaTV),
    NgayLap smalldatetime,
    TongTien money,
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETHD (
    MaHD char(5) REFERENCES HOADON(MaHD),
    MaDU char(5) REFERENCES DOUONG(MaDU),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaDU)
);`,
      sampleSeedSql: `INSERT INTO CHINHANH VALUES
  ('CN001', N'Coffee Lab Nguyễn Huệ', N'Quận 1', N'Tp.HCM'),
  ('CN002', N'Coffee Lab Thảo Điền', N'TP. Thủ Đức', N'Tp.HCM'),
  ('CN003', N'Coffee Lab Hoàn Kiếm', N'Quận Hoàn Kiếm', N'Hà Nội'),
  ('CN004', N'Coffee Lab Cầu Giấy', N'Quận Cầu Giấy', N'Hà Nội'),
  ('CN005', N'Coffee Lab Phú Mỹ Hưng', N'Quận 7', N'Tp.HCM');

INSERT INTO NHANVIEN VALUES
  ('NV001', N'Nguyễn Quốc Cường', 'CN001', NULL, 80000, N'Cửa hàng trưởng'),
  ('NV002', N'Trần Thị Kim Oanh', 'CN001', 'NV001', 90000, N'Thu ngân'),
  ('NV003', N'Lê Minh Trí', 'CN001', 'NV001', 45000, N'Pha chế'),
  ('NV004', N'Phạm Thanh Thảo', 'CN002', NULL, 75000, N'Cửa hàng trưởng'),
  ('NV005', N'Võ Hoài Nam', 'CN002', 'NV004', 75000, N'Thu ngân'),
  ('NV006', N'Đặng Thị Lan Anh', 'CN003', NULL, 85000, N'Cửa hàng trưởng'),
  ('NV007', N'Hoàng Văn Sơn', 'CN003', 'NV006', 95000, N'Thu ngân'),
  ('NV008', N'Bùi Ngọc Bích', 'CN004', 'NV006', 92000, N'Cửa hàng trưởng'),
  ('NV009', N'Đinh Công Thành', 'CN005', NULL, 70000, N'Cửa hàng trưởng');

INSERT INTO THANHVIEN VALUES
  ('TV001', N'Lương Gia Bảo', '0901111222', N'Kim cương', 1200),
  ('TV002', N'Mai Thị Thanh Trúc', '0902222333', N'Thân thiết', 650),
  ('TV003', N'Châu Minh Khôi', '0903333444', N'Mới', 150),
  ('TV004', N'Tô Ngọc Hân', '0904444555', N'Thân thiết', 480),
  ('TV005', N'Phan Anh Khoa', '0905555666', N'Kim cương', 980);

INSERT INTO DOUONG VALUES
  ('DU001', N'Cà phê sữa đá', N'Cà phê', 'L', 45000),
  ('DU002', N'Cold Brew cam sả', N'Cà phê', 'L', 55000),
  ('DU003', N'Cà phê đen đá', N'Cà phê', 'M', 35000),
  ('DU004', N'Trà đào cam sả', N'Trà trái cây', 'L', 50000),
  ('DU005', N'Trà vải hạt sen', N'Trà trái cây', 'M', 48000),
  ('DU006', N'Matcha đá xay', N'Đá xay', 'L', 60000),
  ('DU007', N'Bánh Tiramisu', N'Bánh ngọt', 'M', 55000);

INSERT INTO HOADON VALUES
  ('HD001', 'CN001', 'NV002', 'TV001', '2025-12-05 09:15:00', 145000, N'Chuyển khoản'),
  ('HD002', 'CN001', 'NV001', NULL, '2025-12-10 14:30:00', 110000, N'Tiền mặt'),
  ('HD003', 'CN001', 'NV002', 'TV002', '2025-11-15 10:00:00', 150000, N'Ví điện tử'),
  ('HD004', 'CN002', 'NV005', 'TV003', '2025-10-20 16:00:00', 131000, N'Tiền mặt'),
  ('HD005', 'CN003', 'NV007', 'TV004', '2025-12-12 08:45:00', 200000, N'Chuyển khoản'),
  ('HD006', 'CN003', 'NV006', NULL, '2025-11-22 15:00:00', 120000, N'Tiền mặt'),
  ('HD007', 'CN004', 'NV008', 'TV005', '2025-08-15 11:00:00', 500000, N'Chuyển khoản'),
  ('HD008', 'CN004', 'NV008', 'TV005', '2025-10-05 13:00:00', 110000, N'Ví điện tử'),
  ('HD009', 'CN005', 'NV009', 'TV001', '2024-12-20 09:00:00', 100000, N'Tiền mặt');

INSERT INTO CHITIETHD VALUES
  ('HD001', 'DU001', 1, 45000),
  ('HD001', 'DU004', 2, 100000),
  ('HD002', 'DU002', 2, 110000),
  ('HD003', 'DU001', 1, 45000),
  ('HD003', 'DU004', 1, 50000),
  ('HD003', 'DU007', 1, 55000),
  ('HD004', 'DU003', 1, 35000),
  ('HD004', 'DU005', 2, 96000),
  ('HD005', 'DU001', 2, 90000),
  ('HD005', 'DU002', 2, 110000),
  ('HD006', 'DU006', 2, 120000),
  ('HD007', 'DU004', 10, 500000),
  ('HD008', 'DU002', 2, 110000),
  ('HD009', 'DU004', 2, 100000);`,
      hiddenSeedSql: `INSERT INTO CHINHANH VALUES
  ('CN101', N'Coffee Lab Bến Thành', N'Quận 1', N'Tp.HCM'),
  ('CN102', N'Coffee Lab Phan Xích Long', N'Quận Phú Nhuận', N'Tp.HCM'),
  ('CN103', N'Coffee Lab Tây Hồ', N'Quận Tây Hồ', N'Hà Nội'),
  ('CN104', N'Coffee Lab Đống Đa', N'Quận Đống Đa', N'Hà Nội'),
  ('CN105', N'Coffee Lab Hải Châu', N'Quận Hải Châu', N'Đà Nẵng'),
  ('CN106', N'Coffee Lab Sơn Trà', N'Quận Sơn Trà', N'Đà Nẵng'),
  ('CN107', N'Coffee Lab Quận 3', N'Quận 3', N'Tp.HCM'),
  ('CN108', N'Coffee Lab Quận 10', N'Quận 10', N'Tp.HCM');

INSERT INTO NHANVIEN VALUES
  ('NV101', N'Nguyễn Hoàng Việt', 'CN101', NULL, 85000, N'Cửa hàng trưởng'),
  ('NV102', N'Trần Bảo Châu', 'CN101', 'NV101', 95000, N'Thu ngân'),
  ('NV103', N'Lê Tuấn Kiệt', 'CN101', 'NV101', 85000, N'Pha chế'),
  ('NV104', N'Phạm Ngọc Hân', 'CN102', NULL, 80000, N'Cửa hàng trưởng'),
  ('NV105', N'Võ Quốc Anh', 'CN102', 'NV104', 88000, N'Thu ngân'),
  ('NV106', N'Đặng Minh Quân', 'CN103', 'NV101', 110000, N'Cửa hàng trưởng'),
  ('NV107', N'Hoàng Thị Nga', 'CN103', 'NV106', 70000, N'Thu ngân'),
  ('NV108', N'Bùi Thanh Tùng', 'CN104', NULL, 90000, N'Cửa hàng trưởng'),
  ('NV109', N'Ngô Gia Linh', 'CN105', NULL, 75000, N'Cửa hàng trưởng'),
  ('NV110', N'Đỗ Văn Khải', 'CN106', NULL, 75000, N'Cửa hàng trưởng'),
  ('NV111', N'Phan Kim Ngân', 'CN107', NULL, 78000, N'Cửa hàng trưởng');

INSERT INTO THANHVIEN VALUES
  ('TV101', N'Lý Minh Quân', '0911000101', N'Kim cương', 1500),
  ('TV102', N'Tạ Ngọc Anh', '0911000102', N'Thân thiết', 800),
  ('TV103', N'Hồ Quốc Bảo', '0911000103', N'Thân thiết', 600),
  ('TV104', N'Dương Thị Thảo', '0911000104', N'Mới', 200),
  ('TV105', N'Cao Đức Thịnh', '0911000105', N'Kim cương', 1100),
  ('TV106', N'Lâm Hoài An', '0911000106', N'Mới', 100);

INSERT INTO DOUONG VALUES
  ('DU101', N'Cà phê sữa đá', N'Cà phê', 'L', 45000),
  ('DU102', N'Cold Brew cam sả', N'Cà phê', 'L', 55000),
  ('DU103', N'Latte hạnh nhân', N'Cà phê', 'L', 60000),
  ('DU104', N'Americano đá', N'Cà phê', 'M', 40000),
  ('DU105', N'Trà đào cam sả', N'Trà trái cây', 'L', 50000),
  ('DU106', N'Trà xoài chanh dây', N'Trà trái cây', 'M', 45000),
  ('DU107', N'Chocolate đá xay', N'Đá xay', 'L', 65000),
  ('DU108', N'Bánh Croissant bơ', N'Bánh ngọt', 'M', 50000);

INSERT INTO HOADON VALUES
  ('HD101', 'CN101', 'NV102', 'TV101', '2025-12-02 08:30:00', 250000, N'Chuyển khoản'),
  ('HD102', 'CN101', 'NV101', NULL, '2025-12-15 10:00:00', 120000, N'Tiền mặt'),
  ('HD103', 'CN101', 'NV102', 'TV102', '2025-11-20 14:00:00', 130000, N'Ví điện tử'),
  ('HD104', 'CN102', 'NV105', 'TV102', '2025-12-04 09:00:00', 250000, N'Chuyển khoản'),
  ('HD105', 'CN102', 'NV104', 'TV103', '2025-11-25 11:00:00', 150000, N'Tiền mặt'),
  ('HD106', 'CN102', 'NV105', NULL, '2025-12-18 16:00:00', 100000, N'Tiền mặt'),
  ('HD107', 'CN103', 'NV107', 'TV104', '2025-10-01 08:00:00', 160000, N'Chuyển khoản'),
  ('HD108', 'CN103', 'NV106', 'TV105', '2025-12-31 20:00:00', 260000, N'Ví điện tử'),
  ('HD109', 'CN104', 'NV108', 'TV103', '2025-09-30 19:30:00', 900000, N'Chuyển khoản'),
  ('HD110', 'CN104', 'NV108', 'TV105', '2025-10-15 12:00:00', 150000, N'Tiền mặt'),
  ('HD111', 'CN105', 'NV109', NULL, '2025-10-18 09:00:00', 120000, N'Tiền mặt'),
  ('HD112', 'CN105', 'NV109', NULL, '2025-11-28 15:00:00', 130000, N'Tiền mặt'),
  ('HD113', 'CN106', 'NV110', 'TV104', '2024-11-15 10:00:00', 770000, N'Chuyển khoản'),
  ('HD114', 'CN106', 'NV110', 'TV105', '2025-12-08 11:00:00', 100000, N'Tiền mặt'),
  ('HD115', 'CN107', 'NV111', 'TV103', '2024-12-10 09:00:00', 110000, N'Tiền mặt'),
  ('HD116', 'CN107', 'NV111', 'TV105', '2024-12-12 09:30:00', 50000, N'Tiền mặt'),
  ('HD117', 'CN104', 'NV108', 'TV106', '2024-08-10 10:00:00', 45000, N'Tiền mặt'),
  ('HD118', 'CN104', 'NV108', 'TV106', '2025-05-10 10:00:00', 50000, N'Tiền mặt');

INSERT INTO CHITIETHD VALUES
  ('HD101', 'DU101', 2, 90000),
  ('HD101', 'DU102', 2, 110000),
  ('HD101', 'DU105', 1, 50000),
  ('HD102', 'DU103', 2, 120000),
  ('HD103', 'DU105', 1, 50000),
  ('HD103', 'DU104', 2, 80000),
  ('HD104', 'DU101', 2, 90000),
  ('HD104', 'DU102', 2, 110000),
  ('HD104', 'DU108', 1, 50000),
  ('HD105', 'DU103', 1, 60000),
  ('HD105', 'DU104', 1, 40000),
  ('HD105', 'DU105', 1, 50000),
  ('HD106', 'DU101', 1, 45000),
  ('HD106', 'DU102', 1, 55000),
  ('HD107', 'DU105', 2, 100000),
  ('HD107', 'DU103', 1, 60000),
  ('HD108', 'DU101', 2, 90000),
  ('HD108', 'DU102', 2, 110000),
  ('HD108', 'DU103', 1, 60000),
  ('HD109', 'DU101', 10, 450000),
  ('HD109', 'DU105', 9, 450000),
  ('HD110', 'DU105', 3, 150000),
  ('HD111', 'DU103', 2, 120000),
  ('HD112', 'DU107', 2, 130000),
  ('HD113', 'DU101', 10, 450000),
  ('HD113', 'DU104', 8, 320000),
  ('HD114', 'DU105', 2, 100000),
  ('HD115', 'DU103', 1, 60000),
  ('HD115', 'DU108', 1, 50000),
  ('HD116', 'DU108', 1, 50000),
  ('HD117', 'DU101', 1, 45000),
  ('HD118', 'DU105', 1, 50000);`,
      zeroInjectSql: `INSERT INTO CHINHANH VALUES ('Z901', N'Coffee Lab Thủ Thiêm Mới', N'TP. Thủ Đức', N'Tp.HCM');
INSERT INTO NHANVIEN VALUES ('Z901', N'Nguyễn Cửa Hàng Trưởng Mới', 'Z901', NULL, 80000, N'Cửa hàng trưởng');`,
      leafTables: ['CHITIETHD', 'HOADON'],
      derivedColumns: ['TongTien', 'ThanhTien'],
    },
    questions: [
      {
        id: 'HC04_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL (Self-FK & Composite PK)',
        title: 'Tạo lược đồ CSDL Quản lý chuỗi cửa hàng cà phê (QLCF)',
        prompt:
          'Tạo cơ sở dữ liệu tên "QLCF" gồm 6 quan hệ: CHINHANH, NHANVIEN, THANHVIEN, DOUONG, HOADON và CHITIETHD với đầy đủ thuộc tính, kiểu dữ liệu, khóa chính (chú ý khóa chính tổ hợp (MaHD, MaDU) của CHITIETHD) và các khóa ngoại (chú ý khóa ngoại tự tham chiếu NHANVIEN.MaNQL -> NHANVIEN(MaNV)).',
        starterSql: '',
        solutionSql: `CREATE TABLE CHINHANH (
    MaCN char(5) PRIMARY KEY,
    TenCN nvarchar(50),
    QuanHuyen nvarchar(50),
    ThanhPho nvarchar(50)
);

CREATE TABLE NHANVIEN (
    MaNV char(5) PRIMARY KEY,
    HoTenNV nvarchar(50),
    MaCN char(5) REFERENCES CHINHANH(MaCN),
    MaNQL char(5) REFERENCES NHANVIEN(MaNV),
    LuongGio money,
    ChucVu nvarchar(30)
);

CREATE TABLE THANHVIEN (
    MaTV char(5) PRIMARY KEY,
    HoTenTV nvarchar(50),
    SoDT varchar(15),
    HangTV nvarchar(20),
    DiemThuong int
);

CREATE TABLE DOUONG (
    MaDU char(5) PRIMARY KEY,
    TenDU nvarchar(50),
    NhomDU nvarchar(30),
    KichCo char(1),
    DonGia money
);

CREATE TABLE HOADON (
    MaHD char(5) PRIMARY KEY,
    MaCN char(5) REFERENCES CHINHANH(MaCN),
    MaNV char(5) REFERENCES NHANVIEN(MaNV),
    MaTV char(5) REFERENCES THANHVIEN(MaTV),
    NgayLap smalldatetime,
    TongTien money,
    PhuongThucTT nvarchar(20)
);

CREATE TABLE CHITIETHD (
    MaHD char(5) REFERENCES HOADON(MaHD),
    MaDU char(5) REFERENCES DOUONG(MaDU),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaHD, MaDU)
);`,
        hint: 'Trên bảng NHANVIEN, khai báo MaNQL char(5) REFERENCES NHANVIEN(MaNV) (không đặt NOT NULL vì quản lý cấp cao nhất có MaNQL = NULL). Tương tự, HOADON.MaTV cho phép NULL cho khách vãng lai.',
        trapWarning:
          'Không gắn NOT NULL lên NHANVIEN.MaNQL hay HOADON.MaTV vì nhân viên cấp cao nhất có MaNQL = NULL và hóa đơn khách vãng lai có MaTV = NULL!',
      },
      {
        id: 'HC04_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        targetTables: ['NHANVIEN'],
        strictNull: false,
        tag: 'CHECK (Self-FK & Miền lương)',
        title: 'Ràng buộc nhân viên không tự quản lý mình và lương giờ 25,000–200,000',
        prompt:
          'Nhân viên không được tự làm người quản lý trực tiếp của chính mình (MaNQL khác MaNV hoặc NULL); đồng thời mức lương giờ (LuongGio) từ 25,000 đến 200,000 VNĐ.',
        starterSql: '',
        solutionSql: `ALTER TABLE NHANVIEN
ADD CONSTRAINT CK_NHANVIEN_NQL_LuongGio
CHECK ((MaNQL IS NULL OR MaNQL <> MaNV) AND LuongGio BETWEEN 25000 AND 200000);`,
        hint: 'Dùng ALTER TABLE NHANVIEN ADD CONSTRAINT ... CHECK ((MaNQL IS NULL OR MaNQL <> MaNV) AND LuongGio BETWEEN 25000 AND 200000).',
        trapWarning:
          'Chú ý phải bao gồm hai mốc biên 25,000 và 200,000 (BETWEEN hoặc >= 25000 AND <= 200000) và vẫn phải cho phép MaNQL IS NULL!',
        checkTests: [
          {
            name: 'Chấp nhận MaNQL = NULL và LuongGio = 25000 (biên dưới)',
            sql: "INSERT INTO NHANVIEN VALUES ('NV901', N'Test A', 'CN001', NULL, 25000, N'Cửa hàng trưởng');",
          },
          {
            name: 'Chấp nhận MaNQL khác MaNV và LuongGio = 200000 (biên trên)',
            sql: "INSERT INTO NHANVIEN VALUES ('NV902', N'Test B', 'CN001', 'NV001', 200000, N'Thu ngân');",
          },
          {
            name: 'Chặn nhân viên tự quản lý chính mình (MaNQL = MaNV)',
            sql: "INSERT INTO NHANVIEN VALUES ('NV903', N'Test C', 'CN001', 'NV903', 60000, N'Thu ngân');",
          },
          {
            name: 'Chặn LuongGio = 24999 (dưới biên)',
            sql: "INSERT INTO NHANVIEN VALUES ('NV904', N'Test D', 'CN001', 'NV001', 24999, N'Pha chế');",
          },
          {
            name: 'Chặn LuongGio = 200001 (vượt biên)',
            sql: "INSERT INTO NHANVIEN VALUES ('NV905', N'Test E', 'CN001', NULL, 200001, N'Cửa hàng trưởng');",
          },
          {
            name: 'Chặn UPDATE gán MaNQL bằng chính MaNV của nhân viên hiện có',
            sql: "UPDATE NHANVIEN SET MaNQL = 'NV001' WHERE MaNV = 'NV001';",
          },
          {
            name: 'Chặn UPDATE giảm LuongGio xuống 20000',
            sql: "UPDATE NHANVIEN SET LuongGio = 20000 WHERE MaNV = 'NV003';",
          },
        ],
      },
      {
        id: 'HC04_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        targetTables: ['DOUONG'],
        strictNull: false,
        tag: 'CHECK (Miền giá trị)',
        title: "Ràng buộc kích cỡ đồ uống chỉ nhận 'S', 'M' hoặc 'L'",
        prompt: "Kích cỡ đồ uống (KichCo) chỉ nhận một trong các giá trị ‘S’, ‘M’ hoặc ‘L’.",
        starterSql: '',
        solutionSql: `ALTER TABLE DOUONG
ADD CONSTRAINT CK_DOUONG_KichCo
CHECK (KichCo IN ('S', 'M', 'L'));`,
        hint: "Dùng ALTER TABLE DOUONG ADD CONSTRAINT ... CHECK (KichCo IN ('S', 'M', 'L')).",
        trapWarning: "Kiểu cột là char(1) và viết hoa 'S', 'M', 'L'.",
        checkTests: [
          {
            name: "Chấp nhận KichCo = 'S'",
            sql: "INSERT INTO DOUONG VALUES ('DU901', N'Espresso', N'Cà phê', 'S', 30000);",
          },
          {
            name: "Chấp nhận KichCo = 'M'",
            sql: "INSERT INTO DOUONG VALUES ('DU902', N'Latte', N'Cà phê', 'M', 45000);",
          },
          {
            name: "Chấp nhận KichCo = 'L'",
            sql: "INSERT INTO DOUONG VALUES ('DU903', N'Cappuccino', N'Cà phê', 'L', 55000);",
          },
          {
            name: "Chặn KichCo = 'X' (ngoài danh mục)",
            sql: "INSERT INTO DOUONG VALUES ('DU904', N'Trà sữa', N'Trà trái cây', 'X', 60000);",
          },
          {
            name: "Chặn UPDATE KichCo sang 'K'",
            sql: "UPDATE DOUONG SET KichCo = 'K' WHERE MaDU = 'DU001';",
          },
        ],
      },
      {
        id: 'HC04_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER (Đúng chi nhánh & chức vụ)',
        title: 'Trigger kiểm tra nhân viên lập hóa đơn thuộc đúng chi nhánh và đúng chức vụ',
        prompt:
          "Nhân viên lập hóa đơn (MaNV) phải làm việc tại đúng chi nhánh (MaCN) của hóa đơn đó và có chức vụ là ‘Thu ngân’ hoặc ‘Cửa hàng trưởng’. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới hoặc sửa một hóa đơn.",
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_HOADON_NhanVienHopLe
ON HOADON
FOR INSERT, UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM inserted i
        JOIN NHANVIEN nv ON i.MaNV = nv.MaNV
        WHERE i.MaCN <> nv.MaCN
           OR nv.ChucVu NOT IN (N'Thu ngân', N'Cửa hàng trưởng')
    )
    BEGIN
        RAISERROR(N'Nhân viên lập hóa đơn phải thuộc đúng chi nhánh và có chức vụ Thu ngân hoặc Cửa hàng trưởng!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: "Kết bảng inserted với NHANVIEN theo MaNV. Nếu tồn tại dòng nào có i.MaCN <> nv.MaCN HOẶC nv.ChucVu NOT IN (N'Thu ngân', N'Cửa hàng trưởng') thì RAISERROR và ROLLBACK TRANSACTION.",
        trapWarning:
          'Phải kiểm tra theo tập hợp (IF EXISTS ... FROM inserted JOIN NHANVIEN) thay vì gán biến @MaNV/@MaCN đơn lẻ, nếu không sẽ bỏ sót dòng lỗi khi INSERT/UPDATE nhiều hóa đơn cùng lúc!',
        triggerTests: [
          {
            name: "Hợp lệ: Thu ngân NV002 thuộc CN001 lập hóa đơn cho khách vãng lai (MaTV = NULL) tại CN001",
            category: 'INSERT đơn dòng hợp lệ',
            actions: [
              "INSERT INTO HOADON VALUES ('HD901', 'CN001', 'NV002', NULL, '2025-12-20 10:00:00', 55000, N'Tiền mặt');",
            ],
          },
          {
            name: "Hợp lệ: Cửa hàng trưởng NV001 thuộc CN001 lập hóa đơn cho thành viên TV001 tại CN001",
            category: 'INSERT đơn dòng hợp lệ (Cửa hàng trưởng)',
            actions: [
              "INSERT INTO HOADON VALUES ('HD902', 'CN001', 'NV001', 'TV001', '2025-12-20 11:00:00', 95000, N'Chuyển khoản');",
            ],
          },
          {
            name: "Vi phạm chức vụ: Pha chế NV003 thuộc đúng CN001 nhưng không được phép lập hóa đơn phải ROLLBACK",
            category: 'Vi phạm ChucVu',
            actions: [
              "INSERT INTO HOADON VALUES ('HD903', 'CN001', 'NV003', 'TV001', '2025-12-20 11:30:00', 45000, N'Tiền mặt');",
            ],
          },
          {
            name: "Vi phạm chi nhánh: Thu ngân NV005 (CN002) lập hóa đơn tại CN001 phải ROLLBACK",
            category: 'Vi phạm MaCN (Thu ngân khác chi nhánh)',
            actions: [
              "INSERT INTO HOADON VALUES ('HD904', 'CN001', 'NV005', 'TV002', '2025-12-20 12:00:00', 50000, N'Tiền mặt');",
            ],
          },
          {
            name: "Vi phạm chi nhánh: Cửa hàng trưởng NV004 (CN002) lập hóa đơn tại CN001 phải ROLLBACK",
            category: 'Vi phạm MaCN (Cửa hàng trưởng khác chi nhánh)',
            actions: [
              "INSERT INTO HOADON VALUES ('HD905', 'CN001', 'NV004', NULL, '2025-12-20 12:30:00', 60000, N'Tiền mặt');",
            ],
          },
          {
            name: "UPDATE đổi nhân viên lập HD001 sang Pha chế NV003 phải ROLLBACK",
            category: 'UPDATE vi phạm ChucVu',
            actions: [
              "UPDATE HOADON SET MaNV = 'NV003' WHERE MaHD = 'HD001';",
            ],
          },
          {
            name: "UPDATE đổi chi nhánh của HD001 sang CN002 (lệch với chi nhánh của NV002) phải ROLLBACK",
            category: 'UPDATE vi phạm MaCN',
            actions: [
              "UPDATE HOADON SET MaCN = 'CN002' WHERE MaHD = 'HD001';",
            ],
          },
          {
            name: 'Batch INSERT đa dòng hợp lệ trên 2 chi nhánh (NV002 tại CN001 và NV004 tại CN002)',
            category: 'Multi-row batch hợp lệ',
            actions: [
              "INSERT INTO HOADON VALUES ('HD906', 'CN001', 'NV002', 'TV001', '2025-12-21 09:00:00', 50000, N'Tiền mặt'), ('HD907', 'CN002', 'NV004', NULL, '2025-12-21 09:30:00', 65000, N'Ví điện tử');",
            ],
          },
          {
            name: 'Batch INSERT đa dòng: 1 dòng hợp lệ (CN001/NV002) + 1 dòng sai (CN001/NV003 Pha chế) phải ROLLBACK toàn bộ',
            category: 'Multi-row batch 1 đúng 1 sai',
            actions: [
              "INSERT INTO HOADON VALUES ('HD908', 'CN001', 'NV002', 'TV001', '2025-12-21 10:00:00', 50000, N'Tiền mặt'), ('HD909', 'CN001', 'NV003', 'TV002', '2025-12-21 10:15:00', 55000, N'Tiền mặt');",
            ],
          },
        ],
      },
      {
        id: 'HC04_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Self-JOIN (Nhân viên – NQL)',
        title: 'Nhân viên làm cùng chi nhánh nhưng có lương giờ cao hơn người quản lý',
        prompt:
          'Liệt kê các nhân viên (mã nhân viên, họ tên nhân viên, lương giờ) cùng tên người quản lý trực tiếp (HoTenNQL) sao cho nhân viên đó làm việc cùng chi nhánh với người quản lý nhưng có mức lương giờ cao hơn người quản lý của mình.',
        starterSql: '',
        solutionSql: `SELECT nv.MaNV, nv.HoTenNV, nv.LuongGio, nql.HoTenNV AS HoTenNQL
FROM NHANVIEN nv
JOIN NHANVIEN nql ON nv.MaNQL = nql.MaNV
WHERE nv.MaCN = nql.MaCN
  AND nv.LuongGio > nql.LuongGio;`,
        hint: 'Tự kết (Self-JOIN) bảng NHANVIEN với chính nó: NHANVIEN nv JOIN NHANVIEN nql ON nv.MaNQL = nql.MaNV, sau đó lọc nv.MaCN = nql.MaCN AND nv.LuongGio > nql.LuongGio.',
        trapWarning:
          'Cần kiểm tra đủ cả 2 điều kiện: cùng chi nhánh (nv.MaCN = nql.MaCN) và lương giờ lớn hơn hẳn (nv.LuongGio > nql.LuongGio, không lấy bằng).',
      },
      {
        id: 'HC04_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Tập hợp (INTERSECT / EXCEPT)',
        title: 'Thành viên mua Cà phê và Trà trái cây năm 2025 nhưng chưa bao giờ mua Bánh ngọt',
        prompt:
          "Tìm các thành viên (mã, họ tên) trong năm 2025 đã từng mua cả hai nhóm đồ uống ‘Cà phê’ và ‘Trà trái cây’ nhưng chưa bao giờ mua sản phẩm thuộc nhóm ‘Bánh ngọt’.",
        starterSql: '',
        solutionSql: `SELECT tv.MaTV, tv.HoTenTV
FROM THANHVIEN tv
JOIN HOADON hd ON tv.MaTV = hd.MaTV
JOIN CHITIETHD ct ON hd.MaHD = ct.MaHD
JOIN DOUONG du ON ct.MaDU = du.MaDU
WHERE YEAR(hd.NgayLap) = 2025
  AND du.NhomDU = N'Cà phê'
INTERSECT
SELECT tv.MaTV, tv.HoTenTV
FROM THANHVIEN tv
JOIN HOADON hd ON tv.MaTV = hd.MaTV
JOIN CHITIETHD ct ON hd.MaHD = ct.MaHD
JOIN DOUONG du ON ct.MaDU = du.MaDU
WHERE YEAR(hd.NgayLap) = 2025
  AND du.NhomDU = N'Trà trái cây'
EXCEPT
SELECT tv.MaTV, tv.HoTenTV
FROM THANHVIEN tv
JOIN HOADON hd ON tv.MaTV = hd.MaTV
JOIN CHITIETHD ct ON hd.MaHD = ct.MaHD
JOIN DOUONG du ON ct.MaDU = du.MaDU
WHERE du.NhomDU = N'Bánh ngọt';`,
        hint: "Dùng tập hợp: (Mua 'Cà phê' năm 2025) INTERSECT (Mua 'Trà trái cây' năm 2025) EXCEPT (Từng mua 'Bánh ngọt' ở bất kỳ thời điểm nào).",
        trapWarning:
          "Chú ý cụm từ 'chưa bao giờ mua sản phẩm thuộc nhóm Bánh ngọt': ở nhánh EXCEPT không giới hạn YEAR(hd.NgayLap) = 2025 (người mua bánh ngọt từ năm 2024 cũng bị loại)!",
      },
      {
        id: 'HC04_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Phép chia (Division)',
        title: 'Chi nhánh Tp.HCM bán tất cả đồ uống Cà phê cỡ L trong tháng 12/2025',
        prompt:
          "Tìm các chi nhánh (mã, tên chi nhánh) tại thành phố ‘Tp.HCM’ đã từng bán ra tất cả các đồ uống cỡ ‘L’ thuộc nhóm ‘Cà phê’ trong tháng 12 năm 2025.",
        starterSql: '',
        solutionSql: `SELECT cn.MaCN, cn.TenCN
FROM CHINHANH cn
WHERE cn.ThanhPho = N'Tp.HCM'
  AND NOT EXISTS (
      SELECT *
      FROM DOUONG du
      WHERE du.KichCo = 'L'
        AND du.NhomDU = N'Cà phê'
        AND NOT EXISTS (
            SELECT *
            FROM HOADON hd
            JOIN CHITIETHD ct ON hd.MaHD = ct.MaHD
            WHERE hd.MaCN = cn.MaCN
              AND ct.MaDU = du.MaDU
              AND MONTH(hd.NgayLap) = 12
              AND YEAR(hd.NgayLap) = 2025
        )
  );`,
        hint: "Dùng phép chia 2 lần NOT EXISTS trên tập DOUONG có KichCo = 'L' AND NhomDU = N'Cà phê', kiểm tra trong HOADON JOIN CHITIETHD với MONTH(hd.NgayLap) = 12 AND YEAR(hd.NgayLap) = 2025.",
        trapWarning:
          'Tuyệt đối không JOIN thừa sang bảng THANHVIEN vì hóa đơn khách vãng lai (MaTV IS NULL) cũng được tính là chi nhánh đã bán món đó! Đồng thời không được quên lọc đủ cả MONTH = 12 VÀ YEAR = 2025.',
      },
      {
        id: 'HC04_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'LEFT JOIN & Bẫy MaTV IS NULL',
        title: 'Thống kê số hóa đơn khách vãng lai và khách thành viên năm 2025 theo chi nhánh',
        prompt:
          'Với mỗi chi nhánh, hãy cho biết số lượng hóa đơn của khách vãng lai (MaTV IS NULL) và số lượng hóa đơn của khách thành viên (MaTV IS NOT NULL) trong năm 2025. Thông tin hiển thị: Mã chi nhánh, tên chi nhánh, số HĐ vãng lai, số HĐ thành viên.',
        starterSql: '',
        solutionSql: `SELECT cn.MaCN, cn.TenCN,
       COUNT(CASE WHEN hd.MaHD IS NOT NULL AND hd.MaTV IS NULL THEN hd.MaHD END) AS SoHDVangLai,
       COUNT(hd.MaTV) AS SoHDThanhVien
FROM CHINHANH cn
LEFT JOIN HOADON hd
    ON cn.MaCN = hd.MaCN
   AND YEAR(hd.NgayLap) = 2025
GROUP BY cn.MaCN, cn.TenCN;`,
        hint: 'LEFT JOIN CHINHANH với HOADON (điều kiện YEAR(hd.NgayLap) = 2025 đặt trong ON). Đếm vãng lai bằng COUNT(CASE WHEN hd.MaHD IS NOT NULL AND hd.MaTV IS NULL THEN hd.MaHD END) và thành viên bằng COUNT(hd.MaTV).',
        trapWarning:
          'Bẫy cực hiểm: với chi nhánh không có hóa đơn nào năm 2025, LEFT JOIN sinh ra 1 dòng có hd.MaHD = NULL và hd.MaTV = NULL. Nếu viết SUM(CASE WHEN hd.MaTV IS NULL THEN 1 ELSE 0 END) sẽ đếm NHẦM thành 1 hóa đơn vãng lai thay vì 0!',
      },
      {
        id: 'HC04_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        ordered: false,
        tag: 'Top-1 đồng hạng theo Thành phố',
        title: 'Chi nhánh đạt tổng doanh thu cao nhất quý 4/2025 theo từng thành phố',
        prompt:
          'Với mỗi thành phố (ThanhPho), tìm chi nhánh (mã chi nhánh, tên chi nhánh, tổng doanh thu) đạt tổng doanh thu (TongTien) cao nhất trong quý 4 năm 2025 (tháng 10, 11, 12).',
        starterSql: '',
        solutionSql: `WITH DoanhThuQ4 AS (
    SELECT cn.ThanhPho, cn.MaCN, cn.TenCN,
           SUM(hd.TongTien) AS TongDoanhThu,
           RANK() OVER (PARTITION BY cn.ThanhPho ORDER BY SUM(hd.TongTien) DESC) AS rnk
    FROM CHINHANH cn
    JOIN HOADON hd ON cn.MaCN = hd.MaCN
    WHERE YEAR(hd.NgayLap) = 2025
      AND MONTH(hd.NgayLap) IN (10, 11, 12)
    GROUP BY cn.ThanhPho, cn.MaCN, cn.TenCN
)
SELECT MaCN, TenCN, TongDoanhThu
FROM DoanhThuQ4
WHERE rnk = 1;`,
        hint: 'Tính SUM(hd.TongTien) trong quý 4/2025 (MONTH IN (10, 11, 12) và YEAR = 2025) theo (ThanhPho, MaCN, TenCN), dùng RANK() OVER (PARTITION BY cn.ThanhPho ORDER BY SUM(hd.TongTien) DESC) rồi chọn rnk = 1. Xuất 3 cột: MaCN, TenCN, TongDoanhThu.',
        trapWarning:
          'Bộ test ẩn có 2 chi nhánh tại Tp.HCM đồng hạng doanh thu cao nhất quý 4/2025 (500,000 VNĐ) và có chi nhánh doanh thu tháng 9 rất cao — nhớ dùng RANK() (không dùng ROW_NUMBER()) và lọc đúng tháng 10, 11, 12 năm 2025!',
      },
    ],
  },
];
