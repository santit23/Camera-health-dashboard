export const cameraData = [
  {
    id: 1,
    name: 'Lobby Camera 1',
    location: 'Main Lobby',
    model: 'AXIS P1375',
    ipAddress: '192.168.1.101',
    status: 'Healthy', // Healthy, Warning, Critical
    healthMetrics: {
      connectivity: 'Online', // Online, Offline
      recordingStatus: 'Recording', // Recording, Stopped
      imageQuality: 'Good', // Good, Blurry, Black Screen
      sceneChange: 'None', // None, Tampering, Obstruction
      storageUsage: 65, // in percentage
      cpuUsage: 30, // in percentage
      uptime: '15d 4h 32m',
    },
  },
  {
    id: 2,
    name: 'Parking Lot Cam',
    location: 'Exterior Zone 1',
    model: 'Hikvision DS-2CD',
    ipAddress: '192.168.1.102',
    status: 'Warning',
    healthMetrics: {
      connectivity: 'Online',
      recordingStatus: 'Recording',
      imageQuality: 'Blurry',
      sceneChange: 'None',
      storageUsage: 88, // High storage is a warning
      cpuUsage: 50,
      uptime: '3d 1h 15m',
    },
  },
  {
    id: 3,
    name: 'Front Door Cam',
    location: 'Entrance A',
    model: 'AXIS P1375',
    ipAddress: '192.168.1.103',
    status: 'Critical',
    healthMetrics: {
      connectivity: 'Offline', // Offline is critical
      recordingStatus: 'Stopped',
      imageQuality: 'Unknown',
      sceneChange: 'Unknown',
      storageUsage: 0,
      cpuUsage: 0,
      uptime: '0m',
    },
  },
  {
    id: 4,
    name: 'Server Room Cam',
    location: 'Data Center',
    model: 'Bosch Flexidome',
    ipAddress: '192.168.1.104',
    status: 'Healthy',
    healthMetrics: {
      connectivity: 'Online',
      recordingStatus: 'Recording',
      imageQuality: 'Good',
      sceneChange: 'None',
      storageUsage: 25,
      cpuUsage: 15,
      uptime: '98d 12h 5m',
    },
  },
  {
    id: 5,
    name: 'Rooftop East',
    location: 'Exterior Zone 3',
    model: 'Hikvision DS-2CD',
    ipAddress: '192.168.1.105',
    status: 'Critical',
    healthMetrics: {
      connectivity: 'Online',
      recordingStatus: 'Recording',
      imageQuality: 'Good',
      sceneChange: 'Tampering', // Tampering is critical
      cpuUsage: 45,
      storageUsage: 50,
      uptime: '22d 8h 40m',
    },
  },
  // Add more camera objects as needed to simulate a larger network
];