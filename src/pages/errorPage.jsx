import { Link, useRouteError } from "react-router-dom";
import { Button, Result } from 'antd';
import '../styles/error.css'
const ErrorPage = () => {
    const error = useRouteError();
    console.error(error);

    return (
        <div id="error-page">
            <Result
                status="403"
                title="403"
                subTitle={error.statusText || error.message}
                extra={<Button type="primary">
                    <Link to="/">
                        Back to Home
                    </Link>
                </Button>}
            />
        </div>
    );
}

export default ErrorPage