import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Story from "./pages/Story";

export const routes = createBrowserRouter([
    {
        path: '/',
        element: <App/>,
        children:[
            {
                path: '/',
                element: <Home/>
            },
            {
                path: '/our-services',
                element: <Services/>
            },
            {
                path: '/our-story',
                element: <Story/>
            }
        ]
    }
])