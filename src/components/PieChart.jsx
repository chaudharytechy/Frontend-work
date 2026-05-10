// import React, { useEffect, useState } from 'react'
// import Header from '../common/Header';
// import Sidebar from '../common/Sidebar';
// import { PieChart as MuiPieChart, pieClasses } from '@mui/x-charts/PieChart';
// import { desktopOS, valueFormatter } from './webUsageStats';
// import { useDispatch, useSelector } from 'react-redux';
// import { getChart } from '../redux/slice/salesSlice';
// const size = {
//   width: 200,
//   height: 200,
// };

// const data = {
//   data: desktopOS,
//   valueFormatter,
// };
// function PieChart() {
//   const dispatch=useDispatch()
//      const [open, setOpen] = useState(true);
//      const {saleChart}=useSelector((state)=>state.reducer.sale)
//     // useState
    
//     useEffect(()=>{
//    dispatch(getChart())
//     },[dispatch])
//     console.log(saleChart,"guer")
//     const data = {
//   data: saleChart.dat,
//   valueFormatter,
// };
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
//     <div>PieChart

//         <div className="">
//              <MuiPieChart
//       series={[
//         {
//           arcLabel: (item) => `${item.value}%`,
//           arcLabelMinAngle: 35,
//           arcLabelRadius: '60%',
//           ...data,
//         },
//       ]}
//       sx={{
//         [`& .${pieClasses.arcLabel}`]: {
//           fontWeight: 'bold',
//         },
//       }}
//       {...size}
//     />
//         </div>
//     </div>
//     </div>
//     </>
//   )
// }

// export default PieChart



import React, { useEffect, useState } from "react";
import Header from "../common/Header";
import Sidebar from "../common/Sidebar";

import {
  PieChart as MuiPieChart,
  pieClasses,
} from "@mui/x-charts/PieChart";

import { useDispatch, useSelector } from "react-redux";
import { getChart } from "../redux/slice/salesSlice";

const size = {
  width: 500,
  height: 300,
};

const valueFormatter = (item) => `${item.value} Products`;

function PieChart() {
  const dispatch = useDispatch();

  const [open, setOpen] = useState(true);

  const { saleChart, loading } = useSelector(
    (state) => state.reducer.sale
  );

  useEffect(() => {
    dispatch(getChart());
  }, [dispatch]);

  

  const chartData = {
    data:  saleChart?.data?.filter((item) => item.value > 15) || [],
    valueFormatter,
  };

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
        <h2>Product Rating Pie Chart</h2>

        {loading ? (
          <h3>Loading...</h3>
        ) : (
          <MuiPieChart
            series={[
              {
                ...chartData,
                arcLabel: (item) => `${item.value}`,
                arcLabelMinAngle: 20,
                arcLabelRadius: "60%",
                innerRadius: 30,
                outerRadius: 100,
                paddingAngle: 2,
                cornerRadius: 5,
              },
            ]}
            sx={{
              [`& .${pieClasses.arcLabel}`]: {
                fill: "#fff",
                fontWeight: "bold",
                fontSize: 14,
              },
            }}
            {...size}
          />
        )}
      </div>
    </>
  );
}

export default PieChart;
