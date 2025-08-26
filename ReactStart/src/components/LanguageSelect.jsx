import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Languages } from 'lucide-react'
import { useLangStore } from '../stores/langStore'
const LanguageSelect = () => {
    const [selectedLanguage, setselectedLanguage] = useState('en')
    const { lang, setLang } = useLangStore()
    const { i18n } = useTranslation()
    useEffect(() => {
        i18n.changeLanguage(lang)
    }, [lang])

    return (
        <div className='relative'>
            <p className='absolute text-white mt-2.5 ml-2'><Languages className='w-4 h-4' /></p>
            <select className='text-white w-[135px] h-[33px] text-center bg-[#27272A] border border-[#A1A1AA] rounded-sm' value={lang} onChange={(e) => setLang(e.target.value)}>
                <option value="en">English</option>
                <option value="fr">Française</option>
                <option value="ru">Русский</option>
                <option value="jp">日本語</option>
                <option value="tr">Türkçe</option>
                <option value="am">Հայերեն</option>
            </select>
        </div>
    )
}

export default LanguageSelect