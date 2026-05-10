// import React, { useState } from 'react'
// import Box from '@mui/material/Box';
// import { LineChart } from '@mui/x-charts/LineChart';
// import Header from '../common/Header';
// import Sidebar from '../common/Sidebar';
// const margin = { right: 24 };
// const uData = [4000, 3000, 2000, 2780, 1890, 2390, 3490];
// const pData = [2400, 1398, 9800, 3908, 4800, 3800, 4300];
// const xLabels = [
//   'Page A',
//   'Page B',
//   'Page C',
//   'Page D',
//   'Page E',
//   'Page F',
//   'Page G',
// ];
// function Linechart() {
//      const [open, setOpen] = useState(true);
//     //  useState
//   return (
//     <>
//        <Header open={open} setOpen={setOpen} />
//       <Sidebar open={open} />

//       <div
//         style={{
//           marginLeft: open ? 240 : 0,
//           marginTop: 64,
//           padding: 20,
//           transition: '0.3s'
//         }}
//       >
//  <Box sx={{ width: '100%', height: 300 }}>
//       <LineChart
//         series={[
//           {
//             data: pData,
//             label: 'pv',
//             shape: 'cross',
//             showMark: ({ index }) => index % 2 === 0,
//           },
//           {
//             data: uData,
//             label: 'uv',
//             shape: 'diamond',
//             showMark: ({ index }) => index % 2 === 0,
//           },
//         ]}
//         xAxis={[{ scaleType: 'point', data: xLabels, height: 28 }]}
//         yAxis={[{ width: 50 }]}
//         margin={margin}
//       />
//     </Box>
//     </div>
//     </>
//   )
// }

// export default Linechart




import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import { LineChart } from "@mui/x-charts/LineChart";

import Header from "../common/Header";
import Sidebar from "../common/Sidebar";

import { useDispatch, useSelector } from "react-redux";
import { getChart } from "../redux/slice/salesSlice";

const margin = { right: 24 };

function Linechart() {
  const [open, setOpen] = useState(true);

  const dispatch = useDispatch();

  const { saleChart, loading } = useSelector(
    (state) => state.reducer.sale
  );

  useEffect(() => {
    dispatch(getChart());
  }, [dispatch]);

  // Filter only value > 10
  const filteredData =
    saleChart?.data?.filter((item) => item.value > 10) || [];

  // X-Axis labels
  const xLabels = filteredData.map((item) => item.label);

  // Y-Axis values
  const values = filteredData.map((item) => item.value);

  return (
    <>
      <Header open={open} setOpen={setOpen} />
      <Sidebar open={open} />

      <div
        style={{
          marginLeft: open ? 240 : 0,
          marginTop: 64,
          padding: 20,
          transition: "0.3s",
        }}
      >
        <h2>Product Rating Line Chart</h2>

        <Box sx={{ width: "100%", height: 400 }}>
          {loading ? (
            <h3>Loading...</h3>
          ) : (
            <LineChart
              series={[
                {
                  data: values,
                  label: "Total Products",
                  color: "#d219b9",
                  showMark: true,
                },
              ]}
              xAxis={[
                {
                  scaleType: "point",
                  data: xLabels,
                  label: "Ratings",
                },
              ]}
              yAxis={[
                {
                  label: "Products",
                },
              ]}
              margin={margin}
            />
          )}
        </Box>
      </div>
    </>
  );
}

export default Linechart;
