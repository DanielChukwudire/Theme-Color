import React from "react";

export interface CardProps {
  image: string;
  title: string;
  description: string;
  price: string;
  category: string;
}

export const Card: React.FC<CardProps> = ({
  image,
  title,
  description,
  price,
  category,
}) => {
  return (
    <>
      <div className="w-100 h-100 rounded-3xl bg-blue-300 flex  flex-col justify-between shadow-2xl">
        <div className="w-100 h-50  bg-blue-500 rounded-t-3xl">
          <img src={image} className="w-100 rounded-t-3xl h-50 bg-cover" />
        </div>
        <div className="w-100 h-50 p-2 rounded-b-2xl flex flex-col justify-around">
          <div className="w-auto p-1 self-center rounded-xl mt-5 h-auto bg-gray-300 flex items-center font-bold justify-center">
            {title}
          </div>
          <div className="w-80 h-auto bg-blue-500 rounded-2xl line-clamp-3 flex-wrap p-2 self-center text-white flex flex-col items-center text-md font-bold justify-center">
            {description}
          </div>
          <div className="w-60 h-8 self-center  flex justify-between">
            <div className="h-auto rounded-xl bg-white w-auto flex p-2 items-center justify-center font-bold">
              {category}
            </div>
            <div className="h-auto rounded-xl bg-white w-25 flex items-center font-bold   justify-center">
              ${price}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Card;
