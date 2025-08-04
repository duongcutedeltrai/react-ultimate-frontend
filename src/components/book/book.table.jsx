
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { message, notification, Pagination, Popconfirm, Space, Table, Tag } from 'antd';
import { useState } from 'react';
import ViewBookDetails from './view.book.detail';
import UpdateBooksModal from './update.book.uncontrol';
import { deleteBookAPI } from '../../services/api.service';
const BookTable = (props) => {
    const { dataBooks, current, setCurrent, pageSize, setPageSize, total, setTotal, loadBooks } = props
    const [dataDetail, setDataDetail] = useState(null)
    const [dataUpdate, setDataUpdate] = useState(null)
    const [isModalUpdateOpen, setIsModalUpdateOpen] = useState(false)
    const [isBookDetail, setIsBookDetail] = useState(false)


    const handleDeleteBook = async (id) => {
        const res = await deleteBookAPI(id);
        if (res.data) {
            notification.success({
                message: "delete book",
                description: "xoa thanh cong"
            })

            await loadBooks()
        }

        else {
            notification.error({
                message: "error delete",
                description: JSON.stringify(res.message)
            })
        }
    }
    const columns = [
        {
            title: "STT",
            render: (_, record, index) => {
                return (
                    <>
                        {(index + 1) - (current - 1)}
                    </>
                )
            }
        },
        {
            title: 'Id',
            dataIndex: '_id',
            render: (_, record) => {
                return (
                    <a href="#" onClick={() => {
                        setDataDetail(record)
                        setIsBookDetail(true)
                    }}>
                        {record._id}
                    </a>
                )
            }
        },
        {
            title: 'Tiêu đề',
            dataIndex: 'mainText',
        },
        {
            title: 'Giá tiền',
            dataIndex: 'price',
            render: (price) => {

                return new Intl.NumberFormat('vi-VN', {
                    style: 'currency',
                    currency: 'VND',
                }).format(price);
            }
        },
        {
            title: 'Số lượng',
            dataIndex: 'quantity',
        },

        {
            title: 'Tác giả',
            dataIndex: 'author',
        },

        {
            title: 'Action',
            key: "action",
            render: (_, record) => (
                <>
                    <div style={{ display: "flex", gap: "20px" }}>
                        <EditOutlined
                            onClick={() => { setIsModalUpdateOpen(true) }}
                            style={{ cursor: "pointer", color: "orange" }}
                        />

                        <Popconfirm
                            title="Xóa tài khoản"
                            description="Bạn chắc chắn muốn xóa chứ"
                            onConfirm={() => {
                                handleDeleteBook(record._id)
                            }
                            }
                            onCancel={(e) => {
                                console.log(e)
                                message.error('Hủy')
                            }}
                            okText="Yes"
                            cancelText="No"
                        ><DeleteOutlined
                                style={{ cursor: 'pointer', color: 'red' }}
                            />
                        </Popconfirm>


                    </div>
                </>

            ),
        },
    ];

    const onChange = (pagination, filters, sorter, extra) => {
        if (pagination && pagination.current) {
            if (+pagination.current !== current) {
                setCurrent(+pagination.current)
            }
        }

        if (pagination && pagination.pageSize) {
            if (+pagination.pageSize !== pageSize) {
                setPageSize(+pagination.pageSize)
            }
        }
    };

    return (
        <>
            <Table columns={columns}
                dataSource={dataBooks}
                rowKey={"_id"}
                pagination={
                    {
                        current: current,
                        pageSize: pageSize,
                        showSizeChanger: true,
                        total: total,
                        showTotal: (total, range) => { return (<div> {range[0]}-{range[1]} trên {total} rows</div>) }
                    }}
                onChange={onChange}
            />

            <ViewBookDetails
                dataDetail={dataDetail}
                setDataDetail={setDataDetail}
                isBookDetail={isBookDetail}
                setIsBookDetail={setIsBookDetail}
                loadBooks={loadBooks}
            />

            <UpdateBooksModal
                dataUpdate={dataUpdate}
                setDataUpdate={setDataUpdate}
                isModalUpdateOpen={isModalUpdateOpen}
                setIsModalUpdateOpen={setIsModalUpdateOpen}
                loadBooks={loadBooks}

            />
        </>
    )
}

export default BookTable