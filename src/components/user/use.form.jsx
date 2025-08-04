import { Button, Input, Modal, notification } from "antd"
import { useState } from "react"
import { createUserAPI } from "../../services/api.service";
import '@ant-design/v5-patch-for-react-19'; //v5 tam thoi cua nha antd

const UserForm = (props) => {
    const { loadUser } = props
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false)

    // const handleCancel = () => {
    //     setIsModalOpen(false)
    // }

    const handleSubmitBtn = async () => {
        const res = await createUserAPI(fullName, email, password, phone)
        //thong bao tao moi nguoi dung thanh cao
        if (res.data) {
            notification.success({
                message: "create user",
                description: "Tạo user thành công"
            })
            resetAndCloseModal() //sau khi tao moi thanh cong thi modal tu dong
            await loadUser()
        }
        else {
            notification.error({
                message: "Error create user",
                description: JSON.stringify(res.message)
            })
        }
    }
    //dong modal clear data
    const resetAndCloseModal = () => {
        setIsModalOpen(false)
        setFullName("")
        setEmail("")
        setPassword("")
        setPhone("")
    }


    return (
        <div className="use-form" style={{ margin: "20px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h3>Tables User</h3>
                <Button
                    onClick={() => setIsModalOpen(true)}
                    type="primary"
                >Create User</Button>
            </div>
            <Modal
                title="Create User"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={() => handleSubmitBtn()}
                onCancel={() => resetAndCloseModal()}
                maskClosable={false}
            >
                <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
                    <div>
                        <span>Fullname</span>
                        <Input
                            value={fullName} //controller component
                            onChange={(event) => { setFullName(event.target.value) }}
                        />
                    </div>

                    <div>
                        <span>Email</span>
                        <Input
                            value={email}
                            onChange={(e) => { setEmail(e.target.value) }}
                        />
                    </div>

                    <div>
                        <span>Password</span>
                        <Input.Password
                            value={password}
                            onChange={(e) => { setPassword(e.target.value) }}
                        />
                    </div>

                    <div>
                        <span>Phone Number</span>
                        <Input
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>
                </div>
            </Modal>
        </div >
    )
}

export default UserForm