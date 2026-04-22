import type { IKhoaHoc } from './typing';

const STORAGE_KEY = 'khoa_hoc_data';

export const getAll = (): IKhoaHoc[] => {
	return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

export const getById = (id: string): IKhoaHoc | undefined => {
	return getAll().find((item) => item.id === id);
};

export const isTenTrung = (ten: string, excludeId?: string): boolean => {
	return getAll().some(
		(item) =>
			item.tenKhoaHoc.toLowerCase().trim() === ten.toLowerCase().trim() &&
			item.id !== excludeId,
	);
};

export const create = (data: Omit<IKhoaHoc, 'id' | 'ngayTao'>): IKhoaHoc => {
	const list = getAll();
	const newItem: IKhoaHoc = {
		...data,
		id: Date.now().toString(),
		ngayTao: new Date().toISOString(),
	};
	list.unshift(newItem);
	localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
	return newItem;
};

export const update = (id: string, data: Partial<IKhoaHoc>): void => {
	const list = getAll();
	const index = list.findIndex((item) => item.id === id);
	if (index !== -1) {
		list[index] = { ...list[index], ...data };
		localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
	}
};

export const remove = (id: string): { success: boolean; message: string } => {
	const item = getById(id);
	if (!item) return { success: false, message: 'Không tìm thấy khóa học!' };
	if (item.soLuongHocVien > 0) {
		return {
			success: false,
			message: `Khóa học "${item.tenKhoaHoc}" đang có ${item.soLuongHocVien} học viên, không thể xóa!`,
		};
	}
	const list = getAll().filter((i) => i.id !== id);
	localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
	return { success: true, message: 'Xóa khóa học thành công!' };
};
