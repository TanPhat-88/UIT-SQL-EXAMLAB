/**
 * Bộ 4 Đề Khó Chuyên Sâu Chuẩn UIT (HC13 – HC16):
 * - ĐỀ HC13 (QLGX): Quản lý bãi giữ xe thông minh
 * - ĐỀ HC14 (QLCW): Quản lý không gian làm việc chung (Co-working Space)
 * - ĐỀ HC15 (QLNT): Quản lý nông trại công nghệ cao và phân phối
 * - ĐỀ HC16 (QLXN): Quản lý trung tâm xét nghiệm y khoa
 */

export const EXAMS = [
  // =========================================================================
  // ĐỀ HC13 — QLGX: QUẢN LÝ BÃI GIỮ XE THÔNG MINH
  // =========================================================================
  {
    id: 'HC13',
    code: 'ĐỀ HC13',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý bãi giữ xe thông minh',
    dbName: 'QLGX',
    highlights: [
      'CHECK đồng thời 2 bảng: GioRa > GioVao (cho phép NULL) & GiaGio >= 5,000',
      'Trigger kiểm tra đúng LoaiXeChoPhep & vị trí không Bảo trì',
      'EXCEPT kép loại Sân ngoài trời & lượt chưa ra bãi',
      'Phép chia dịch vụ Vệ sinh & Tránh Fan-Trap trạm sạc',
      'Cực trị 2 tầng: Ô tô gửi nhiều lượt nhất có tổng phút ít nhất',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC13_QLGX.pdf',
    schema: {
      id: 'QLGX',
      name: 'Quản lý bãi giữ xe thông minh (QLGX)',
      shortName: 'QL Bãi giữ xe',
      description:
        'Lưu trữ thông tin khu vực đỗ xe, vị trí đỗ có trạm sạc, chủ xe đăng ký, dịch vụ chăm sóc xe, phiếu gửi xe theo mốc giờ vào/ra và chi tiết dịch vụ sử dụng.',
      leafTables: ['CHITIETDV', 'PHIEUGUI'],
      derivedColumns: ['TienDichVu', 'TongTienTT', 'ThanhTien'],
      tables: [
        {
          name: 'KHUVUC',
          description: 'Lưu trữ thông tin Khu vực đỗ xe',
          columns: [
            { name: 'MaKV', type: 'char(5)', pk: true, desc: 'Mã khu vực' },
            { name: 'TenKV', type: 'nvarchar(50)', desc: 'Tên khu vực (Hầm B1, Hầm B2, Sân ngoài trời)' },
            { name: 'LoaiXeChoPhep', type: 'nvarchar(20)', desc: 'Loại xe cho phép (Xe máy, Ô tô, Xe điện)' },
            { name: 'GiaGio', type: 'money', desc: 'Đơn giá gửi mỗi giờ (VNĐ)' },
          ],
        },
        {
          name: 'VITRIDO',
          description: 'Lưu trữ thông tin Vị trí đỗ xe cụ thể',
          columns: [
            { name: 'MaVT', type: 'char(5)', pk: true, desc: 'Mã vị trí đỗ' },
            { name: 'MaKV', type: 'char(5)', fk: 'KHUVUC(MaKV)', desc: 'Mã khu vực' },
            { name: 'CoTramSac', type: 'bit', desc: 'Có trang bị sạc điện hay không (0: Không, 1: Có)' },
            { name: 'TrangThaiVT', type: 'nvarchar(20)', desc: 'Trạng thái (Trống, Đang có xe, Bảo trì)' },
          ],
        },
        {
          name: 'CHUXE',
          description: 'Lưu trữ thông tin Chủ xe đăng ký',
          columns: [
            { name: 'MaCX', type: 'char(5)', pk: true, desc: 'Mã chủ xe' },
            { name: 'HoTen', type: 'nvarchar(50)', desc: 'Họ tên chủ xe' },
            { name: 'BienSo', type: 'varchar(15)', desc: 'Biển số xe đăng ký' },
            { name: 'LoaiXe', type: 'nvarchar(20)', desc: 'Loại xe (Xe máy, Ô tô, Xe điện)' },
            { name: 'LoaiVe', type: 'nvarchar(20)', desc: 'Loại vé (Vé lượt, Vé tháng, Vé năm)' },
          ],
        },
        {
          name: 'DICHVUXE',
          description: 'Lưu trữ thông tin Dịch vụ chăm sóc xe tại bãi',
          columns: [
            { name: 'MaDV', type: 'char(5)', pk: true, desc: 'Mã dịch vụ' },
            { name: 'TenDV', type: 'nvarchar(50)', desc: 'Tên dịch vụ (Rửa xe, Hút bụi, Bơm lốp, Sạc nhanh,...)' },
            { name: 'LoaiDV', type: 'nvarchar(30)', desc: 'Loại dịch vụ (Vệ sinh, Bảo trì nhanh, Năng lượng)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá dịch vụ (VNĐ)' },
          ],
        },
        {
          name: 'PHIEUGUI',
          description: 'Lưu trữ thông tin Lượt gửi xe tại bãi',
          columns: [
            { name: 'MaPG', type: 'char(6)', pk: true, desc: 'Mã phiếu gửi xe' },
            { name: 'MaCX', type: 'char(5)', fk: 'CHUXE(MaCX)', desc: 'Mã chủ xe' },
            { name: 'MaVT', type: 'char(5)', fk: 'VITRIDO(MaVT)', desc: 'Mã vị trí đỗ xe' },
            { name: 'GioVao', type: 'smalldatetime', desc: 'Thời điểm xe vào bãi' },
            { name: 'GioRa', type: 'smalldatetime', desc: 'Thời điểm xe ra bãi (NULL nếu chưa ra)' },
            { name: 'TienGui', type: 'money', desc: 'Tiền phí gửi xe (VNĐ)' },
            { name: 'TienDichVu', type: 'money', desc: 'Tổng tiền dịch vụ chăm sóc xe (VNĐ)' },
            { name: 'TongTienTT', type: 'money', desc: 'Tổng tiền thanh toán = Tiền gửi + Tiền dịch vụ' },
          ],
        },
        {
          name: 'CHITIETDV',
          description: 'Lưu trữ thông tin chi tiết dịch vụ sử dụng trong lượt gửi xe',
          columns: [
            { name: 'MaPG', type: 'char(6)', pk: true, fk: 'PHIEUGUI(MaPG)', desc: 'Mã phiếu gửi xe' },
            { name: 'MaDV', type: 'char(5)', pk: true, fk: 'DICHVUXE(MaDV)', desc: 'Mã dịch vụ chăm sóc xe' },
            { name: 'SoLuong', type: 'float', desc: 'Số lần / Số kWh sử dụng' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền dịch vụ' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE KHUVUC (
    MaKV char(5) PRIMARY KEY,
    TenKV nvarchar(50),
    LoaiXeChoPhep nvarchar(20),
    GiaGio money
);

CREATE TABLE VITRIDO (
    MaVT char(5) PRIMARY KEY,
    MaKV char(5),
    CoTramSac bit,
    TrangThaiVT nvarchar(20),
    FOREIGN KEY (MaKV) REFERENCES KHUVUC(MaKV)
);

CREATE TABLE CHUXE (
    MaCX char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    BienSo varchar(15),
    LoaiXe nvarchar(20),
    LoaiVe nvarchar(20)
);

CREATE TABLE DICHVUXE (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money
);

CREATE TABLE PHIEUGUI (
    MaPG char(6) PRIMARY KEY,
    MaCX char(5),
    MaVT char(5),
    GioVao smalldatetime,
    GioRa smalldatetime,
    TienGui money,
    TienDichVu money,
    TongTienTT money,
    FOREIGN KEY (MaCX) REFERENCES CHUXE(MaCX),
    FOREIGN KEY (MaVT) REFERENCES VITRIDO(MaVT)
);

CREATE TABLE CHITIETDV (
    MaPG char(6),
    MaDV char(5),
    SoLuong float,
    ThanhTien money,
    PRIMARY KEY (MaPG, MaDV),
    FOREIGN KEY (MaPG) REFERENCES PHIEUGUI(MaPG),
    FOREIGN KEY (MaDV) REFERENCES DICHVUXE(MaDV)
);`,
      sampleSeedSql: `INSERT INTO KHUVUC VALUES
  ('KV01', N'Hầm B1', N'Xe máy', 5000),
  ('KV02', N'Hầm B2', N'Ô tô', 25000),
  ('KV03', N'Khu sạc điện', N'Xe điện', 20000),
  ('KV04', N'Sân ngoài trời', N'Ô tô', 15000);

INSERT INTO VITRIDO VALUES
  ('VT01', 'KV01', 0, N'Trống'),
  ('VT02', 'KV02', 0, N'Đang có xe'),
  ('VT03', 'KV02', 1, N'Trống'),
  ('VT04', 'KV02', 0, N'Bảo trì'),
  ('VT05', 'KV03', 1, N'Trống'),
  ('VT06', 'KV03', 0, N'Trống'),
  ('VT07', 'KV04', 0, N'Trống');

INSERT INTO CHUXE VALUES
  ('CX01', N'Nguyễn Minh Tuấn', '51G-123.45', N'Ô tô', N'Vé tháng'),
  ('CX02', N'Trần Thị Lan', '51K-678.90', N'Xe điện', N'Vé tháng'),
  ('CX03', N'Lê Hoàng Nam', '59X1-222.33', N'Xe máy', N'Vé lượt'),
  ('CX04', N'Phạm Quốc Bảo', '51H-444.55', N'Ô tô', N'Vé năm'),
  ('CX05', N'Võ Thị Mai', '51K-999.11', N'Xe điện', N'Vé lượt'),
  ('CX06', N'Đỗ Văn Hùng', '51F-888.66', N'Ô tô', N'Vé tháng');

INSERT INTO DICHVUXE VALUES
  ('DV01', N'Rửa xe cao áp', N'Vệ sinh', 80000),
  ('DV02', N'Hút bụi nội thất', N'Vệ sinh', 60000),
  ('DV03', N'Bơm lốp nitơ', N'Bảo trì nhanh', 40000),
  ('DV04', N'Sạc nhanh DC', N'Năng lượng', 5000);

INSERT INTO PHIEUGUI VALUES
  ('PG0001', 'CX01', 'VT02', '2025-03-10 08:00:00', '2025-03-10 10:00:00', 50000, 140000, 190000),
  ('PG0002', 'CX01', 'VT03', '2025-04-12 09:00:00', '2025-04-12 10:30:00', 50000, 40000, 90000),
  ('PG0003', 'CX02', 'VT05', '2025-05-05 08:00:00', '2025-05-05 16:00:00', 160000, 180000, 340000),
  ('PG0004', 'CX02', 'VT05', '2025-06-01 07:00:00', '2025-06-01 13:00:00', 120000, 60000, 180000),
  ('PG0005', 'CX03', 'VT01', '2025-07-02 08:00:00', '2025-07-02 12:00:00', 20000, 80000, 100000),
  ('PG0006', 'CX04', 'VT07', '2025-05-15 08:00:00', '2025-05-15 11:00:00', 45000, 80000, 125000),
  ('PG0007', 'CX04', 'VT02', '2025-08-20 08:00:00', '2025-08-20 11:00:00', 75000, 60000, 135000),
  ('PG0008', 'CX05', 'VT06', '2025-09-10 08:00:00', '2025-09-10 17:00:00', 180000, 0, 180000),
  ('PG0009', 'CX06', 'VT02', '2025-10-01 08:00:00', NULL, 0, 0, 0),
  ('PG0010', 'CX06', 'VT03', '2024-11-15 09:00:00', '2024-11-15 11:00:00', 50000, 80000, 130000);

INSERT INTO CHITIETDV VALUES
  ('PG0001', 'DV01', 1, 80000),
  ('PG0001', 'DV02', 1, 60000),
  ('PG0002', 'DV03', 1, 40000),
  ('PG0003', 'DV01', 1, 80000),
  ('PG0003', 'DV04', 20, 100000),
  ('PG0004', 'DV02', 1, 60000),
  ('PG0005', 'DV01', 1, 80000),
  ('PG0006', 'DV01', 1, 80000),
  ('PG0007', 'DV02', 1, 60000),
  ('PG0010', 'DV01', 1, 80000);`,
      hiddenSeedSql: `INSERT INTO KHUVUC VALUES
  ('KV01', N'Hầm B1', N'Xe máy', 5000),
  ('KV02', N'Hầm B2', N'Ô tô', 25000),
  ('KV03', N'Khu sạc điện', N'Xe điện', 20000),
  ('KV04', N'Sân ngoài trời', N'Ô tô', 15000),
  ('KV05', N'Tầng hầm B3', N'Xe điện', 30000);

INSERT INTO VITRIDO VALUES
  ('VT01', 'KV01', 0, N'Trống'),
  ('VT02', 'KV02', 0, N'Đang có xe'),
  ('VT03', 'KV02', 1, N'Trống'),
  ('VT04', 'KV02', 0, N'Bảo trì'),
  ('VT05', 'KV03', 1, N'Trống'),
  ('VT06', 'KV03', 0, N'Trống'),
  ('VT07', 'KV04', 0, N'Trống'),
  ('VT08', 'KV03', 1, N'Đang có xe'),
  ('VT09', 'KV05', 1, N'Trống');

INSERT INTO CHUXE VALUES
  ('CX01', N'Nguyễn Minh Tuấn', '51G-123.45', N'Ô tô', N'Vé tháng'),
  ('CX02', N'Trần Quốc Việt', '51H-222.88', N'Ô tô', N'Vé năm'),
  ('CX03', N'Lê Hoàng Phúc', '51K-333.77', N'Ô tô', N'Vé tháng'),
  ('CX04', N'Phạm Thị Hương', '51F-444.66', N'Ô tô', N'Vé tháng'),
  ('CX05', N'Võ Ngọc Anh', '51K-555.99', N'Xe điện', N'Vé tháng'),
  ('CX06', N'Đặng Minh Khoa', '51K-666.11', N'Xe điện', N'Vé lượt'),
  ('CX07', N'Huỳnh Tấn Tài', '59X1-777.22', N'Xe máy', N'Vé tháng'),
  ('CX08', N'Bùi Văn Dũng', '51G-888.33', N'Ô tô', N'Vé tháng'),
  ('CX09', N'Ngô Thị Thanh', '51K-999.44', N'Xe điện', N'Vé lượt');

INSERT INTO DICHVUXE VALUES
  ('DV01', N'Rửa xe cao áp', N'Vệ sinh', 80000),
  ('DV02', N'Hút bụi nội thất', N'Vệ sinh', 60000),
  ('DV03', N'Bơm lốp nitơ', N'Bảo trì nhanh', 40000),
  ('DV04', N'Sạc nhanh DC', N'Năng lượng', 5000),
  ('DV05', N'Khử mùi ozone', N'Vệ sinh', 100000);

INSERT INTO PHIEUGUI VALUES
  -- CX01 (Ô tô, Vé tháng): 3 lượt 2025 hoàn tất, tổng 60+90+60 = 210 phút (ĐỒNG HẠNG #1 Q3.5), đủ 3 DV Vệ sinh (Q3.3), không Sân ngoài trời / không NULL (Q3.2)
  ('PG0001', 'CX01', 'VT02', '2025-02-10 08:00:00', '2025-02-10 09:00:00', 25000, 140000, 165000),
  ('PG0002', 'CX01', 'VT03', '2025-03-14 10:00:00', '2025-03-14 11:30:00', 50000, 100000, 150000),
  ('PG0003', 'CX01', 'VT02', '2025-05-08 14:00:00', '2025-05-08 15:00:00', 25000, 40000, 65000),
  -- CX02 (Ô tô, Vé năm): 3 lượt 2025 hoàn tất, tổng 75+75+60 = 210 phút (ĐỒNG HẠNG #2 Q3.5 -> bắt buộc WITH TIES!), đủ 3 DV Vệ sinh nhưng Vé năm (bẫy Q3.3)
  ('PG0004', 'CX02', 'VT03', '2025-02-20 08:00:00', '2025-02-20 09:15:00', 50000, 140000, 190000),
  ('PG0005', 'CX02', 'VT02', '2025-04-10 13:00:00', '2025-04-10 14:15:00', 50000, 100000, 150000),
  ('PG0006', 'CX02', 'VT03', '2025-06-15 16:00:00', '2025-06-15 17:00:00', 25000, 0, 25000),
  -- CX03 (Ô tô, Vé tháng): 3 lượt 2025 hoàn tất, tổng 120+90+90 = 300 phút (thua phút Q3.5); từng đỗ Sân ngoài trời KV04 (bẫy Q3.2); dùng DV01 2 lần + DV02 1 lần (bẫy COUNT không DISTINCT ở Q3.3)
  ('PG0007', 'CX03', 'VT07', '2025-03-01 08:00:00', '2025-03-01 10:00:00', 30000, 80000, 110000),
  ('PG0008', 'CX03', 'VT02', '2025-05-12 09:00:00', '2025-05-12 10:30:00', 50000, 80000, 130000),
  ('PG0009', 'CX03', 'VT03', '2025-07-04 14:00:00', '2025-07-04 15:30:00', 50000, 60000, 110000),
  -- CX04 (Ô tô, Vé tháng): 2 lượt 2025 hoàn tất (45+45=90p < 210p) + 1 lượt NULL + 1 lượt 2024 (bẫy Q3.5/Q3.3/Q3.2)
  ('PG0010', 'CX04', 'VT02', '2025-01-15 08:00:00', '2025-01-15 08:45:00', 25000, 140000, 165000),
  ('PG0011', 'CX04', 'VT03', '2025-06-20 09:00:00', '2025-06-20 09:45:00', 25000, 0, 25000),
  ('PG0012', 'CX04', 'VT02', '2025-09-01 10:00:00', NULL, 0, 0, 0),
  ('PG0013', 'CX04', 'VT03', '2024-11-10 08:00:00', '2024-11-10 09:00:00', 25000, 100000, 125000),
  -- CX05 (Xe điện, Vé tháng): PG0014 7h CoTramSac=1 (THẮNG Q3.1), PG0015 đúng 6h (biên bẫy Q3.1), đủ 3 DV Vệ sinh năm 2025 (THẮNG Q3.2 & Q3.3)
  ('PG0014', 'CX05', 'VT05', '2025-04-02 08:00:00', '2025-04-02 15:00:00', 140000, 180000, 320000),
  ('PG0015', 'CX05', 'VT08', '2025-08-10 07:00:00', '2025-08-10 13:00:00', 120000, 160000, 280000),
  -- CX06 (Xe điện, Vé lượt): PG0016 9h nhưng CoTramSac=0 (bẫy Q3.1), PG0017 8h CoTramSac=1 nhưng năm 2024 (bẫy Q3.1), PG0018 GioRa NULL
  ('PG0016', 'CX06', 'VT06', '2025-05-18 08:00:00', '2025-05-18 17:00:00', 180000, 0, 180000),
  ('PG0017', 'CX06', 'VT05', '2024-10-12 08:00:00', '2024-10-12 16:00:00', 160000, 100000, 260000),
  ('PG0018', 'CX06', 'VT08', '2025-10-05 09:00:00', NULL, 0, 0, 0),
  -- CX07 (Xe máy, Vé tháng): 4 lượt 2025 hoàn tất (40p x 4 = 160p -> bẫy quên lọc Ô tô ở Q3.5), chỉ dùng 2/3 DV Vệ sinh (bẫy N-1 ở Q3.3), THẮNG Q3.2
  ('PG0019', 'CX07', 'VT01', '2025-01-20 08:00:00', '2025-01-20 08:40:00', 5000, 80000, 85000),
  ('PG0020', 'CX07', 'VT01', '2025-03-22 09:00:00', '2025-03-22 09:40:00', 5000, 60000, 65000),
  ('PG0021', 'CX07', 'VT01', '2025-05-25 10:00:00', '2025-05-25 10:40:00', 5000, 0, 5000),
  ('PG0022', 'CX07', 'VT01', '2025-07-28 11:00:00', '2025-07-28 11:40:00', 5000, 0, 5000),
  -- CX08 (Ô tô, Vé tháng): dùng Vệ sinh 2025 nhưng có 1 lượt GioRa NULL (bẫy Q3.2)
  ('PG0023', 'CX08', 'VT03', '2025-04-05 08:00:00', '2025-04-05 09:00:00', 25000, 80000, 105000),
  ('PG0024', 'CX08', 'VT02', '2025-11-02 15:00:00', NULL, 0, 0, 0),
  -- CX09 (Xe điện, Vé lượt): chỉ dùng Vệ sinh năm 2024 (bẫy năm ở Q3.2) và 1 lượt 2025 8h CoTramSac=1 (THẮNG Q3.1 #2)
  ('PG0025', 'CX09', 'VT05', '2024-12-01 08:00:00', '2024-12-01 10:00:00', 40000, 80000, 120000),
  ('PG0026', 'CX09', 'VT08', '2025-09-12 07:00:00', '2025-09-12 15:00:00', 160000, 50000, 210000);

INSERT INTO CHITIETDV VALUES
  ('PG0001', 'DV01', 1, 80000),
  ('PG0001', 'DV02', 1, 60000),
  ('PG0002', 'DV05', 1, 100000),
  ('PG0003', 'DV03', 1, 40000),
  ('PG0004', 'DV01', 1, 80000),
  ('PG0004', 'DV02', 1, 60000),
  ('PG0005', 'DV05', 1, 100000),
  ('PG0007', 'DV01', 1, 80000),
  ('PG0008', 'DV01', 1, 80000),
  ('PG0009', 'DV02', 1, 60000),
  ('PG0010', 'DV01', 1, 80000),
  ('PG0010', 'DV02', 1, 60000),
  ('PG0013', 'DV05', 1, 100000),
  ('PG0014', 'DV01', 1, 80000),
  ('PG0014', 'DV05', 1, 100000),
  ('PG0015', 'DV02', 1, 60000),
  ('PG0015', 'DV04', 20, 100000),
  ('PG0017', 'DV04', 20, 100000),
  ('PG0019', 'DV01', 1, 80000),
  ('PG0020', 'DV02', 1, 60000),
  ('PG0023', 'DV01', 1, 80000),
  ('PG0025', 'DV01', 1, 80000),
  ('PG0026', 'DV04', 10, 50000);`,
      zeroInjectSql: `INSERT INTO KHUVUC VALUES ('KV901', N'Khu dự phòng B4', N'Ô tô', 20000);
INSERT INTO VITRIDO VALUES ('VT901', 'KV05', 1, N'Trống');
INSERT INTO CHUXE VALUES ('CX901', N'Lâm Thị Mới', '51G-901.00', N'Ô tô', N'Vé tháng');`,
    },
    questions: [
      {
        id: 'HC13_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý bãi giữ xe thông minh (QLGX)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLGX gồm 6 quan hệ: KHUVUC, VITRIDO, CHUXE, DICHVUXE, PHIEUGUI và CHITIETDV theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính (lưu ý khóa chính tổ hợp trên CHITIETDV) và đầy đủ các khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE KHUVUC (
    MaKV char(5) PRIMARY KEY,
    TenKV nvarchar(50),
    LoaiXeChoPhep nvarchar(20),
    GiaGio money
);

CREATE TABLE VITRIDO (
    MaVT char(5) PRIMARY KEY,
    MaKV char(5) FOREIGN KEY REFERENCES KHUVUC(MaKV),
    CoTramSac bit,
    TrangThaiVT nvarchar(20)
);

CREATE TABLE CHUXE (
    MaCX char(5) PRIMARY KEY,
    HoTen nvarchar(50),
    BienSo varchar(15),
    LoaiXe nvarchar(20),
    LoaiVe nvarchar(20)
);

CREATE TABLE DICHVUXE (
    MaDV char(5) PRIMARY KEY,
    TenDV nvarchar(50),
    LoaiDV nvarchar(30),
    DonGia money
);

CREATE TABLE PHIEUGUI (
    MaPG char(6) PRIMARY KEY,
    MaCX char(5) FOREIGN KEY REFERENCES CHUXE(MaCX),
    MaVT char(5) FOREIGN KEY REFERENCES VITRIDO(MaVT),
    GioVao smalldatetime,
    GioRa smalldatetime,
    TienGui money,
    TienDichVu money,
    TongTienTT money
);

CREATE TABLE CHITIETDV (
    MaPG char(6) FOREIGN KEY REFERENCES PHIEUGUI(MaPG),
    MaDV char(5) FOREIGN KEY REFERENCES DICHVUXE(MaDV),
    SoLuong float,
    ThanhTien money,
    PRIMARY KEY (MaPG, MaDV)
);`,
        hint: 'Tạo lần lượt các bảng cha KHUVUC, CHUXE, DICHVUXE trước; sau đó tạo VITRIDO -> PHIEUGUI -> CHITIETDV với PRIMARY KEY (MaPG, MaDV).',
        trapWarning:
          'Lưu ý kiểu dữ liệu mã phiếu gửi MaPG là char(6) (không phải char(5)), CoTramSac là bit, SoLuong là float và khóa chính tổ hợp PRIMARY KEY (MaPG, MaDV) ở CHITIETDV.',
      },
      {
        id: 'HC13_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK 2 bảng',
        targetTables: ['PHIEUGUI', 'KHUVUC'],
        strictNull: false,
        title: 'Ràng buộc GioRa > GioVao (khi khác NULL) và GiaGio >= 5,000 VNĐ',
        prompt:
          'Nếu giờ ra (GioRa) khác NULL thì GioRa phải lớn hơn GioVao; đồng thời đơn giá gửi mỗi giờ (GiaGio) của mọi khu vực phải từ 5,000 VNĐ trở lên.',
        starterSql: '',
        solutionSql: `ALTER TABLE PHIEUGUI
ADD CONSTRAINT CK_PHIEUGUI_GioRa CHECK (GioRa IS NULL OR GioRa > GioVao);

ALTER TABLE KHUVUC
ADD CONSTRAINT CK_KHUVUC_GiaGio CHECK (GiaGio >= 5000);`,
        hint: 'Viết 2 lệnh ALTER TABLE riêng biệt: CHECK (GioRa IS NULL OR GioRa > GioVao) trên PHIEUGUI và CHECK (GiaGio >= 5000) trên KHUVUC.',
        trapWarning:
          'Tuyệt đối không viết GioRa IS NOT NULL AND GioRa > GioVao vì xe đang gửi chưa ra bãi có GioRa = NULL hợp lệ! Đồng thời GioRa phải LỚN HƠN HẲN (>) GioVao và GiaGio là >= 5000.',
        checkTests: [
          {
            name: 'Chấp nhận PHIEUGUI có GioRa IS NULL (xe chưa ra bãi)',
            sql: "INSERT INTO PHIEUGUI VALUES ('PG9001', 'CX01', 'VT02', '2025-05-10 08:00:00', NULL, 0, 0, 0);",
          },
          {
            name: 'Chấp nhận PHIEUGUI có GioRa lớn hơn GioVao 1 phút',
            sql: "INSERT INTO PHIEUGUI VALUES ('PG9002', 'CX01', 'VT02', '2025-05-10 08:00:00', '2025-05-10 08:01:00', 25000, 0, 25000);",
          },
          {
            name: 'Chặn PHIEUGUI có GioRa = GioVao (không lớn hơn hẳn)',
            sql: "INSERT INTO PHIEUGUI VALUES ('PG9003', 'CX01', 'VT02', '2025-05-10 08:00:00', '2025-05-10 08:00:00', 0, 0, 0);",
          },
          {
            name: 'Chặn PHIEUGUI có GioRa < GioVao',
            sql: "INSERT INTO PHIEUGUI VALUES ('PG9004', 'CX01', 'VT02', '2025-05-10 10:00:00', '2025-05-10 09:00:00', 0, 0, 0);",
          },
          {
            name: 'Chặn UPDATE PHIEUGUI gán GioRa = GioVao trên PG0001',
            sql: "UPDATE PHIEUGUI SET GioRa = '2025-03-10 08:00:00' WHERE MaPG = 'PG0001';",
          },
          {
            name: 'Chấp nhận mốc biên KHUVUC.GiaGio = 5,000 VNĐ',
            sql: "INSERT INTO KHUVUC VALUES ('KV901', N'Khu biên', N'Xe máy', 5000);",
          },
          {
            name: 'Chặn KHUVUC.GiaGio = 4,999 VNĐ (< 5,000)',
            sql: "INSERT INTO KHUVUC VALUES ('KV902', N'Khu lỗi', N'Xe máy', 4999);",
          },
          {
            name: 'Chặn UPDATE KHUVUC.GiaGio = 0 trên KV01',
            sql: "UPDATE KHUVUC SET GiaGio = 0 WHERE MaKV = 'KV01';",
          },
        ],
      },
      {
        id: 'HC13_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK miền giá trị',
        targetTables: ['CHUXE'],
        strictNull: false,
        title: "Ràng buộc loại xe của chủ xe ('Xe máy', 'Ô tô', 'Xe điện')",
        prompt: "Loại xe (LoaiXe) của chủ xe chỉ nhận một trong các giá trị ‘Xe máy’, ‘Ô tô’ hoặc ‘Xe điện’.",
        starterSql: '',
        solutionSql: `ALTER TABLE CHUXE
ADD CONSTRAINT CK_CHUXE_LoaiXe CHECK (LoaiXe IN (N'Xe máy', N'Ô tô', N'Xe điện'));`,
        hint: "Thêm ràng buộc CHECK (LoaiXe IN (N'Xe máy', N'Ô tô', N'Xe điện')) lên bảng CHUXE.",
        trapWarning:
          "Chú ý tiền tố N trước chuỗi tiếng Việt có dấu và viết chính xác 'Ô tô' (không viết 'Xe ô tô' hay 'Oto').",
        checkTests: [
          { name: "Chấp nhận LoaiXe = 'Xe máy'", sql: "INSERT INTO CHUXE VALUES ('CX901', N'Test 1', '59A1-000.01', N'Xe máy', N'Vé lượt');" },
          { name: "Chấp nhận LoaiXe = 'Ô tô'", sql: "INSERT INTO CHUXE VALUES ('CX902', N'Test 2', '51A-000.02', N'Ô tô', N'Vé tháng');" },
          { name: "Chấp nhận LoaiXe = 'Xe điện'", sql: "INSERT INTO CHUXE VALUES ('CX903', N'Test 3', '51K-000.03', N'Xe điện', N'Vé năm');" },
          { name: "Chặn LoaiXe = 'Xe tải' (ngoài danh mục)", sql: "INSERT INTO CHUXE VALUES ('CX904', N'Test 4', '51C-000.04', N'Xe tải', N'Vé lượt');" },
          { name: "Chặn LoaiXe = 'Xe đạp'", sql: "INSERT INTO CHUXE VALUES ('CX905', N'Test 5', 'XD-000.05', N'Xe đạp', N'Vé lượt');" },
          { name: "Chặn UPDATE LoaiXe = 'Xe buýt' trên CX01", sql: "UPDATE CHUXE SET LoaiXe = N'Xe buýt' WHERE MaCX = 'CX01';" },
        ],
      },
      {
        id: 'HC13_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER kiểm tra chéo 4 bảng',
        title: 'Trigger INSERT/UPDATE PHIEUGUI: Đúng loại xe khu vực & không Bảo trì',
        prompt:
          'Xe chỉ được đỗ vào vị trí thuộc khu vực cho phép đúng loại xe của chủ xe (KHUVUC.LoaiXeChoPhep = CHUXE.LoaiXe) và vị trí đó không ở trạng thái ‘Bảo trì’. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới hoặc sửa một phiếu gửi xe.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_PHIEUGUI_KiemTraViTri
ON PHIEUGUI
FOR INSERT, UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN CHUXE cx ON i.MaCX = cx.MaCX
        JOIN VITRIDO vt ON i.MaVT = vt.MaVT
        JOIN KHUVUC kv ON vt.MaKV = kv.MaKV
        WHERE kv.LoaiXeChoPhep <> cx.LoaiXe
           OR vt.TrangThaiVT = N'Bảo trì'
    )
    BEGIN
        RAISERROR(N'Vị trí đỗ không khớp loại xe cho phép hoặc đang bảo trì!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: "Viết Trigger FOR INSERT, UPDATE trên PHIEUGUI, kết INSERTED -> CHUXE -> VITRIDO -> KHUVUC và ROLLBACK nếu tồn tại dòng có kv.LoaiXeChoPhep <> cx.LoaiXe OR vt.TrangThaiVT = N'Bảo trì'.",
        trapWarning:
          'Phải khai báo CẢ hai sự kiện FOR INSERT, UPDATE và dùng IF EXISTS (set-based) để chặn cả lệnh INSERT/UPDATE nhiều dòng cùng lúc (multi-row batch), không dùng biến đơn @MaVT/@MaCX.',
        triggerTests: [
          {
            name: "INSERT hợp lệ: Xe điện (CX02) vào vị trí VT05 thuộc khu Xe điện có trạng thái 'Trống'",
            category: 'Đơn dòng hợp lệ',
            actions: [
              "INSERT INTO PHIEUGUI VALUES ('PG9001', 'CX02', 'VT05', '2025-10-10 08:00:00', '2025-10-10 10:00:00', 40000, 0, 40000);",
            ],
          },
          {
            name: "INSERT hợp lệ: Ô tô (CX01) vào vị trí VT02 ('Đang có xe' — khác 'Bảo trì') thuộc khu Ô tô",
            category: 'Biên trạng thái hợp lệ',
            actions: [
              "INSERT INTO PHIEUGUI VALUES ('PG9002', 'CX01', 'VT02', '2025-10-11 08:00:00', '2025-10-11 09:00:00', 25000, 0, 25000);",
            ],
          },
          {
            name: 'INSERT vi phạm loại xe: Xe máy (CX03) đỗ vào vị trí VT03 thuộc khu Ô tô (ROLLBACK)',
            category: 'Vi phạm loại xe',
            actions: [
              "INSERT INTO PHIEUGUI VALUES ('PG9003', 'CX03', 'VT03', '2025-10-12 08:00:00', '2025-10-12 09:00:00', 25000, 0, 25000);",
            ],
          },
          {
            name: "INSERT vi phạm bảo trì: Ô tô (CX01) đỗ đúng khu Ô tô nhưng vị trí VT04 đang 'Bảo trì' (ROLLBACK)",
            category: 'Vi phạm trạng thái Bảo trì',
            actions: [
              "INSERT INTO PHIEUGUI VALUES ('PG9004', 'CX01', 'VT04', '2025-10-12 08:00:00', '2025-10-12 09:00:00', 25000, 0, 25000);",
            ],
          },
          {
            name: 'UPDATE hợp lệ: chuyển PG0001 (Ô tô) từ VT02 sang VT07 (Sân ngoài trời — cũng là khu Ô tô, Trống)',
            category: 'UPDATE hợp lệ',
            actions: ["UPDATE PHIEUGUI SET MaVT = 'VT07' WHERE MaPG = 'PG0001';"],
          },
          {
            name: "UPDATE vi phạm: chuyển PG0001 (Ô tô) sang VT04 ('Bảo trì') (ROLLBACK)",
            category: 'UPDATE vi phạm bảo trì',
            actions: ["UPDATE PHIEUGUI SET MaVT = 'VT04' WHERE MaPG = 'PG0001';"],
          },
          {
            name: 'UPDATE vi phạm: đổi chủ xe PG0001 (VT02 Ô tô) sang CX03 (Xe máy) (ROLLBACK)',
            category: 'UPDATE vi phạm loại xe',
            actions: ["UPDATE PHIEUGUI SET MaCX = 'CX03' WHERE MaPG = 'PG0001';"],
          },
          {
            name: 'Batch đa dòng hợp lệ: thêm đồng thời 2 phiếu đúng loại xe ở 2 khu khác nhau (Xe máy + Xe điện)',
            category: 'Đa dòng hợp lệ',
            actions: [
              "INSERT INTO PHIEUGUI VALUES ('PG9005', 'CX03', 'VT01', '2025-10-15 08:00:00', '2025-10-15 10:00:00', 10000, 0, 10000), ('PG9006', 'CX05', 'VT05', '2025-10-15 08:00:00', '2025-10-15 10:00:00', 40000, 0, 40000);",
            ],
          },
          {
            name: 'Batch đa dòng hỗn hợp: dòng 1 hợp lệ, dòng 2 sai loại xe -> ROLLBACK toàn bộ giao dịch',
            category: 'Đa dòng hỗn hợp (1 đúng + 1 sai)',
            actions: [
              "INSERT INTO PHIEUGUI VALUES ('PG9007', 'CX01', 'VT03', '2025-10-16 08:00:00', '2025-10-16 09:00:00', 25000, 0, 25000), ('PG9008', 'CX02', 'VT01', '2025-10-16 08:00:00', '2025-10-16 09:00:00', 5000, 0, 5000);",
            ],
          },
        ],
      },
      {
        id: 'HC13_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN & DATEDIFF',
        ordered: false,
        title: "Phiếu gửi Xe điện > 6 giờ tại vị trí có trạm sạc đã ra bãi năm 2025",
        prompt:
          'Liệt kê các phiếu gửi xe (mã phiếu, biển số, tên khu vực, số giờ gửi) của các xe loại ‘Xe điện’ đã ra bãi trong năm 2025 có thời gian gửi trên 6 giờ (DATEDIFF(HOUR, GioVao, GioRa) > 6) và đỗ tại vị trí có trạm sạc (CoTramSac = 1).',
        starterSql: '',
        solutionSql: `SELECT pg.MaPG, cx.BienSo, kv.TenKV, DATEDIFF(HOUR, pg.GioVao, pg.GioRa) AS SoGioGui
FROM PHIEUGUI pg
JOIN CHUXE cx ON pg.MaCX = cx.MaCX
JOIN VITRIDO vt ON pg.MaVT = vt.MaVT
JOIN KHUVUC kv ON vt.MaKV = kv.MaKV
WHERE cx.LoaiXe = N'Xe điện'
  AND pg.GioRa IS NOT NULL
  AND YEAR(pg.GioRa) = 2025
  AND DATEDIFF(HOUR, pg.GioVao, pg.GioRa) > 6
  AND vt.CoTramSac = 1;`,
        hint: "Kết 4 bảng PHIEUGUI - CHUXE - VITRIDO - KHUVUC, lọc LoaiXe = N'Xe điện', GioRa IS NOT NULL, YEAR(GioRa) = 2025, DATEDIFF(HOUR, GioVao, GioRa) > 6 và CoTramSac = 1.",
        trapWarning:
          'Chú ý mốc biên "trên 6 giờ" là > 6 (loại các phiếu gửi đúng 6 giờ), kiểm tra đủ CoTramSac = 1 và lọc đúng năm ra bãi YEAR(GioRa) = 2025.',
      },
      {
        id: 'HC13_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Tập hợp (EXCEPT kép)',
        ordered: false,
        title: "Chủ xe dùng dịch vụ 'Vệ sinh' năm 2025, chưa từng gửi Sân ngoài trời và chưa từng GioRa NULL",
        prompt:
          'Tìm các chủ xe (mã chủ xe, họ tên, biển số) đã từng sử dụng dịch vụ loại ‘Vệ sinh’ trong năm 2025 nhưng chưa từng gửi xe ở khu vực tên ‘Sân ngoài trời’ và chưa từng có lượt gửi nào chưa ra bãi (GioRa IS NULL).',
        starterSql: '',
        solutionSql: `SELECT cx.MaCX, cx.HoTen, cx.BienSo
FROM CHUXE cx
JOIN PHIEUGUI pg ON cx.MaCX = pg.MaCX
JOIN CHITIETDV ct ON pg.MaPG = ct.MaPG
JOIN DICHVUXE dv ON ct.MaDV = dv.MaDV
WHERE dv.LoaiDV = N'Vệ sinh'
  AND YEAR(pg.GioVao) = 2025
EXCEPT
SELECT cx.MaCX, cx.HoTen, cx.BienSo
FROM CHUXE cx
JOIN PHIEUGUI pg ON cx.MaCX = pg.MaCX
JOIN VITRIDO vt ON pg.MaVT = vt.MaVT
JOIN KHUVUC kv ON vt.MaKV = kv.MaKV
WHERE kv.TenKV = N'Sân ngoài trời'
EXCEPT
SELECT cx.MaCX, cx.HoTen, cx.BienSo
FROM CHUXE cx
JOIN PHIEUGUI pg ON cx.MaCX = pg.MaCX
WHERE pg.GioRa IS NULL;`,
        hint: "Dùng 2 phép EXCEPT liên tiếp (hoặc NOT IN / NOT EXISTS): lấy chủ xe dùng dịch vụ 'Vệ sinh' năm 2025, trừ đi chủ xe từng gửi ở 'Sân ngoài trời' và trừ đi chủ xe từng có phiếu GioRa IS NULL.",
        trapWarning:
          "Tuyệt đối không viết WHERE kv.TenKV <> N'Sân ngoài trời' AND pg.GioRa IS NOT NULL trong cùng 1 câu SELECT vì chủ xe có 1 lượt hợp lệ ở Hầm B2 nhưng lại có lượt khác ở Sân ngoài trời hoặc chưa ra bãi sẽ bị lọt!",
      },
      {
        id: 'HC13_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Phép chia (Division)',
        ordered: false,
        title: "Chủ xe 'Vé tháng' dùng TẤT CẢ dịch vụ 'Vệ sinh' trong lượt đã ra bãi năm 2025",
        prompt:
          'Tìm các chủ xe (mã, họ tên) sử dụng ‘Vé tháng’ đã từng sử dụng tất cả các dịch vụ thuộc loại ‘Vệ sinh’ trong các lượt gửi xe đã ra bãi năm 2025.',
        starterSql: '',
        solutionSql: `SELECT cx.MaCX, cx.HoTen
FROM CHUXE cx
WHERE cx.LoaiVe = N'Vé tháng'
  AND EXISTS (
      SELECT 1
      FROM DICHVUXE dv0
      WHERE dv0.LoaiDV = N'Vệ sinh'
  )
  AND NOT EXISTS (
      SELECT 1
      FROM DICHVUXE dv
      WHERE dv.LoaiDV = N'Vệ sinh'
        AND NOT EXISTS (
            SELECT 1
            FROM PHIEUGUI pg
            JOIN CHITIETDV ct ON pg.MaPG = ct.MaPG
            WHERE pg.MaCX = cx.MaCX
              AND ct.MaDV = dv.MaDV
              AND pg.GioRa IS NOT NULL
              AND YEAR(pg.GioRa) = 2025
        )
  );`,
        hint: "Dùng phép chia 2 lần NOT EXISTS: chủ xe có LoaiVe = N'Vé tháng' sao cho không có dịch vụ 'Vệ sinh' nào mà chủ xe đó chưa dùng trong các phiếu gửi đã ra bãi năm 2025.",
        trapWarning:
          'Chủ xe có thể dùng các dịch vụ Vệ sinh rải rác qua nhiều phiếu gửi khác nhau trong năm 2025; nếu dùng GROUP BY cần đếm COUNT(DISTINCT ct.MaDV) theo MaCX (quên DISTINCT sẽ bị bẫy dùng lặp 1 dịch vụ nhiều lần)!',
      },
      {
        id: 'HC13_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Chống Fan-Trap & LEFT JOIN',
        ordered: false,
        title: 'Thống kê số vị trí có sạc, số lượt gửi hoàn tất và doanh thu năm 2025 theo khu vực',
        prompt:
          'Với mỗi khu vực, hãy thống kê tổng số vị trí có trạm sạc, tổng số lượt gửi đã hoàn tất (GioRa IS NOT NULL) và tổng doanh thu (TongTienTT) trong năm 2025 (tránh nhân bản dòng). Thông tin hiển thị: Mã khu vực, tên khu vực, số vị trí có sạc, số lượt gửi, tổng doanh thu.',
        starterSql: '',
        solutionSql: `SELECT
    kv.MaKV,
    kv.TenKV,
    ISNULL(s.SoViTriCoSac, 0) AS SoViTriCoSac,
    ISNULL(g.SoLuotGui, 0) AS SoLuotGui,
    ISNULL(g.TongDoanhThu, 0) AS TongDoanhThu
FROM KHUVUC kv
LEFT JOIN (
    SELECT MaKV, COUNT(MaVT) AS SoViTriCoSac
    FROM VITRIDO
    WHERE CoTramSac = 1
    GROUP BY MaKV
) s ON kv.MaKV = s.MaKV
LEFT JOIN (
    SELECT vt.MaKV, COUNT(pg.MaPG) AS SoLuotGui, SUM(pg.TongTienTT) AS TongDoanhThu
    FROM VITRIDO vt
    JOIN PHIEUGUI pg ON vt.MaVT = pg.MaVT
    WHERE pg.GioRa IS NOT NULL
      AND YEAR(pg.GioRa) = 2025
    GROUP BY vt.MaKV
) g ON kv.MaKV = g.MaKV;`,
        hint: 'Tách 2 bảng tổng hợp riêng (số vị trí có CoTramSac = 1 theo MaKV; số lượt hoàn tất và SUM(TongTienTT) năm 2025 theo MaKV) rồi LEFT JOIN vào KHUVUC (hoặc dùng COUNT(DISTINCT CASE WHEN vt.CoTramSac = 1 THEN vt.MaVT END)).',
        trapWarning:
          'Nếu LEFT JOIN trực tiếp KHUVUC -> VITRIDO -> PHIEUGUI rồi tính SUM(CAST(vt.CoTramSac AS INT)) sẽ bị nhân bản số vị trí sạc theo số lượt gửi! Đồng thời khu vực chưa có vị trí hoặc chưa có lượt gửi vẫn phải hiện 0.',
      },
      {
        id: 'HC13_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Cực trị 2 tầng (WITH TIES)',
        ordered: false,
        title: "Chủ xe Ô tô có số lượt gửi hoàn tất 2025 nhiều nhất nhưng tổng số phút gửi thấp nhất",
        prompt:
          'Trong các chủ xe loại ‘Ô tô’ có số lượt gửi hoàn tất trong năm 2025 nhiều nhất, tìm chủ xe (mã, họ tên, biển số) có tổng thời gian gửi (tính theo phút) thấp nhất.',
        starterSql: '',
        solutionSql: `WITH ThongKeOto AS (
    SELECT
        cx.MaCX,
        cx.HoTen,
        cx.BienSo,
        COUNT(pg.MaPG) AS SoLuot,
        SUM(DATEDIFF(MINUTE, pg.GioVao, pg.GioRa)) AS TongPhut
    FROM CHUXE cx
    JOIN PHIEUGUI pg ON cx.MaCX = pg.MaCX
    WHERE cx.LoaiXe = N'Ô tô'
      AND pg.GioRa IS NOT NULL
      AND YEAR(pg.GioRa) = 2025
    GROUP BY cx.MaCX, cx.HoTen, cx.BienSo
)
SELECT TOP 1 WITH TIES MaCX, HoTen, BienSo
FROM ThongKeOto
WHERE SoLuot = (SELECT MAX(SoLuot) FROM ThongKeOto)
ORDER BY TongPhut ASC;`,
        hint: "Tạo CTE thống kê SoLuot và SUM(DATEDIFF(MINUTE, GioVao, GioRa)) của các chủ xe 'Ô tô' trên các lượt hoàn tất năm 2025; lọc SoLuot = MAX(SoLuot) rồi dùng TOP 1 WITH TIES ... ORDER BY TongPhut ASC.",
        trapWarning:
          'Bộ test ẩn có 2 chủ xe Ô tô đồng hạng cả số lượt gửi nhiều nhất lẫn tổng số phút thấp nhất — nếu quên WITH TIES (hoặc dùng DATEDIFF(HOUR, ...) thay vì MINUTE) sẽ trả về sai!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC14 — QLCW: QUẢN LÝ KHÔNG GIAN LÀM VIỆC CHUNG (CO-WORKING SPACE)
  // =========================================================================
  {
    id: 'HC14',
    code: 'ĐỀ HC14',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý không gian làm việc chung (Co-working Space)',
    dbName: 'QLCW',
    highlights: [
      'CHECK đặt phòng cùng ngày (CAST AS DATE) & tối thiểu 60 phút',
      'Trigger chống chồng lấn khung giờ [ThoiGianBD, ThoiGianKT] trên phòng họp',
      'INTERSECT + EXCEPT: Đặt cả Hội thảo & Studio, không bị hủy',
      'Phép chia theo từng cơ sở: Tất cả phòng Hội thảo đều Hoàn thành',
      'Top-1 đồng hạng khách hàng chi tiêu cao nhất theo từng cơ sở',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC14_QLCW.pdf',
    schema: {
      id: 'QLCW',
      name: 'Quản lý không gian làm việc chung (QLCW)',
      shortName: 'QL Co-working',
      description:
        'Lưu trữ thông tin cơ sở Co-working, phòng họp, khách hàng/Startup, thiết bị thuê kèm, phiếu đặt phòng theo khung giờ và chi tiết thiết bị thuê.',
      leafTables: ['CHITIETTB', 'PHIEUDAT'],
      derivedColumns: ['TienThietBi', 'TongTienTT', 'ThanhTien'],
      tables: [
        {
          name: 'COSO',
          description: 'Lưu trữ thông tin Cơ sở Co-working',
          columns: [
            { name: 'MaCS', type: 'char(5)', pk: true, desc: 'Mã cơ sở' },
            { name: 'TenCS', type: 'nvarchar(50)', desc: 'Tên cơ sở' },
            { name: 'QuanHuyen', type: 'nvarchar(50)', desc: 'Quận/Huyện' },
            { name: 'ThanhPho', type: 'nvarchar(50)', desc: 'Thành phố' },
          ],
        },
        {
          name: 'PHONGHOP',
          description: 'Lưu trữ thông tin Phòng họp / Không gian làm việc',
          columns: [
            { name: 'MaPH', type: 'char(5)', pk: true, desc: 'Mã phòng họp' },
            { name: 'MaCS', type: 'char(5)', fk: 'COSO(MaCS)', desc: 'Mã cơ sở' },
            { name: 'TenPH', type: 'nvarchar(50)', desc: 'Tên phòng họp' },
            { name: 'LoaiPH', type: 'nvarchar(20)', desc: 'Loại phòng (Nhỏ, Trung bình, Hội thảo, Studio)' },
            { name: 'SucChua', type: 'int', desc: 'Sức chứa tối đa (người)' },
            { name: 'GiaGio', type: 'money', desc: 'Giá thuê mỗi giờ (VNĐ)' },
          ],
        },
        {
          name: 'KHACHHANG',
          description: 'Lưu trữ thông tin Khách hàng / Startup thuê phòng',
          columns: [
            { name: 'MaKH', type: 'char(5)', pk: true, desc: 'Mã khách hàng' },
            { name: 'TenKH', type: 'nvarchar(100)', desc: 'Tên khách hàng / Doanh nghiệp' },
            { name: 'LoaiKH', type: 'nvarchar(30)', desc: 'Loại (Freelancer, Startup, Doanh nghiệp lớn)' },
            { name: 'SoDT', type: 'varchar(15)', desc: 'Số điện thoại' },
          ],
        },
        {
          name: 'THIETBI',
          description: 'Lưu trữ thông tin Thiết bị thuê kèm phòng họp',
          columns: [
            { name: 'MaTB', type: 'char(5)', pk: true, desc: 'Mã thiết bị' },
            { name: 'TenTB', type: 'nvarchar(50)', desc: 'Tên thiết bị (Máy chiếu 4K, Bảng thông minh, Micro,...)' },
            { name: 'NhomTB', type: 'nvarchar(30)', desc: 'Nhóm thiết bị (Hình ảnh, Âm thanh, Văn phòng)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá thuê mỗi lượt (VNĐ)' },
          ],
        },
        {
          name: 'PHIEUDAT',
          description: 'Lưu trữ thông tin Phiếu đặt phòng họp theo khung giờ',
          columns: [
            { name: 'MaPD', type: 'char(6)', pk: true, desc: 'Mã phiếu đặt phòng' },
            { name: 'MaKH', type: 'char(5)', fk: 'KHACHHANG(MaKH)', desc: 'Mã khách hàng đặt' },
            { name: 'MaPH', type: 'char(5)', fk: 'PHONGHOP(MaPH)', desc: 'Mã phòng họp' },
            { name: 'ThoiGianBD', type: 'smalldatetime', desc: 'Thời điểm bắt đầu sử dụng' },
            { name: 'ThoiGianKT', type: 'smalldatetime', desc: 'Thời điểm kết thúc sử dụng' },
            { name: 'TienPhong', type: 'money', desc: 'Tiền thuê phòng (VNĐ)' },
            { name: 'TienThietBi', type: 'money', desc: 'Tổng tiền thuê thiết bị (VNĐ)' },
            { name: 'TongTienTT', type: 'money', desc: 'Tổng tiền thanh toán = Tiền phòng + Tiền thiết bị' },
            { name: 'TrangThaiPD', type: 'nvarchar(20)', desc: 'Trạng thái (Đã xác nhận, Hoàn thành, Đã hủy)' },
          ],
        },
        {
          name: 'CHITIETTB',
          description: 'Lưu trữ thông tin chi tiết thiết bị thuê kèm trong phiếu đặt',
          columns: [
            { name: 'MaPD', type: 'char(6)', pk: true, fk: 'PHIEUDAT(MaPD)', desc: 'Mã phiếu đặt phòng' },
            { name: 'MaTB', type: 'char(5)', pk: true, fk: 'THIETBI(MaTB)', desc: 'Mã thiết bị thuê kèm' },
            { name: 'SoLuong', type: 'int', desc: 'Số lượng thiết bị' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền thiết bị' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE COSO (
    MaCS char(5) PRIMARY KEY,
    TenCS nvarchar(50),
    QuanHuyen nvarchar(50),
    ThanhPho nvarchar(50)
);

CREATE TABLE PHONGHOP (
    MaPH char(5) PRIMARY KEY,
    MaCS char(5),
    TenPH nvarchar(50),
    LoaiPH nvarchar(20),
    SucChua int,
    GiaGio money,
    FOREIGN KEY (MaCS) REFERENCES COSO(MaCS)
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    TenKH nvarchar(100),
    LoaiKH nvarchar(30),
    SoDT varchar(15)
);

CREATE TABLE THIETBI (
    MaTB char(5) PRIMARY KEY,
    TenTB nvarchar(50),
    NhomTB nvarchar(30),
    DonGia money
);

CREATE TABLE PHIEUDAT (
    MaPD char(6) PRIMARY KEY,
    MaKH char(5),
    MaPH char(5),
    ThoiGianBD smalldatetime,
    ThoiGianKT smalldatetime,
    TienPhong money,
    TienThietBi money,
    TongTienTT money,
    TrangThaiPD nvarchar(20),
    FOREIGN KEY (MaKH) REFERENCES KHACHHANG(MaKH),
    FOREIGN KEY (MaPH) REFERENCES PHONGHOP(MaPH)
);

CREATE TABLE CHITIETTB (
    MaPD char(6),
    MaTB char(5),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaPD, MaTB),
    FOREIGN KEY (MaPD) REFERENCES PHIEUDAT(MaPD),
    FOREIGN KEY (MaTB) REFERENCES THIETBI(MaTB)
);`,
      sampleSeedSql: `INSERT INTO COSO VALUES
  ('CS01', N'WeWork Bitexco', N'Quận 1', N'Tp.HCM'),
  ('CS02', N'Dreamplex Thảo Điền', N'TP. Thủ Đức', N'Tp.HCM'),
  ('CS03', N'Toong Tràng Thi', N'Hoàn Kiếm', N'Hà Nội');

INSERT INTO PHONGHOP VALUES
  ('PH01', 'CS01', N'Hội trường Saigon', N'Hội thảo', 50, 500000),
  ('PH02', 'CS01', N'Studio Ánh Sáng', N'Studio', 10, 400000),
  ('PH03', 'CS02', N'Hội trường Emerald', N'Hội thảo', 40, 450000),
  ('PH04', 'CS02', N'Phòng Focus A', N'Nhỏ', 6, 150000),
  ('PH05', 'CS03', N'Hội trường Thăng Long', N'Hội thảo', 60, 550000),
  ('PH06', 'CS03', N'Phòng Connect B', N'Trung bình', 15, 250000);

INSERT INTO KHACHHANG VALUES
  ('KH01', N'Công ty TechNova', N'Startup', '0901112233'),
  ('KH02', N'GreenAI Labs', N'Startup', '0902223344'),
  ('KH03', N'Tập đoàn Hòa Bình', N'Doanh nghiệp lớn', '0913334455'),
  ('KH04', N'Nguyễn Minh Khôi', N'Freelancer', '0934445566'),
  ('KH05', N'FinPay Vietnam', N'Startup', '0985556677');

INSERT INTO THIETBI VALUES
  ('TB01', N'Máy chiếu 4K Sony', N'Hình ảnh', 350000),
  ('TB02', N'Hệ thống micro không dây', N'Âm thanh', 250000),
  ('TB03', N'Bảng tương tác thông minh', N'Văn phòng', 300000),
  ('TB04', N'Đèn Studio Softbox', N'Hình ảnh', 400000);

INSERT INTO PHIEUDAT VALUES
  ('PD0001', 'KH01', 'PH01', '2025-03-10 08:00:00', '2025-03-10 10:00:00', 1000000, 1250000, 2250000, N'Hoàn thành'),
  ('PD0002', 'KH01', 'PH02', '2025-03-10 13:00:00', '2025-03-10 15:00:00', 800000, 1050000, 1850000, N'Hoàn thành'),
  ('PD0003', 'KH02', 'PH03', '2025-04-15 08:00:00', '2025-04-15 11:00:00', 1350000, 1500000, 2850000, N'Hoàn thành'),
  ('PD0004', 'KH02', 'PH02', '2025-04-16 09:00:00', '2025-04-16 11:00:00', 800000, 400000, 1200000, N'Hoàn thành'),
  ('PD0005', 'KH02', 'PH04', '2025-05-01 08:00:00', '2025-05-01 10:00:00', 300000, 0, 300000, N'Đã hủy'),
  ('PD0006', 'KH03', 'PH05', '2025-05-20 08:00:00', '2025-05-20 12:00:00', 2200000, 900000, 3100000, N'Hoàn thành'),
  ('PD0007', 'KH03', 'PH01', '2025-06-10 08:00:00', '2025-06-10 10:00:00', 1000000, 600000, 1600000, N'Hoàn thành'),
  ('PD0008', 'KH04', 'PH04', '2025-06-12 09:00:00', '2025-06-12 12:00:00', 450000, 300000, 750000, N'Hoàn thành'),
  ('PD0009', 'KH05', 'PH06', '2025-07-05 14:00:00', '2025-07-05 16:00:00', 500000, 300000, 800000, N'Đã xác nhận'),
  ('PD0010', 'KH05', 'PH01', '2024-11-20 09:00:00', '2024-11-20 11:00:00', 1000000, 1200000, 2200000, N'Hoàn thành');

INSERT INTO CHITIETTB VALUES
  ('PD0001', 'TB01', 2, 700000),
  ('PD0001', 'TB02', 1, 250000),
  ('PD0001', 'TB03', 1, 300000),
  ('PD0002', 'TB04', 2, 800000),
  ('PD0002', 'TB02', 1, 250000),
  ('PD0003', 'TB01', 2, 700000),
  ('PD0003', 'TB02', 2, 500000),
  ('PD0003', 'TB03', 1, 300000),
  ('PD0004', 'TB04', 1, 400000),
  ('PD0006', 'TB01', 1, 350000),
  ('PD0006', 'TB02', 1, 250000),
  ('PD0006', 'TB03', 1, 300000),
  ('PD0007', 'TB01', 1, 350000),
  ('PD0007', 'TB02', 1, 250000),
  ('PD0008', 'TB03', 1, 300000),
  ('PD0009', 'TB03', 1, 300000),
  ('PD0010', 'TB01', 2, 700000),
  ('PD0010', 'TB02', 2, 500000);`,
      hiddenSeedSql: `INSERT INTO COSO VALUES
  ('CS01', N'WeWork Bitexco', N'Quận 1', N'Tp.HCM'),
  ('CS02', N'Dreamplex Thảo Điền', N'TP. Thủ Đức', N'Tp.HCM'),
  ('CS03', N'Toong Tràng Thi', N'Hoàn Kiếm', N'Hà Nội'),
  ('CS04', N'Enouvo Space', N'Sơn Trà', N'Đà Nẵng');

INSERT INTO PHONGHOP VALUES
  -- CS01: 2 phòng Hội thảo (PH01, PH02) đều có phiếu Hoàn thành 2025 -> THẮNG Q3.3!
  ('PH01', 'CS01', N'Hội trường Saigon', N'Hội thảo', 50, 500000),
  ('PH02', 'CS01', N'Hội trường Landmark', N'Hội thảo', 45, 500000),
  ('PH03', 'CS01', N'Studio Ánh Sáng', N'Studio', 10, 400000),
  -- CS02: 2 phòng Hội thảo (PH04, PH05) nhưng chỉ PH04 Hoàn thành 2 lần, PH05 chỉ Đã hủy 2025 & Hoàn thành 2024 -> THUA Q3.3 (bẫy N-1 & thiếu DISTINCT!)
  ('PH04', 'CS02', N'Hội trường Emerald', N'Hội thảo', 40, 450000),
  ('PH05', 'CS02', N'Hội trường Diamond', N'Hội thảo', 40, 450000),
  ('PH06', 'CS02', N'Phòng Focus A', N'Nhỏ', 6, 150000),
  -- CS03: KHÔNG có phòng Hội thảo nào -> THUA Q3.3 (bẫy chân lý rỗng!) & PH08 Trung bình 0 lượt Hoàn thành 2025 (bẫy Q3.4!)
  ('PH07', 'CS03', N'Studio Phố Cổ', N'Studio', 12, 400000),
  ('PH08', 'CS03', N'Phòng Connect B', N'Trung bình', 15, 250000),
  -- CS04: 1 phòng Hội thảo Hoàn thành 2025 -> THẮNG Q3.3!
  ('PH09', 'CS04', N'Hội trường Sông Hàn', N'Hội thảo', 35, 400000);

INSERT INTO KHACHHANG VALUES
  ('KH01', N'Công ty TechNova', N'Startup', '0901112233'),
  ('KH02', N'GreenAI Labs', N'Startup', '0902223344'),
  ('KH03', N'Tập đoàn Hòa Bình', N'Doanh nghiệp lớn', '0913334455'),
  ('KH04', N'Nguyễn Minh Khôi', N'Freelancer', '0934445566'),
  ('KH05', N'FinPay Vietnam', N'Startup', '0985556677'),
  ('KH06', N'CloudBase Studio', N'Startup', '0976667788');

INSERT INTO THIETBI VALUES
  ('TB01', N'Máy chiếu 4K Sony', N'Hình ảnh', 350000),
  ('TB02', N'Hệ thống micro không dây', N'Âm thanh', 250000),
  ('TB03', N'Bảng tương tác thông minh', N'Văn phòng', 300000),
  ('TB04', N'Đèn Studio Softbox', N'Hình ảnh', 400000);

INSERT INTO PHIEUDAT VALUES
  -- CS01: KH01 (1,600,000 + 1,400,000 = 3,000,000) ĐỒNG HẠNG với KH06 (1,800,000 + 1,200,000 = 3,000,000) -> bắt buộc RANK() ở Q3.5!
  ('PD0001', 'KH01', 'PH01', '2025-02-10 08:00:00', '2025-02-10 09:00:00', 500000, 1100000, 1600000, N'Hoàn thành'),
  ('PD0002', 'KH01', 'PH03', '2025-03-12 09:00:00', '2025-03-12 11:00:00', 800000, 600000, 1400000, N'Hoàn thành'),
  ('PD0003', 'KH06', 'PH02', '2025-04-05 08:00:00', '2025-04-05 10:00:00', 1000000, 800000, 1800000, N'Hoàn thành'),
  ('PD0004', 'KH06', 'PH03', '2025-05-08 13:00:00', '2025-05-08 14:00:00', 400000, 800000, 1200000, N'Hoàn thành'),
  -- Bẫy biên Q3.1: Startup Tp.HCM nhưng TienThietBi = TienPhong (1,000,000 = 1,000,000 -> không lớn hơn hẳn!)
  ('PD0005', 'KH05', 'PH01', '2025-06-01 08:00:00', '2025-06-01 10:00:00', 1000000, 1000000, 2000000, N'Hoàn thành'),
  -- KH02: đặt Hội thảo + Studio 2025 nhưng có phiếu Đã hủy 2025 (bẫy Q3.2); đồng thời thắng Q3.5 tại CS02 (2,500,000)
  ('PD0006', 'KH02', 'PH04', '2025-03-20 08:00:00', '2025-03-20 10:00:00', 900000, 1100000, 2000000, N'Hoàn thành'),
  ('PD0007', 'KH02', 'PH06', '2025-04-22 14:00:00', '2025-04-22 16:00:00', 300000, 200000, 500000, N'Hoàn thành'),
  ('PD0008', 'KH02', 'PH03', '2025-05-15 10:00:00', '2025-05-15 12:00:00', 800000, 400000, 1200000, N'Hoàn thành'),
  ('PD0009', 'KH02', 'PH05', '2025-06-10 08:00:00', '2025-06-10 10:00:00', 900000, 0, 900000, N'Đã hủy'),
  -- PH04 thêm 1 phiếu Hoàn thành nữa của KH04 (tổng 2 lượt trên PH04 nhưng PH05 vẫn 0 Hoàn thành 2025 -> bẫy COUNT không DISTINCT ở Q3.3)
  ('PD0010', 'KH04', 'PH04', '2025-07-01 09:00:00', '2025-07-01 11:00:00', 900000, 300000, 1200000, N'Hoàn thành'),
  -- PH05 Hoàn thành năm 2024 (bẫy quên lọc năm 2025 ở Q3.3)
  ('PD0011', 'KH03', 'PH05', '2024-11-15 08:00:00', '2024-11-15 10:00:00', 900000, 600000, 1500000, N'Hoàn thành'),
  -- KH03: Hội thảo năm 2024 + Studio năm 2025 (bẫy quên năm ở nhánh 1 Q3.2); thắng Q3.5 tại CS03 (1,600,000)
  ('PD0012', 'KH03', 'PH07', '2025-05-25 08:00:00', '2025-05-25 10:00:00', 800000, 800000, 1600000, N'Hoàn thành'),
  -- Startup ở Hà Nội TienTB > TienPhong (bẫy quên ThanhPho = Tp.HCM ở Q3.1)
  ('PD0013', 'KH05', 'PH07', '2025-06-18 14:00:00', '2025-06-18 15:00:00', 400000, 800000, 1200000, N'Hoàn thành'),
  -- PH08 (Trung bình): chỉ có phiếu Đã xác nhận (không phải Hoàn thành -> bẫy Q3.4)
  ('PD0014', 'KH04', 'PH08', '2025-08-05 09:00:00', '2025-08-05 11:00:00', 500000, 300000, 800000, N'Đã xác nhận'),
  -- CS04: PH09 Hội thảo Hoàn thành 2025 -> CS04 thắng Q3.3, KH04 thắng Q3.5 tại CS04
  ('PD0015', 'KH04', 'PH09', '2025-07-12 08:00:00', '2025-07-12 11:00:00', 1200000, 600000, 1800000, N'Hoàn thành'),
  -- Doanh nghiệp lớn ở Tp.HCM có TienTB > TienPhong (bẫy quên LoaiKH = Startup ở Q3.1)
  ('PD0016', 'KH03', 'PH01', '2025-08-20 13:00:00', '2025-08-20 14:00:00', 500000, 900000, 1400000, N'Hoàn thành');

INSERT INTO CHITIETTB VALUES
  ('PD0001', 'TB01', 2, 700000),
  ('PD0001', 'TB04', 1, 400000),
  ('PD0002', 'TB03', 2, 600000),
  ('PD0003', 'TB04', 2, 800000),
  ('PD0004', 'TB04', 2, 800000),
  ('PD0005', 'TB02', 4, 1000000),
  ('PD0006', 'TB01', 2, 700000),
  ('PD0006', 'TB04', 1, 400000),
  ('PD0007', 'TB02', 1, 200000),
  ('PD0008', 'TB04', 1, 400000),
  ('PD0010', 'TB03', 1, 300000),
  ('PD0011', 'TB03', 2, 600000),
  ('PD0012', 'TB04', 2, 800000),
  ('PD0013', 'TB04', 2, 800000),
  ('PD0014', 'TB03', 1, 300000),
  ('PD0015', 'TB03', 2, 600000),
  ('PD0016', 'TB03', 3, 900000);`,
      zeroInjectSql: `INSERT INTO COSO VALUES ('CS901', N'Cơ sở Mới Mở', N'Quận 7', N'Tp.HCM');
INSERT INTO PHONGHOP VALUES ('PH901', 'CS901', N'Phòng Trung Bình Mới', N'Trung bình', 20, 300000);
INSERT INTO KHACHHANG VALUES ('KH901', N'Khách Mới Chưa Đặt', N'Startup', '0999000111');`,
    },
    questions: [
      {
        id: 'HC14_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý không gian làm việc chung (QLCW)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLCW gồm 6 quan hệ: COSO, PHONGHOP, KHACHHANG, THIETBI, PHIEUDAT và CHITIETTB theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính (lưu ý khóa chính tổ hợp trên CHITIETTB) và các khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE COSO (
    MaCS char(5) PRIMARY KEY,
    TenCS nvarchar(50),
    QuanHuyen nvarchar(50),
    ThanhPho nvarchar(50)
);

CREATE TABLE PHONGHOP (
    MaPH char(5) PRIMARY KEY,
    MaCS char(5) FOREIGN KEY REFERENCES COSO(MaCS),
    TenPH nvarchar(50),
    LoaiPH nvarchar(20),
    SucChua int,
    GiaGio money
);

CREATE TABLE KHACHHANG (
    MaKH char(5) PRIMARY KEY,
    TenKH nvarchar(100),
    LoaiKH nvarchar(30),
    SoDT varchar(15)
);

CREATE TABLE THIETBI (
    MaTB char(5) PRIMARY KEY,
    TenTB nvarchar(50),
    NhomTB nvarchar(30),
    DonGia money
);

CREATE TABLE PHIEUDAT (
    MaPD char(6) PRIMARY KEY,
    MaKH char(5) FOREIGN KEY REFERENCES KHACHHANG(MaKH),
    MaPH char(5) FOREIGN KEY REFERENCES PHONGHOP(MaPH),
    ThoiGianBD smalldatetime,
    ThoiGianKT smalldatetime,
    TienPhong money,
    TienThietBi money,
    TongTienTT money,
    TrangThaiPD nvarchar(20)
);

CREATE TABLE CHITIETTB (
    MaPD char(6) FOREIGN KEY REFERENCES PHIEUDAT(MaPD),
    MaTB char(5) FOREIGN KEY REFERENCES THIETBI(MaTB),
    SoLuong int,
    ThanhTien money,
    PRIMARY KEY (MaPD, MaTB)
);`,
        hint: 'Tạo các bảng độc lập COSO, KHACHHANG, THIETBI trước, sau đó tạo PHONGHOP -> PHIEUDAT -> CHITIETTB với khóa chính tổ hợp PRIMARY KEY (MaPD, MaTB).',
        trapWarning:
          'Lưu ý độ dài MaPD là char(6), TenKH là nvarchar(100), và khóa chính tổ hợp trên CHITIETTB gồm cả 2 cột (MaPD, MaTB).',
      },
      {
        id: 'HC14_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK ngày & thời lượng',
        targetTables: ['PHIEUDAT'],
        strictNull: false,
        title: 'Ràng buộc đặt phòng cùng một ngày và thời lượng >= 60 phút',
        prompt:
          'Thời gian đặt phòng phải bắt đầu và kết thúc trong cùng một ngày (CAST(ThoiGianBD AS DATE) = CAST(ThoiGianKT AS DATE)) và thời lượng tối thiểu 60 phút.',
        starterSql: '',
        solutionSql: `ALTER TABLE PHIEUDAT
ADD CONSTRAINT CK_PHIEUDAT_ThoiGian CHECK (
    CAST(ThoiGianBD AS DATE) = CAST(ThoiGianKT AS DATE)
    AND DATEDIFF(MINUTE, ThoiGianBD, ThoiGianKT) >= 60
);`,
        hint: 'Dùng CAST(ThoiGianBD AS DATE) = CAST(ThoiGianKT AS DATE) kết hợp DATEDIFF(MINUTE, ThoiGianBD, ThoiGianKT) >= 60 trên bảng PHIEUDAT.',
        trapWarning:
          'Phải tính bằng DATEDIFF(MINUTE, ...) >= 60 (không dùng DATEDIFF(HOUR, ...) >= 1 vì trong SQL Server từ 08:50 đến 09:05 có DATEDIFF(HOUR)=1 dù chỉ 15 phút!), và không quên điều kiện cùng ngày để chặn đặt qua đêm.',
        checkTests: [
          {
            name: 'Chấp nhận mốc biên đúng 60 phút trong cùng ngày (08:00 -> 09:00)',
            sql: "INSERT INTO PHIEUDAT VALUES ('PD9001', 'KH01', 'PH01', '2025-09-01 08:00:00', '2025-09-01 09:00:00', 500000, 0, 500000, N'Đã xác nhận');",
          },
          {
            name: 'Chấp nhận đặt 90 phút trong cùng ngày (14:00 -> 15:30)',
            sql: "INSERT INTO PHIEUDAT VALUES ('PD9002', 'KH01', 'PH01', '2025-09-01 14:00:00', '2025-09-01 15:30:00', 750000, 0, 750000, N'Đã xác nhận');",
          },
          {
            name: 'Chặn thời lượng 59 phút (08:00 -> 08:59, thiếu 1 phút)',
            sql: "INSERT INTO PHIEUDAT VALUES ('PD9003', 'KH01', 'PH01', '2025-09-01 08:00:00', '2025-09-01 08:59:00', 500000, 0, 500000, N'Đã xác nhận');",
          },
          {
            name: 'Chặn thời lượng 30 phút (08:45 -> 09:15)',
            sql: "INSERT INTO PHIEUDAT VALUES ('PD9004', 'KH01', 'PH01', '2025-09-01 08:45:00', '2025-09-01 09:15:00', 250000, 0, 250000, N'Đã xác nhận');",
          },
          {
            name: 'Chặn đặt qua đêm khác ngày dù >= 60 phút (23:00 -> 01:00 hôm sau)',
            sql: "INSERT INTO PHIEUDAT VALUES ('PD9005', 'KH01', 'PH01', '2025-09-01 23:00:00', '2025-09-02 01:00:00', 1000000, 0, 1000000, N'Đã xác nhận');",
          },
          {
            name: 'Chặn ThoiGianKT < ThoiGianBD trong cùng ngày',
            sql: "INSERT INTO PHIEUDAT VALUES ('PD9006', 'KH01', 'PH01', '2025-09-01 10:00:00', '2025-09-01 09:00:00', 0, 0, 0, N'Đã xác nhận');",
          },
          {
            name: 'Chặn UPDATE rút thời lượng PD0001 xuống còn 45 phút',
            sql: "UPDATE PHIEUDAT SET ThoiGianKT = '2025-03-10 08:45:00' WHERE MaPD = 'PD0001';",
          },
        ],
      },
      {
        id: 'HC14_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK miền giá trị',
        targetTables: ['PHONGHOP'],
        strictNull: false,
        title: "Ràng buộc loại phòng họp ('Nhỏ', 'Trung bình', 'Hội thảo', 'Studio')",
        prompt: "Loại phòng họp (LoaiPH) chỉ nhận một trong các giá trị ‘Nhỏ’, ‘Trung bình’, ‘Hội thảo’ hoặc ‘Studio’.",
        starterSql: '',
        solutionSql: `ALTER TABLE PHONGHOP
ADD CONSTRAINT CK_PHONGHOP_LoaiPH CHECK (LoaiPH IN (N'Nhỏ', N'Trung bình', N'Hội thảo', N'Studio'));`,
        hint: "Dùng CHECK (LoaiPH IN (N'Nhỏ', N'Trung bình', N'Hội thảo', N'Studio')) trên bảng PHONGHOP.",
        trapWarning: "Kiểm tra kỹ chính tả từng giá trị tiếng Việt có dấu ('Nhỏ', 'Trung bình', 'Hội thảo') và chữ 'Studio'.",
        checkTests: [
          { name: "Chấp nhận LoaiPH = 'Nhỏ'", sql: "INSERT INTO PHONGHOP VALUES ('PH901', 'CS01', N'Test Nhỏ', N'Nhỏ', 4, 150000);" },
          { name: "Chấp nhận LoaiPH = 'Trung bình'", sql: "INSERT INTO PHONGHOP VALUES ('PH902', 'CS01', N'Test TB', N'Trung bình', 12, 250000);" },
          { name: "Chấp nhận LoaiPH = 'Hội thảo'", sql: "INSERT INTO PHONGHOP VALUES ('PH903', 'CS01', N'Test HT', N'Hội thảo', 40, 500000);" },
          { name: "Chấp nhận LoaiPH = 'Studio'", sql: "INSERT INTO PHONGHOP VALUES ('PH904', 'CS01', N'Test ST', N'Studio', 8, 400000);" },
          { name: "Chặn LoaiPH = 'Lớn' (ngoài danh mục)", sql: "INSERT INTO PHONGHOP VALUES ('PH905', 'CS01', N'Test Sai', N'Lớn', 30, 350000);" },
          { name: "Chặn UPDATE LoaiPH = 'VIP' trên PH01", sql: "UPDATE PHONGHOP SET LoaiPH = N'VIP' WHERE MaPH = 'PH01';" },
        ],
      },
      {
        id: 'HC14_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER chống trùng lịch',
        title: 'Trigger INSERT/UPDATE PHIEUDAT: Chống chồng lấn khung giờ trên cùng phòng họp',
        prompt:
          'Tại cùng một thời điểm, một phòng họp không được phép có hai phiếu đặt chưa bị hủy (TrangThaiPD khác ‘Đã hủy’) có khung thời gian [ThoiGianBD, ThoiGianKT] chồng lấn lên nhau. Hãy viết trigger cho thao tác thêm mới hoặc sửa một phiếu đặt phòng.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_PHIEUDAT_ChongLan
ON PHIEUDAT
FOR INSERT, UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN PHIEUDAT p
            ON i.MaPH = p.MaPH
           AND i.MaPD <> p.MaPD
        WHERE i.TrangThaiPD <> N'Đã hủy'
          AND p.TrangThaiPD <> N'Đã hủy'
          AND i.ThoiGianBD < p.ThoiGianKT
          AND i.ThoiGianKT > p.ThoiGianBD
    )
    BEGIN
        RAISERROR(N'Phòng họp đã có phiếu đặt trùng khung thời gian!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: "Kết INSERTED i với PHIEUDAT p theo cùng MaPH và khác mã phiếu (i.MaPD <> p.MaPD), cả hai đều khác N'Đã hủy' và thỏa mãn điều kiện giao khoảng thời gian: i.ThoiGianBD < p.ThoiGianKT AND i.ThoiGianKT > p.ThoiGianBD.",
        trapWarning:
          "3 bẫy kinh điển: (1) Quên i.MaPD <> p.MaPD sẽ làm phiếu tự xung đột với chính nó; (2) Dùng <= và >= sẽ chặn nhầm 2 ca nối tiếp nhau (08:00-10:00 và 10:00-12:00); (3) Quên lọc cả i.TrangThaiPD <> N'Đã hủy' lẫn p.TrangThaiPD <> N'Đã hủy'.",
        triggerTests: [
          {
            name: 'Biên nối tiếp hợp lệ: PH01 có PD0001 (08:00-10:00), thêm ngay ca kế tiếp 10:00-12:00 -> CHẤP NHẬN',
            category: 'Biên tiếp giáp hợp lệ',
            actions: [
              "INSERT INTO PHIEUDAT VALUES ('PD9001', 'KH04', 'PH01', '2025-03-10 10:00:00', '2025-03-10 12:00:00', 1000000, 0, 1000000, N'Đã xác nhận');",
            ],
          },
          {
            name: 'Cùng khung giờ nhưng KHÁC phòng (PH02 lúc 08:30-10:30 ngày 10/03) -> CHẤP NHẬN',
            category: 'Khác phòng hợp lệ',
            actions: [
              "INSERT INTO PHIEUDAT VALUES ('PD9002', 'KH04', 'PH02', '2025-03-10 08:30:00', '2025-03-10 10:30:00', 800000, 0, 800000, N'Đã xác nhận');",
            ],
          },
          {
            name: "Trùng giờ với phiếu 'Đã hủy' (PD0005 trên PH04 lúc 08:00-10:00 ngày 01/05) -> CHẤP NHẬN",
            category: 'Bỏ qua phiếu đã hủy',
            actions: [
              "INSERT INTO PHIEUDAT VALUES ('PD9003', 'KH01', 'PH04', '2025-05-01 08:30:00', '2025-05-01 09:30:00', 150000, 0, 150000, N'Đã xác nhận');",
            ],
          },
          {
            name: "Thêm mới phiếu ở trạng thái 'Đã hủy' dù trùng giờ PD0001 -> CHẤP NHẬN",
            category: 'Phiếu mới đã hủy',
            actions: [
              "INSERT INTO PHIEUDAT VALUES ('PD9004', 'KH03', 'PH01', '2025-03-10 08:30:00', '2025-03-10 09:30:00', 500000, 0, 500000, N'Đã hủy');",
            ],
          },
          {
            name: 'INSERT chồng lấn một phần trên PH01 (09:00-11:00 đè lên PD0001 08:00-10:00) -> ROLLBACK',
            category: 'Chồng lấn một phần',
            actions: [
              "INSERT INTO PHIEUDAT VALUES ('PD9005', 'KH04', 'PH01', '2025-03-10 09:00:00', '2025-03-10 11:00:00', 1000000, 0, 1000000, N'Đã xác nhận');",
            ],
          },
          {
            name: 'INSERT lọt thỏm bên trong khung giờ PD0003 trên PH03 (09:00-10:00 nằm trong 08:00-11:00) -> ROLLBACK',
            category: 'Chồng lấn bao hàm',
            actions: [
              "INSERT INTO PHIEUDAT VALUES ('PD9006', 'KH01', 'PH03', '2025-04-15 09:00:00', '2025-04-15 10:00:00', 450000, 0, 450000, N'Đã xác nhận');",
            ],
          },
          {
            name: 'UPDATE hợp lệ trên chính PD0001 (dịch sang 08:00-11:00 không đụng ai -> kiểm tra i.MaPD <> p.MaPD)',
            category: 'UPDATE tự không xung đột',
            actions: [
              "UPDATE PHIEUDAT SET ThoiGianKT = '2025-03-10 11:00:00' WHERE MaPD = 'PD0001';",
            ],
          },
          {
            name: "UPDATE khôi phục phiếu 'Đã hủy' PD0005 thành 'Đã xác nhận' sau khi có phiếu mới chiếm slot -> ROLLBACK",
            category: 'UPDATE gây trùng lịch',
            actions: [
              "INSERT INTO PHIEUDAT VALUES ('PD9007', 'KH01', 'PH04', '2025-05-01 08:00:00', '2025-05-01 10:00:00', 300000, 0, 300000, N'Đã xác nhận');",
              "UPDATE PHIEUDAT SET TrangThaiPD = N'Đã xác nhận' WHERE MaPD = 'PD0005';",
            ],
          },
          {
            name: 'Batch đa dòng tự chồng lấn nhau trên cùng PH01 (14:00-16:00 và 15:00-17:00) -> ROLLBACK toàn bộ',
            category: 'Đa dòng tự xung đột',
            actions: [
              "INSERT INTO PHIEUDAT VALUES ('PD9008', 'KH01', 'PH01', '2025-09-20 14:00:00', '2025-09-20 16:00:00', 1000000, 0, 1000000, N'Đã xác nhận'), ('PD9009', 'KH02', 'PH01', '2025-09-20 15:00:00', '2025-09-20 17:00:00', 1000000, 0, 1000000, N'Đã xác nhận');",
            ],
          },
        ],
      },
      {
        id: 'HC14_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN nhiều bảng',
        ordered: false,
        title: "Phiếu đặt Hoàn thành 2025 của Startup tại Tp.HCM có tiền thiết bị > tiền phòng",
        prompt:
          'Liệt kê các phiếu đặt (mã phiếu, tên khách hàng, tên phòng, số giờ đặt) có trạng thái ‘Hoàn thành’ trong năm 2025 của loại khách hàng ‘Startup’ tại các cơ sở thuộc thành phố ‘Tp.HCM’, có tổng tiền thiết bị lớn hơn tiền phòng.',
        starterSql: '',
        solutionSql: `SELECT pd.MaPD, kh.TenKH, ph.TenPH, DATEDIFF(HOUR, pd.ThoiGianBD, pd.ThoiGianKT) AS SoGioDat
FROM PHIEUDAT pd
JOIN KHACHHANG kh ON pd.MaKH = kh.MaKH
JOIN PHONGHOP ph ON pd.MaPH = ph.MaPH
JOIN COSO cs ON ph.MaCS = cs.MaCS
WHERE pd.TrangThaiPD = N'Hoàn thành'
  AND YEAR(pd.ThoiGianBD) = 2025
  AND kh.LoaiKH = N'Startup'
  AND cs.ThanhPho = N'Tp.HCM'
  AND pd.TienThietBi > pd.TienPhong;`,
        hint: "Kết 4 bảng PHIEUDAT - KHACHHANG - PHONGHOP - COSO, lọc đủ 5 điều kiện và tính số giờ bằng DATEDIFF(HOUR, pd.ThoiGianBD, pd.ThoiGianKT).",
        trapWarning:
          "Chú ý 'lớn hơn tiền phòng' là dấu > (không lấy các phiếu có TienThietBi = TienPhong) và kiểm tra đúng chính tả thành phố N'Tp.HCM'.",
      },
      {
        id: 'HC14_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Tập hợp (INTERSECT & EXCEPT)',
        ordered: false,
        title: "Khách hàng năm 2025 đặt cả 'Hội thảo' và 'Studio', chưa từng bị 'Đã hủy'",
        prompt:
          'Tìm các khách hàng (mã, tên khách hàng) trong năm 2025 đã từng đặt cả hai loại phòng ‘Hội thảo’ và ‘Studio’ nhưng chưa từng có phiếu đặt nào bị ‘Đã hủy’.',
        starterSql: '',
        solutionSql: `SELECT kh.MaKH, kh.TenKH
FROM KHACHHANG kh
JOIN PHIEUDAT pd ON kh.MaKH = pd.MaKH
JOIN PHONGHOP ph ON pd.MaPH = ph.MaPH
WHERE YEAR(pd.ThoiGianBD) = 2025
  AND ph.LoaiPH = N'Hội thảo'
INTERSECT
SELECT kh.MaKH, kh.TenKH
FROM KHACHHANG kh
JOIN PHIEUDAT pd ON kh.MaKH = pd.MaKH
JOIN PHONGHOP ph ON pd.MaPH = ph.MaPH
WHERE YEAR(pd.ThoiGianBD) = 2025
  AND ph.LoaiPH = N'Studio'
EXCEPT
SELECT kh.MaKH, kh.TenKH
FROM KHACHHANG kh
JOIN PHIEUDAT pd ON kh.MaKH = pd.MaKH
WHERE pd.TrangThaiPD = N'Đã hủy';`,
        hint: "Kết hợp INTERSECT giữa nhánh đặt phòng 'Hội thảo' năm 2025 và nhánh đặt 'Studio' năm 2025, rồi EXCEPT đi các khách hàng từng có phiếu TrangThaiPD = N'Đã hủy'.",
        trapWarning:
          "Không đặt WHERE pd.TrangThaiPD <> N'Đã hủy' bên trong truy vấn tìm Hội thảo/Studio mà quên EXCEPT, vì khách có 2 phiếu Hoàn thành và 1 phiếu Đã hủy riêng lẻ vẫn sẽ lọt qua!",
      },
      {
        id: 'HC14_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Phép chia theo từng cha',
        ordered: false,
        title: "Cơ sở mà TẤT CẢ phòng 'Hội thảo' của cơ sở đó đều đã đặt 'Hoàn thành' năm 2025",
        prompt:
          'Tìm các cơ sở (mã, tên cơ sở) mà trong năm 2025 tất cả các phòng họp thuộc loại ‘Hội thảo’ của cơ sở đó đều đã từng được đặt ít nhất 1 lần (với trạng thái ‘Hoàn thành’).',
        starterSql: '',
        solutionSql: `SELECT cs.MaCS, cs.TenCS
FROM COSO cs
WHERE EXISTS (
    SELECT 1
    FROM PHONGHOP ph0
    WHERE ph0.MaCS = cs.MaCS
      AND ph0.LoaiPH = N'Hội thảo'
)
  AND NOT EXISTS (
      SELECT 1
      FROM PHONGHOP ph
      WHERE ph.MaCS = cs.MaCS
        AND ph.LoaiPH = N'Hội thảo'
        AND NOT EXISTS (
            SELECT 1
            FROM PHIEUDAT pd
            WHERE pd.MaPH = ph.MaPH
              AND pd.TrangThaiPD = N'Hoàn thành'
              AND YEAR(pd.ThoiGianBD) = 2025
        )
  );`,
        hint: "Phép chia theo từng cơ sở: đảm bảo cơ sở CÓ ít nhất 1 phòng 'Hội thảo' (EXISTS), và KHÔNG TỒN TẠI phòng 'Hội thảo' nào của cơ sở đó mà chưa có phiếu 'Hoàn thành' trong năm 2025.",
        trapWarning:
          'Bẫy chân lý rỗng (vacuous truth): cơ sở KHÔNG có phòng Hội thảo nào sẽ tự động thỏa mãn NOT EXISTS nếu bạn quên điều kiện AND EXISTS (...) ở phía trên!',
      },
      {
        id: 'HC14_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'LEFT JOIN & COUNT(DISTINCT)',
        ordered: false,
        title: 'Thống kê số phòng, tổng số giờ hoàn thành và doanh thu năm 2025 theo loại phòng',
        prompt:
          'Với mỗi loại phòng họp (LoaiPH), hãy cho biết số lượng phòng hiện có, tổng số giờ đã sử dụng hoàn thành và tổng doanh thu (TongTienTT) trong năm 2025 (tránh nhân bản dòng). Thông tin hiển thị: Loại phòng, số phòng, tổng số giờ, tổng doanh thu.',
        starterSql: '',
        solutionSql: `SELECT
    ph.LoaiPH,
    COUNT(DISTINCT ph.MaPH) AS SoPhong,
    ISNULL(SUM(DATEDIFF(HOUR, pd.ThoiGianBD, pd.ThoiGianKT)), 0) AS TongSoGio,
    ISNULL(SUM(pd.TongTienTT), 0) AS TongDoanhThu
FROM PHONGHOP ph
LEFT JOIN PHIEUDAT pd
    ON ph.MaPH = pd.MaPH
   AND pd.TrangThaiPD = N'Hoàn thành'
   AND YEAR(pd.ThoiGianBD) = 2025
GROUP BY ph.LoaiPH;`,
        hint: "LEFT JOIN PHONGHOP sang PHIEUDAT với điều kiện TrangThaiPD = N'Hoàn thành' AND YEAR(ThoiGianBD) = 2025 đặt trong ON; dùng COUNT(DISTINCT ph.MaPH) để không nhân bản số phòng và ISNULL(..., 0) cho 2 tổng.",
        trapWarning:
          'Nếu đếm COUNT(ph.MaPH) thay vì COUNT(DISTINCT ph.MaPH), một phòng có 3 phiếu đặt sẽ bị đếm thành 3 phòng! Và nếu đưa điều kiện trạng thái/năm xuống WHERE sẽ làm mất loại phòng chưa có lượt Hoàn thành năm 2025.',
      },
      {
        id: 'HC14_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Top-1 đồng hạng theo Cơ sở',
        ordered: false,
        title: 'Khách hàng có tổng tiền thanh toán Hoàn thành 2025 cao nhất tại từng cơ sở',
        prompt:
          'Với mỗi cơ sở, tìm khách hàng (mã khách hàng, tên khách hàng, tổng tiền) có tổng tiền thanh toán (TongTienTT) của các phiếu ‘Hoàn thành’ trong năm 2025 cao nhất tại cơ sở đó.',
        starterSql: '',
        solutionSql: `WITH ChiTieuCoSo AS (
    SELECT
        ph.MaCS,
        kh.MaKH,
        kh.TenKH,
        SUM(pd.TongTienTT) AS TongTien,
        RANK() OVER (PARTITION BY ph.MaCS ORDER BY SUM(pd.TongTienTT) DESC) AS rnk
    FROM PHONGHOP ph
    JOIN PHIEUDAT pd ON ph.MaPH = pd.MaPH
    JOIN KHACHHANG kh ON pd.MaKH = kh.MaKH
    WHERE pd.TrangThaiPD = N'Hoàn thành'
      AND YEAR(pd.ThoiGianBD) = 2025
    GROUP BY ph.MaCS, kh.MaKH, kh.TenKH
)
SELECT MaKH, TenKH, TongTien
FROM ChiTieuCoSo
WHERE rnk = 1;`,
        hint: "Tính SUM(pd.TongTienTT) theo (ph.MaCS, kh.MaKH, kh.TenKH) cho phiếu 'Hoàn thành' năm 2025, xếp hạng bằng RANK() OVER (PARTITION BY ph.MaCS ORDER BY SUM(pd.TongTienTT) DESC) rồi lấy rnk = 1. Xuất 3 cột: MaKH, TenKH, TongTien.",
        trapWarning:
          'Bộ dữ liệu ẩn có 2 khách hàng đồng hạng tổng tiền cao nhất tại cùng 1 cơ sở — bắt buộc dùng RANK() (hoặc subquery >= ALL theo cùng MaCS), không được dùng ROW_NUMBER()!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC15 — QLNT: QUẢN LÝ NÔNG TRẠI CÔNG NGHỆ CAO VÀ PHÂN PHỐI
  // =========================================================================
  {
    id: 'HC15',
    code: 'ĐỀ HC15',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý nông trại công nghệ cao và phân phối',
    dbName: 'QLNT',
    highlights: [
      'CHECK kéo theo (Organic/GlobalGAP => DonGiaKg >= 50,000) & DienTichHa > 0',
      'Trigger UPDATE dây chuyền trên NONGSAN chỉ cập nhật đơn Đang giao',
      'Đại lý CHỈ thu mua Organic trong năm 2025 (EXCEPT)',
      'Phép chia nông sản Trái cây Thủy canh trong đơn Xuất khẩu 11/2025',
      'Chống Fan-Trap 3 nhánh & So sánh AVG theo từng NhomNS',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC15_QLNT.pdf',
    schema: {
      id: 'QLNT',
      name: 'Quản lý nông trại công nghệ cao và phân phối (QLNT)',
      shortName: 'QL Nông trại',
      description:
        'Lưu trữ thông tin khu canh tác nhà kính, kỹ sư nông nghiệp phụ trách, danh mục nông sản, đại lý thu mua, đơn xuất hàng và chi tiết lô nông sản xuất bán.',
      leafTables: ['CHITIETXUAT', 'DONXUAT'],
      derivedColumns: ['TongTien', 'ThanhTien'],
      tables: [
        {
          name: 'KHUCANHTAC',
          description: 'Lưu trữ thông tin Khu canh tác nhà kính',
          columns: [
            { name: 'MaKhu', type: 'char(5)', pk: true, desc: 'Mã khu canh tác' },
            { name: 'TenKhu', type: 'nvarchar(50)', desc: 'Tên khu nhà kính' },
            { name: 'CongNghe', type: 'nvarchar(30)', desc: 'Công nghệ (Thủy canh, Khí canh, Hữu cơ)' },
            { name: 'DienTichHa', type: 'float', desc: 'Diện tích canh tác (hecta)' },
          ],
        },
        {
          name: 'KYSU',
          description: 'Lưu trữ thông tin Kỹ sư nông nghiệp phụ trách',
          columns: [
            { name: 'MaKS', type: 'char(5)', pk: true, desc: 'Mã kỹ sư' },
            { name: 'HoTenKS', type: 'nvarchar(50)', desc: 'Họ tên kỹ sư' },
            { name: 'ChuyenNganh', type: 'nvarchar(50)', desc: 'Chuyên ngành (Trồng trọt, Bảo vệ thực vật, Tự động hóa)' },
            { name: 'MaKhu', type: 'char(5)', fk: 'KHUCANHTAC(MaKhu)', desc: 'Mã khu canh tác phụ trách chính' },
          ],
        },
        {
          name: 'NONGSAN',
          description: 'Lưu trữ thông tin Sản phẩm nông sản thu hoạch',
          columns: [
            { name: 'MaNS', type: 'char(5)', pk: true, desc: 'Mã nông sản' },
            { name: 'TenNS', type: 'nvarchar(50)', desc: 'Tên nông sản (Dưa lưới, Dâu tây, Cà chua bi,...)' },
            { name: 'NhomNS', type: 'nvarchar(30)', desc: 'Nhóm nông sản (Rau ăn lá, Trái cây, Củ quả)' },
            { name: 'TieuChuan', type: 'nvarchar(20)', desc: 'Tiêu chuẩn (VietGAP, GlobalGAP, Organic)' },
            { name: 'MaKhu', type: 'char(5)', fk: 'KHUCANHTAC(MaKhu)', desc: 'Mã khu canh tác sản xuất' },
            { name: 'DonGiaKg', type: 'money', desc: 'Đơn giá xuất xưởng mỗi kg (VNĐ)' },
          ],
        },
        {
          name: 'DAILY',
          description: 'Lưu trữ thông tin Đại lý / Siêu thị thu mua',
          columns: [
            { name: 'MaDL', type: 'char(5)', pk: true, desc: 'Mã đại lý' },
            { name: 'TenDL', type: 'nvarchar(100)', desc: 'Tên đại lý / Chuỗi siêu thị' },
            { name: 'KhuVuc', type: 'nvarchar(30)', desc: 'Khu vực phân phối (Miền Bắc, Miền Trung, Miền Nam)' },
            { name: 'HangDL', type: 'nvarchar(20)', desc: 'Hạng đại lý (Cấp 1, Cấp 2, Xuất khẩu)' },
          ],
        },
        {
          name: 'DONXUAT',
          description: 'Lưu trữ thông tin Đơn xuất bán nông sản',
          columns: [
            { name: 'MaDX', type: 'char(6)', pk: true, desc: 'Mã đơn xuất hàng' },
            { name: 'MaDL', type: 'char(5)', fk: 'DAILY(MaDL)', desc: 'Mã đại lý thu mua' },
            { name: 'MaKS', type: 'char(5)', fk: 'KYSU(MaKS)', desc: 'Mã kỹ sư kiểm định chất lượng xuất kho' },
            { name: 'NgayXuat', type: 'smalldatetime', desc: 'Ngày xuất hàng' },
            { name: 'TongTien', type: 'money', desc: 'Tổng giá trị đơn xuất (VNĐ)' },
            { name: 'TrangThaiDX', type: 'nvarchar(20)', desc: 'Trạng thái (Đang giao, Đã nhận, Bị trả lại)' },
          ],
        },
        {
          name: 'CHITIETXUAT',
          description: 'Lưu trữ thông tin chi tiết lô nông sản trong đơn xuất',
          columns: [
            { name: 'MaDX', type: 'char(6)', pk: true, fk: 'DONXUAT(MaDX)', desc: 'Mã đơn xuất hàng' },
            { name: 'MaNS', type: 'char(5)', pk: true, fk: 'NONGSAN(MaNS)', desc: 'Mã nông sản' },
            { name: 'SoKg', type: 'float', desc: 'Khối lượng xuất (kg)' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền lô nông sản' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE KHUCANHTAC (
    MaKhu char(5) PRIMARY KEY,
    TenKhu nvarchar(50),
    CongNghe nvarchar(30),
    DienTichHa float
);

CREATE TABLE KYSU (
    MaKS char(5) PRIMARY KEY,
    HoTenKS nvarchar(50),
    ChuyenNganh nvarchar(50),
    MaKhu char(5),
    FOREIGN KEY (MaKhu) REFERENCES KHUCANHTAC(MaKhu)
);

CREATE TABLE NONGSAN (
    MaNS char(5) PRIMARY KEY,
    TenNS nvarchar(50),
    NhomNS nvarchar(30),
    TieuChuan nvarchar(20),
    MaKhu char(5),
    DonGiaKg money,
    FOREIGN KEY (MaKhu) REFERENCES KHUCANHTAC(MaKhu)
);

CREATE TABLE DAILY (
    MaDL char(5) PRIMARY KEY,
    TenDL nvarchar(100),
    KhuVuc nvarchar(30),
    HangDL nvarchar(20)
);

CREATE TABLE DONXUAT (
    MaDX char(6) PRIMARY KEY,
    MaDL char(5),
    MaKS char(5),
    NgayXuat smalldatetime,
    TongTien money,
    TrangThaiDX nvarchar(20),
    FOREIGN KEY (MaDL) REFERENCES DAILY(MaDL),
    FOREIGN KEY (MaKS) REFERENCES KYSU(MaKS)
);

CREATE TABLE CHITIETXUAT (
    MaDX char(6),
    MaNS char(5),
    SoKg float,
    ThanhTien money,
    PRIMARY KEY (MaDX, MaNS),
    FOREIGN KEY (MaDX) REFERENCES DONXUAT(MaDX),
    FOREIGN KEY (MaNS) REFERENCES NONGSAN(MaNS)
);`,
      sampleSeedSql: `INSERT INTO KHUCANHTAC VALUES
  ('KH01', N'Nhà kính A1', N'Thủy canh', 2.5),
  ('KH02', N'Nhà kính B2', N'Khí canh', 1.8),
  ('KH03', N'Vườn hữu cơ C1', N'Hữu cơ', 3.2);

INSERT INTO KYSU VALUES
  ('KS01', N'Nguyễn Thành Đạt', N'Bảo vệ thực vật', 'KH01'),
  ('KS02', N'Trần Ngọc Ánh', N'Trồng trọt', 'KH01'),
  ('KS03', N'Lê Minh Quân', N'Bảo vệ thực vật', 'KH02'),
  ('KS04', N'Phạm Thu Hà', N'Tự động hóa', 'KH03');

INSERT INTO NONGSAN VALUES
  ('NS01', N'Dưa lưới Nhật', N'Trái cây', N'Organic', 'KH01', 80000),
  ('NS02', N'Dâu tây Hàn Quốc', N'Trái cây', N'GlobalGAP', 'KH01', 120000),
  ('NS03', N'Xà lách thủy tinh', N'Rau ăn lá', N'VietGAP', 'KH01', 35000),
  ('NS04', N'Cải xoăn Kale', N'Rau ăn lá', N'Organic', 'KH02', 60000),
  ('NS05', N'Cà chua bi mật', N'Củ quả', N'Organic', 'KH03', 70000),
  ('NS06', N'Ớt chuông Đà Lạt', N'Củ quả', N'VietGAP', 'KH03', 45000);

INSERT INTO DAILY VALUES
  ('DL01', N'Co.opmart Miền Nam', N'Miền Nam', N'Cấp 1'),
  ('DL02', N'VietFresh Export', N'Miền Nam', N'Xuất khẩu'),
  ('DL03', N'Organic Life Store', N'Miền Bắc', N'Xuất khẩu'),
  ('DL04', N'Bách Hóa Miền Trung', N'Miền Trung', N'Cấp 2');

INSERT INTO DONXUAT VALUES
  ('DX0001', 'DL02', 'KS01', '2025-11-05', 28000000, N'Đã nhận'),
  ('DX0002', 'DL03', 'KS03', '2025-11-18', 15000000, N'Đã nhận'),
  ('DX0003', 'DL01', 'KS02', '2025-06-10', 12250000, N'Đã nhận'),
  ('DX0004', 'DL02', 'KS02', '2025-08-20', 14000000, N'Đang giao'),
  ('DX0005', 'DL04', 'KS04', '2025-09-12', 10000000, N'Đang giao'),
  ('DX0006', 'DL01', 'KS01', '2025-10-01', 6000000, N'Bị trả lại'),
  ('DX0007', 'DL03', 'KS01', '2024-11-10', 4500000, N'Đã nhận'),
  ('DX0008', 'DL04', 'KS03', '2025-07-15', 2100000, N'Đã nhận');

INSERT INTO CHITIETXUAT VALUES
  ('DX0001', 'NS01', 200, 16000000),
  ('DX0001', 'NS02', 100, 12000000),
  ('DX0002', 'NS01', 100, 8000000),
  ('DX0002', 'NS05', 100, 7000000),
  ('DX0003', 'NS03', 100, 3500000),
  ('DX0003', 'NS04', 50, 3000000),
  ('DX0003', 'NS05', 50, 3500000),
  ('DX0003', 'NS06', 50, 2250000),
  ('DX0004', 'NS01', 100, 8000000),
  ('DX0004', 'NS04', 100, 6000000),
  ('DX0005', 'NS01', 50, 4000000),
  ('DX0005', 'NS02', 50, 6000000),
  ('DX0006', 'NS01', 75, 6000000),
  ('DX0007', 'NS06', 100, 4500000),
  ('DX0008', 'NS03', 60, 2100000);`,
      hiddenSeedSql: `INSERT INTO KHUCANHTAC VALUES
  ('KH01', N'Nhà kính A1', N'Thủy canh', 2.5),
  ('KH02', N'Nhà kính B2', N'Khí canh', 1.8),
  ('KH03', N'Vườn hữu cơ C1', N'Hữu cơ', 3.2),
  ('KH04', N'Nhà kính D4', N'Thủy canh', 1.0);

INSERT INTO KYSU VALUES
  ('KS01', N'Nguyễn Thành Đạt', N'Bảo vệ thực vật', 'KH01'),
  ('KS02', N'Trần Ngọc Ánh', N'Trồng trọt', 'KH01'),
  ('KS03', N'Lê Minh Quân', N'Bảo vệ thực vật', 'KH02'),
  ('KS04', N'Phạm Thu Hà', N'Tự động hóa', 'KH03'),
  ('KS05', N'Võ Quốc Huy', N'Bảo vệ thực vật', 'KH04');

INSERT INTO NONGSAN VALUES
  -- Trái cây: NS01 (300kg), NS02 (200kg = ĐÚNG AVG -> bẫy >= ở Q3.5), NS07 (100kg) -> AVG = 200 -> NS01 thắng!
  ('NS01', N'Dưa lưới Nhật', N'Trái cây', N'Organic', 'KH01', 80000),
  ('NS02', N'Dâu tây Hàn Quốc', N'Trái cây', N'GlobalGAP', 'KH01', 120000),
  ('NS07', N'Nho mẫu đơn', N'Trái cây', N'Organic', 'KH02', 150000),
  -- Rau ăn lá: NS03 (20kg), NS04 (60kg) -> AVG = 40 -> NS04 (60kg < AVG toàn farm!) thắng -> bắt lỗi AVG toàn bảng ở Q3.5!
  ('NS03', N'Xà lách thủy tinh', N'Rau ăn lá', N'Organic', 'KH01', 55000),
  ('NS04', N'Cải xoăn Kale', N'Rau ăn lá', N'Organic', 'KH02', 60000),
  -- Củ quả: NS05 (500kg), NS06 (100kg), NS09 (0kg chưa xuất Đã nhận 2025 -> thắng tuyệt đối NS05 kể cả tính hay không tính 0kg!)
  ('NS05', N'Cà chua bi mật', N'Củ quả', N'Organic', 'KH03', 70000),
  ('NS06', N'Ớt chuông Đà Lạt', N'Củ quả', N'VietGAP', 'KH03', 45000),
  ('NS08', N'Dưa leo Nhật', N'Củ quả', N'VietGAP', 'KH03', 30000),
  ('NS09', N'Củ cải đỏ', N'Củ quả', N'Organic', 'KH04', 50000);

INSERT INTO DAILY VALUES
  ('DL01', N'Co.opmart Miền Nam', N'Miền Nam', N'Cấp 1'),
  ('DL02', N'VietFresh Export', N'Miền Nam', N'Xuất khẩu'),
  ('DL03', N'Organic Life Store', N'Miền Bắc', N'Xuất khẩu'),
  ('DL04', N'Bách Hóa Miền Trung', N'Miền Trung', N'Cấp 2'),
  ('DL05', N'GreenBio Market', N'Miền Nam', N'Xuất khẩu'),
  ('DL06', N'EcoFarm Pending', N'Miền Bắc', N'Cấp 1');

INSERT INTO DONXUAT VALUES
  -- 3 đơn mục tiêu Q3.3 (Đã nhận + Xuất khẩu + 11/2025): DX0001, DX0002, DX0003
  ('DX0001', 'DL02', 'KS01', '2025-11-02', 31325000, N'Đã nhận'),
  ('DX0002', 'DL03', 'KS03', '2025-11-12', 20275000, N'Đã nhận'),
  ('DX0003', 'DL05', 'KS05', '2025-11-25', 22275000, N'Đã nhận'),
  -- Đơn bẫy Q3.3: Đang giao 11/2025 Xuất khẩu (KHÔNG chứa NS01)
  ('DX0004', 'DL02', 'KS01', '2025-11-28', 12000000, N'Đang giao'),
  -- Đơn bẫy Q3.3: Đã nhận 11/2025 nhưng Cấp 1 (chứa NS02 để tổng đơn 11/2025 của NS02 = 3!)
  ('DX0005', 'DL01', 'KS02', '2025-11-20', 11700000, N'Đã nhận'),
  -- Đơn bẫy Q3.3: Đã nhận Xuất khẩu nhưng tháng 10/2025
  ('DX0006', 'DL03', 'KS01', '2025-10-15', 35000000, N'Đã nhận'),
  -- Đơn 2024 của DL03 có VietGAP (bẫy quên lọc năm 2025 ở EXCEPT Q3.2!)
  ('DX0007', 'DL03', 'KS01', '2024-11-10', 3000000, N'Đã nhận'),
  -- Đơn 2025 Đã nhận cho DL04 (Cấp 2) gồm NS06 (100kg) + NS04 (60kg)
  ('DX0008', 'DL04', 'KS04', '2025-06-15', 8100000, N'Đã nhận'),
  -- Đơn bẫy Q3.2: DL06 chỉ có đơn Đang giao Organic 2025 (0 đơn Đã nhận!) + chứa NS09 (KH04 -> KH04 có 0kg Đã nhận 2025!)
  ('DX0009', 'DL06', 'KS05', '2025-09-10', 5000000, N'Đang giao'),
  -- Đơn Bị trả lại của DL01 năm 2025 (bẫy quên lọc Đã nhận ở Q3.4/Q3.5)
  ('DX0010', 'DL01', 'KS03', '2025-08-05', 4500000, N'Bị trả lại'),
  -- Đơn 2025 Đã nhận của DL05 (chỉ Organic) thêm NS01 để đạt đúng 300kg
  ('DX0011', 'DL05', 'KS02', '2025-05-10', 4000000, N'Đã nhận');

INSERT INTO CHITIETXUAT VALUES
  -- DX0001 (DL02, Xuất khẩu, 11/2025, Đã nhận): NS01(100), NS02(100), NS07(50), NS03(5) -> 8M + 12M + 7.5M + 0.275M? Wait: fix exact sums below!
  ('DX0001', 'NS01', 100, 8000000),
  ('DX0001', 'NS02', 120, 14400000),
  ('DX0001', 'NS07', 50, 7500000),
  ('DX0001', 'NS03', 10, 550000),
  ('DX0001', 'NS08', 29.1666667, 875000),
  -- DX0002 (DL03, Xuất khẩu, 11/2025, Đã nhận - CHỈ Organic): NS01(100), NS07(25), NS03(5), NS05(117.5 -> keep clean integers!)
  ('DX0002', 'NS01', 100, 8000000),
  ('DX0002', 'NS07', 25, 3750000),
  ('DX0002', 'NS03', 5, 275000),
  ('DX0002', 'NS05', 117.8571429, 8250000),
  -- DX0003 (DL05, Xuất khẩu, 11/2025, Đã nhận - CHỈ Organic): NS01(50), NS07(25), NS03(5), NS05(203.57 -> clean!)
  ('DX0003', 'NS01', 50, 4000000),
  ('DX0003', 'NS07', 25, 3750000),
  ('DX0003', 'NS03', 5, 275000),
  ('DX0003', 'NS05', 203.5714286, 14250000),
  -- DX0004 (Đang giao): NS02(100)
  ('DX0004', 'NS02', 100, 12000000),
  -- DX0005 (Cấp 1, 11/2025, Đã nhận): NS02(80), NS08(70) -> 9.6M + 2.1M = 11.7M
  ('DX0005', 'NS02', 80, 9600000),
  ('DX0005', 'NS08', 70, 2100000),
  -- DX0006 (DL03, 10/2025, Đã nhận - CHỈ Organic): NS05(500 - 321.42857...)
  ('DX0006', 'NS05', 500, 35000000),
  -- DX0007 (DL03, 2024): NS08(100) = 3M
  ('DX0007', 'NS08', 100, 3000000),
  -- DX0008 (DL04, 2025, Đã nhận): NS06(100 = 4.5M) + NS04(60 = 3.6M) = 8.1M
  ('DX0008', 'NS06', 100, 4500000),
  ('DX0008', 'NS04', 60, 3600000),
  -- DX0009 (DL06, Đang giao): NS09(100 = 5M)
  ('DX0009', 'NS09', 100, 5000000),
  -- DX0010 (DL01, Bị trả lại): NS06(100 = 4.5M)
  ('DX0010', 'NS06', 100, 4500000),
  -- DX0011 (DL05, 05/2025, Đã nhận - CHỈ Organic): NS01(50 = 4M)
  ('DX0011', 'NS01', 50, 4000000);`,
      zeroInjectSql: `INSERT INTO KHUCANHTAC VALUES ('KH901', N'Nhà kính Mở Rộng', N'Hữu cơ', 1.5);
INSERT INTO DAILY VALUES ('DL901', N'Đại lý Mới Chưa Nhập', N'Miền Trung', N'Cấp 2');`,
    },
    questions: [
      {
        id: 'HC15_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý nông trại công nghệ cao và phân phối (QLNT)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLNT gồm 6 quan hệ: KHUCANHTAC, KYSU, NONGSAN, DAILY, DONXUAT và CHITIETXUAT theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính (lưu ý khóa chính tổ hợp trên CHITIETXUAT) và các khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE KHUCANHTAC (
    MaKhu char(5) PRIMARY KEY,
    TenKhu nvarchar(50),
    CongNghe nvarchar(30),
    DienTichHa float
);

CREATE TABLE KYSU (
    MaKS char(5) PRIMARY KEY,
    HoTenKS nvarchar(50),
    ChuyenNganh nvarchar(50),
    MaKhu char(5) FOREIGN KEY REFERENCES KHUCANHTAC(MaKhu)
);

CREATE TABLE NONGSAN (
    MaNS char(5) PRIMARY KEY,
    TenNS nvarchar(50),
    NhomNS nvarchar(30),
    TieuChuan nvarchar(20),
    MaKhu char(5) FOREIGN KEY REFERENCES KHUCANHTAC(MaKhu),
    DonGiaKg money
);

CREATE TABLE DAILY (
    MaDL char(5) PRIMARY KEY,
    TenDL nvarchar(100),
    KhuVuc nvarchar(30),
    HangDL nvarchar(20)
);

CREATE TABLE DONXUAT (
    MaDX char(6) PRIMARY KEY,
    MaDL char(5) FOREIGN KEY REFERENCES DAILY(MaDL),
    MaKS char(5) FOREIGN KEY REFERENCES KYSU(MaKS),
    NgayXuat smalldatetime,
    TongTien money,
    TrangThaiDX nvarchar(20)
);

CREATE TABLE CHITIETXUAT (
    MaDX char(6) FOREIGN KEY REFERENCES DONXUAT(MaDX),
    MaNS char(5) FOREIGN KEY REFERENCES NONGSAN(MaNS),
    SoKg float,
    ThanhTien money,
    PRIMARY KEY (MaDX, MaNS)
);`,
        hint: 'Tạo KHUCANHTAC và DAILY trước; sau đó tạo KYSU, NONGSAN -> DONXUAT -> CHITIETXUAT với PRIMARY KEY (MaDX, MaNS).',
        trapWarning:
          'Chú ý độ dài MaDX là char(6), TenDL là nvarchar(100), DienTichHa và SoKg có kiểu float, và khóa chính tổ hợp (MaDX, MaNS) ở CHITIETXUAT.',
      },
      {
        id: 'HC15_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK kéo theo & 2 bảng',
        targetTables: ['NONGSAN', 'KHUCANHTAC'],
        strictNull: false,
        title: "Ràng buộc Organic/GlobalGAP có DonGiaKg >= 50,000 và DienTichHa > 0",
        prompt:
          'Nếu nông sản đạt tiêu chuẩn ‘Organic’ hoặc ‘GlobalGAP’ thì đơn giá (DonGiaKg) phải từ 50,000 VNĐ trở lên; đồng thời diện tích khu canh tác (DienTichHa) lớn hơn 0.',
        starterSql: '',
        solutionSql: `ALTER TABLE NONGSAN
ADD CONSTRAINT CK_NONGSAN_GiaTieuChuan CHECK (
    TieuChuan NOT IN (N'Organic', N'GlobalGAP') OR DonGiaKg >= 50000
);

ALTER TABLE KHUCANHTAC
ADD CONSTRAINT CK_KHUCANHTAC_DienTich CHECK (DienTichHa > 0);`,
        hint: "Dùng phép kéo theo logic (P => Q tương đương NOT P OR Q): CHECK (TieuChuan NOT IN (N'Organic', N'GlobalGAP') OR DonGiaKg >= 50000) trên NONGSAN và CHECK (DienTichHa > 0) trên KHUCANHTAC.",
        trapWarning:
          "Sai lầm phổ biến nhất là viết TieuChuan IN (N'Organic', N'GlobalGAP') AND DonGiaKg >= 50000 — điều này sẽ chặn luôn nông sản tiêu chuẩn 'VietGAP'! Đồng thời DienTichHa phải > 0 (không phải >= 0).",
        checkTests: [
          {
            name: "Chấp nhận mốc biên Organic có DonGiaKg = 50,000 VNĐ",
            sql: "INSERT INTO NONGSAN VALUES ('NS901', N'Táo hữu cơ', N'Trái cây', N'Organic', 'KH01', 50000);",
          },
          {
            name: "Chấp nhận mốc biên GlobalGAP có DonGiaKg = 50,000 VNĐ",
            sql: "INSERT INTO NONGSAN VALUES ('NS902', N'Xoài xuất khẩu', N'Trái cây', N'GlobalGAP', 'KH01', 50000);",
          },
          {
            name: "Chấp nhận VietGAP có DonGiaKg = 20,000 VNĐ (< 50,000 vẫn hợp lệ!)",
            sql: "INSERT INTO NONGSAN VALUES ('NS903', N'Rau muống', N'Rau ăn lá', N'VietGAP', 'KH01', 20000);",
          },
          {
            name: "Chặn Organic có DonGiaKg = 49,999 VNĐ (< 50,000)",
            sql: "INSERT INTO NONGSAN VALUES ('NS904', N'Dưa lỗi', N'Trái cây', N'Organic', 'KH01', 49999);",
          },
          {
            name: "Chặn GlobalGAP có DonGiaKg = 49,999 VNĐ (< 50,000)",
            sql: "INSERT INTO NONGSAN VALUES ('NS905', N'Dâu lỗi', N'Trái cây', N'GlobalGAP', 'KH01', 49999);",
          },
          {
            name: "Chặn UPDATE hạ giá NS01 (Organic) xuống 40,000 VNĐ",
            sql: "UPDATE NONGSAN SET DonGiaKg = 40000 WHERE MaNS = 'NS01';",
          },
          {
            name: 'Chấp nhận KHUCANHTAC có DienTichHa = 0.05 (> 0)',
            sql: "INSERT INTO KHUCANHTAC VALUES ('KH901', N'Khu nhỏ', N'Thủy canh', 0.05);",
          },
          {
            name: 'Chặn KHUCANHTAC có DienTichHa = 0 (không lớn hơn 0)',
            sql: "INSERT INTO KHUCANHTAC VALUES ('KH902', N'Khu rỗng', N'Thủy canh', 0);",
          },
          {
            name: 'Chặn KHUCANHTAC có DienTichHa = -1.2',
            sql: "INSERT INTO KHUCANHTAC VALUES ('KH903', N'Khu âm', N'Hữu cơ', -1.2);",
          },
        ],
      },
      {
        id: 'HC15_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK miền giá trị',
        targetTables: ['KHUCANHTAC'],
        strictNull: false,
        title: "Ràng buộc công nghệ canh tác ('Thủy canh', 'Khí canh', 'Hữu cơ')",
        prompt: "Công nghệ canh tác (CongNghe) chỉ nhận một trong các giá trị ‘Thủy canh’, ‘Khí canh’ hoặc ‘Hữu cơ’.",
        starterSql: '',
        solutionSql: `ALTER TABLE KHUCANHTAC
ADD CONSTRAINT CK_KHUCANHTAC_CongNghe CHECK (CongNghe IN (N'Thủy canh', N'Khí canh', N'Hữu cơ'));`,
        hint: "Thêm CHECK (CongNghe IN (N'Thủy canh', N'Khí canh', N'Hữu cơ')) trên bảng KHUCANHTAC.",
        trapWarning: "Luôn thêm tiền tố N trước chuỗi Unicode và kiểm tra dấu thanh của 'Thủy canh', 'Khí canh', 'Hữu cơ'.",
        checkTests: [
          { name: "Chấp nhận CongNghe = 'Thủy canh'", sql: "INSERT INTO KHUCANHTAC VALUES ('KH911', N'Test 1', N'Thủy canh', 1.0);" },
          { name: "Chấp nhận CongNghe = 'Khí canh'", sql: "INSERT INTO KHUCANHTAC VALUES ('KH912', N'Test 2', N'Khí canh', 1.5);" },
          { name: "Chấp nhận CongNghe = 'Hữu cơ'", sql: "INSERT INTO KHUCANHTAC VALUES ('KH913', N'Test 3', N'Hữu cơ', 2.0);" },
          { name: "Chặn CongNghe = 'Truyền thống'", sql: "INSERT INTO KHUCANHTAC VALUES ('KH914', N'Test 4', N'Truyền thống', 2.0);" },
          { name: "Chặn UPDATE CongNghe = 'Địa canh' trên KH01", sql: "UPDATE KHUCANHTAC SET CongNghe = N'Địa canh' WHERE MaKhu = 'KH01';" },
        ],
      },
      {
        id: 'HC15_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER UPDATE dây chuyền',
        title: "Trigger UPDATE NONGSAN: Tính lại ThanhTien & TongTien chỉ cho đơn 'Đang giao'",
        prompt:
          'Khi sửa đơn giá xuất xưởng (DonGiaKg) của một nông sản trong bảng NONGSAN, tự động cập nhật lại ThanhTien = SoKg * DonGiaKg trong CHITIETXUAT và cập nhật lại TongTien trong DONXUAT đối với những đơn xuất đang ở trạng thái ‘Đang giao’. Hãy viết trigger cho thao tác sửa đơn giá nông sản.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_NONGSAN_UpdateDonGia
ON NONGSAN
FOR UPDATE
AS
BEGIN
    UPDATE CHITIETXUAT
    SET ThanhTien = SoKg * (
        SELECT i.DonGiaKg
        FROM INSERTED i
        WHERE i.MaNS = CHITIETXUAT.MaNS
    )
    WHERE MaNS IN (SELECT MaNS FROM INSERTED)
      AND MaDX IN (SELECT MaDX FROM DONXUAT WHERE TrangThaiDX = N'Đang giao');

    UPDATE DONXUAT
    SET TongTien = ISNULL((
        SELECT SUM(ct.ThanhTien)
        FROM CHITIETXUAT ct
        WHERE ct.MaDX = DONXUAT.MaDX
    ), 0)
    WHERE TrangThaiDX = N'Đang giao'
      AND MaDX IN (
          SELECT ct.MaDX
          FROM CHITIETXUAT ct
          JOIN INSERTED i ON ct.MaNS = i.MaNS
      );
END;`,
        hint: "Viết Trigger FOR UPDATE trên NONGSAN với 2 bước: (1) UPDATE CHITIETXUAT.ThanhTien = SoKg * i.DonGiaKg chỉ trên các dòng thuộc đơn có TrangThaiDX = N'Đang giao'; (2) UPDATE DONXUAT.TongTien = SUM(ct.ThanhTien) chỉ trên các đơn 'Đang giao' liên quan.",
        trapWarning:
          "Tuyệt đối KHÔNG được sửa ThanhTien hoặc TongTien của các đơn 'Đã nhận' và 'Bị trả lại' (giá lịch sử đã chốt)! Đồng thời phải xử lý đa dòng khi UPDATE hàng loạt nhiều nông sản trong cùng một lệnh.",
        triggerTests: [
          {
            name: "Tăng giá NS01 (80,000 -> 100,000): cập nhật đúng 2 đơn 'Đang giao' (DX0004, DX0005), GIỮ NGUYÊN đơn 'Đã nhận' (DX0001, DX0002) & 'Bị trả lại' (DX0006)",
            category: 'Đơn dòng đa trạng thái',
            actions: ["UPDATE NONGSAN SET DonGiaKg = 100000 WHERE MaNS = 'NS01';"],
          },
          {
            name: "Giảm giá NS02 (120,000 -> 90,000): cập nhật đúng DX0005 ('Đang giao'), GIỮ NGUYÊN DX0001 ('Đã nhận')",
            category: 'Giảm giá đơn dòng',
            actions: ["UPDATE NONGSAN SET DonGiaKg = 90000 WHERE MaNS = 'NS02';"],
          },
          {
            name: "Sửa giá NS05 (chỉ nằm trong đơn 'Đã nhận', không có đơn 'Đang giao'): CHITIETXUAT & DONXUAT hoàn toàn giữ nguyên",
            category: 'Không có đơn Đang giao',
            actions: ["UPDATE NONGSAN SET DonGiaKg = 95000 WHERE MaNS = 'NS05';"],
          },
          {
            name: "Batch đa dòng: tăng đồng loạt DonGiaKg + 10,000 cho toàn bộ nhóm 'Trái cây' (NS01 & NS02 cùng nằm trong DX0005 'Đang giao')",
            category: 'Batch đa dòng cùng đơn',
            actions: ["UPDATE NONGSAN SET DonGiaKg = DonGiaKg + 10000 WHERE NhomNS = N'Trái cây';"],
          },
          {
            name: "Batch đa dòng: sửa giá NS01 và NS04 (cùng nằm trong DX0004 'Đang giao') -> kiểm tra cộng đủ cả 2 sản phẩm vào TongTien",
            category: 'Batch đa dòng nhiều đơn',
            actions: ["UPDATE NONGSAN SET DonGiaKg = DonGiaKg + 5000 WHERE MaNS IN ('NS01', 'NS04');"],
          },
          {
            name: "Cập nhật 2 lần liên tiếp giá NS01 (80k -> 110k -> 75k) để kiểm tra tính lại chuẩn xác cả chiều tăng lẫn giảm",
            category: 'Cập nhật liên tiếp',
            actions: [
              "UPDATE NONGSAN SET DonGiaKg = 110000 WHERE MaNS = 'NS01';",
              "UPDATE NONGSAN SET DonGiaKg = 75000 WHERE MaNS = 'NS01';",
            ],
          },
        ],
      },
      {
        id: 'HC15_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN',
        ordered: false,
        title: "Đơn xuất 'Đã nhận' 2025 cho đại lý 'Xuất khẩu' do kỹ sư 'Bảo vệ thực vật' kiểm định",
        prompt:
          'Liệt kê các đơn xuất hàng (mã đơn xuất, tên đại lý, tên kỹ sư kiểm định, tổng tiền) có trạng thái ‘Đã nhận’ trong năm 2025 cho đại lý hạng ‘Xuất khẩu’ mà kỹ sư kiểm định thuộc chuyên ngành ‘Bảo vệ thực vật’.',
        starterSql: '',
        solutionSql: `SELECT dx.MaDX, dl.TenDL, ks.HoTenKS, dx.TongTien
FROM DONXUAT dx
JOIN DAILY dl ON dx.MaDL = dl.MaDL
JOIN KYSU ks ON dx.MaKS = ks.MaKS
WHERE dx.TrangThaiDX = N'Đã nhận'
  AND YEAR(dx.NgayXuat) = 2025
  AND dl.HangDL = N'Xuất khẩu'
  AND ks.ChuyenNganh = N'Bảo vệ thực vật';`,
        hint: "Kết 3 bảng DONXUAT - DAILY - KYSU và lọc đủ 4 điều kiện: TrangThaiDX = N'Đã nhận', YEAR(NgayXuat) = 2025, HangDL = N'Xuất khẩu', ChuyenNganh = N'Bảo vệ thực vật'.",
        trapWarning:
          "Đừng quên lọc YEAR(dx.NgayXuat) = 2025 và TrangThaiDX = N'Đã nhận' để loại đơn năm 2024 và đơn 'Đang giao' / 'Bị trả lại'.",
      },
      {
        id: 'HC15_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Tập hợp (CHỈ / EXCEPT)',
        ordered: false,
        title: "Đại lý năm 2025 CHỈ thu mua nông sản tiêu chuẩn 'Organic'",
        prompt:
          'Tìm các đại lý (mã, tên đại lý) trong năm 2025 chỉ thu mua nông sản đạt tiêu chuẩn ‘Organic’ (tức có ít nhất 1 đơn ‘Đã nhận’ trong năm 2025 và không có bất kỳ chi tiết nào thuộc tiêu chuẩn khác ‘Organic’).',
        starterSql: '',
        solutionSql: `SELECT dl.MaDL, dl.TenDL
FROM DAILY dl
JOIN DONXUAT dx ON dl.MaDL = dx.MaDL
JOIN CHITIETXUAT ct ON dx.MaDX = ct.MaDX
JOIN NONGSAN ns ON ct.MaNS = ns.MaNS
WHERE dx.TrangThaiDX = N'Đã nhận'
  AND YEAR(dx.NgayXuat) = 2025
  AND ns.TieuChuan = N'Organic'
EXCEPT
SELECT dl.MaDL, dl.TenDL
FROM DAILY dl
JOIN DONXUAT dx ON dl.MaDL = dx.MaDL
JOIN CHITIETXUAT ct ON dx.MaDX = ct.MaDX
JOIN NONGSAN ns ON ct.MaNS = ns.MaNS
WHERE YEAR(dx.NgayXuat) = 2025
  AND ns.TieuChuan <> N'Organic';`,
        hint: "Dùng EXCEPT: nhánh 1 lấy đại lý có đơn 'Đã nhận' năm 2025 mua Organic, nhánh 2 loại các đại lý có chi tiết thuộc tiêu chuẩn <> N'Organic' trong năm 2025.",
        trapWarning:
          "2 bẫy lớn: (1) Viết WHERE ns.TieuChuan = N'Organic' sẽ làm lọt đại lý mua cả Organic lẫn GlobalGAP; (2) Quên YEAR(dx.NgayXuat) = 2025 ở nhánh EXCEPT sẽ loại nhầm đại lý từng mua VietGAP hồi năm 2024!",
      },
      {
        id: 'HC15_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Phép chia (Division)',
        ordered: false,
        title: "Trái cây Thủy canh có trong TẤT CẢ đơn 'Đã nhận' của đại lý 'Xuất khẩu' tháng 11/2025",
        prompt:
          'Tìm các nông sản (mã, tên nông sản) thuộc nhóm ‘Trái cây’ được trồng bằng công nghệ ‘Thủy canh’ xuất hiện trong tất cả các đơn xuất ‘Đã nhận’ của đại lý hạng ‘Xuất khẩu’ trong tháng 11 năm 2025.',
        starterSql: '',
        solutionSql: `SELECT ns.MaNS, ns.TenNS
FROM NONGSAN ns
JOIN KHUCANHTAC k ON ns.MaKhu = k.MaKhu
WHERE ns.NhomNS = N'Trái cây'
  AND k.CongNghe = N'Thủy canh'
  AND EXISTS (
      SELECT 1
      FROM DONXUAT dx0
      JOIN DAILY dl0 ON dx0.MaDL = dl0.MaDL
      WHERE dx0.TrangThaiDX = N'Đã nhận'
        AND dl0.HangDL = N'Xuất khẩu'
        AND YEAR(dx0.NgayXuat) = 2025
        AND MONTH(dx0.NgayXuat) = 11
  )
  AND NOT EXISTS (
      SELECT 1
      FROM DONXUAT dx
      JOIN DAILY dl ON dx.MaDL = dl.MaDL
      WHERE dx.TrangThaiDX = N'Đã nhận'
        AND dl.HangDL = N'Xuất khẩu'
        AND YEAR(dx.NgayXuat) = 2025
        AND MONTH(dx.NgayXuat) = 11
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETXUAT ct
            WHERE ct.MaNS = ns.MaNS
              AND ct.MaDX = dx.MaDX
        )
  );`,
        hint: "Tập bị chia là NONGSAN JOIN KHUCANHTAC (NhomNS = N'Trái cây' AND CongNghe = N'Thủy canh'); tập chia là DONXUAT JOIN DAILY (TrangThaiDX = N'Đã nhận', HangDL = N'Xuất khẩu', YEAR = 2025, MONTH = 11); bảng nối là CHITIETXUAT.",
        trapWarning:
          "Đảm bảo lọc đủ 4 điều kiện trên tập chia (Đã nhận, Xuất khẩu, năm 2025, tháng 11) và thêm EXISTS kiểm tra tập chia khác rỗng để tránh trả nhầm tất cả Trái cây Thủy canh khi tháng 11/2025 không có đơn nào!",
      },
      {
        id: 'HC15_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Chống Fan-Trap 3 nhánh',
        ordered: false,
        title: 'Thống kê số kỹ sư, số nông sản và tổng kg đã giao năm 2025 theo khu canh tác',
        prompt:
          'Với mỗi khu canh tác, hãy cho biết số lượng kỹ sư phụ trách, số loại nông sản đang sản xuất và tổng khối lượng (kg) đã giao thành công (‘Đã nhận’) trong năm 2025 (tránh nhân chéo dòng). Thông tin hiển thị: Mã khu, tên khu, số kỹ sư, số nông sản, tổng khối lượng xuất.',
        starterSql: '',
        solutionSql: `SELECT
    k.MaKhu,
    k.TenKhu,
    ISNULL(ks.SoKySu, 0) AS SoKySu,
    ISNULL(ns.SoNongSan, 0) AS SoNongSan,
    ISNULL(x.TongKhoiLuong, 0) AS TongKhoiLuong
FROM KHUCANHTAC k
LEFT JOIN (
    SELECT MaKhu, COUNT(MaKS) AS SoKySu
    FROM KYSU
    GROUP BY MaKhu
) ks ON k.MaKhu = ks.MaKhu
LEFT JOIN (
    SELECT MaKhu, COUNT(MaNS) AS SoNongSan
    FROM NONGSAN
    GROUP BY MaKhu
) ns ON k.MaKhu = ns.MaKhu
LEFT JOIN (
    SELECT n.MaKhu, SUM(ct.SoKg) AS TongKhoiLuong
    FROM NONGSAN n
    JOIN CHITIETXUAT ct ON n.MaNS = ct.MaNS
    JOIN DONXUAT dx ON ct.MaDX = dx.MaDX
    WHERE dx.TrangThaiDX = N'Đã nhận'
      AND YEAR(dx.NgayXuat) = 2025
    GROUP BY n.MaKhu
) x ON k.MaKhu = x.MaKhu;`,
        hint: 'Tách 3 truy vấn con đã GROUP BY theo MaKhu (KYSU, NONGSAN, và tổng SoKg của NONGSAN->CHITIETXUAT->DONXUAT Đã nhận 2025) rồi LEFT JOIN lần lượt vào KHUCANHTAC.',
        trapWarning:
          'Fan-Trap kinh điển: nếu LEFT JOIN trực tiếp KHUCANHTAC với cả KYSU và NONGSAN->CHITIETXUAT trong cùng 1 truy vấn, khu có 2 kỹ sư sẽ khiến SUM(ct.SoKg) bị nhân đôi!',
      },
      {
        id: 'HC15_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'So sánh AVG theo nhóm',
        ordered: false,
        title: 'Nông sản có tổng khối lượng bán thành công 2025 lớn hơn trung bình cùng nhóm',
        prompt:
          'Tìm các nông sản (mã nông sản, tên nông sản, tổng khối lượng) có tổng khối lượng xuất bán thành công năm 2025 lớn hơn tổng khối lượng xuất trung bình của các nông sản thuộc cùng nhóm (NhomNS) trong năm 2025.',
        starterSql: '',
        solutionSql: `WITH ThongKeNS AS (
    SELECT
        ns.MaNS,
        ns.TenNS,
        ns.NhomNS,
        SUM(ct.SoKg) AS TongKhoiLuong
    FROM NONGSAN ns
    JOIN CHITIETXUAT ct ON ns.MaNS = ct.MaNS
    JOIN DONXUAT dx ON ct.MaDX = dx.MaDX
    WHERE dx.TrangThaiDX = N'Đã nhận'
      AND YEAR(dx.NgayXuat) = 2025
    GROUP BY ns.MaNS, ns.TenNS, ns.NhomNS
)
SELECT t.MaNS, t.TenNS, t.TongKhoiLuong
FROM ThongKeNS t
WHERE t.TongKhoiLuong > (
    SELECT AVG(t2.TongKhoiLuong)
    FROM ThongKeNS t2
    WHERE t2.NhomNS = t.NhomNS
);`,
        hint: "Dùng CTE tính TongKhoiLuong = SUM(ct.SoKg) theo từng (MaNS, TenNS, NhomNS) cho các đơn 'Đã nhận' năm 2025, sau đó lọc t.TongKhoiLuong > AVG(t2.TongKhoiLuong) theo cùng t2.NhomNS = t.NhomNS.",
        trapWarning:
          '2 bẫy: (1) So sánh lớn hơn trung bình CÙNG NHÓM (WHERE t2.NhomNS = t.NhomNS), không phải trung bình toàn hệ thống; (2) Dùng dấu > (lớn hơn hẳn), không lấy nông sản có tổng khối lượng đúng bằng mức trung bình nhóm!',
      },
    ],
  },

  // =========================================================================
  // ĐỀ HC16 — QLXN: QUẢN LÝ TRUNG TÂM XÉT NGHIỆM Y KHOA
  // =========================================================================
  {
    id: 'HC16',
    code: 'ĐỀ HC16',
    tier: 'hardcore',
    durationMinutes: 75,
    title: 'Quản lý trung tâm xét nghiệm y khoa',
    dbName: 'QLXN',
    highlights: [
      'CHECK 2 bảng: NgayTraKQ >= NgayLayMau (cho phép NULL) & CongSuatNgay 10–1,000',
      'Trigger INSERT/UPDATE kiểm tra KYTHUATVIEN.MaPXN = XETNGHIEM.MaPXN',
      'INTERSECT 2 loại mẫu (Máu & Nước tiểu) + EXCEPT kết quả khác Bình thường',
      'Phép chia theo phòng riêng của KTV: XETNGHIEM.MaPXN = KYTHUATVIEN.MaPXN',
      'Tỷ lệ Bất thường (CAST AS FLOAT) cao nhất với HAVING COUNT(*) >= 10 & WITH TIES',
    ],
    pdfPath: 'Bo_20_De_Kho_Dien_UIT/De_Kho_CSDL_TH_UIT_HC16_QLXN.pdf',
    schema: {
      id: 'QLXN',
      name: 'Quản lý trung tâm xét nghiệm y khoa (QLXN)',
      shortName: 'QL Xét nghiệm',
      description:
        'Lưu trữ thông tin phòng xét nghiệm chuyên khoa, kỹ thuật viên, bệnh nhân, danh mục xét nghiệm, phiếu tiếp nhận xét nghiệm và chi tiết kết quả từng chỉ định.',
      leafTables: ['CHITIETXN', 'PHIEUXN'],
      derivedColumns: ['TongTienTT', 'ThanhTien'],
      tables: [
        {
          name: 'PHONGXN',
          description: 'Lưu trữ thông tin Phòng xét nghiệm chuyên khoa',
          columns: [
            { name: 'MaPXN', type: 'char(5)', pk: true, desc: 'Mã phòng xét nghiệm' },
            { name: 'TenPXN', type: 'nvarchar(50)', desc: 'Tên phòng (Sinh hóa, Huyết học, Vi sinh, Di truyền)' },
            { name: 'Tang', type: 'int', desc: 'Tầng đặt phòng' },
            { name: 'CongSuatNgay', type: 'int', desc: 'Số mẫu tối đa xử lý mỗi ngày' },
          ],
        },
        {
          name: 'KYTHUATVIEN',
          description: 'Lưu trữ thông tin Kỹ thuật viên xét nghiệm',
          columns: [
            { name: 'MaKTV', type: 'char(5)', pk: true, desc: 'Mã kỹ thuật viên' },
            { name: 'HoTenKTV', type: 'nvarchar(50)', desc: 'Họ tên kỹ thuật viên' },
            { name: 'MaPXN', type: 'char(5)', fk: 'PHONGXN(MaPXN)', desc: 'Mã phòng xét nghiệm công tác' },
            { name: 'TrinhDo', type: 'nvarchar(20)', desc: 'Trình độ (Cao đẳng, Đại học, Thạc sĩ)' },
          ],
        },
        {
          name: 'BENHNHAN',
          description: 'Lưu trữ thông tin Bệnh nhân đăng ký xét nghiệm',
          columns: [
            { name: 'MaBN', type: 'char(5)', pk: true, desc: 'Mã bệnh nhân' },
            { name: 'HoTenBN', type: 'nvarchar(50)', desc: 'Họ tên bệnh nhân' },
            { name: 'NgaySinh', type: 'smalldatetime', desc: 'Ngày tháng năm sinh' },
            { name: 'GioiTinh', type: 'nvarchar(10)', desc: 'Giới tính (Nam, Nữ)' },
            { name: 'CCCD', type: 'nvarchar(12)', desc: 'Số căn cước công dân' },
          ],
        },
        {
          name: 'XETNGHIEM',
          description: 'Lưu trữ thông tin Danh mục chỉ định xét nghiệm',
          columns: [
            { name: 'MaXN', type: 'char(5)', pk: true, desc: 'Mã xét nghiệm' },
            { name: 'TenXN', type: 'nvarchar(50)', desc: 'Tên xét nghiệm (Đường huyết, Công thức máu, PCR,...)' },
            { name: 'MaPXN', type: 'char(5)', fk: 'PHONGXN(MaPXN)', desc: 'Mã phòng xét nghiệm phụ trách thực hiện' },
            { name: 'LoaiMau', type: 'nvarchar(30)', desc: 'Loại mẫu bệnh phẩm (Máu, Nước tiểu, Dịch tỵ hầu)' },
            { name: 'DonGia', type: 'money', desc: 'Đơn giá xét nghiệm (VNĐ)' },
          ],
        },
        {
          name: 'PHIEUXN',
          description: 'Lưu trữ thông tin Phiếu tiếp nhận xét nghiệm',
          columns: [
            { name: 'MaPhieu', type: 'char(6)', pk: true, desc: 'Mã phiếu xét nghiệm' },
            { name: 'MaBN', type: 'char(5)', fk: 'BENHNHAN(MaBN)', desc: 'Mã bệnh nhân' },
            { name: 'NgayLayMau', type: 'smalldatetime', desc: 'Ngày lấy mẫu' },
            { name: 'NgayTraKQ', type: 'smalldatetime', desc: 'Ngày trả kết quả (NULL nếu chưa có)' },
            { name: 'TongTienTT', type: 'money', desc: 'Tổng chi phí xét nghiệm (VNĐ)' },
            { name: 'TinhTrangTT', type: 'nvarchar(20)', desc: 'Tình trạng (Chưa thanh toán, Đã thanh toán)' },
          ],
        },
        {
          name: 'CHITIETXN',
          description: 'Lưu trữ thông tin chi tiết kết quả từng chỉ định xét nghiệm',
          columns: [
            { name: 'MaPhieu', type: 'char(6)', pk: true, fk: 'PHIEUXN(MaPhieu)', desc: 'Mã phiếu xét nghiệm' },
            { name: 'MaXN', type: 'char(5)', pk: true, fk: 'XETNGHIEM(MaXN)', desc: 'Mã xét nghiệm chỉ định' },
            { name: 'MaKTV', type: 'char(5)', fk: 'KYTHUATVIEN(MaKTV)', desc: 'Mã kỹ thuật viên thực hiện mẫu này' },
            { name: 'KetQua', type: 'nvarchar(20)', desc: 'Kết luận chỉ số (Bình thường, Bất thường, Nghi ngờ)' },
            { name: 'ThanhTien', type: 'money', desc: 'Thành tiền xét nghiệm' },
          ],
        },
      ],
      ddlSql: `CREATE TABLE PHONGXN (
    MaPXN char(5) PRIMARY KEY,
    TenPXN nvarchar(50),
    Tang int,
    CongSuatNgay int
);

CREATE TABLE KYTHUATVIEN (
    MaKTV char(5) PRIMARY KEY,
    HoTenKTV nvarchar(50),
    MaPXN char(5),
    TrinhDo nvarchar(20),
    FOREIGN KEY (MaPXN) REFERENCES PHONGXN(MaPXN)
);

CREATE TABLE BENHNHAN (
    MaBN char(5) PRIMARY KEY,
    HoTenBN nvarchar(50),
    NgaySinh smalldatetime,
    GioiTinh nvarchar(10),
    CCCD nvarchar(12)
);

CREATE TABLE XETNGHIEM (
    MaXN char(5) PRIMARY KEY,
    TenXN nvarchar(50),
    MaPXN char(5),
    LoaiMau nvarchar(30),
    DonGia money,
    FOREIGN KEY (MaPXN) REFERENCES PHONGXN(MaPXN)
);

CREATE TABLE PHIEUXN (
    MaPhieu char(6) PRIMARY KEY,
    MaBN char(5),
    NgayLayMau smalldatetime,
    NgayTraKQ smalldatetime,
    TongTienTT money,
    TinhTrangTT nvarchar(20),
    FOREIGN KEY (MaBN) REFERENCES BENHNHAN(MaBN)
);

CREATE TABLE CHITIETXN (
    MaPhieu char(6),
    MaXN char(5),
    MaKTV char(5),
    KetQua nvarchar(20),
    ThanhTien money,
    PRIMARY KEY (MaPhieu, MaXN),
    FOREIGN KEY (MaPhieu) REFERENCES PHIEUXN(MaPhieu),
    FOREIGN KEY (MaXN) REFERENCES XETNGHIEM(MaXN),
    FOREIGN KEY (MaKTV) REFERENCES KYTHUATVIEN(MaKTV)
);`,
      sampleSeedSql: `INSERT INTO PHONGXN VALUES
  ('PX01', N'Huyết học', 2, 300),
  ('PX02', N'Sinh hóa', 2, 400),
  ('PX03', N'Vi sinh', 3, 200),
  ('PX04', N'Di truyền', 4, 50);

INSERT INTO KYTHUATVIEN VALUES
  ('KTV01', N'Nguyễn Thị Thanh', 'PX01', N'Thạc sĩ'),
  ('KTV02', N'Trần Văn Minh', 'PX01', N'Đại học'),
  ('KTV03', N'Lê Thị Hồng', 'PX02', N'Thạc sĩ'),
  ('KTV04', N'Phạm Quốc Tuấn', 'PX02', N'Cao đẳng'),
  ('KTV05', N'Võ Hoàng Anh', 'PX03', N'Đại học'),
  ('KTV06', N'Đặng Minh Châu', 'PX04', N'Thạc sĩ');

INSERT INTO BENHNHAN VALUES
  ('BN01', N'Nguyễn Văn Hùng', '1985-04-12', N'Nam', '079085001111'),
  ('BN02', N'Trần Thị Thu', '1992-08-20', N'Nữ', '079192002222'),
  ('BN03', N'Lê Quang Vinh', '1978-01-05', N'Nam', '001078003333'),
  ('BN04', N'Phạm Ngọc Linh', '1995-11-30', N'Nữ', '079195004444'),
  ('BN05', N'Hoàng Minh Đức', '1988-06-15', N'Nam', '048088005555'),
  ('BN06', N'Bùi Thị Mai', '2000-03-22', N'Nữ', '079200006666');

INSERT INTO XETNGHIEM VALUES
  ('XN01', N'Công thức máu tổng quát', 'PX01', N'Máu', 120000),
  ('XN02', N'Đông máu cơ bản', 'PX01', N'Máu', 150000),
  ('XN03', N'Đường huyết đói', 'PX02', N'Máu', 80000),
  ('XN04', N'Tổng phân tích nước tiểu', 'PX02', N'Nước tiểu', 90000),
  ('XN05', N'PCR cúm A/B', 'PX03', N'Dịch tỵ hầu', 350000),
  ('XN06', N'Giải trình tự gen BRCA', 'PX04', N'Máu', 1500000);

INSERT INTO PHIEUXN VALUES
  ('P00001', 'BN01', '2025-02-10', '2025-02-10', 790000, N'Đã thanh toán'),
  ('P00002', 'BN02', '2025-03-15', '2025-03-16', 440000, N'Đã thanh toán'),
  ('P00003', 'BN03', '2025-04-20', '2025-04-20', 790000, N'Đã thanh toán'),
  ('P00004', 'BN04', '2025-05-12', '2025-05-13', 440000, N'Đã thanh toán'),
  ('P00005', 'BN05', '2025-06-18', '2025-06-19', 790000, N'Đã thanh toán'),
  ('P00006', 'BN06', '2025-07-22', NULL, 350000, N'Chưa thanh toán'),
  ('P00007', 'BN06', '2024-11-10', '2024-11-12', 1500000, N'Đã thanh toán');

INSERT INTO CHITIETXN VALUES
  -- PX01 (Huyết học): 10 lượt 2025, 4 Bất thường (0.40 -> thắng Q3.5!)
  -- PX02 (Sinh hóa): 10 lượt 2025, 3 Bất thường (0.30)
  -- PX03 (Vi sinh): 4 lượt 2025, 3 Bất thường (0.75 nhưng < 10 lượt!)
  ('P00001', 'XN01', 'KTV01', N'Bất thường', 120000),
  ('P00001', 'XN02', 'KTV01', N'Bình thường', 150000),
  ('P00001', 'XN03', 'KTV03', N'Bất thường', 80000),
  ('P00001', 'XN04', 'KTV03', N'Bình thường', 90000),
  ('P00001', 'XN05', 'KTV05', N'Bất thường', 350000),
  ('P00002', 'XN01', 'KTV01', N'Bình thường', 120000),
  ('P00002', 'XN02', 'KTV02', N'Bình thường', 150000),
  ('P00002', 'XN03', 'KTV03', N'Bình thường', 80000),
  ('P00002', 'XN04', 'KTV04', N'Bình thường', 90000),
  ('P00003', 'XN01', 'KTV01', N'Bất thường', 120000),
  ('P00003', 'XN02', 'KTV02', N'Bất thường', 150000),
  ('P00003', 'XN03', 'KTV03', N'Bất thường', 80000),
  ('P00003', 'XN04', 'KTV04', N'Bình thường', 90000),
  ('P00003', 'XN05', 'KTV05', N'Bất thường', 350000),
  ('P00004', 'XN01', 'KTV01', N'Bình thường', 120000),
  ('P00004', 'XN02', 'KTV02', N'Bình thường', 150000),
  ('P00004', 'XN03', 'KTV03', N'Bình thường', 80000),
  ('P00004', 'XN04', 'KTV04', N'Bình thường', 90000),
  ('P00005', 'XN01', 'KTV01', N'Bất thường', 120000),
  ('P00005', 'XN02', 'KTV02', N'Nghi ngờ', 150000),
  ('P00005', 'XN03', 'KTV03', N'Bất thường', 80000),
  ('P00005', 'XN04', 'KTV04', N'Nghi ngờ', 90000),
  ('P00005', 'XN05', 'KTV05', N'Bất thường', 350000),
  ('P00006', 'XN05', 'KTV05', N'Nghi ngờ', 350000),
  ('P00007', 'XN06', 'KTV06', N'Bất thường', 1500000);`,
      hiddenSeedSql: `INSERT INTO PHONGXN VALUES
  ('PX01', N'Huyết học', 2, 300),
  ('PX02', N'Sinh hóa', 2, 400),
  ('PX03', N'Vi sinh', 3, 200),
  ('PX04', N'Di truyền', 4, 50),
  ('PX05', N'Miễn dịch', 4, 100);

INSERT INTO KYTHUATVIEN VALUES
  ('KTV01', N'Nguyễn Thị Thanh', 'PX01', N'Thạc sĩ'),
  ('KTV02', N'Trần Văn Minh', 'PX01', N'Đại học'),
  ('KTV03', N'Lê Thị Hồng', 'PX02', N'Thạc sĩ'),
  ('KTV04', N'Phạm Quốc Tuấn', 'PX02', N'Cao đẳng'),
  ('KTV05', N'Võ Hoàng Anh', 'PX03', N'Đại học'),
  ('KTV06', N'Đặng Minh Châu', 'PX04', N'Thạc sĩ');

INSERT INTO BENHNHAN VALUES
  ('BN01', N'Nguyễn Văn Hùng', '1985-04-12', N'Nam', '079085001111'),
  ('BN02', N'Trần Thị Thu', '1992-08-20', N'Nữ', '079192002222'),
  ('BN03', N'Lê Quang Vinh', '1978-01-05', N'Nam', '001078003333'),
  ('BN04', N'Phạm Ngọc Linh', '1995-11-30', N'Nữ', '079195004444'),
  ('BN05', N'Hoàng Minh Đức', '1988-06-15', N'Nam', '048088005555'),
  ('BN06', N'Bùi Thị Mai', '2000-03-22', N'Nữ', '079200006666'),
  ('BN07', N'Đỗ Thanh Phong', '1990-09-10', N'Nam', '079090007777'),
  ('BN08', N'Vũ Ngọc Hân', '1982-12-01', N'Nữ', '079182008888'),
  ('BN09', N'Ngô Gia Bảo', '1997-07-14', N'Nam', '079097009999');

INSERT INTO XETNGHIEM VALUES
  -- PX01 (Huyết học): 3 xét nghiệm (XN01, XN02, XN07)
  ('XN01', N'Công thức máu tổng quát', 'PX01', N'Máu', 120000),
  ('XN02', N'Đông máu cơ bản', 'PX01', N'Máu', 150000),
  ('XN07', N'Nhóm máu ABO-Rh', 'PX01', N'Máu', 100000),
  -- PX02 (Sinh hóa): 3 xét nghiệm (XN03, XN04, XN08)
  ('XN03', N'Đường huyết đói', 'PX02', N'Máu', 80000),
  ('XN04', N'Tổng phân tích nước tiểu', 'PX02', N'Nước tiểu', 90000),
  ('XN08', N'Microalbumin niệu', 'PX02', N'Nước tiểu', 110000),
  -- PX03 (Vi sinh): 1 xét nghiệm (XN05)
  ('XN05', N'PCR cúm A/B', 'PX03', N'Dịch tỵ hầu', 350000);
  -- PX04 (Di truyền): 0 xét nghiệm nhưng có KTV06 -> bẫy chân lý rỗng Q3.3 & 0 lượt Q3.4!
  -- PX05 (Miễn dịch): 0 KTV, 0 XN -> dòng 0, 0, 0 ở Q3.4!

INSERT INTO PHIEUXN VALUES
  ('P00001', 'BN01', '2025-01-15', '2025-01-15', 1000000, N'Đã thanh toán'),
  ('P00002', 'BN02', '2025-02-20', '2025-02-21', 390000, N'Đã thanh toán'),
  ('P00003', 'BN02', '2024-11-10', '2024-11-11', 220000, N'Đã thanh toán'),
  ('P00004', 'BN03', '2025-03-10', '2025-03-10', 870000, N'Đã thanh toán'),
  ('P00005', 'BN04', '2025-04-12', '2025-04-13', 750000, N'Đã thanh toán'),
  ('P00006', 'BN05', '2025-05-18', '2025-05-18', 750000, N'Đã thanh toán'),
  ('P00007', 'BN06', '2024-12-05', '2024-12-06', 470000, N'Đã thanh toán'),
  ('P00008', 'BN06', '2025-06-02', '2025-06-03', 550000, N'Đã thanh toán'),
  ('P00009', 'BN07', '2025-07-08', '2025-07-08', 630000, N'Đã thanh toán'),
  ('P00010', 'BN08', '2025-08-14', '2025-08-15', 630000, N'Đã thanh toán'),
  ('P00011', 'BN09', '2025-09-20', '2025-09-20', 400000, N'Đã thanh toán'),
  ('P00012', 'BN01', '2025-10-05', NULL, 350000, N'Chưa thanh toán'),
  ('P00013', 'BN03', '2025-10-18', '2025-10-19', 350000, N'Đã thanh toán'),
  ('P00014', 'BN05', '2025-11-02', '2025-11-02', 350000, N'Đã thanh toán'),
  ('P00015', 'BN07', '2024-10-01', '2024-10-02', 350000, N'Đã thanh toán');

INSERT INTO CHITIETXN VALUES
  -- PX01 (Huyết học) năm 2025: ĐÚNG 10 lượt, 4 Bất thường -> tỷ lệ 4/10 = 0.40 (ĐỒNG HẠNG #1 Q3.5 + biên >= 10!)
  -- P00001 (BN01): KTV01 (Thạc sĩ) làm 2 lượt Bất thường (XN01, XN02) -> bắt lỗi thiếu DISTINCT ở Q3.1! + XN07 Bình thường -> KTV01 đủ cả 3 XN của PX01 (THẮNG Q3.3!)
  ('P00001', 'XN01', 'KTV01', N'Bất thường', 120000),
  ('P00001', 'XN02', 'KTV01', N'Bất thường', 150000),
  ('P00001', 'XN07', 'KTV01', N'Bình thường', 100000),
  ('P00001', 'XN03', 'KTV03', N'Bất thường', 80000),
  ('P00001', 'XN04', 'KTV03', N'Bất thường', 90000),
  ('P00001', 'XN08', 'KTV03', N'Bình thường', 110000),
  ('P00001', 'XN05', 'KTV05', N'Bất thường', 350000),
  -- P00002 (BN02): Máu + Nước tiểu 2025 đều Bình thường (THẮNG Q3.2 dù có Bất thường 2024 ở P00003!)
  ('P00002', 'XN01', 'KTV02', N'Bình thường', 120000),
  ('P00002', 'XN03', 'KTV03', N'Bình thường', 80000),
  ('P00002', 'XN04', 'KTV04', N'Bình thường', 90000),
  ('P00002', 'XN07', 'KTV01', N'Bình thường', 100000),
  -- P00003 (BN02, năm 2024!): XN01 Bất thường + KTV02 làm XN07 năm 2024 (bẫy năm ở Q3.2 & Q3.3!)
  ('P00003', 'XN01', 'KTV01', N'Bất thường', 120000),
  ('P00003', 'XN07', 'KTV02', N'Bình thường', 100000),
  -- P00004 (BN03): KTV01 làm XN01 Bất thường (BN03 thắng Q3.1!), KTV02 làm XN02 Bình thường
  ('P00004', 'XN01', 'KTV01', N'Bất thường', 120000),
  ('P00004', 'XN02', 'KTV02', N'Bình thường', 150000),
  ('P00004', 'XN03', 'KTV03', N'Bất thường', 80000),
  ('P00004', 'XN04', 'KTV04', N'Bình thường', 90000),
  ('P00004', 'XN08', 'KTV04', N'Bình thường', 110000),
  ('P00004', 'XN05', 'KTV05', N'Bất thường', 350000),
  -- P00005 (BN04): Máu + Nước tiểu 2025 Bình thường NHƯNG XN05 Dịch tỵ hầu là 'Nghi ngờ' (bẫy Q3.2!)
  ('P00005', 'XN01', 'KTV02', N'Bình thường', 120000),
  ('P00005', 'XN03', 'KTV03', N'Bình thường', 80000),
  ('P00005', 'XN04', 'KTV04', N'Bình thường', 90000),
  ('P00005', 'XN08', 'KTV04', N'Bình thường', 110000),
  ('P00005', 'XN05', 'KTV05', N'Nghi ngờ', 350000),
  -- P00006 (BN05): PX02 Bất thường + PX03 Bất thường
  ('P00006', 'XN02', 'KTV01', N'Bình thường', 150000),
  ('P00006', 'XN03', 'KTV03', N'Bất thường', 80000),
  ('P00006', 'XN04', 'KTV04', N'Bình thường', 90000),
  ('P00006', 'XN08', 'KTV04', N'Bình thường', 110000),
  ('P00006', 'XN05', 'KTV05', N'Bất thường', 350000),
  -- P00007 (BN06, năm 2024): Máu Bình thường năm 2024 + PX03 năm 2024 (bẫy năm Q3.2 & Q3.5!)
  ('P00007', 'XN01', 'KTV01', N'Bình thường', 120000),
  ('P00007', 'XN05', 'KTV05', N'Bất thường', 350000),
  -- P00008 (BN06, năm 2025): chỉ Nước tiểu + Dịch tỵ hầu (không có Máu năm 2025 -> bẫy Q3.2!)
  ('P00008', 'XN04', 'KTV04', N'Bình thường', 90000),
  ('P00008', 'XN08', 'KTV04', N'Bình thường', 110000),
  ('P00008', 'XN05', 'KTV05', N'Bất thường', 350000),
  -- P00009 (BN07, 2025): KTV02 (Đại học, KHÔNG phải Thạc sĩ!) làm XN01 Bất thường ở Huyết học (bẫy trình độ Q3.1!)
  ('P00009', 'XN01', 'KTV02', N'Bất thường', 120000),
  ('P00009', 'XN03', 'KTV03', N'Bất thường', 80000),
  ('P00009', 'XN04', 'KTV04', N'Nghi ngờ', 90000),
  ('P00009', 'XN05', 'KTV05', N'Bất thường', 350000),
  -- P00010 (BN08, 2025): KTV03 (Thạc sĩ nhưng phòng Sinh hóa, KHÔNG phải Huyết học!) làm XN03 Máu Bất thường (bẫy phòng Q3.1!)
  ('P00010', 'XN03', 'KTV03', N'Bất thường', 80000),
  ('P00010', 'XN04', 'KTV04', N'Bình thường', 90000),
  ('P00010', 'XN08', 'KTV04', N'Bình thường', 110000),
  ('P00010', 'XN05', 'KTV05', N'Bất thường', 350000),
  -- P00011 (BN09, 2025): Máu + Nước tiểu 2025 toàn bộ Bình thường -> THẮNG Q3.2 #2!
  ('P00011', 'XN01', 'KTV01', N'Bình thường', 120000),
  ('P00011', 'XN03', 'KTV03', N'Bình thường', 80000),
  ('P00011', 'XN04', 'KTV04', N'Bình thường', 90000),
  ('P00011', 'XN08', 'KTV04', N'Bình thường', 110000),
  -- P00012, P00013, P00014: đưa PX03 lên ĐÚNG 9 lượt năm 2025 (7 Bất thường = 0.778 < 10 lượt -> biên bẫy Q3.5!)
  ('P00012', 'XN05', 'KTV05', N'Bất thường', 350000),
  ('P00013', 'XN05', 'KTV05', N'Bình thường', 350000),
  ('P00014', 'XN05', 'KTV05', N'Bất thường', 350000),
  -- P00015 (2024): PX03 lượt thứ 2 năm 2024 (tổng 2024+2025 = 11 lượt -> bắt lỗi quên YEAR=2025 ở Q3.5!)
  ('P00015', 'XN05', 'KTV05', N'Bất thường', 350000);`,
      zeroInjectSql: `INSERT INTO PHONGXN VALUES ('PX901', N'Giải phẫu bệnh', 5, 80);
INSERT INTO BENHNHAN VALUES ('BN901', N'Lâm Thị Mới', '1999-05-05', N'Nữ', '079199009901');
INSERT INTO KYTHUATVIEN VALUES ('KT901', N'Cao Minh Nhật', 'PX04', N'Đại học');`,
    },
    questions: [
      {
        id: 'HC16_Q1',
        qNum: '1',
        points: 3.0,
        gradingType: 'DDL',
        tag: 'DDL',
        title: 'Cài đặt lược đồ CSDL Quản lý trung tâm xét nghiệm y khoa (QLXN)',
        prompt:
          'Tạo cơ sở dữ liệu tên QLXN gồm 6 quan hệ: PHONGXN, KYTHUATVIEN, BENHNHAN, XETNGHIEM, PHIEUXN và CHITIETXN theo đúng đặc tả thuộc tính, kiểu dữ liệu, khóa chính (lưu ý khóa chính tổ hợp trên CHITIETXN) và đầy đủ các khóa ngoại.',
        starterSql: '',
        solutionSql: `CREATE TABLE PHONGXN (
    MaPXN char(5) PRIMARY KEY,
    TenPXN nvarchar(50),
    Tang int,
    CongSuatNgay int
);

CREATE TABLE KYTHUATVIEN (
    MaKTV char(5) PRIMARY KEY,
    HoTenKTV nvarchar(50),
    MaPXN char(5) FOREIGN KEY REFERENCES PHONGXN(MaPXN),
    TrinhDo nvarchar(20)
);

CREATE TABLE BENHNHAN (
    MaBN char(5) PRIMARY KEY,
    HoTenBN nvarchar(50),
    NgaySinh smalldatetime,
    GioiTinh nvarchar(10),
    CCCD nvarchar(12)
);

CREATE TABLE XETNGHIEM (
    MaXN char(5) PRIMARY KEY,
    TenXN nvarchar(50),
    MaPXN char(5) FOREIGN KEY REFERENCES PHONGXN(MaPXN),
    LoaiMau nvarchar(30),
    DonGia money
);

CREATE TABLE PHIEUXN (
    MaPhieu char(6) PRIMARY KEY,
    MaBN char(5) FOREIGN KEY REFERENCES BENHNHAN(MaBN),
    NgayLayMau smalldatetime,
    NgayTraKQ smalldatetime,
    TongTienTT money,
    TinhTrangTT nvarchar(20)
);

CREATE TABLE CHITIETXN (
    MaPhieu char(6) FOREIGN KEY REFERENCES PHIEUXN(MaPhieu),
    MaXN char(5) FOREIGN KEY REFERENCES XETNGHIEM(MaXN),
    MaKTV char(5) FOREIGN KEY REFERENCES KYTHUATVIEN(MaKTV),
    KetQua nvarchar(20),
    ThanhTien money,
    PRIMARY KEY (MaPhieu, MaXN)
);`,
        hint: 'Tạo PHONGXN và BENHNHAN trước; sau đó tạo KYTHUATVIEN, XETNGHIEM, PHIEUXN và cuối cùng là CHITIETXN (có 3 khóa ngoại và khóa chính tổ hợp (MaPhieu, MaXN)).',
        trapWarning:
          'CHITIETXN có tới 3 khóa ngoại (MaPhieu, MaXN, MaKTV) nhưng khóa chính tổ hợp chỉ gồm 2 cột (MaPhieu, MaXN); MaPhieu có kiểu char(6).',
      },
      {
        id: 'HC16_Q21',
        qNum: '2.1',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK 2 bảng',
        targetTables: ['PHIEUXN', 'PHONGXN'],
        strictNull: false,
        title: 'Ràng buộc NgayTraKQ >= NgayLayMau (khi khác NULL) và CongSuatNgay từ 10 đến 1,000',
        prompt:
          'Nếu ngày trả kết quả (NgayTraKQ) khác NULL thì NgayTraKQ phải lớn hơn hoặc bằng NgayLayMau; đồng thời công suất phòng (CongSuatNgay) từ 10 đến 1,000 mẫu.',
        starterSql: '',
        solutionSql: `ALTER TABLE PHIEUXN
ADD CONSTRAINT CK_PHIEUXN_NgayTraKQ CHECK (NgayTraKQ IS NULL OR NgayTraKQ >= NgayLayMau);

ALTER TABLE PHONGXN
ADD CONSTRAINT CK_PHONGXN_CongSuat CHECK (CongSuatNgay >= 10 AND CongSuatNgay <= 1000);`,
        hint: 'Viết 2 câu ALTER TABLE: CHECK (NgayTraKQ IS NULL OR NgayTraKQ >= NgayLayMau) trên PHIEUXN và CHECK (CongSuatNgay BETWEEN 10 AND 1000) trên PHONGXN.',
        trapWarning:
          'Chú ý 3 điểm biên: (1) NgayTraKQ = NULL phải được phép (mẫu chưa có kết quả); (2) NgayTraKQ = NgayLayMau (trả kết quả trong ngày) phải được phép (>=); (3) CongSuatNgay bao gồm hai đầu mút 10 và 1000.',
        checkTests: [
          {
            name: 'Chấp nhận PHIEUXN có NgayTraKQ IS NULL (chưa trả kết quả)',
            sql: "INSERT INTO PHIEUXN VALUES ('P90001', 'BN01', '2025-08-01', NULL, 120000, N'Chưa thanh toán');",
          },
          {
            name: 'Chấp nhận mốc biên NgayTraKQ = NgayLayMau (trả kết quả trong ngày)',
            sql: "INSERT INTO PHIEUXN VALUES ('P90002', 'BN01', '2025-08-01', '2025-08-01', 120000, N'Đã thanh toán');",
          },
          {
            name: 'Chấp nhận NgayTraKQ > NgayLayMau',
            sql: "INSERT INTO PHIEUXN VALUES ('P90003', 'BN01', '2025-08-01', '2025-08-03', 120000, N'Đã thanh toán');",
          },
          {
            name: 'Chặn NgayTraKQ < NgayLayMau (sớm hơn 1 ngày)',
            sql: "INSERT INTO PHIEUXN VALUES ('P90004', 'BN01', '2025-08-05', '2025-08-04', 120000, N'Đã thanh toán');",
          },
          {
            name: 'Chấp nhận mốc biên dưới CongSuatNgay = 10',
            sql: "INSERT INTO PHONGXN VALUES ('PX901', N'Phòng nhỏ', 1, 10);",
          },
          {
            name: 'Chấp nhận mốc biên trên CongSuatNgay = 1,000',
            sql: "INSERT INTO PHONGXN VALUES ('PX902', N'Phòng lớn', 1, 1000);",
          },
          {
            name: 'Chặn CongSuatNgay = 9 (< 10)',
            sql: "INSERT INTO PHONGXN VALUES ('PX903', N'Phòng lỗi dưới', 1, 9);",
          },
          {
            name: 'Chặn CongSuatNgay = 1,001 (> 1,000)',
            sql: "INSERT INTO PHONGXN VALUES ('PX904', N'Phòng lỗi trên', 1, 1001);",
          },
          {
            name: 'Chặn UPDATE PHONGXN.CongSuatNgay = 5 trên PX01',
            sql: "UPDATE PHONGXN SET CongSuatNgay = 5 WHERE MaPXN = 'PX01';",
          },
        ],
      },
      {
        id: 'HC16_Q22',
        qNum: '2.2',
        points: 0.5,
        gradingType: 'CHECK',
        tag: 'CHECK miền giá trị',
        targetTables: ['CHITIETXN'],
        strictNull: false,
        title: "Ràng buộc kết quả xét nghiệm ('Bình thường', 'Bất thường', 'Nghi ngờ')",
        prompt: "Kết quả xét nghiệm (KetQua) chỉ nhận một trong các giá trị ‘Bình thường’, ‘Bất thường’ hoặc ‘Nghi ngờ’.",
        starterSql: '',
        solutionSql: `ALTER TABLE CHITIETXN
ADD CONSTRAINT CK_CHITIETXN_KetQua CHECK (KetQua IN (N'Bình thường', N'Bất thường', N'Nghi ngờ'));`,
        hint: "Thêm ràng buộc CHECK (KetQua IN (N'Bình thường', N'Bất thường', N'Nghi ngờ')) trên bảng CHITIETXN.",
        trapWarning:
          "Đặt ràng buộc đúng trên bảng CHITIETXN (không phải PHIEUXN) và thêm tiền tố N trước các chuỗi tiếng Việt có dấu.",
        checkTests: [
          { name: "Chấp nhận KetQua = 'Bình thường'", sql: "INSERT INTO CHITIETXN VALUES ('P00006', 'XN01', 'KTV01', N'Bình thường', 120000);" },
          { name: "Chấp nhận KetQua = 'Bất thường'", sql: "INSERT INTO CHITIETXN VALUES ('P00006', 'XN02', 'KTV01', N'Bất thường', 150000);" },
          { name: "Chấp nhận KetQua = 'Nghi ngờ'", sql: "INSERT INTO CHITIETXN VALUES ('P00006', 'XN03', 'KTV03', N'Nghi ngờ', 80000);" },
          { name: "Chặn KetQua = 'Dương tính' (ngoài danh mục)", sql: "INSERT INTO CHITIETXN VALUES ('P00006', 'XN04', 'KTV03', N'Dương tính', 90000);" },
          { name: "Chặn UPDATE KetQua = 'Âm tính' trên P00001-XN01", sql: "UPDATE CHITIETXN SET KetQua = N'Âm tính' WHERE MaPhieu = 'P00001' AND MaXN = 'XN01';" },
        ],
      },
      {
        id: 'HC16_Q23',
        qNum: '2.3',
        points: 1.0,
        gradingType: 'TRIGGER',
        tag: 'TRIGGER kiểm tra phòng KTV',
        title: 'Trigger INSERT/UPDATE CHITIETXN: KTV phải thuộc đúng phòng phụ trách xét nghiệm',
        prompt:
          'Kỹ thuật viên thực hiện chỉ định xét nghiệm (CHITIETXN.MaKTV) bắt buộc phải công tác tại đúng phòng xét nghiệm phụ trách xét nghiệm đó (KYTHUATVIEN.MaPXN = XETNGHIEM.MaPXN). Hãy viết trigger cho thao tác thêm mới hoặc sửa một chi tiết xét nghiệm.',
        starterSql: '',
        solutionSql: `CREATE TRIGGER TRG_CHITIETXN_KiemTraPhongKTV
ON CHITIETXN
FOR INSERT, UPDATE
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM INSERTED i
        JOIN KYTHUATVIEN ktv ON i.MaKTV = ktv.MaKTV
        JOIN XETNGHIEM xn ON i.MaXN = xn.MaXN
        WHERE ktv.MaPXN <> xn.MaPXN
    )
    BEGIN
        RAISERROR(N'Kỹ thuật viên không công tác tại phòng phụ trách xét nghiệm này!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
        hint: 'Viết Trigger FOR INSERT, UPDATE trên CHITIETXN, kết INSERTED -> KYTHUATVIEN và INSERTED -> XETNGHIEM rồi ROLLBACK nếu tồn tại dòng có ktv.MaPXN <> xn.MaPXN.',
        trapWarning:
          'Phải bao phủ cả 2 thao tác FOR INSERT, UPDATE (vì khi UPDATE có thể đổi MaKTV hoặc đổi MaXN làm lệch phòng) và viết dạng IF EXISTS để không bỏ sót dòng trong lệnh chèn/sửa đa dòng!',
        triggerTests: [
          {
            name: 'INSERT hợp lệ: KTV01 (PX01 Huyết học) thực hiện XN01 (PX01 Huyết học) cho phiếu P00006',
            category: 'Đơn dòng hợp lệ',
            actions: ["INSERT INTO CHITIETXN VALUES ('P00006', 'XN01', 'KTV01', N'Bình thường', 120000);"],
          },
          {
            name: 'INSERT vi phạm: KTV03 (PX02 Sinh hóa) thực hiện XN01 (PX01 Huyết học) -> ROLLBACK',
            category: 'Đơn dòng lệch phòng',
            actions: ["INSERT INTO CHITIETXN VALUES ('P00006', 'XN01', 'KTV03', N'Bình thường', 120000);"],
          },
          {
            name: 'UPDATE hợp lệ: đổi MaKTV trên (P00001, XN01) từ KTV01 sang KTV02 (cùng thuộc PX01)',
            category: 'UPDATE hợp lệ cùng phòng',
            actions: ["UPDATE CHITIETXN SET MaKTV = 'KTV02' WHERE MaPhieu = 'P00001' AND MaXN = 'XN01';"],
          },
          {
            name: 'UPDATE vi phạm: đổi MaKTV trên (P00001, XN01) sang KTV05 (PX03 Vi sinh) -> ROLLBACK',
            category: 'UPDATE đổi KTV lệch phòng',
            actions: ["UPDATE CHITIETXN SET MaKTV = 'KTV05' WHERE MaPhieu = 'P00001' AND MaXN = 'XN01';"],
          },
          {
            name: 'UPDATE vi phạm: đổi MaXN trên (P00006, XN05, KTV05) sang XN01 (PX01 ≠ PX03) -> ROLLBACK',
            category: 'UPDATE đổi XN lệch phòng',
            actions: ["UPDATE CHITIETXN SET MaXN = 'XN01' WHERE MaPhieu = 'P00006' AND MaXN = 'XN05';"],
          },
          {
            name: 'Batch đa dòng hợp lệ: thêm 2 xét nghiệm thuộc 2 phòng khác nhau đều khớp KTV (PX01 & PX02)',
            category: 'Đa dòng hợp lệ',
            actions: [
              "INSERT INTO CHITIETXN VALUES ('P00006', 'XN01', 'KTV02', N'Bình thường', 120000), ('P00006', 'XN03', 'KTV04', N'Bất thường', 80000);",
            ],
          },
          {
            name: 'Batch đa dòng hỗn hợp: dòng 1 khớp phòng, dòng 2 lệch phòng -> ROLLBACK toàn bộ giao dịch',
            category: 'Đa dòng hỗn hợp (1 đúng + 1 sai)',
            actions: [
              "INSERT INTO CHITIETXN VALUES ('P00006', 'XN01', 'KTV01', N'Bình thường', 120000), ('P00006', 'XN04', 'KTV05', N'Bình thường', 90000);",
            ],
          },
        ],
      },
      {
        id: 'HC16_Q31',
        qNum: '3.1',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'JOIN 6 bảng & DISTINCT',
        ordered: false,
        title: "Bệnh nhân có kết quả Máu 'Bất thường' 2025 do KTV Thạc sĩ làm tại phòng Huyết học",
        prompt:
          'Liệt kê các bệnh nhân (mã, họ tên, tuổi tính đến năm 2025) có kết quả ‘Bất thường’ trong năm 2025 đối với các xét nghiệm lấy mẫu ‘Máu’ do kỹ thuật viên trình độ ‘Thạc sĩ’ thực hiện tại phòng tên ‘Huyết học’.',
        starterSql: '',
        solutionSql: `SELECT DISTINCT bn.MaBN, bn.HoTenBN, 2025 - YEAR(bn.NgaySinh) AS Tuoi
FROM BENHNHAN bn
JOIN PHIEUXN p ON bn.MaBN = p.MaBN
JOIN CHITIETXN ct ON p.MaPhieu = ct.MaPhieu
JOIN XETNGHIEM xn ON ct.MaXN = xn.MaXN
JOIN KYTHUATVIEN ktv ON ct.MaKTV = ktv.MaKTV
JOIN PHONGXN pxn ON xn.MaPXN = pxn.MaPXN
WHERE ct.KetQua = N'Bất thường'
  AND YEAR(p.NgayLayMau) = 2025
  AND xn.LoaiMau = N'Máu'
  AND ktv.TrinhDo = N'Thạc sĩ'
  AND pxn.TenPXN = N'Huyết học';`,
        hint: "Kết cả 6 bảng, tính tuổi bằng 2025 - YEAR(bn.NgaySinh), lọc đủ 5 điều kiện và nhớ dùng DISTINCT để tránh lặp bệnh nhân có nhiều xét nghiệm thỏa mãn.",
        trapWarning:
          'Bệnh nhân có thể có 2 chỉ định xét nghiệm máu cùng Bất thường do KTV Thạc sĩ làm tại phòng Huyết học trong năm 2025 — nếu quên DISTINCT sẽ bị lặp dòng!',
      },
      {
        id: 'HC16_Q32',
        qNum: '3.2',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Tập hợp (INTERSECT & EXCEPT)',
        ordered: false,
        title: "Bệnh nhân 2025 làm cả mẫu 'Máu' & 'Nước tiểu' và TẤT CẢ kết quả 2025 đều 'Bình thường'",
        prompt:
          'Tìm các bệnh nhân (mã, họ tên) đã thực hiện xét nghiệm trong năm 2025 với cả hai loại mẫu ‘Máu’ và ‘Nước tiểu’ nhưng tất cả kết quả của bệnh nhân đó trong năm 2025 đều là ‘Bình thường’.',
        starterSql: '',
        solutionSql: `SELECT bn.MaBN, bn.HoTenBN
FROM BENHNHAN bn
JOIN PHIEUXN p ON bn.MaBN = p.MaBN
JOIN CHITIETXN ct ON p.MaPhieu = ct.MaPhieu
JOIN XETNGHIEM xn ON ct.MaXN = xn.MaXN
WHERE YEAR(p.NgayLayMau) = 2025
  AND xn.LoaiMau = N'Máu'
INTERSECT
SELECT bn.MaBN, bn.HoTenBN
FROM BENHNHAN bn
JOIN PHIEUXN p ON bn.MaBN = p.MaBN
JOIN CHITIETXN ct ON p.MaPhieu = ct.MaPhieu
JOIN XETNGHIEM xn ON ct.MaXN = xn.MaXN
WHERE YEAR(p.NgayLayMau) = 2025
  AND xn.LoaiMau = N'Nước tiểu'
EXCEPT
SELECT bn.MaBN, bn.HoTenBN
FROM BENHNHAN bn
JOIN PHIEUXN p ON bn.MaBN = p.MaBN
JOIN CHITIETXN ct ON p.MaPhieu = ct.MaPhieu
WHERE YEAR(p.NgayLayMau) = 2025
  AND ct.KetQua <> N'Bình thường';`,
        hint: "Dùng (Máu năm 2025) INTERSECT (Nước tiểu năm 2025) EXCEPT (Bệnh nhân có bất kỳ kết quả <> N'Bình thường' trong năm 2025).",
        trapWarning:
          "3 bẫy: (1) Dùng ct.KetQua <> N'Bình thường' trong EXCEPT (không chỉ loại 'Bất thường' vì còn giá trị 'Nghi ngờ' ở mẫu Dịch tỵ hầu!); (2) Không quên YEAR(p.NgayLayMau) = 2025 trong nhánh EXCEPT để tránh loại bệnh nhân có kết quả Bất thường hồi năm 2024; (3) Giữ YEAR = 2025 ở cả 2 nhánh INTERSECT.",
      },
      {
        id: 'HC16_Q33',
        qNum: '3.3',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Phép chia theo phòng riêng',
        ordered: false,
        title: 'Kỹ thuật viên đã thực hiện TẤT CẢ loại xét nghiệm thuộc phòng của chính mình năm 2025',
        prompt:
          'Tìm các kỹ thuật viên (mã, họ tên) đã thực hiện tất cả các loại xét nghiệm thuộc phòng xét nghiệm của chính mình trong năm 2025.',
        starterSql: '',
        solutionSql: `SELECT ktv.MaKTV, ktv.HoTenKTV
FROM KYTHUATVIEN ktv
WHERE EXISTS (
    SELECT 1
    FROM XETNGHIEM xn0
    WHERE xn0.MaPXN = ktv.MaPXN
)
  AND NOT EXISTS (
      SELECT 1
      FROM XETNGHIEM xn
      WHERE xn.MaPXN = ktv.MaPXN
        AND NOT EXISTS (
            SELECT 1
            FROM CHITIETXN ct
            JOIN PHIEUXN p ON ct.MaPhieu = p.MaPhieu
            WHERE ct.MaKTV = ktv.MaKTV
              AND ct.MaXN = xn.MaXN
              AND YEAR(p.NgayLayMau) = 2025
        )
  );`,
        hint: 'Phép chia tương quan theo phòng: tập chia thay đổi theo từng KTV (XETNGHIEM có xn.MaPXN = ktv.MaPXN). Nhớ thêm EXISTS kiểm tra phòng đó có ít nhất 1 loại xét nghiệm!',
        trapWarning:
          '2 bẫy chết người: (1) Phải ràng buộc xn.MaPXN = ktv.MaPXN (chỉ chia trên danh mục xét nghiệm thuộc phòng của KTV đó, không chia trên toàn bảng XETNGHIEM); (2) Phòng chưa có danh mục xét nghiệm nào sẽ lọt qua NOT EXISTS nếu thiếu AND EXISTS (...)!',
      },
      {
        id: 'HC16_Q34',
        qNum: '3.4',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Chống Fan-Trap & Conditional SUM',
        ordered: false,
        title: 'Thống kê số KTV, tổng lượt XN và số lượt Bất thường năm 2025 theo phòng xét nghiệm',
        prompt:
          'Với mỗi phòng xét nghiệm, hãy cho biết số lượng kỹ thuật viên, tổng số lượt xét nghiệm đã thực hiện trong năm 2025 và số lượt có kết quả ‘Bất thường’ trong năm 2025 (tránh nhân chéo dòng). Thông tin hiển thị: Mã phòng, tên phòng, số KTV, tổng lượt XN, số lượt bất thường.',
        starterSql: '',
        solutionSql: `SELECT
    pxn.MaPXN,
    pxn.TenPXN,
    ISNULL(k.SoKTV, 0) AS SoKTV,
    ISNULL(x.TongLuotXN, 0) AS TongLuotXN,
    ISNULL(x.SoLuotBatThuong, 0) AS SoLuotBatThuong
FROM PHONGXN pxn
LEFT JOIN (
    SELECT MaPXN, COUNT(MaKTV) AS SoKTV
    FROM KYTHUATVIEN
    GROUP BY MaPXN
) k ON pxn.MaPXN = k.MaPXN
LEFT JOIN (
    SELECT
        xn.MaPXN,
        COUNT(*) AS TongLuotXN,
        SUM(CASE WHEN ct.KetQua = N'Bất thường' THEN 1 ELSE 0 END) AS SoLuotBatThuong
    FROM XETNGHIEM xn
    JOIN CHITIETXN ct ON xn.MaXN = ct.MaXN
    JOIN PHIEUXN p ON ct.MaPhieu = p.MaPhieu
    WHERE YEAR(p.NgayLayMau) = 2025
    GROUP BY xn.MaPXN
) x ON pxn.MaPXN = x.MaPXN;`,
        hint: 'Tách 2 truy vấn con tổng hợp riêng theo MaPXN (đếm KYTHUATVIEN; đếm tổng lượt & lượt Bất thường năm 2025 qua XETNGHIEM->CHITIETXN->PHIEUXN) rồi LEFT JOIN vào PHONGXN.',
        trapWarning:
          'Tránh kết trực tiếp PHONGXN -> KYTHUATVIEN và PHONGXN -> XETNGHIEM -> CHITIETXN cùng lúc vì phòng có 2 KTV sẽ nhân đôi tổng lượt xét nghiệm (Fan-Trap)!',
      },
      {
        id: 'HC16_Q35',
        qNum: '3.5',
        points: 1.0,
        gradingType: 'SELECT',
        tag: 'Tỷ lệ thực (FLOAT) & WITH TIES',
        ordered: false,
        title: "Phòng XN (>= 10 lượt năm 2025) có tỷ lệ kết quả 'Bất thường' cao nhất",
        prompt:
          'Trong các phòng xét nghiệm có ít nhất 10 lượt xét nghiệm trong năm 2025, tìm phòng xét nghiệm (mã phòng, tên phòng) có tỷ lệ kết quả ‘Bất thường’ trên tổng số lượt xét nghiệm của phòng đó trong năm 2025 cao nhất.',
        starterSql: '',
        solutionSql: `SELECT TOP 1 WITH TIES pxn.MaPXN, pxn.TenPXN
FROM PHONGXN pxn
JOIN XETNGHIEM xn ON pxn.MaPXN = xn.MaPXN
JOIN CHITIETXN ct ON xn.MaXN = ct.MaXN
JOIN PHIEUXN p ON ct.MaPhieu = p.MaPhieu
WHERE YEAR(p.NgayLayMau) = 2025
GROUP BY pxn.MaPXN, pxn.TenPXN
HAVING COUNT(*) >= 10
ORDER BY CAST(SUM(CASE WHEN ct.KetQua = N'Bất thường' THEN 1 ELSE 0 END) AS FLOAT) / COUNT(*) DESC;`,
        hint: "Nhóm theo (MaPXN, TenPXN) trên các phiếu năm 2025, lọc HAVING COUNT(*) >= 10, dùng SELECT TOP 1 WITH TIES và ép kiểu CAST(... AS FLOAT) / COUNT(*) (hoặc 1.0 * ...) khi tính tỷ lệ trong ORDER BY.",
        trapWarning:
          '3 bẫy cực nặng: (1) Phép chia hai số nguyên SUM(...)/COUNT(*) trong SQL Server & SQLite sẽ bị cắt phần thập phân thành 0! Bắt buộc ép kiểu FLOAT hoặc nhân 1.0; (2) Phải có WITH TIES vì bộ dữ liệu ẩn có 2 phòng đồng tỷ lệ 4/10 = 6/15 = 0.40; (3) "Ít nhất 10 lượt" là >= 10 (không phải > 10)!',
      },
    ],
  },
];
