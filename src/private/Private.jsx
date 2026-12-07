import React from 'react';
import useUsers from '../hooks/useUsers';
import { Navigate, useLocation } from 'react-router-dom';
import Spinner from '../components/Spinner';

const Private = ({ children }) => {
    const { user, loader } = useUsers()
    const location = useLocation()
    if (loader) {
        return <Spinner className='h-[70vh]' />
    }
    if (user) {
        return children
    }


    return <Navigate to='/login' state={location.pathname}></Navigate>


};

export default Private;