import { createBrowserRouter, RouterProvider } from "react-router";
import Home  from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup'
import AddFriend from "./pages/AddFriend";

const router = createBrowserRouter([
  {path: "/", element : <Home/>},
  {path: "/Login", element : <Login/>},
  {path: "/Signup", element : <Signup/>},
  {path: "/AddFriend", element : <AddFriend/>},

])


export default function App() {
  return <RouterProvider router={router} />;
}