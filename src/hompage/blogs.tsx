import React from 'react'
import Heading from '../utils/heading'
import BlogCard from '../utils/blog-card'

interface Blog {
    date: string,
    imgUrl: string,
    type: string,
    description: string
}
const blogs: Blog[] = [
    {
        date: " Apr 18, 2024",
        imgUrl: "https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/1-1.jpg",
        type: "Programming",
        description: "A Student Learning with Online Programme on Computer"
    },
    {
        date: " Apr 18, 2024",
        imgUrl: "https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/2-1.jpg",
        type: "General",
        description: "All Students and Teachers are Happy To Back to School"
    },
    {
        date: " Apr 18, 2024",
        imgUrl: "https://getmasum.com/themes-wp/edumoon/wp-content/uploads/2024/04/3-1.jpg",
        type: "Education",
        description: "Learners are studing with togather in the Class Room"
    }
]
const Blogs: React.FC = () => {
    return (
        <>
            <div>
                <div className='text-center '>
                    <Heading title={"Latest Blog & Articles"} subtitle={"Take a Look Our latest Posts"} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3  gap-6">
                    {
                        blogs.map(ele => {
                            return <BlogCard date={ele.date} imgUrl={ele.imgUrl} type={ele.type} description={ele.description} />
                        })
                    }
                </div>
            </div>
        </>
    )
}

export default Blogs