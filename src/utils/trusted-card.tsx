import BoldHeading from "./bold-heading"
import Paragraph from "./paragraph"
import SvgWrapper from "./svg-wrapper"

interface Props{
  Icon:any,
  heading:string,
  text:string,
}
const TrustedCard:React.FC<Props>=({Icon,heading,text})=>{
    return <>
    <div className="relative">
        <div className="relative top-[-12px] left-[-12px]" ><SvgWrapper Icon={Icon}/></div>
        <div className="">
            <BoldHeading text={heading}/>
            <Paragraph text={text}/>
        </div>
    </div>
    </>
}
export default  TrustedCard