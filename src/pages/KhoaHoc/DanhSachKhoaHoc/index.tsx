import {
	Button,
	Col,
	Input,
	Modal,
	Popconfirm,
	Row,
	Select,
	Table,
	Tag,
	Tooltip,
	message,
} from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import moment from 'moment';
import {
	DeleteOutlined,
	EditOutlined,
	PlusOutlined,
	SortAscendingOutlined,
	SortDescendingOutlined,
} from '@ant-design/icons';
import {
	DANH_SACH_GIANG_VIEN,
	TRANG_THAI_COLOR,
	TRANG_THAI_LABEL,
	TrangThaiKhoaHoc,
} from '@/services/KhoaHoc/typing';
import type { IKhoaHoc } from '@/services/KhoaHoc/typing';
import FormKhoaHoc from './Form';

const { Search } = Input;
const { Option } = Select;

const DanhSachKhoaHoc = () => {
	const { data, loading, getData, setRow, isEdit, setVisible, setIsEdit, visible, xoa } =
		useModel('KhoaHoc.khoaHoc');

	const [searchText, setSearchText] = useState('');
	const [filterGiangVien, setFilterGiangVien] = useState<string | undefined>(undefined);
	const [filterTrangThai, setFilterTrangThai] = useState<TrangThaiKhoaHoc | undefined>(
		undefined,
	);
	const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | undefined>(undefined);

	useEffect(() => {
		getData();
	}, []);

	const handleXoa = (record: IKhoaHoc) => {
		const result = xoa(record.id);
		if (result.success) {
			message.success(result.message);
		} else {
			message.error(result.message);
		}
	};

	const filteredData = data
		.filter((item) => {
			const q = searchText.toLowerCase();
			const matchSearch = item.tenKhoaHoc.toLowerCase().includes(q);
			const matchGiangVien = filterGiangVien ? item.giangVien === filterGiangVien : true;
			const matchTrangThai = filterTrangThai ? item.trangThai === filterTrangThai : true;
			return matchSearch && matchGiangVien && matchTrangThai;
		})
		.sort((a, b) => {
			if (sortOrder === 'asc') return a.soLuongHocVien - b.soLuongHocVien;
			if (sortOrder === 'desc') return b.soLuongHocVien - a.soLuongHocVien;
			return 0;
		});

	const columns: any[] = [
		{
			title: 'ID',
			dataIndex: 'id',
			key: 'id',
			width: 130,
			render: (val: string) => (
				<span style={{ fontFamily: 'monospace', fontSize: 12, color: '#888' }}>
					{val.slice(-8)}
				</span>
			),
		},
		{
			title: 'Tên khóa học',
			dataIndex: 'tenKhoaHoc',
			key: 'tenKhoaHoc',
			ellipsis: true,
		},
		{
			title: 'Giảng viên',
			dataIndex: 'giangVien',
			key: 'giangVien',
			width: 180,
		},
		{
			title: (
				<div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
					Số học viên
					<Tooltip title={sortOrder === 'asc' ? 'Đang tăng dần' : sortOrder === 'desc' ? 'Đang giảm dần' : 'Sắp xếp'}>
						<Button
							type="text"
							size="small"
							icon={
								sortOrder === 'asc' ? (
									<SortAscendingOutlined style={{ color: '#1890ff' }} />
								) : sortOrder === 'desc' ? (
									<SortDescendingOutlined style={{ color: '#1890ff' }} />
								) : (
									<SortAscendingOutlined style={{ color: '#bbb' }} />
								)
							}
							onClick={() => {
								if (!sortOrder) setSortOrder('asc');
								else if (sortOrder === 'asc') setSortOrder('desc');
								else setSortOrder(undefined);
							}}
						/>
					</Tooltip>
				</div>
			),
			dataIndex: 'soLuongHocVien',
			key: 'soLuongHocVien',
			width: 160,
			align: 'center' as const,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			key: 'trangThai',
			width: 140,
			align: 'center' as const,
			render: (val: TrangThaiKhoaHoc) => (
				<Tag color={TRANG_THAI_COLOR[val]}>{TRANG_THAI_LABEL[val]}</Tag>
			),
		},
		{
			title: 'Ngày tạo',
			dataIndex: 'ngayTao',
			key: 'ngayTao',
			width: 130,
			render: (val: string) => (val ? moment(val).format('DD/MM/YYYY') : ''),
		},
		{
			title: 'Thao tác',
			key: 'action',
			fixed: 'right' as const,
			width: 110,
			align: 'center' as const,
			render: (_: any, record: IKhoaHoc) => (
				<div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
					<Tooltip title="Chỉnh sửa">
						<Button
							type="primary"
							icon={<EditOutlined />}
							size="small"
							onClick={() => {
								setRow(record);
								setIsEdit(true);
								setVisible(true);
							}}
						/>
					</Tooltip>
					<Tooltip
						title={
							record.soLuongHocVien > 0
								? 'Không thể xóa khóa học đã có học viên'
								: 'Xóa khóa học'
						}
					>
						<Popconfirm
							title="Xác nhận xóa"
							description={`Bạn có chắc chắn muốn xóa khóa học "${record.tenKhoaHoc}"?`}
							onConfirm={() => handleXoa(record)}
							okText="Xóa"
							cancelText="Hủy"
							okButtonProps={{ danger: true }}
							disabled={record.soLuongHocVien > 0}
						>
							<Button
								type="primary"
								danger
								icon={<DeleteOutlined />}
								size="small"
								disabled={record.soLuongHocVien > 0}
							/>
						</Popconfirm>
					</Tooltip>
				</div>
			),
		},
	];

	return (
		<div style={{ padding: 24, background: '#fff' }}>
			<div
				style={{
					display: 'flex',
					justifyContent: 'space-between',
					alignItems: 'center',
					marginBottom: 16,
				}}
			>
				<span style={{ fontSize: 20, fontWeight: 600 }}>Danh sách khóa học</span>
				<Button
					type="primary"
					icon={<PlusOutlined />}
					onClick={() => {
						setRow(undefined);
						setIsEdit(false);
						setVisible(true);
					}}
				>
					Thêm khóa học
				</Button>
			</div>

			<Row gutter={[12, 12]} style={{ marginBottom: 16 }}>
				<Col xs={24} sm={10} md={8}>
					<Search
						placeholder="Tìm kiếm theo tên khóa học..."
						allowClear
						onSearch={(val) => setSearchText(val)}
						onChange={(e) => {
							if (!e.target.value) setSearchText('');
						}}
					/>
				</Col>
				<Col xs={12} sm={7} md={6}>
					<Select
						placeholder="Lọc theo giảng viên"
						allowClear
						style={{ width: '100%' }}
						onChange={(val) => setFilterGiangVien(val)}
					>
						{DANH_SACH_GIANG_VIEN.map((gv) => (
							<Option key={gv} value={gv}>
								{gv}
							</Option>
						))}
					</Select>
				</Col>
				<Col xs={12} sm={7} md={6}>
					<Select
						placeholder="Lọc theo trạng thái"
						allowClear
						style={{ width: '100%' }}
						onChange={(val) => setFilterTrangThai(val)}
					>
						{Object.values(TrangThaiKhoaHoc).map((tt) => (
							<Option key={tt} value={tt}>
								{TRANG_THAI_LABEL[tt]}
							</Option>
						))}
					</Select>
				</Col>
			</Row>

			<Table
				dataSource={filteredData}
				columns={columns}
				rowKey="id"
				bordered
				loading={loading}
				scroll={{ x: 'max-content' }}
				pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `Tổng: ${total} khóa học` }}
				locale={{ emptyText: 'Chưa có khóa học nào' }}
			/>

			<Modal
				destroyOnClose
				footer={false}
				title={isEdit ? 'Chỉnh sửa khóa học' : 'Thêm khóa học mới'}
				visible={visible}
				onCancel={() => setVisible(false)}
				width={780}
			>
				<FormKhoaHoc />
			</Modal>
		</div>
	);
};

export default DanhSachKhoaHoc;
