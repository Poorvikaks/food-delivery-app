import { useState } from "react";
import Exploremenu from "../../components/ExploreMenu/Exploremenu";
import Header from "../../components/Header/Header";
import FoodDisplay from "../../components/foodDisplay/foodDisplay";
import "./Home.css";
import AppDownload from "../../components/AppDownload/AppDownload";
const Home = () => {
  const [category, setCategory] = useState("All");
  return (
    <div>
      <Header />
      <Exploremenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category} />
      <AppDownload/>
    </div>
  );
};
export default Home;
