import React from 'react';
import './CameraCard.css';
import VideocamIcon from '@mui/icons-material/Videocam';
import VideocamOffIcon from '@mui/icons-material/VideocamOff';
import SignalCellularAltIcon from '@mui/icons-material/SignalCellularAlt';
import SignalCellularOffIcon from '@mui/icons-material/SignalCellularOff';
import SdStorageIcon from '@mui/icons-material/SdStorage';

const CameraCard = ({ camera, onClick }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Healthy':
        return 'status-healthy';
      case 'Warning':
        return 'status-warning';
      case 'Critical':
        return 'status-critical';
      default:
        return '';
    }
  };

  return (
    <div className={`camera-card ${getStatusClass(camera.status)}`} onClick={onClick}>
      <div className="card-header">
        <h3 className="camera-name">{camera.name}</h3>
        <span className="camera-status">{camera.status}</span>
      </div>
      <p className="camera-location">{camera.location}</p>
      <div className="metrics-grid">
        <div className="metric-item">
          {camera.healthMetrics.connectivity === 'Online' ? (
            <SignalCellularAltIcon style={{ color: '#4caf50' }} />
          ) : (
            <SignalCellularOffIcon style={{ color: '#f44336' }} />
          )}
          <span>{camera.healthMetrics.connectivity}</span>
        </div>
        <div className="metric-item">
          {camera.healthMetrics.recordingStatus === 'Recording' ? (
            <VideocamIcon style={{ color: '#4caf50' }} />
          ) : (
            <VideocamOffIcon style={{ color: '#f44336' }} />
          )}
          <span>{camera.healthMetrics.recordingStatus}</span>
        </div>
        <div className="metric-item">
          <SdStorageIcon style={{ color: '#2196f3' }} />
          <span>{camera.healthMetrics.storageUsage}% Full</span>
        </div>
      </div>
      <p className="camera-ip">{camera.ipAddress}</p>
    </div>
  );
};

export default CameraCard;