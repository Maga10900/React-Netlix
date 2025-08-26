import React from 'react'
import { useTranslation } from 'react-i18next'
import AccordionItem from './Accordion'

const Faq_Part = () => {
    const { t } = useTranslation()
    const questionsAndAnswers = [
        {
            question:t("faqWhatIsNetflix"),
            answer:t("answWhatIsNetflix")
        },
        {
            question:t("faqHowMuch"),
            answer:t("answHowMuch")
        },
        {
            question:t("faqWhere"),
            answer:t("answWhere")
        },
        {
            question:t("faqHowToCancel"),
            answer:t("asnwHowToCancel")
        },
        {
            question:t("faqWhatCanIWatch"),
            answer:t("answWhatCanIWatch")
        },
        {
            question:t("faqIsGoodForKids"),
            answer:t("answIsGoodForKids")
        },
        {
            question:t("faqWhyLanguage"),
            answer:t("answWhyLanguage")
        },
        
    ]
    return (
        <div className='flex flex-col text-white px-[144px]'>
            <h3 className='text-2xl/[36px] font-medium mb-4'>{t("faqTitle")}</h3>
            {questionsAndAnswers.map((item) => <AccordionItem question={item.question} answer={item.answer}/>)}
        </div>
    )
}

export default Faq_Part