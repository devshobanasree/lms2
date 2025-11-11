import CategoryCard from "../utils/categories-card";
import Heading from "../utils/heading";
interface Category {
    name: string;
    courseCount: number;
    imageComponent: React.FC;
    color: string
}

const categories: Category[] = [
    {
        name: "Data Science",
        courseCount: 4,
        imageComponent: () => <img decoding="async" src="https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/science-150x150.png" alt="Data Science" className=" " />,
        color: "bg-[#FEF2F4]"
    },
    {
        name: "Finance Account",
        courseCount: 2,
        imageComponent: () => <img decoding="async" src="https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/accounting-150x150.png" alt="Finance Account" className=" " />,
        color: "bg-[#EEFBF5]"
    },
    {
        name: "Health and Fitness",
        courseCount: 1,
        imageComponent: () => <img decoding="async" src="https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/fitness-150x150.png" alt="Health and Fitness" className=" " />,
        color: "bg-[#FFFAEF]"
    },
    {
        name: "Management",
        courseCount: 3,
        imageComponent: () => <img decoding="async" src="https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/event-management-150x150.png" alt="Management" className=" " />,
        color: "bg-[#F7F3FF]"
    },
    {
        name: "Marketing",
        courseCount: 1,
        imageComponent: () => <img decoding="async" src="https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/influencer-150x150.png" alt="Marketing" className=" " />,
        color: "bg-[#ECEFFC]"
    },
    {
        name: "Personal Development",
        courseCount: 3,
        imageComponent: () => <img decoding="async" src="https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/requirements-150x150.png" alt="Personal Development" className=" " />,
        color: "bg-[#FFF0F8]"
    },
    {
        name: "UI / UX Design",
        courseCount: 3,
        imageComponent: () => <img decoding="async" src="https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/web-design1-150x150.png" alt="UI / UX Design" className=" " />,
        color: "bg-[#FFF0F8]"
    },
    {
        name: "Web Development",
        courseCount: 4,
        imageComponent: () => <img decoding="async" src="https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/web-development-150x150.png" alt="Web Development" className=" " />,
        color: "bg-[#FFF7EF]"
    }
];



const Categories: React.FC = () => {
    return <>
        <div>
            <div className="text-center">
                <Heading title={"Browse Categories"} subtitle={"Explore Our Courses"} />
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {categories.map(ele => {
                    return <CategoryCard courseCount={ele.courseCount} name={ele.name} Icon={ele.imageComponent} color={ele.color} />
                })}
            </div>
        </div>
    </>
}
export default Categories;
