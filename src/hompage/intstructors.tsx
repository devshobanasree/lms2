import React from "react";
import Heading from "../utils/heading";
import InstructorsCard from "../utils/instructors-card";

interface Instructor {
    name: string;
    role: string;
    students: number;
    courses: number;
    image: any;
}
  
  const instructors: Instructor[] = [
    {
      name: "Motasim Billah",
      role: "UI / UX Designer",
      students: 23,
      courses: 7,
      image:()=> <img className="group/image rounded-full m-auto my-4" loading="lazy" decoding="async" width="166px" height="166px" src="https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/3-2.jpg"  alt=""   sizes="(max-width: 200px) 100vw, 200px"></img>
     },
    {
      name: "Ekram Hossain",
      role: "UI / UX Designer",
      students: 0,
      courses: 1,
      image:()=> <img className="group/image rounded-full m-auto my-4" width="166px" height="166px" decoding="async" src="https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/4.jpg" alt="Ekram Hossain" />,
    },
    {
      name: "Josh Spoulding",
      role: "Web Designer",
      students: 3,
      courses: 1,
      image:()=> <img className="group/image rounded-full m-auto my-4" width="166px" height="166px" decoding="async" src="https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/06/suitable-it-icon-2048x2048.jpg" alt="Josh Spoulding"  />,
    },
    {
      name: "Masum Billah",
      role: "UI / UX Designer",
      students: 7,
      courses: 1,
      image:()=> <img className="group/image rounded-full m-auto my-4" width="166px" height="166px" decoding="async" src="https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/2-2.jpg" alt="Masum Billah" />,
    },
  ];
  
const Instructors:React.FC=()=>{
    return <>
    <div>
        <div className="flex gap-10 flex-wrap justify-between items-center mb-8">
          <div>
            <Heading title={"Talented Instructors"} subtitle={"Our Expert Instructors"} />
          </div>
          <div>
            <a href="#" className="text-white hover:text-black font-bold hover:bg-white border-2 border-blue-600 transition-all duration-300 hover:duration-300 rounded-full text-center px-9 py-4 bg-blue-600">View All</a>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 *:border-gray-600 gap-6">
        {instructors.map(ele=>
           { return <InstructorsCard name={ele.name} role={ele.role} students={ele.students} courses={ele.courses} Image={ele.image} />}
        )}
        </div>
    </div>
    </>
}
export default Instructors