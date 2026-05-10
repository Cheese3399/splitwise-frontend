import { createBrowserRouter, RouterProvider } from "react-router";
import Home  from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup'
import AddExpensse from "./pages/AddExpense";

const router = createBrowserRouter([
  {path: "/", element : <Home/>},
  {path: "/Login", element : <Login/>},
  {path: "/Signup", element : <Signup/>},
  {path: "/AddExpense", element : <AddExpensse/>},


])


export default function App() {
  return <RouterProvider router={router} />;
}