import { memo, type FC } from "react";
import type { iProduct } from "../../pages/home/home";
import { api } from "../../api";
interface Props {
  data: iProduct[] | undefined | null;
}
const Card: FC<Props> = ({ data }) => {
  console.log(data);
  const handleDelete = (id: string) => {
    console.log(id);
    api.delete(`country/${id}`);
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };
  const handleUpdate = (item: iProduct) => {
    console.log(item);
  };
  return (
    <div className="container ">
      <form
        onSubmit={handleSubmit}
        action=""
        className="flex flex-col mx-auto w-[40%] border items-center mb-[50px] border-[#ddd] bg-[#ddd] p-[20px] gap-[12px]"
      >
        <input type="text" placeholder="Enter the name" />
        <input type="text" placeholder="Enter the capital" />
        <input type="number" placeholder="Enter the population" />
        <input type="number" placeholder="Enter the area" />
        <button className="mt-[20px]  py-[7px] px-[20px] text-[#888787] bg-[#fff]">
          Submit
        </button>
      </form>
      <div className="grid grid-cols-4 gap-[16px]">
        {data?.map((item: iProduct) => (
          <div key={item.id} className="border p-[20px] border-[#ddd]">
            <h2 className="text-center text-[20px] mb-[40px]">***</h2>
            <h3 className="text-[20px] text-[dodgerblue]">{item.name}</h3>
            <p className="text-[green] ">{item.capital}</p>
            <p>{item.population}</p>
            <p>{item.area}</p>
            <div className="flex items-center justify-center gap-[10px] mt-[20px]">
              <button
                onClick={() => handleUpdate(item)}
                className="w-[50%] py-[8px] border bg-[#6e9fd1] text-[#fff]"
              >
                Update
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="w-[50%] py-[8px] border bg-[crimson] text-[#fff] "
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(Card);
