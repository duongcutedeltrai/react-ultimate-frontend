import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AppstoreOutlined, LoginOutlined, MailOutlined, SettingOutlined, UserOutlined } from '@ant-design/icons';
import { Menu, message } from 'antd';
import { Children, use, useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/auth.context';
import { logOutAPI } from '../../services/api.service';
const Header = () => {
    const navigate = useNavigate();
    let location = useLocation()
    // useEffect(() => {
    //     console.log(location)
    //     if (location && location.pathname) {
    //         const allRoutes = ["book", "user"];
    //         const currentRoute = allRoutes.find(item => `/${item}` === location.pathname);
    //         if (currentRoute) {
    //             setCurrent(currentRoute);
    //         } else {
    //             setCurrent("home")
    //         }
    //     }
    // }, [location]);
    const [current, setCurrent] = useState("home");
    const { user, setUser } = useContext(AuthContext)
    const onClick = e => {
        setCurrent(e.key);
    };

    const handleLogOut = async () => {
        const res = await logOutAPI()
        if (res.data) {
            //clear data
            localStorage.removeItem("access_token");
            setUser({
                email: "",
                phone: "",
                fullName: "",
                role: "",
                avatar: "",
                id: ""
            })
            message.success("log out thanh cong")
            navigate("/")

        }
    }

    const items = [
        {
            label: <Link to={"/"}>Home</Link>,
            key: 'home',
            icon: <MailOutlined />,
        },
        {
            label: <Link to={"/User"}>Users</Link>,
            key: 'users',
            icon: <AppstoreOutlined />,
        },
        {
            label: <Link to={"/Book"}>Products</Link>,
            key: 'books',
            icon: <SettingOutlined />,
        },

        ...(!user.id ? [{
            label: <Link to={"/login"}>Đăng nhập</Link>,
            key: "login",
            icon: <LoginOutlined />,
        }] : []),

        ...(user.id ? [{
            label: `Welcome ${user.fullName}`,
            key: "setting",
            icon: <UserOutlined />,
            children: [
                {
                    label: <p onClick={() => handleLogOut()}>Đăng xuất</p>,
                    key: "logout"
                }
            ]
        }] : []),

    ];

    return (
        <Menu
            onClick={onClick}
            selectedKeys={[current]}
            mode="horizontal"
            items={items} />
    )
}

export default Header