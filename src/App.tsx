
import './tailwind.css'
import About from './hompage/about'
import Features from './hompage/features'
import Achievements from './hompage/achievements'
import Categories from './hompage/categories'
import Instructors from './hompage/intstructors'
import Blogs from './hompage/blogs'
import StudentReviews from './hompage/students-reviews'

const App = () => {
  return (
    <>
      <div className='*:my-44 sm:mx-0 mx-2'>
        <Features />
        <About />
      </div>
      <div className='sm:mx-20 *:my-44 mx-2'>
        <Achievements />
        <Categories />
      </div>
      <div className='sm:mx-20 *:my-44 mx-2'>
        <Instructors />
      </div>
      <div className='sm:mx-20 *:my-44 mx-2'>
        <Blogs />
      </div>
      <StudentReviews />
    </>
  )
}

export default App