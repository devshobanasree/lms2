import React from 'react'
import { FaRegClock } from "react-icons/fa6";
interface Props {
    date: string,
    imgUrl: string,
    type: string,
    description: string
}
const BlogCard: React.FC<Props> = ({date,imgUrl,type,description}) => {
    return (
        <>
            <div className='border border-opacity-15 rounded-lg'>
                <img className='object-fill rounded-t-lg' src={imgUrl} alt="" />
                <div className='px-8 py-7'>
                    <div>
                        <span className=' flex item-center gap-1 text-[15px] text-[#555555] float-left'><FaRegClock className='text-[#0d5ff9] mt-1' size={13} />{date}</span>
                        <a className='text-[15px] cursor-pointer px-6 py-1 text-center font-normal rounded-bl-3xl rounded-se-3xl 
                                          rounded-s-md rounded-e-md bg-[#0d5ff9] text-[#ffffff] hover:text-[#ffffff] transition-all duration-300 hover:duration-300 float-right'>
                            {type}
                        </a>
                    </div>
                    <div className='mt-14'>
                        <a className='cursor-pointer font-bold text-[24px] transition-all duration-300 hover:duration-300  text-[#222222] hover:text-[#0d5ff9]'>{description}</a>
                    </div>
                    <div className='mt-2'>
                        <a className='mt-96 cursor-pointer font-semibold transition-all duration-300 hover:duration-300 text-[17px] text-[#222222] hover:text-[#0d5ff9]'>Explore More</a>
                    </div>
                </div>
            </div>
        </>
    )
}

export default BlogCard