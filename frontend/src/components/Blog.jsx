import React from "react";
import Heading from "../shared/Heading";
import assets from "../assets/frontend_assets/assets.js";

const BlogData = [
  {
    title: "How to choose a perfect laptop",
    subtitle:
      "Minima facere deserunt vero illo beatae deleniti eius dolore consequuntur, eligendi corporis maiores molestiae laudantium, porro?",
    published: "Jan 20, 2024 by Dilshad",
    image: "",
  },
  {
    title: "How to choose a perfect gadget",
    subtitle:
      "Minima facere deserunt vero illo beatae deleniti eius dolore consequuntur, eligendi corporis maiores molestiae laudantium, porro?",
    published: "Jan 20, 2024 by Satya",
    image: "",
  },
  {
    title: "How to choose a perfect smartwatch",
    subtitle:
      "Minima facere deserunt vero illo beatae deleniti eius dolore consequuntur, eligendi corporis maiores molestiae laudantium, porro?",
    published: "Jan 20, 2024 by Porro",
    image: "",
  },
];

const Blog = () => {
  return (
    <div className="my-12">
      <div className="container mx-auto px-4">
        {/* Heading section */}
        <Heading title="Recent News" subtitle="Explore Our Blogs" />

        {/* Blog section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {BlogData.map((data, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-lg">
              {/* Image section */}
              <div className="overflow-hidden rounded-lg mb-2">
                <img
                  src={assets.p_img5}
                  alt="Blog"
                  className="h-[180px] w-full object-cover rounded-lg hover:scale-105 duration-500"
                />
              </div>

              {/* Content section */}
              <div className="space-y-2">
                <p className="text-xs text-gray-500">{data.published}</p>
                <p className="font-bold line-clamp-1">{data.title}</p>
                <p className="line-clamp-2 text-sm text-gray-600 dark:text-gray-400">{data.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
