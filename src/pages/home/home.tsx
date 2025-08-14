import { memo } from "react";
import { useFetch } from "../../hooks/UseFetch";
import Card from "../../components/countryCard/card";
import Header from "../../components/header/header";
export interface iProduct {
  id: string;
  name: string;
  capital: string;
  area: number;
  population: number;
}

const Home = () => {
  const { data, loading } = useFetch<iProduct[]>("country");
  console.log(data);

  return (
    <section>
        <Header />
      <div className="container">
        {loading && <p>loading...</p>}
        <Card data={data} />
      </div>
    </section>
  );
};

export default memo(Home);
