import { Button, Input, Form, notification } from "antd"
import { registerUserAPI } from "../services/api.service"
import { Link, useNavigate } from "react-router-dom"

const RegisterPage = () => {
    const [form] = Form.useForm()
    const navigate = useNavigate();
    const onFinish = async (values) => {
        //call api register value
        const res = await registerUserAPI(
            values.fullName,
            values.email,
            values.password,
            values.phone)

        if (res.data) {
            notification.success({
                message: "register user",
                description: " dang ky user thanh cong"
            })
            navigate("/login");
        } else {
            notification.error({
                message: "register user",
                description: JSON.stringify(res.message)
            })
        }
    }
    return (

        <Form
            form={form}  //dac trung cho tung form
            layout="vertical"
            name="basic"
            style={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}
            initialValues={{ remember: true }}
            onFinish={onFinish}
        // onFinishFailed={onFinishFailed}
        >
            <div style={{ display: "flex", gap: "10px", flexDirection: "column", paddingTop: "20px" }}>
                {/* uncontroller component */}
                <h3 style={{ textAlign: "center" }}>Đăng kí Tài khoản</h3>
                <Form.Item
                    label="Full name"
                    name="fullName"
                    rules={[{ required: true, message: 'Please input your fullname!' }]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="email"
                    name="email"
                    rules={[{ required: true, message: 'Please input your email!' }]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    label="password"
                    name="password"
                    rules={[{ required: true, message: 'Please input your password!' }]}
                >
                    <Input.Password />
                </Form.Item>

                <Form.Item
                    label="phone number"
                    name="phone"
                    rules={[{

                        required: true,
                        pattern: new RegExp(/\d+/g),
                        message: "Wrong format!"
                    }
                    ]
                    }
                >
                    <Input />
                </Form.Item>

                <p>Đã có tài khoản? <Link to={"/login"}>
                    Đăng nhập tại đây
                </Link></p>
                {/* <button type="submit">Register</button> */}

                <Button
                    //c2 : co the dung htmlType = "submit" de submit form
                    type="primary"
                    onClick={() => form.submit()}
                >Register
                </Button>

                {/* tu dong dien vao form */}
                <Button onClick={() => {
                    form.setFieldsValue({
                        fullName: " anh duong",
                        email: "duonghaiqb311@gmail.com",
                        password: " 1234",
                        phone: " 0886029512"
                    })
                }}>Auto fill out</Button>
            </div>
        </Form >
    )
}

export default RegisterPage;