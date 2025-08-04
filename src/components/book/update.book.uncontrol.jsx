import { Button, Checkbox, Form, Input, InputNumber, Modal, Select } from 'antd';
import FormItem from 'antd/es/form/FormItem';

const UpdateBooksModal = (props) => {
    const { dataUpdate,
        setDataUpdate,
        isModalUpdateOpen,
        setIsModalUpdateOpen,
        loadBooks, preview, setPreview } = props

    const [form] = Form.useForm();

    const handleSubmitBtn = async (values) => {
        const { mainText, author, price, quantity, category } = values;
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


    const handleChange = (value, e) => {
        this.setState({
            mainTextSelected: value,
            mainTextName: e.props.mainText
        })
    }
    return (

        <Modal
            title="Update Books"
            closable={{ 'aria-label': 'Custom Close Button' }}
            open={isModalUpdateOpen}
            onOk={() => setIsModalUpdateOpen(false)}
            onCancel={() => setIsModalUpdateOpen(false)}
        >
            <Form
                form={form}
                name="basic"
                initialValues={{ remember: true }}
                onFinish={handleSubmitBtn}
                // onFinishFailed={onFinishFailed}
                autoComplete="off"
            >
                <Form.Item

                    label="Tieu de"
                    name="mainText"
                    rules={[{ required: true, message: 'Please input your Title!' }]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Tac Gia"
                    name="author"
                    rules={[{ required: true, message: 'Please input your author!' }]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="Gia tien"
                    name="price"
                    rules={[{ required: true, message: 'Please input your price!' }]}
                >
                    <InputNumber
                        style={{ width: "100%" }}
                        controls
                        addonAfter="đ" />

                </Form.Item>

                <Form.Item
                    label="So luong"
                    name="quanlity"
                    rules={[{ required: true, message: 'Please input your author!' }]}
                >
                    <Input />
                </Form.Item>


                <Form.Item label="category"
                    name="category"
                    rules={[{ required: true, message: 'Please input your category!' }]}
                >
                    <Select>
                        <Select.Option value="Arts">Arts</Select.Option>
                        <Select.Option value="Business">Business</Select.Option>
                        <Select.Option value="Comics">Comics</Select.Option>
                        <Select.Option value="Cooking">Cooking</Select.Option>
                        <Select.Option value="Entertainmentemo">Entertainment</Select.Option>
                        <Select.Option value="History">History</Select.Option>
                        <Select.Option value="Music">Music</Select.Option>
                        <Select.Option value="Sports">Sports</Select.Option>
                        <Select.Option value="Teen">Teen</Select.Option>
                        <Select.Option value="Travel">Travel</Select.Option>

                    </Select>


                </Form.Item>

                <FormItem
                    label="anh thumbnai"
                    name="thumbnail"
                >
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
                                style={{ display: "none" }}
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
                </FormItem>
                {/* <Form.Item label={null}>
                    <Button type="primary" htmlType="submit">
                        Submit
                    </Button>
                </Form.Item> */}
            </Form>
        </Modal>
    )
}

export default UpdateBooksModal