import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Layout

import AdminLayout from "./layout/AdminLayout";
import AuthLayout from "./layout/AuthLayout";
import PublicLayout from "./layout/PublicLayout";

//  Pages
import Home from "./pages/public/Home";
import PostDetall from "./pages/public/PostDetall";
import Posts from "./pages/public/Posts";

import Login from "./pages/auth/Login";

import Dashboard from "./pages/admin/Dashboard";
import CreatePost from "./pages/admin/CreatePost";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "/posts",
        element: <Posts />,
      },
      {
        path: "/posts/:id",
        element: <PostDetall />,
      },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "createpost",
        element: <CreatePost />,
      },
      {
        path: "edit/:id",
        element: <CreatePost />,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [{ index: true, element: <Login /> }],
  },
]);

function App() {
  return <RouterProvider router={routes} />;
}

export default App;
