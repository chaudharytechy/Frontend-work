import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Header from "../common/Header";
import Sidebar from "../common/Sidebar";

import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TablePagination,
  TableRow,
  IconButton,
  TextField,
  Button,
  Typography,
} from "@mui/material";

import FirstPageIcon from "@mui/icons-material/FirstPage";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import LastPageIcon from "@mui/icons-material/LastPage";

import { createSales, getSales } from "../redux/slice/salesSlice";

function AllData() {
  const dispatch = useDispatch();

  const [open, setOpen] = useState(true);
  const [file, setFile] = useState(null);

  // SEARCH + PAGINATION STATE
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // REDUX STATE
  const { saleData = [], pagination, loading } = useSelector(
    (state) => state.reducer.sale
  );

  // =========================
  // GET DATA (API CALL)
  // =========================
  useEffect(() => {
    dispatch(
      getSales({
        search,
        page: page + 1,
        limit: rowsPerPage,
      })
    );
  }, [dispatch, search, page, rowsPerPage]);

  // =========================
  // UPLOAD FILE
  // =========================
  const handleSubmit = async () => {
    if (!file) return alert("Select file first");

    const formData = new FormData();
    formData.append("file", file);

    await dispatch(createSales(formData));

    // refresh list after upload
    dispatch(
      getSales({
        search,
        page: page + 1,
        limit: rowsPerPage,
      })
    );
  };

  // =========================
  // PAGINATION HANDLERS
  // =========================
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // =========================
  // UI
  // =========================
  // console.log(saleData, "pp")
  return (
    <>
      <Header open={open} setOpen={setOpen} />
      <Sidebar open={open} />

      <div
        style={{
          marginLeft: open ? 240 : 0,
          marginTop: 84,
          padding: 20,
          transition: "0.3s",
        }}
      >
        {/* TOP CONTROLS */}
       <Box
  sx={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 2,
    mb: 3,
    p: 2,
    borderRadius: 2,
    backgroundColor: "#f9f9f9",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  }}
>
  {/* LEFT SIDE - File Upload */}
  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Button
      variant="contained"
      onClick={handleSubmit}
    >
      Upload
    </Button>
    <Button
      variant="outlined"
      component="label"
    >
      Choose File
      <input
        hidden
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />
    </Button>

    {file && (
      <span style={{ fontSize: "13px", color: "#555" }}>
        {file.name}
      </span>
    )}
  </Box>

  {/* RIGHT SIDE - Search + Upload */}
  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
    <TextField
      size="small"
      label="Search..."
      value={search}
      onChange={(e) => {
        setSearch(e.target.value);
        setPage(0);
      }}
    />


  </Box>
</Box>
        {/* TABLE */}
        <TableContainer component={Paper}>
          <Table>

            <TableHead>
              <TableRow>
                <TableCell>Product Name</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Rating</TableCell>
                    <TableCell>Rating Count</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={3}>
                    Loading...
                  </TableCell>
                </TableRow>
              ) : (
                saleData?.data?.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      {row.product_name}
                    </TableCell>
                    <TableCell>{row.category}</TableCell>
                    <TableCell>{row.rating}</TableCell>
                    <TableCell>{row.rating_count}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>

            <TableFooter>
              <TableRow>
                <TablePagination
                  count={saleData?.pagination?.total || 0}
                  page={page}
                  rowsPerPage={rowsPerPage}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                />
              </TableRow>
            </TableFooter>

          </Table>
        </TableContainer>
      </div>
    </>
  );
}

export default AllData;