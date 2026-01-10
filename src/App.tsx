import { Navigate, Route, Routes } from "react-router-dom"
import UsersList from "./components/UsesrList/UsersList"
import UserEdit from "./components/UserEdit/UserEdit"
import './style/all.scss'

function App() {

  return (
    <>
     <Routes>
      <Route path="/" element={<Navigate to="/users" replace />} />
      <Route element={(<UsersList />)} path="/users"></Route>
      <Route element={(<UserEdit />)} path="/users/:id/edit"></Route>
     </Routes>
    </>
  )
}

export default App
