import { memo, useState } from "react";
import Header from "../../components/header/header";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../api";

interface Phone {
  id: number;
  title: string;
  brand: string;
  price: number;
  ram: number;
  storage: number;
}

const About = () => {
  const [text, setText] = useState("");
  const { data, isLoading } = useQuery({
    queryKey: ["about"],
    queryFn: () => api.get("phone").then((res) => res.data),
  });
  console.log(data);
  const handleDelete = (id: number) => {
    api.delete(`phone/${id}`);
  };

  return (
    <>
      <Header />

      <section>
        <form
          action=""
          className="flex flex-col mx-auto w-[40%] border items-center mb-[50px] border-[#ddd] bg-[#ddd] p-[20px] gap-[12px]"
        >
          <input value={text} type="text" placeholder="Enter the name" />
          <input value={text} type="text" placeholder="Enter the capital" />
          <input value={text} type="number" placeholder="Enter the population" />
          <input value={text} type="number" placeholder="Enter the area" />
          <button className="mt-[20px]  py-[7px] px-[20px] text-[#888787] bg-[#fff]">
            Submit
          </button>
        </form>
        <div className="container grid grid-cols-4 gap-[14px]">
          {isLoading && <p>loading...</p>}
          {data?.map((item: Phone) => (
            <div className="border border-[#ddd] p-[20px]" key={item.id}>
              <p className="text-center mb-[40px]">***</p>
              <h3 className="text-[20px]  text-[dodgerblue]">{item.title}</h3>
              <p className="text-[green]">{item.price} USD</p>
              <p>{item.brand}</p>
              <p>{item.storage}</p>
              <p>{item.ram}</p>
              <div className="flex mt-[30px] items-center justify-center gap-[10px]">
                <button className="border py-[8px] w-[50%] text-[#fff] bg-[#5eb0f8]">
                  Update
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="border py-[8px] w-[50%] text-[#fff] bg-[crimson]"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default memo(About);
