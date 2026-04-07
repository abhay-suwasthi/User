import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from '../pages/login'
import RegisterUser from '../pages/registerUser'
import Layout from '../Layout/layout'
import UserManagement from '../pages/userManagement'
import Home from '../pages/home'
import ProtectedRoute from './protectedRoute'
import UserDetails from '../pages/userDetails'
import ChangePassword from '../pages/changePassword'

const RoutesPage = () => {
  return (
    <Routes>
         <Route path="/" element={<Login/>}/>
         <Route path="/register" element={<ProtectedRoute> <Layout> <RegisterUser/> </Layout> </ProtectedRoute>}/>
         <Route path="/home" element={<ProtectedRoute> <Layout><Home/></Layout> </ProtectedRoute>}/>
         <Route path="/userManagement" element={<ProtectedRoute><Layout><UserManagement/></Layout></ProtectedRoute>}/>
         <Route path="/user/:id" element={<ProtectedRoute><Layout><UserDetails/></Layout></ProtectedRoute>}/>
         <Route path="/changePassword/:email" element={<ProtectedRoute><Layout><ChangePassword/></Layout></ProtectedRoute>}/>
    </Routes>
  )
}

export default RoutesPage
