
import Header from "./components/layout/header";
import Footer from "./components/layout/footer";
import { Outlet } from "react-router-dom";
import { getAccountAPI } from "./services/api.service";
import { useContext, useEffect } from "react";
import { Spin } from 'antd';
import { AuthContext } from "./components/context/auth.context";


const App = () => {
  const { setUser, isAppLoading, setIsAppLoading } = useContext(AuthContext)

  useEffect(() => {
    fetchUserInfo()
  }, [])

  // const delay = (milSeconds) => {
  //   return new Promise((resolve) => {
  //     setTimeout(() => {
  //       resolve()
  //     }, milSeconds)
  //   })
  // }

  const fetchUserInfo = async () => {
    const res = await getAccountAPI();
    // await delay(3000)
    if (res.data) {
      console.log(res.data.user)
      setUser(res.data.user)
    }
    setIsAppLoading(false)
  }
  return (
    <>
      {isAppLoading === true ?
        <Spin /> :
        <>
          <Header />
          {/* outlet tuong trung cho thang con */}
          <Outlet />
          <Footer />
        </>
      }


    </>
  );
};

export default App;
