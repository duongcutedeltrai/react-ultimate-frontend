import { Button, Drawer, notification } from "antd";
import { useState } from "react";
import { handleUploadFile, updateUserAvatarAPI } from "../../services/api.service";

const ViewUserDetail = (props) => {
    const { dataDetail, setDataDetail, isDetailOpen, setIsDetailOpen, loadUser } = props;
    const [selectedFile, setSelectedFile] = useState(null)
    const [preview, setPreview] = useState(null)

    // update anh stackoverflow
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

    const handleUpdateAvatar = async () => {
        //step1 : upload file
        const resUpload = await handleUploadFile(selectedFile, "avatar")
        if (resUpload.data) {
            //success
            const newAvatar = resUpload.data.fileUploaded
            //ste2: upload user
            const resUpdateAvatar = await updateUserAvatarAPI(
                newAvatar,
                dataDetail._id,
                dataDetail.fullName,
                dataDetail.phone
            )
            if (resUpdateAvatar.data) {
                setIsDetailOpen(false)
                setSelectedFile(null)
                setPreview(null)
                await loadUser() //load lai trang

                notification.success({
                    message: "Update User data",
                    description: "cap nhat thanh cong"
                })
            }
            else {
                notification.error({
                    message: "Error upload file",
                    description: JSON.stringify(resUpdateAvatar.message)
                })
            }
        }
        else {
            //failed
            notification.error({
                message: "Error upload file",
                description: JSON.stringify(resUpload.message)
            })
        }
    }

    //end upadte anh
    return (
        <Drawer
            width={"50vw"}
            title="Detail User"
            closable={{ 'aria-label': 'Close Button' }}
            onClose={() => {
                setDataDetail(null)
                setIsDetailOpen(false)
            }
            }
            open={isDetailOpen}

        >
            {dataDetail ? (
                <>
                    <p>Id: {dataDetail._id}</p>
                    <p>FullName: {dataDetail.fullName}</p>
                    <p>Email: {dataDetail.email}</p>
                    <p>Phone: {dataDetail.phone}</p>

                    {/* avatar */}
                    <div>
                        <img height={250} width={300}
                            src={`${import.meta.env.VITE_BACKEND_URL}/images/avatar/${dataDetail.avatar}`} />
                    </div>
                    <div>
                        <label htmlFor="btnUpload"
                            style={{ padding: "20px", backgroundColor: "yellow", cursor: "pointer" }}
                        >Upload Avatar
                        </label>
                        <input type="file"
                            id="btnUpload"
                            onChange={handleOnchangeFile}
                            hidden />
                    </div>

                    {preview && <div>
                        <>
                            <img height={250} width={300}
                                src={preview} />
                            <Button
                                type="primary"
                                onClick={handleUpdateAvatar}
                            >Save</Button></>
                    </div>}
                    {/* update avatar */}
                </>
            ) : (
                <>
                    <p>Không có dữ liệu</p>
                </>
            )
            }
        </Drawer >
    )
}

export default ViewUserDetail