const Paragraph:React.FC<{text:string}>=({text})=>{
  return <>
  <p className="text-gray-500 leading-8 py-2">{text}</p>
  </>
}

export default Paragraph;