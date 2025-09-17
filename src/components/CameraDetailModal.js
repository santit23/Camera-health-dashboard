import React from 'react';
import Modal from 'react-modal';
import './CameraDetailModal.css';
import CloseIcon from '@mui/icons-material/Close';


Modal.setAppElement('#root');

const CameraDetailModal = ({ camera, isOpen, onRequestClose }) => {
  if (!camera) {
    return null; 
  }


  const renderMetric = (label, value, status = 'neutral') => (
    <div className="detail-metric">
      <span className="metric-label">{label}</span>
      <span className={`metric-value status-${status.toLowerCase()}`}>{value}</span>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className="modal-content"
      overlayClassName="modal-overlay"
      contentLabel="Camera Details"
    >
      <div className="modal-header">
        <h2>{camera.name} - Details</h2>
        <button onClick={onRequestClose} className="close-button">
          <CloseIcon />
        </button>
      </div>
      <div className="modal-body">
        <div className="detail-section">
          <h4>General Information</h4>
          {renderMetric('Location', camera.location)}
          {renderMetric('IP Address', camera.ipAddress)}
          {renderMetric('Model', camera.model)}
        </div>
        <div className="detail-section">
          <h4>Health Metrics</h4>
          {renderMetric('Overall Status', camera.status, camera.status)}
          {renderMetric('Connectivity', camera.healthMetrics.connectivity, camera.healthMetrics.connectivity === 'Online' ? 'Healthy' : 'Critical')}
          {renderMetric('Recording', camera.healthMetrics.recordingStatus, camera.healthMetrics.recordingStatus === 'Recording' ? 'Healthy' : 'Critical')}
          {renderMetric('Image Quality', camera.healthMetrics.imageQuality, camera.healthMetrics.imageQuality === 'Good' ? 'Healthy' : 'Warning')}
          {renderMetric('Scene Integrity', camera.healthMetrics.sceneChange, camera.healthMetrics.sceneChange === 'None' ? 'Healthy' : 'Critical')}
          {renderMetric('CPU Usage', `${camera.healthMetrics.cpuUsage}%`)}
          {renderMetric('Storage Usage', `${camera.healthMetrics.storageUsage}%`, camera.healthMetrics.storageUsage > 85 ? 'Warning' : 'Healthy')}
          {renderMetric('Uptime', camera.healthMetrics.uptime)}
        </div>
      </div>
    </Modal>
  );
};

export default CameraDetailModal;