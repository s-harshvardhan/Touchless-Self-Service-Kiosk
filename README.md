### Touchless Self-Service Kiosk Prototype


## Overview
This project is a prototype for a unified touchless system designed for various self-service environments. It consolidates functionalities like hotel check-in, airort check-in, food ordering, and bank ATM services into a single touchless interface. While this prototype does not offer complete end-to-end functionality, it demonstrates core workflows and data integration using Firebase as the backend.

# Current functionalities:
Airport Check-in
Hotel Check-in
Food Ordering
Bank ATM Services


## Running the Web Application

# Local Setup:
1. Prerequisites: Ensure you have npm, and Node.js. You can check if Node.js and npm are installed by running node --version and npm --version in your terminal. If not installed, download and install Node.js, making sure to add it to your system path.
2. Project Setup:
- Unzip the project folder.
- Open a terminal or command prompt, and navigate to the project directory using the cd command (e.g., cd path/to/thesis-prototype).
- Run npm install to install all the required dependencies.
- Run npm start to launch the web application locally. The app will open in your default browser at http://localhost:3000.


# Touchless Interaction
1. Hardware Setup: Connect your UltraLeap Motion Controller 2.
2. Enable Touchless Mode: Ensure the touchfree service is active and set to "hover and tap" or "hover and hold" mode.
3. Interaction Instructions:
- Adjust screen dimensions to match the sensor’s field of view for optimal tracking.
- Hand gestures act as your cursor and selection tool in the app.
- For best experience, run the app in full-screen mode.


# Authentication Screens (Card/ID Scan & Facial Recognition):
Since the local environment lacks card reader, ID Scanner and facial recognition hardware, these screens use dummy data for demonstration purposes:

1. Card Authentication:
- Press "y" to simulate successful card authentication.
2. Facial Recognition:
- Press "y" to simulate successful facial recognition.
3. Scan ID/Passport:
- Press "y" to simulate successful ID scanned


# Testing Backend Database Integration
1. Access the Firebase Console for this project at (https://console.firebase.google.com/u/0/project/thesis-touchless-kiosk/firestore/).
2. In the left panel, navigate to "Firestore Database".
3. Locate the collections corresponding to various services, such as guestNames for hotel check-in or orders for food orders.
4. Modify values in the Firestore collection to see real-time updates reflected in the web app or make hotel check-ins and food orders on the web-app to see new check-in data and orders being added to the database.

## Additional Notes
- This project is still in its early stages and may contain bugs.
- Some features are simulated and not connected to real systems.

Feel free to explore the app and provide feedback!
