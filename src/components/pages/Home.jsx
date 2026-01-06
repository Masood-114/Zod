import { useEffect } from "react";
import { Navbar } from "../ui/navbar";
import { useDispatch, useSelector } from "react-redux";
import { fetchPunkApi } from "../../app/dashboardSlice";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import useDebounce from "../../hook/debounce";

const Home = () => {
  const dispatch = useDispatch();
  const { data, searchItem } = useSelector((state) => state.dashboard);
  const deBounceValue = useDebounce(searchItem, 500);

  useEffect(() => {
    dispatch(fetchPunkApi());
  }, [dispatch]);

  const filterData =
    deBounceValue?.trim() === ""
      ? data
      : data.filter((item) =>
          item.title.toLowerCase().includes(deBounceValue.toLowerCase())
        );
  return (
    <div>
      <Navbar />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-10">
        {filterData?.map((item) => (
          <Card key={item.id}>
            <CardHeader>
              <Avatar>
                <AvatarImage src={item.image} />
                <AvatarFallback>{item.title[0]}</AvatarFallback>
              </Avatar>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>Price {item.price}</CardDescription>
            </CardHeader>
            <CardContent className={"font-medium max-w-[250px] truncate"}>
              {item.description}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Home;
