interface Props{
    Icon:any
    color?:string,
}
const SvgWrapper:React.FC<Props>=({Icon,color})=>{
    const bg=color || 'bg-sky-100';
    return <>
    <div className={`${bg} group-hover:bg-blue-600 mb-4 p-4 *:*:group-hover:fill-current *:*:group-hover:text-white *:w-10 *:h-10 rounded-full`}>
        <Icon />
    </div>
    </>
}
export default SvgWrapper;