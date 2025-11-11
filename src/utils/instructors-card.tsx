import { LuUser2 } from "react-icons/lu";
import { CiFileOn } from "react-icons/ci";
import { FaPlus } from "react-icons/fa6";
import { TiSocialLinkedin } from "react-icons/ti";
import { FaTwitter } from "react-icons/fa";
import { TiSocialFacebook } from "react-icons/ti";
interface Props {
    name: string;
    role: string;
    students: number;
    courses: number;
    Image: any;
}
const InstructorsCard: React.FC<Props> = ({ name, role, students, courses, Image }) => {
    return <>
        <div className="rounded-lg overflow-hidden  group shadow-lg">
            <div className="px-8 py-4 border-b-[1px] border-opacity-15  border-gray-400 text-center align-middle">
                <div className="relative inline-block">
                    <Image />
                    <div className="rounded-full bg-[#1877F2]  inline-block absolute right-[4px]  bottom-9 group-hover:hidden p-[6px] "><FaPlus className=" text-white" size={18} color="white" /></div>
                    <div className="absolute bottom-9 right-7 hidden group-hover:flex w-28 items-center justify-between">
                        <div className="rounded-full bg-[#1877F2]  inline-block  p-[6px] "><TiSocialFacebook color="white" size={18} /></div>
                        <div className="rounded-full bg-[#00ACEE] inline-block  p-[6px] "><FaTwitter color="white" size={18} /></div>
                        <div className="rounded-full bg-[#0A66C2] inline-block  p-[6px]"><TiSocialLinkedin color="white" size={18} /></div>
                    </div>
                </div>
                <div>
                    <a className='cursor-pointer font-bold text-[24px] transition-all duration-300 hover:duration-300  text-[#222222] hover:text-[#0d5ff9]'>{name}</a>
                    <p className="text-[#0d5ff9] mb-2">{role}</p>
                </div>
            </div>
            <div className="grid grid-cols-2 *:text-gray-600 *:text-l shadow-lg justify-between  items-center *:flex *:justify-evenly *:items-center py-4">
                <div>
                    <LuUser2 />
                    <p className="">{students} Students</p>
                </div>
                <div>
                    <CiFileOn />
                    <p>{courses} Courses</p>
                </div>
            </div>
        </div>
    </>
}
export default InstructorsCard