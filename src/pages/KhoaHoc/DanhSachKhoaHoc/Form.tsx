import { Button, Form, Input, InputNumber, Select, message } from 'antd';
import { useModel } from 'umi';
import TinyEditor from '@/components/TinyEditor';
import {
	DANH_SACH_GIANG_VIEN,
	TRANG_THAI_LABEL,
	TrangThaiKhoaHoc,
} from '@/services/KhoaHoc/typing';

const { Option } = Select;

const FormKhoaHoc = () => {
	const { row, isEdit, setVisible, themMoi, capNhat } = useModel('KhoaHoc.khoaHoc');
	const [form] = Form.useForm();

	const handleFinish = (values: any) => {
		const payload = {
			tenKhoaHoc: values.tenKhoaHoc?.trim(),
			giangVien: values.giangVien,
			soLuongHocVien: values.soLuongHocVien ?? 0,
			moTa: values.moTa || '',
			trangThai: values.trangThai,
		};

		let result: { success: boolean; message: string };
		if (isEdit && row) {
			result = capNhat(row.id, payload);
		} else {
			result = themMoi(payload);
		}

		if (result.success) {
			message.success(result.message);
			setVisible(false);
		} else {
			message.error(result.message);
		}
	};

	return (
		<Form
			form={form}
			layout="vertical"
			onFinish={handleFinish}
			initialValues={{
				...row,
				trangThai: row?.trangThai ?? TrangThaiKhoaHoc.DANG_MO,
				soLuongHocVien: row?.soLuongHocVien ?? 0,
			}}
		>
			<Form.Item
				label="Tên khóa học"
				name="tenKhoaHoc"
				rules={[
					{ required: true, message: 'Vui lòng nhập tên khóa học!' },
					{ max: 100, message: 'Tên khóa học không được vượt quá 100 ký tự!' },
				]}
			>
				<Input placeholder="Nhập tên khóa học" maxLength={100} showCount />
			</Form.Item>

			<Form.Item
				label="Giảng viên"
				name="giangVien"
				rules={[{ required: true, message: 'Vui lòng chọn giảng viên!' }]}
			>
				<Select placeholder="Chọn giảng viên" allowClear showSearch>
					{DANH_SACH_GIANG_VIEN.map((gv) => (
						<Option key={gv} value={gv}>
							{gv}
						</Option>
					))}
				</Select>
			</Form.Item>

			<Form.Item
				label="Số lượng học viên"
				name="soLuongHocVien"
				rules={[{ required: true, message: 'Vui lòng nhập số lượng học viên!' }]}
			>
				<InputNumber
					min={0}
					style={{ width: '100%' }}
					placeholder="Nhập số lượng học viên"
				/>
			</Form.Item>

			<Form.Item
				label="Trạng thái"
				name="trangThai"
				rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
			>
				<Select placeholder="Chọn trạng thái">
					{Object.values(TrangThaiKhoaHoc).map((tt) => (
						<Option key={tt} value={tt}>
							{TRANG_THAI_LABEL[tt]}
						</Option>
					))}
				</Select>
			</Form.Item>

			<Form.Item label="Mô tả khóa học" name="moTa">
				<TinyEditor height={280} hideMenubar miniToolbar />
			</Form.Item>

			<div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
				<Button onClick={() => setVisible(false)}>Hủy</Button>
				<Button type="primary" htmlType="submit">
					{isEdit ? 'Lưu thay đổi' : 'Thêm mới'}
				</Button>
			</div>
		</Form>
	);
};

export default FormKhoaHoc;
