import React from 'react'
import SvgWrapper from './svg-wrapper'
interface Props {
    title: string,
    description: string,
    Icon: any
}
const AchievementsCard: React.FC<Props> = ({ title, description, Icon }) => {
    return (
        <>
            <div className='relative border-2 border-dashed rounded-lg font-semibold'>
                <div className='absolute inline-block top-[-22px] left-[-22px]'>
                    <div className={`bg-[#E5F8F8] group-hover:bg-blue-600 mb-4 p-4 *:*:group-hover:fill-current *:*:group-hover:text-white *:w-8 *:h-8 rounded-full`}>
                        <Icon />
                    </div>
                </div>
                <h1 className='text-[40px] text-center mt-8 mx-auto'>{title}</h1>
                <p className='text-center font-thin mt-4 mb-10'>{description}</p>
            </div>
        </>
    )
}

export default AchievementsCard