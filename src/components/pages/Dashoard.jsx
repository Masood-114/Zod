import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from "../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Checkbox } from "../ui/checkbox";
import { useDispatch, useSelector } from "react-redux";
import { fetchPunkApi } from "../../app/dashboardSlice";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../ui/pagination";

import {
  toggleSelectedRow,
  deleteSelectedRow,
  toggleSelectedRowAll,
  setSearchItem,
} from "../../app/dashboardSlice";
import { Button } from "../ui/button";
import useDebounce from "../../hook/debounce";

const Dashoard = () => {
  const dispatch = useDispatch();
  const { data, selectedRow, searchItem } = useSelector(
    (state) => state.dashboard
  );
  const deBounceValue = useDebounce(searchItem);
  const [page, setPage] = useState(1);
  const displayData =
    deBounceValue.trim() === ""
      ? data
      : data.filter((item) =>
          item.title.toLowerCase().includes(deBounceValue.toLowerCase())
        );
  const itemsPerPage = 9;
  const startIndex = (page - 1) * itemsPerPage;
  const currentData = displayData.slice(startIndex, startIndex + itemsPerPage);
  const totalPage = Math.ceil(displayData.length / itemsPerPage);
  const currentPAgeId = currentData.map((item) => item.id);
  const selectAll = currentPAgeId.every((id) => selectedRow.includes(id));
  useEffect(() => {
    dispatch(fetchPunkApi());
  }, [dispatch]);

  return (
    <div
      className="flex justify-center fixed inset-0 bg-cover bg-center p-6 "
      style={{
        backgroundImage: "url('/pic2.avif')",
      }}
    >
      <Card className={"flex w-full"}>
        <CardHeader>Product List </CardHeader>
        <CardContent>
          <div className="flex justify-evenly">
            <input
              type="text"
              placeholder="Search"
              className="border p-2 rounded mb-4 w-120"
              onChange={(e) => dispatch(setSearchItem(e.target.value))}
            ></input>
            <Button
              className={"h-10"}
              variant="destructive"
              disabled={selectedRow.length === 0}
              onClick={() => dispatch(deleteSelectedRow())}
            >
              DeleteCheck
            </Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  <Checkbox
                    checked={selectAll}
                    onCheckedChange={() =>
                      dispatch(toggleSelectedRowAll(currentPAgeId))
                    }
                  />
                </TableHead>

                <TableHead>Name</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Image</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentData?.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedRow.includes(item.id)}
                      onCheckedChange={() =>
                        dispatch(toggleSelectedRow(item.id))
                      }
                    />
                  </TableCell>
                  <TableCell className="font-medium max-w-[250px] truncate">
                    {item.title}
                  </TableCell>

                  <TableCell className="text-muted-foreground">
                    {item.price}
                  </TableCell>
                  <TableCell>
                    <Avatar>
                      <AvatarImage src={item.image} />
                      <AvatarFallback>{item.title[0]}</AvatarFallback>
                    </Avatar>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => page > 1 && setPage(page - 1)}
                ></PaginationPrevious>
              </PaginationItem>
              {Array.from({ length: totalPage }).map((_, index) => (
                <PaginationItem key={index}>
                  <PaginationLink
                    isActive={page === index + 1}
                    onClick={() => setPage(index + 1)}
                  >
                    {index + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext
                  onClick={() => page < totalPage && setPage(page + 1)}
                ></PaginationNext>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashoard;
