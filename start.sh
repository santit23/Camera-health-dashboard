

echo "--- Step 1: Creating the React app 'camera-health-dashboard'... ---"
npx create-react-app camera-health-dashboard
if [ $? -ne 0 ]; then exit 1; fi 


cd camera-health-dashboard

echo "--- Step 2: Installing all necessary dependencies... ---"
npm install \
  @mui/material \
  @emotion/react \
  @emotion/styled \
  @mui/icons-material \
  recharts \
  react-modal \
  react-toastify

echo ""
echo "--- SETUP COMPLETE ---"
echo "IMPORTANT: You now need to add the source code for the components into the 'src' folder."
echo ""

echo "--- Step 3: Starting the development server... ---"
npm start