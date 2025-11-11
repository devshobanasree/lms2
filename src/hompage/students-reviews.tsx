import React from 'react';

interface Review {
  name: string;
  position: string;
  rating: number;
  review: string;
  image: string;
}

const reviews: Review[] = [
  {
    name: "Ekram Hossain",
    position: "CEO of Themesvila",
    rating: 5,
    review: "Donec viverra posuere nibh in dapibus. Pellentesque finibus libero vel tempus.",
    image: "path/to/image1.jpg"
  },
  {
    name: "Motasim Billah",
    position: "CEO of ABC",
    rating: 5,
    review: "Donec viverra posuere nibh in dapibus. Pellentesque finibus libero vel tempus.",
    image: "path/to/image2.jpg"
  },
  {
    name: "Ekram Hossain",
    position: "CEO of Themesvila",
    rating: 4,
    review: "Donec viverra posuere nibh in dapibus. Pellentesque finibus libero vel tempus.",
    image: "path/to/image3.jpg"
  },
  {
    name: "Masum Billah",
    position: "CEO of Themesvila",
    rating: 5,
    review: "Donec viverra posuere nibh in dapibus. Pellentesque finibus libero vel tempus.",
    image: "path/to/image4.jpg"
  }
];

const ReviewCard: React.FC<Review> = ({ name, position, rating, review, image }) => {
  return (
    <div className="p-4 border rounded-lg shadow-lg">
      <img src={image} alt={name} className="w-16 h-16 rounded-full mb-4" />
      <div className="flex items-center mb-2">
        <span className="text-yellow-500 mr-2">
          {'★'.repeat(rating)}
          {'☆'.repeat(5 - rating)}
        </span>
        <h3 className="text-lg font-bold">{name}</h3>
      </div>
      <h4 className="text-sm text-gray-500">{position}</h4>
      <p className="text-gray-700">{review}</p>
    </div>
  );
};

const StudentReviews: React.FC = () => {
  return (
    <section className="my-8">
      <h2 className="text-3xl font-bold text-center mb-6">What Our Students Are Saying</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((review, index) => (
          <ReviewCard key={index} {...review} />
        ))}
      </div>
    </section>
  );
};

export default StudentReviews;