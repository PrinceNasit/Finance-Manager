import React from "react";
import { Globe } from "lucide-react";
import { Link } from "react-router-dom";

interface NewsCardProps {
  title: string;
  text: string;
  url: string;
  image: string | null;
  publishDate: string;
  author: string;
  sourceCountry: string;
  summery:string;
  sentiment:string
}

const NewsCard: React.FC<NewsCardProps> = ({
  title,
  text,
  url,
  image,
  summery,
  publishDate,
  author,
  sourceCountry,
  sentiment
}) => {
  return (
    <div className="border border-gray-200 mt-[2%] rounded-xl p-1 shadow-md bg-white hover:shadow-lg transition">
      <div className="flex justify-start">
        <div className="mt-1">
          {image && (
            <img
              src={image}
              alt={title}
              className=" h-20 w-35 object-cover rounded-lg mb-4"
            />
          )}
        </div>
        <div className="flex flex-col justify-start ml-1">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600">{summery ? summery.slice(0,140): text.slice(0,140)}...</p>
          <p className={`font-medium ${sentiment==="Positive"?"text-green-600":sentiment==="Negative"?"text-red-600":"text-black"}`}>{sentiment}</p>
        </div>
      </div>

      <div className="flex items-center justify-between  text-xs text-gray-500">
        <span>By {author}</span>
        <span>{new Date(publishDate).toLocaleDateString()}</span>
      </div>
      <div className="flex items-center justify-between ">
        <Link
          to={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 text-sm font-medium hover:underline"
        >
          Read more
        </Link>
        <div className="flex items-center gap-1 text-gray-500 text-sm">
          <Globe size={14} />
          <span>{sourceCountry?.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
