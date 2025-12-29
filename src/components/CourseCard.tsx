// src/components/CourseCard.tsx
import { Link } from "react-router-dom";

interface CourseProps {
  id: number;
  title: string;
  description: string;
  image: string;
}

const CourseCard: React.FC<CourseProps> = ({ id, title, description, image }) => {
  return (
    <Link to={`/courses/${id}`} className="block">
      <div className="bg-white rounded-xl shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105 m-4 shadow-xl hover:shadow-2xl">
        <div className="mt-10 mx-10 mb-4">
          <img src={image} alt={title} className="w-full h-full object-cover object-contain" />
        </div>
        <div className="p-4">
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-sm text-gray-600 line-clamp-3">{description}</p>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
