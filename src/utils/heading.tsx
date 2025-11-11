interface Props {
    title: string,
    subtitle: string
}
const Heading: React.FC<Props> = ({ title, subtitle }) => {
    return <>
        <div className="pb-12">
            <h2 className="text-[#0D5FF9] font-semibold text-[20px] pb-1">{title}</h2>
            <h2 className="text-[#222222] font-[700] text-[35px] sm:text-[35px] leading-[41px] sm:leading-[42px] mb-2 mt-2">{subtitle}</h2>
        </div>
    </>
}
export default Heading