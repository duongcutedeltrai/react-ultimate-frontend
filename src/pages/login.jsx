import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Form, Input, Flex, notification } from 'antd';
import { Link, useNavigate } from "react-router-dom"
import { loginUserAPI } from "../services/api.service";
import { useContext, useState } from "react";
import { AuthContext } from "../components/context/auth.context";


const LoginPage = () => {
    const [form] = Form.useForm()
    const [isDone, setIsDone] = useState(false)
    const { setUser } = useContext(AuthContext)

    const navigate = useNavigate();

    const onFinish = async (values) => {
        setIsDone(true)
        const res = await loginUserAPI(
            values.email,
            values.password,
        )
        if (res.data) {
            notification.success({
                message: "login user",
            })
            localStorage.setItem("access_token", res.data.access_token)
            setUser(res.data.user)
            navigate("/");
        } else {
            notification.error({
                message: "login user",
                description: JSON.stringify(res.message)
            })
            setIsDone(false)
        }
    }

    return (
        <Form
            layout="vertical"
            name="login"
            initialValues={{ remember: true }}
            style={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}
            onFinish={onFinish}
        >
            <div style={{ display: "flex", gap: "10px", flexDirection: "column", paddingTop: "20px" }}>
                <Form.Item
                    label="Email"
                    name="email"
                    rules={[{ required: true, message: 'Please input your email!' }]}
                >
                    <Input prefix={<UserOutlined />} type="email" placeholder="email" />
                </Form.Item>
                <Form.Item
                    label="Password"
                    name="password"
                    rules={[{ required: true, message: 'Please input your Password!' }]}
                >
                    <Input.Password
                        prefix={<LockOutlined />}
                        type="password"
                        placeholder="Password"
                        onKeyDown={(e) => { if (e.key === "Enter") form.submit() }}
                    />
                </Form.Item>
                <Form.Item>
                    <Flex justify="space-between" align="center">
                        <Button loading={isDone} type="primary" htmlType="submit" style={{ width: "70px" }}>
                            Log in
                        </Button>
                        <Link to="/">Go to HomePage</Link>
                    </Flex>
                </Form.Item>
                <p>Chưa có tài khoản? <Link to="/register">Đăng ký tại đây</Link></p>
            </div>
        </Form >
    )
}

export default LoginPage;