import React from "react";

interface Course {
    title: string;
    originalPrice?: number;
    currentPrice?: number;
    price?: string;
    students: number;
    lessons: number;
    duration: string;
    instructor: string;
    categories: string;
  }
  const courses: Course[] = [
    {
      title: "Ultimate Photoshop Training: From Beginner",
      originalPrice: 250.00,
      currentPrice: 200.00,
      students: 1,
      lessons: 5,
      duration: "1.30 Hours",
      instructor: "Motasim Billah",
      categories: "Management"
    },
    {
      title: "Professional Ceramic Moulding for Beginners",
      originalPrice: 300.00,
      currentPrice: 250.00,
      students: 0,
      lessons: 6,
      duration: "4.0 Hours",
      instructor: "Motasim Billah",
      categories: "Data Science"
    },
    {
      title: "Basic Fundamentals of Interior & Graphics Design",
      price: "Free",
      students: 22,
      lessons: 15,
      duration: "4.0 Hours",
      instructor: "Motasim Billah",
      categories: "Personal Development"
    },
    {
      title: "WordPress for Beginners – Master WordPress",
      originalPrice: 290.00,
      currentPrice: 270.00,
      students: 0,
      lessons: 16,
      duration: "1.30 Hours",
      instructor: "Ekram Hossain",
      categories: "Management"
    },
    {
      title: "Financial Security Thinking and Principles Theory",
      price: "Free",
      students: 3,
      lessons: 15,
      duration: "7.30 Hours",
      instructor: "Monaim Billah",
      categories: "Data Science"
    },
    {
      title: "Professional Ceramic Moulding for Beginners",
      price: "Free",
      students: 7,
      lessons: 14,
      duration: "18.20 Hours",
      instructor: "Masum Billah",
      categories: "Data Science"
    },
    {
      title: "Basic Fundamentals of Interior & Graphics Design",
      price: "Free",
      students: 3,
      lessons: 14,
      duration: "13.20 Hours",
      instructor: "emtutor",
      categories: "Data Science"
    }
  ];
const PopularCourses:React.FC=()=>{
    return <>
    </>
}

export default PopularCourses;
  
  