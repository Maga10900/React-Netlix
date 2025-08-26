import React from 'react'
import { useTranslation } from 'react-i18next'
import LanguageSelect from './LanguageSelect'

const FooterLanding = () => {
    const { t } = useTranslation()
    return (
        <div className='mt-36 gap-5 px-36 flex flex-col w-full h-full bg-black'>
            <div className='gap-2 flex text-white'>
                <p>{t('qC')}</p>
                <p>1-844-505-2993</p>
            </div>
            <div className='flex justify-between '>
                <div className='flex flex-col underline text-white gap-5 mb-8'>
                    <a href="https://help.netflix.com/en/node/412" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('faq')}</a>
                    <a href="https://help.netflix.com/legal/notices" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('lN')}</a>
                    <a href="https://help.netflix.com/corpinfo" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('cI')}</a>
                    <a href="https://help.netflix.com/legal/termsofuse" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('tOU')}</a>
                    <a href="https://help.netflix.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('privacy')}</a>
                    <LanguageSelect/>
                </div>

                <div className='flex flex-col underline text-white gap-5'>
                    <a href="https://ir.netflix.net" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('iR')}</a>
                    <a href="https://help.netflix.com/en" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('hC')}</a>
                    <a href="https://www.netflix.com/browse/genre/839338" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('oon')}</a>
                    <a href="https://help.netflix.com/contactus" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('cU')}</a>
                    <a href="https://fast.com" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('sT')}</a>
                </div>

                <div className='flex flex-col underline text-white gap-5'>
                    <a href="https://www.netflix.com/gift-cards" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('bGC')}</a>
                    <a href="https://jobs.netflix.com" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('jobs')}</a>
                    <a href="https://www.netflix.com/YourAccount" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('acc')}</a>
                    <a href="https://media.netflix.com" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('mC')}</a>
                    <a href="https://www.netflix.com/dnsspi" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('dntS')}</a>
                </div>

                <div className='flex flex-col underline text-white gap-5'>
                    <a href="https://www.netflix.com/cookiepreferences" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('cP')}</a>
                    <a href="https://help.netflix.com/en/node/14361" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('w2w')}</a>
                    <a href="https://www.netflix.shop" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('nShop')}</a>
                    <a href="https://www.netflix.com/redeem" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('rGC')}</a>
                    <a href="https://www.netflix.com/adchoices" target="_blank" rel="noopener noreferrer" className="text-white underline hover:cursor-pointer">{t('aC')}</a>
                </div>
            </div>

        </div>
    )
}

export default FooterLanding