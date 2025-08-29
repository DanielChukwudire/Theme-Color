import axios from "axios";
import { useEffect, useState } from "react";
import Card from "./CardP";

interface DataType {
  id: number;
  title: string;
  price: string;
  description: string;
  category: string;
  image: string;
}
const Api = () => {
  const [data, setData] = useState<DataType[]>([]);
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        console.log(response.data);
        setData(response.data);
      } catch (error) {
        console.log(error, "error fetching data");
      }
    };
    fetchProduct();
  }, []);
  return (
    <div className="">
      {data.map((x) => (
        <Card
          title={x.title}
          image={x.image}
          description={x.description}
          category={x.category}
          price={x.price}
        />
      ))}
    </div>
  );
};
export default Api;
