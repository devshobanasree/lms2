import BoldHeading from "../utils/bold-heading"

interface Trusted {
  heading:string,
  text:string
}
const data:Trusted[]=[
    {
        heading: "120k+",
        text: "Our Happy Students"
    },
    {
        heading: "17k+",
        text: "Enrolled Learners"
    },
    {
        heading: "70k+",
        text: "Expert Instructor"
    },
    {
        heading: "98%",
        text: "Satisfaction Rate"
    },
    ]

const Trusted: React.FC = () => {
    return <>
        <div>
            <h2 className="flex justify-center gap-4">
                <span><BoldHeading text="Trusted By" /></span>
                <span className="*:text-blue-600"><BoldHeading text="Companies" /></span>
                <span><BoldHeading text="Achievements"/></span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                  
                </div>
            
        </div>
    </>
}
export default Trusted