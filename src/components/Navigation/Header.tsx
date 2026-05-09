import React from "react";
import Logo from '../../assets/images/logo.png'
import { useNavigate } from "react-router-dom";

const Header: React.FC = () => {
    const navigate = useNavigate();

    return(
        <div className="z-50 fixed top-0 left-0 px-4 py-2 flex items-center justify-between  bg-second-custom text-center w-full">
            <div onClick={() =>navigate('/')} className="flex gap-2 items-center cursor-pointer">
                <img src={Logo} className="w-10 h-10 object-cover" alt="Chelsea logo" />
                <div className="text-white font-bold text-3xl uppercase">Chelsea FC</div>
            </div>
            <div className="text-white font-bold text-lg">Squad 2025-2026</div>
        </div>
    )
}

export default Header;