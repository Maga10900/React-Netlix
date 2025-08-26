import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import NfxLogo from '../assets/netflixLogo.svg'
import { useTranslation } from 'react-i18next'
import LanguageSelect from './LanguageSelect'
import { useAccessTokenStore } from '../stores/accessTokenStore'
import axios from 'axios'
const NavBar = () => {
    const navigate = useNavigate()
    const { t } = useTranslation()
    const { accessToken, setAccessToken } = useAccessTokenStore()
    const [checkLogin, setCheckLogin] = useState("signInButton")
    const handleLogOut = async (e) => {
        if (accessToken != '') {
            if (checkLogin === 'logOut') {
                e.preventDefault()
                try {
                    const res = await axios.post(`api/auth/logout`)
                    setAccessToken('')
                    window.location.reload();
                    
                }
                catch (error) {
                    console.error("Error LogOut", error)
                }
            }
        }
        else {
            navigate('/sign-in')
        }
    }
    useEffect(() => {
        if (accessToken != '') {
            setCheckLogin(checkLogin === 'signInButton' ? 'logOut' : 'signInButton')
        }
        else {
            setCheckLogin(checkLogin === 'signInButton' ? 'signInButton' : 'logOut')
        }
    }, [accessToken])

    return (
        <nav className='w-full  px-[144px] flex justify-between items-center'>
            <img className='w-40 h-[48px] mt-5' src={NfxLogo} alt="NetlixLogo" />
            <div className='flex gap-2 pt-7'>
                <LanguageSelect />
                <button onClick={handleLogOut} className='w-fit h-[33px] border rounded-sm border-[#E50914] text-white bg-[#E50914] px-4 hover:cursor-pointer'>{t(`${checkLogin}`)}</button>
            </div>
        </nav>
    )
}

export default NavBar