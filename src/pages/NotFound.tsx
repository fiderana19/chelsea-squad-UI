import React, { lazy, Suspense } from 'react';
import ChelseaLogo from '../assets/images/logo.png'
const Header = lazy(() => import('@/components/Navigation/Header'));
import { useNavigate } from 'react-router-dom';

const NotFound: React.FC = () => {
    const navigate = useNavigate();

    return(
        <>
            <Suspense fallback={<div className='text-white z-50 fixed top-0 left-0 px-4 py-2 flex items-center justify-center  bg-second-custom text-center w-full'>Chargement...</div>}>
                <Header />
            </Suspense>
            <div className='min-h-screen flex flex-col justify-center bg-four'>
                <div className='w-80 mx-auto'>
                    <div className='text-center'>
                        <img src={ChelseaLogo} className='h-36 w-36 object-cover mx-auto' alt="Logo chelsea" />
                        <div className='text-lg font-bold mt-4'>CHELSEA: Squad</div>
                    </div>
                    <div className='text-xl font-latobold my-4 text-center'>Erreur 404: Page introuvable !</div>
                    <div onClick={() => navigate('/')} className='underline text-blue-500 cursor-pointer my-4 text-center'>Page d'accueil</div>
                </div>
            </div>
        </>
    )
}

export default NotFound;