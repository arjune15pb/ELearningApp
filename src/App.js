import Hero from "./pages/app/hero/Hero";
import Nav from "./components/nav/Nav";
import Courses from "./pages/app/courses/Courses";
import { createBrowserRouter,RouterProvider, isRouteErrorResponse } from "react-router-dom";
import Details from "./pages/app/details/Details";
import Learn from "./pages/app/learn/Learn"
import Chapter from "./pages/app/chapter/Chapter";
import Page404 from "./pages/misc/Page404/Page404";

function App() {

  const routes=createBrowserRouter([
    {path: "/", element:<Nav />, errorElement:<Page404 /> ,children:[
      { path: "", element: <Hero /> },
      {path:"/courses", children:[
        {path:"", element:<Courses/>},
        {path:":courseId", children:[
          {path:"", element:<Details/>},{path:"learning", element:<Learn />, children:[{path:"chapter/:chapterId", element:<Chapter/>}]}
        ]}
      ]} 
    ]}
  ]);
  return (
    <RouterProvider router={routes}></RouterProvider>

   
  );
}

export default App;
