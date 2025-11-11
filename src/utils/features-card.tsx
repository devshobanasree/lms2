import Paragraph from "./paragraph";
import SvgWrapper from "./svg-wrapper";



interface Props{
    title:string,
    data:string,
    Icon:any,
    number:string
}
const FeaturesCard:React.FC<Props>=({title,data,Icon,number})=>{
    return <div className="relative pb-5 rounded-lg group border-2 transition-all duration-300 border-gray-100 hover:rounded-tr-[50px] hover:border-blue-500 hover:border-2 hover:transition-all hover:duration-300">
        <p className="ml-4 relative top-[-2px] text-l z-50 p-1 pt-0.5 px-15 mb-7 border-2 border-blue-600 bg-blue-600 text-gray-200 inline-block tracking-widest rounded-b-lg">{number}</p>
      <div className="flex mx-10 items-center justify-center m-4 text-center">
         <div className="flex items-center justify-center flex-col *:shrink-0">
          <span><SvgWrapper Icon={Icon}/></span>
           <h2 className="font-bold text-2xl ">{title}</h2>
           <Paragraph text={data} />
         </div>
      </div>
    </div>
    
}
export default FeaturesCard;