import { Drawer, Flex } from "antd"


const ViewBookDetails = (props) => {
    const { dataDetail,
        setDataDetail,
        isBookDetail,
        setIsBookDetail, loadBooks } = props
    return (
        <Drawer
            title="Basic Drawer"
            closable={{ 'aria-label': 'Close Button' }}
            width={"40vw"}
            onClose={() => {
                setDataDetail(null)
                setIsBookDetail(false)
            }}
            open={isBookDetail}
        >
            {dataDetail ? (
                <>
                    <p>Id : {dataDetail._id}</p>
                    <p>Tieu de : {dataDetail.mainText}</p>
                    <p>Tac gia : {dataDetail.author}</p>
                    <p>The loai: {dataDetail.category}</p>
                    <p>Gia tien: {
                        new Intl.NumberFormat('vi-VN', {
                            style: 'currency',
                            currency: 'VND',
                        }).format(dataDetail.price)
                    }</p>
                    <p>So luong: {dataDetail.quantity}</p>
                    <p>Da ban: {dataDetail.sold}</p>
                    <p>Thumbnail: </p>

                    {/* anh */}
                    <div>
                        <img
                            height={250} width={300}
                            src={`${import.meta.env.VITE_BACKEND_URL}/images/book/${dataDetail.thumbnail}`} />
                    </div>
                </>
            ) : <p> khong co du lieu</p>}

        </Drawer>
    )
}

export default ViewBookDetails