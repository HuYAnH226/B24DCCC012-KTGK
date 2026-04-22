export enum TrangThaiKhoaHoc {
	DANG_MO = 'DANG_MO',
	DA_KET_THUC = 'DA_KET_THUC',
	TAM_DUNG = 'TAM_DUNG',
}

export const TRANG_THAI_LABEL: Record<TrangThaiKhoaHoc, string> = {
	[TrangThaiKhoaHoc.DANG_MO]: 'Đang mở',
	[TrangThaiKhoaHoc.DA_KET_THUC]: 'Đã kết thúc',
	[TrangThaiKhoaHoc.TAM_DUNG]: 'Tạm dừng',
};

export const TRANG_THAI_COLOR: Record<TrangThaiKhoaHoc, string> = {
	[TrangThaiKhoaHoc.DANG_MO]: 'green',
	[TrangThaiKhoaHoc.DA_KET_THUC]: 'default',
	[TrangThaiKhoaHoc.TAM_DUNG]: 'orange',
};

export const DANH_SACH_GIANG_VIEN: string[] = [
	'Nguyễn Văn An',
	'Trần Thị Bình',
	'Lê Văn Cường',
	'Phạm Thị Dung',
	'Hoàng Văn Em',
	'Vũ Thị Phương',
	'Đặng Văn Quang',
];

export interface IKhoaHoc {
	id: string;
	tenKhoaHoc: string;
	giangVien: string;
	soLuongHocVien: number;
	moTa: string;
	trangThai: TrangThaiKhoaHoc;
	ngayTao: string;
}
