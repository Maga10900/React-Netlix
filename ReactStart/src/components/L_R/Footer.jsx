import React from 'react'
import { useTranslation } from 'react-i18next'
import LanguageSelect from '../LanguageSelect'
const Footer = () => {
    const { t } = useTranslation()
    return (
        <div className='mt-2 flex flex-col w-full'>
            <div className=' absolute w-full h-[100px] top-[100%] bg-linear-to-b from-black/80 to-black/100 '>
            </div>
            <div className='gap-5 px-42 flex flex-col w-full h-[250px] bg-black'>
                <div className='gap-2 flex text-white'>
                    <p>{t('qC')}</p>
                    <p>1-844-505-2993</p>
                </div>
                <div className='flex justify-between '>

                    <div className='flex flex-col  underline text-white gap-5'>
                        <a href="https://help.netflix.com/en/node/412" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('faq')}</a>
                        <a href="https://help.netflix.com/en/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('privacy')}</a>
                        <a href="https://help.netflix.com" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('aC')}</a>
                        <LanguageSelect />
                    </div>
                    <div className='flex flex-col underline text-white gap-5'>
                        <a href="https://help.netflix.com/en" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('hC')}</a>
                        <a href="https://help.netflix.com" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('cP')}</a>
                    </div>
                    <div className='flex flex-col underline text-white gap-5'>
                        <a href="https://www.netflix.shop/en" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('nShop')}</a>
                        <a href="https://help.netflix.com/en/node/134094" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('cI')}</a>

                    </div>
                    <div className='flex flex-col underline text-white gap-5'>
                        <a href="https://help.netflix.com/en/legal/termsofuse" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t("tOU")}</a>
                        <a href="https://help.netflix.com" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('dntS')}</a>

                    </div>
                </div>

            </div>
        </div>
    )
}

export default Footer