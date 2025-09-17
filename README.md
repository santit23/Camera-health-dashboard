# Camera Health Dashboard

![Dashboard Screenshot](image.png)

A modern, responsive web dashboard for monitoring the health and status of a network of cameras. This project provides an at-a-glance overview of your entire camera system, with features for data visualization, detailed drill-downs, and real-time alerting. The entire application is containerized with Docker for easy, consistent deployment.

---

## Features

-   **At-a-Glance Overview**: A clean grid layout with color-coded "Camera Cards" to immediately identify the status (Healthy, Warning, Critical) of each camera.
-   **Aggregate Statistics**: A summary panel displays the total number of cameras and a count of cameras in each health state.
-   **Data Visualization**: A live-updating donut chart from [Recharts](https://recharts.org/) provides a visual breakdown of the overall system health.
-   **Detailed Drill-Down View**: Click on any camera card to open a modal with detailed metrics, including connectivity, recording status, image quality, storage usage, and more.
-   **Real-Time Critical Alerts**: The dashboard uses toast notifications to proactively alert users about cameras in a critical state as soon as the application loads.
-   **Dockerized & Secure**: The application is containerized using a hardened, multi-stage Dockerfile for a small, secure, and production-ready Nginx image.

---

## Getting Started

There are three ways to run this application. The easiest method is using the pre-built Docker image from Docker Hub.

### Option 1: Run with Docker Hub (Recommended)

This is the simplest way to get the dashboard running in seconds. All you need is Docker installed.

1.  **Pull the Image:**
    Pull the pre-built image from Docker Hub. Replace `your-dockerhub-username` with the actual username where the image is hosted.
    ```bash
    docker pull your-dockerhub-username/camera-health-dashboard:latest
    ```

2.  **Run the Container:**
    Run the application. This command maps your local port 8080 to the container's port 80.
    ```bash
    docker run -d -p 8080:80 --name camera-dashboard your-dockerhub-username/camera-health-dashboard:latest
    ```

3.  **Open the Dashboard:**
    Open your web browser and navigate to **[http://localhost:8080](http://localhost:8080)**.

### Option 2: Run with the Bash Script (Local Development)

This script automates the entire local setup process.

**Prerequisites:**
-   [Node.js](https://nodejs.org/) (v16 or later)
-   [npm](https://www.npmjs.com/)
-   Git

**Instructions:**
1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/your-github-username/camera-health-dashboard.git
    cd camera-health-dashboard
    ```

2.  **Make the Script Executable:**
    ```bash
    chmod +x start.sh
    ```

3.  **Run the Script:**
    This script will install all dependencies and start the development server.
    ```bash
    ./start.sh
    ```

4.  **Open the Dashboard:**
    The script will automatically open the application in your browser at **[http://localhost:3000](http://localhost:3000)**.

### Option 3: Manual Local Setup

If you prefer to run the commands yourself.

1.  **Clone and Enter Directory:**
    ```bash
    git clone https://github.com/your-github-username/camera-health-dashboard.git
    cd camera-health-dashboard
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Start the Development Server:**
    ```bash
    npm start
    ```

4.  **Open the Dashboard:**
    Navigate to **[http://localhost:3000](http://localhost:3000)** in your browser.

---

