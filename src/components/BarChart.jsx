// import React, { useState } from 'react'
// import Header from '../common/Header';
// import Sidebar from '../common/Sidebar';

// import { BarChart as MUibarChart } from '@mui/x-charts/BarChart';
// function BarChart() {
//     const [open, setOpen] = useState(true);
//     //  useState
//     return (
//         <>

//             <Header open={open} setOpen={setOpen} />
//             <Sidebar open={open} />

//             <div
//                 style={{
//                     marginLeft: open ? 240 : 0,
//                     marginTop: 64,
//                     padding: 20,
//                     transition: '0.3s'
//                 }}
//             >
//                 <div>BarChart
//                     <div className="">

//                         <MUibarChart
//                             xAxis={[{ data: ['group A', 'group B', 'group C'] }]}
//                             series={[{ data: [4, 3, 5] }, { data: [1, 6, 3] }, { data: [2, 5, 6] }]}
//                             height={300}
//                         />
//                     </div>
//                 </div>
//             </div>
//         </>
//     )
// }
// export default BarChart


import React, { useEffect, useState } from "react";

import Header from "../common/Header";
import Sidebar from "../common/Sidebar";

import { BarChart as MUibarChart } from "@mui/x-charts/BarChart";

import { useDispatch, useSelector } from "react-redux";
import { getChart } from "../redux/slice/salesSlice";

function BarChart() {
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

  // X-axis labels
  const xLabels = filteredData.map((item) => item.label);

  // Series values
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
        <h2>Product Rating Bar Chart</h2>

        {loading ? (
          <h3>Loading...</h3>
        ) : (
          <MUibarChart
            xAxis={[
              {
                scaleType: "band",
                data: xLabels,
                label: "Ratings",
              },
            ]}
            series={[
              {
                data: values,
                label: "Total Products",
                color: "#d24419",
              },
            ]}
            height={400}
          />
        )}
      </div>
    </>
  );
}

export default BarChart;