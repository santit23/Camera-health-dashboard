import React, { useState, useEffect } from 'react'; 
import './App.css';
import { cameraData } from './mockData';
import CameraCard from './components/CameraCard';
import DashboardSummary from './components/DashboardSummary';
import CameraDetailModal from './components/CameraDetailModal';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCamera, setSelectedCamera] = useState(null);


  useEffect(() => {
    const criticalCameras = cameraData.filter(
      (camera) => camera.status === 'Critical'
    );

    criticalCameras.forEach((camera) => {
      toast.error(`Critical Alert: ${camera.name} is ${camera.healthMetrics.connectivity}.`, {
        toastId: `critical-alert-${camera.id}`,
      });
    });
  }, []); 

  const handleOpenModal = (camera) => {
    setSelectedCamera(camera);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCamera(null);
  };

  return (
    <div className="app-container">
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />

      <header className="app-header">
        <h1>Camera Health Dashboard</h1>
      </header>
      <main>
        <DashboardSummary cameras={cameraData} />
        <div className="dashboard-grid">
          {cameraData.map((camera) => (
            <CameraCard
              key={camera.id}
              camera={camera}
              onClick={() => handleOpenModal(camera)}
            />
          ))}
        </div>
      </main>

      <CameraDetailModal
        isOpen={isModalOpen}
        onRequestClose={handleCloseModal}
        camera={selectedCamera}
      />
    </div>
  );
}

export default App;