import { useState } from 'react'
import SignBg from '../../assets/signBg.jpg'
import NfxLogo from '../../assets/netflixLogo.svg'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useAccessTokenStore } from '../../stores/accessTokenStore'
import Footer from './Footer'
import axios from 'axios'
const Login = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const {setAccessToken} = useAccessTokenStore()
    const handleClick = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post('/api/auth/login', { "email": email, "password": password })
            if(res.data.accessToken != null && res.data.refreshToken != null)
            {
                setAccessToken(res.data.accessToken)
                navigate('/homepage')
            }
        }
        catch (error) {
            console.error("Error Logining into Account", error)
        }
    }

    
    return (
        <div>
            <div className='w-full h-full flex flex-col px-[168px] py-6 bg-blend-screen' style={{ backgroundImage: `url(${SignBg})` }}>
                <img onClick={() => navigate('/')} className='w-[148px] h-10 hover:cursor-pointer' src={NfxLogo} alt="" />
                <div className='flex flex-col px-17 w-full h-screen items-center'>
                    <div className='w-[450px] h-[469px] flex flex-col items-center px-[68px] bg-[#000000]/70 border border-transparent rounded-sm py-12'>

                        <h2 className='text-white font-bold text-3xl mb-[29px] w-full text-left'>{t('signInButton')}</h2>
                        <div className='flex flex-col gap-4'>
                            <input value={email} onChange={(e) => setEmail(e.target.value)} className='w-[314px] text-white border rounded-sm p-4' placeholder={t('emailPH')} type='email'></input>
                            <input value={password} onChange={(e) => setPassword(e.target.value)} className='w-[314px] text-white border rounded-sm p-4' placeholder={t('passPH')} type='password'></input>
                            <button onClick={handleClick} className='w-[314px] hover:cursor-pointer bg-[#E50914] border border-[#E50914] rounded-sm text-white py-3'>{t('signInButton')}</button>
                        </div>
                        <div className='flex gap-0.5 mt-[31px]'>
                            <p className='text-white/70 '>{t('nTN')}</p>
                            <p onClick={() => navigate('/sign-up')} className='text-white text-base font-medium hover:cursor-pointer'>{t('sUpNow')}</p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Login