import InfoCard from './InfoCard'
import enjoyOnTV from '../assets/Info_Pictures/enjoyOnTV.svg'
import downloadShows from '../assets/Info_Pictures/downloadShows.svg'
import watchEverywhere from '../assets/Info_Pictures/watchEverywhere.svg'
import createProfiles from '../assets/Info_Pictures/createProfiles.svg'
import { useTranslation } from 'react-i18next'
const R_To_Join = () => {
    const { t } = useTranslation()
    const info = [
        {
            id: 1,
            title: t("enjoyOnTV"),
            desc: t("enjoyOnTV_desc"),
            img: enjoyOnTV,
        },
        {
            id: 2,
            title: t("downloadShows"),
            desc: t("downloadShows_desc"),
            img: downloadShows,
        },
        {
            id: 3,
            title: t("watchEverywhere"),
            desc: t("watchEverywhere_desc"),
            img: createProfiles,
        },
        {
            id: 4,
            title: t("createProfiles"),
            desc: t("createProfiles_desc"),
            img: watchEverywhere,
        },
    ];
    return (
        <div className='flex flex-col px-[144px] gap-4'>
            <h2 className='text-2xl/[36px] font-medium text-white'>{t("moreReasonsToJoin")}</h2>
            <div className='flex gap-5 '>
                {info.map((inf) => <InfoCard key={inf.id} title={inf.title} desc={inf.desc} img={inf.img} />)}
            </div>
        </div>
    )
}

export default R_To_Join