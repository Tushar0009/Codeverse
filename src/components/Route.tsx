import { createBrowserRouter } from "react-router";
import HomePage from "./HomePage";
import Layout from "./Layout";
import ProblemSolvingArea from "./ProblemSolvingArea";


const routes = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {index: true, element: <HomePage /> },
            {path : "/problem/:id" , element: <ProblemSolvingArea/>}
        ]
    }
]);
export default routes;