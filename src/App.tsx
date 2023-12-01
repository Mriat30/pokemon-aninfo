
import Background from './components/layout/Background'
import Layout from './components/layout/Layout'
import {Outlet} from "react-router-dom";

function App() {

    return (
            <Background>
                <Layout>
                    <Outlet />
                </Layout>
            </Background>
    )
}

export default App
