import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from "../../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Checkbox } from "../../components/ui/checkbox";
import { useDispatch, useSelector } from "react-redux";
import { fetchPunkApi } from "./dashboardSlice";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../components/ui/avatar";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../../components/ui/pagination";

import {
  toggleSelectedRow,
  deleteSelectedRow,
  toggleSelectedRowAll,
  setSearchItem,
} from "../dashboard/dashboardSlice";
import { Button } from "../../components/ui/button";

const Dashoard = () => {
  const dispatch = useDispatch();
  const { data, selectedRow, searchItem } = useSelector(
    (state) => state.dashboard
  );
  const [page, setPage] = useState(1);
  const displayData =
    searchItem.trim() === ""
      ? data
      : data.filter((item) =>
          item.title.toLowerCase().includes(searchItem.toLowerCase())
        );
  const itemsPerPage = 5;
  const startIndex = (page - 1) * itemsPerPage;
  const currentData = displayData.slice(startIndex, startIndex + itemsPerPage);
  const totalPage = Math.ceil(displayData.length / itemsPerPage);
  const currentPAgeId = currentData.map((item) => item.id);
  const selectAll = currentPAgeId.every((id) => selectedRow.includes(id));
  useEffect(() => {
    dispatch(fetchPunkApi());
  }, [dispatch]);

  return (
    <div className="flex p-6">
      <Card>
        <CardHeader>Product List </CardHeader>
        <CardContent>
          <div className="flex justify-evenly">
            <input
              type="text"
              placeholder="Search"
              className="border p-2 rounded mb-4 w-full"
              onChange={(e) => dispatch(setSearchItem(e.target.value))}
            ></input>
            <Button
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
                  <TableCell className="font-medium">{item.title}</TableCell>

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
