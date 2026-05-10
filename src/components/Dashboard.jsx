import React, { useState } from 'react';
import Header from '../common/Header';
import Sidebar from '../common/Sidebar';

function Dashboard() {
  const [open, setOpen] = useState(true);

  return (
    <>
      <Header open={open} setOpen={setOpen} />
      <Sidebar open={open} />

      <div
        style={{
          marginLeft: open ? 240 : 0,
          marginTop: 64,
          padding: 20,
          transition: '0.3s'
        }}
      >
        <h1>Dashboard</h1>
      </div>
    </>
  );
}

export default Dashboard;