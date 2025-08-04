import { Button, Input, InputNumber, message, Modal, notification, Select } from "antd"
import { useState } from "react"
import { createBookAPI, handleUploadFile } from "../../services/api.service"

const BookForm = (props) => {
    const { loadBooks } = props
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedFile, setSelectedFile] = useState(null)
    const [preview, setPreview] = useState(null)
    const [mainText, setMainText] = useState("");
    const [author, setAuthor] = useState("");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");
    const [category, setCategory] = useState("");

    const handleOnchangeFile = (e) => {
        if (!e.target.files || e.target.files.length === 0) {
            setSelectedFile(null)
            setPreview(null)
            return
        }

        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file)
            setPreview(URL.createObjectURL(file))
        }
    }

    const handleSubmitCreateBooks = async () => {
        if (!selectedFile) {
            notification.error({
                message: "error create book",
                description: "vui long up anh thumbnail"
            })
            return;
        }

        //step1: upload file
        const resUploadFiLe = await handleUploadFile(selectedFile, "book")
        if (resUploadFiLe.data) {
            const newThumbnail = resUploadFiLe.data.fileUploaded
            //create book
            const resBook = await createBookAPI(newThumbnail, mainText, author, price, quantity, category);
            if (resBook.data) {
                resetModalBooks()
                await loadBooks()
                notification.success({
                    message: " create book",
                    description: " tao moi thanh cong"
                })

            } else {
                notification.error({
                    message: "error create book",
                    description: JSON.stringify(resBook.message)
                })
            }
        }
        else {
            notification.error({
                message: "error upload file",
                description: JSON.stringify(resUploadFiLe.message)
            })
        }
    }
    const resetModalBooks = () => {
        setIsModalOpen(false)
        setAuthor("")
        setCategory("")
        setMainText("")
        setPrice("")
        setQuantity("")
        setSelectedFile("")
        setPreview("")
    }


    return (

        <div className="book-form" style={{ margin: "20px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h3>Table Book</h3>
                <Button type="primary" onClick={
                    () => { setIsModalOpen(true) }
                }>Create Book</Button>
                <Modal
                    title="Basic Modal"
                    closable={{ 'aria-label': 'Custom Close Button' }}
                    open={isModalOpen}
                    onOk={() => { handleSubmitCreateBooks() }}
                    onCancel={() => resetModalBooks()
                    }
                    okText={"Create"}
                >
                    <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
                        <div>
                            <span>Tieu de </span>
                            <Input
                                value={mainText}
                                onChange={(e) => setMainText(e.target.value)}
                            //controller component
                            />
                        </div>

                        <div>
                            <span>Tac Gia</span>
                            <Input
                                value={author}
                                onChange={(e) => setAuthor(e.target.value)}
                            />
                        </div>

                        <div style={{ display: "flex", flexDirection: " column" }}>
                            <span>Gia tien</span>
                            <InputNumber
                                addonAfter="đ"
                                defaultValue={100000}
                                controls
                                onChange={(value) => setPrice(value)}
                            />
                        </div>

                        <div style={{ display: "flex", flexDirection: " column" }}>
                            <span>So luong</span>
                            <InputNumber
                                controls
                                onChange={(value) => setQuantity(value)}
                            />
                        </div>


                        <div style={{ display: "flex", flexDirection: " column" }}>
                            <span>The Loai</span>
                            <Select
                                style={{ width: "100%" }}
                                onChange={(value) => setCategory(value)}
                                options={[
                                    { value: 'Arts', label: 'Arts' },
                                    { value: 'Business', label: 'Business' },
                                    { value: 'Comics', label: 'Comics' },

                                    { value: 'Cooking', label: 'Cooking' },
                                    { value: 'Entertainment', label: 'Entertainment' },
                                    { value: 'History', label: 'History' },

                                    { value: 'Music', label: 'Music' },
                                    { value: 'Sports', label: 'Sports' },
                                    { value: 'Teen', label: 'Teen' },
                                    { value: 'Travel', label: 'Travel' },

                                ]}

                            />
                        </div>

                        <div>
                            <p >Anh Thumbnail</p>
                            <div>
                                <label htmlFor="btnUpload"
                                    style={{ padding: "5px", backgroundColor: "yellow", cursor: "pointer" }}
                                >Upload Avatar
                                </label>
                                <input type="file"
                                    id="btnUpload"
                                    onChange={(e) => handleOnchangeFile(e)}
                                    onClick={(e) => {
                                        e.target.value = null
                                    }}
                                    hidden
                                />
                            </div>

                            {preview && <div>
                                <>
                                    <img height={250} width={300}
                                        src={preview} onClick={(event) => {
                                            event.currentTarget.value = null

                                        }}
                                    />
                                </>
                            </div>}
                        </div>
                    </div>
                </Modal>
            </div>
        </div>
    )
}

export default BookForm