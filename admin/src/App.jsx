import "./App.css";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Header from './Components/Header';
import Sidebar from './Components/Siderbar';
import ProductManagement from "./pages/ProductManagement";
import OrderManagement from "./pages/OrderManagement";
import UserManagement from "./pages/UserManagement";

const Layout = () => (
  <section className="main">
    <Header />
    <div className="contentMain flex min-h-screen">
      <div className="sidebarWrapper w-[18%] border-r border-gray-100">
        <Sidebar />
      </div>
      <div className="contentWrapper w-[82%] bg-gray-50 p-8">
        <Outlet />
      </div>
    </div>
  </section>
);

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { path: "/", element: <Dashboard /> },
        { path: "/products", element: <ProductManagement /> },
        { path: "/orders", element: <OrderManagement /> },
        { path: "/users", element: <UserManagement /> },
      ]
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
