
import SvgWrapper from "./svg-wrapper";

interface Props {
    name: string;
    courseCount: number;
    Icon:any,
    color:string
  }
const CategoryCard:React.FC<Props>=({name,courseCount,Icon,color})=>{
    return <>
      <div className="items-center group text-center px-4 py-10 flex flex-col rounded-lg transition-all duration-300 hover:duration-300 border-gray-300 hover:border-blue-500 border-[1px]">
         <SvgWrapper Icon={Icon}  color={color}/>
         <a href="#" className="text-black transition-all hover:duration-300 duration-300 "><h2 className="font-bold text-2xl mb-4">{name}</h2></a>
         <a className="underline mb-6">{courseCount} Courses</a>
      </div>
    </>
}
export default CategoryCard;