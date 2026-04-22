import { useState } from 'react';
import * as KhoaHocService from '@/services/KhoaHoc';
import type { IKhoaHoc } from '@/services/KhoaHoc/typing';

export default () => {
	const [data, setData] = useState<IKhoaHoc[]>([]);
	const [visible, setVisible] = useState<boolean>(false);
	const [isEdit, setIsEdit] = useState<boolean>(false);
	const [row, setRow] = useState<IKhoaHoc | undefined>();
	const [loading, setLoading] = useState<boolean>(false);

	const getData = () => {
		setLoading(true);
		const list = KhoaHocService.getAll();
		setData(list);
		setLoading(false);
	};

	const themMoi = (
		values: Omit<IKhoaHoc, 'id' | 'ngayTao'>,
	): { success: boolean; message: string } => {
		if (KhoaHocService.isTenTrung(values.tenKhoaHoc)) {
			return { success: false, message: 'Tên khóa học đã tồn tại!' };
		}
		KhoaHocService.create(values);
		getData();
		return { success: true, message: 'Thêm khóa học thành công!' };
	};

	const capNhat = (
		id: string,
		values: Partial<IKhoaHoc>,
	): { success: boolean; message: string } => {
		if (values.tenKhoaHoc && KhoaHocService.isTenTrung(values.tenKhoaHoc, id)) {
			return { success: false, message: 'Tên khóa học đã tồn tại!' };
		}
		KhoaHocService.update(id, values);
		getData();
		return { success: true, message: 'Cập nhật khóa học thành công!' };
	};

	const xoa = (id: string): { success: boolean; message: string } => {
		const result = KhoaHocService.remove(id);
		if (result.success) getData();
		return result;
	};

	return {
		data,
		loading,
		visible,
		setVisible,
		isEdit,
		setIsEdit,
		row,
		setRow,
		getData,
		themMoi,
		capNhat,
		xoa,
	};
};
