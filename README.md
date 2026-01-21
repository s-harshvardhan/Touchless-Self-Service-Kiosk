# Touchless Self-Service Kiosk Prototype (Ultraleap + React)

A unified **touchless self-service kiosk prototype** built to demonstrate how hand-tracking based interaction can work across multiple real-world self-service environments.

This project was developed as part of my MSc thesis work and explores **touchless interaction workflows** using **Ultraleap Motion Controller 2** (hand tracking) in a browser-based React application.

> Note: This is a prototype created for interaction + usability demonstration. Some kiosk steps are simulated because the required real-world hardware (card readers, ID scanners, facial recognition cameras, etc.) is not available in a typical local development environment.

---

## Why Touchless Kiosks?

Touchless interaction can improve:
- accessibility and inclusive design
- hygiene and low-contact public usage
- usability in high-traffic environments
- intuitive interaction without physical touchscreens

This prototype brings multiple kiosk services into one system to demonstrate how touchless flows could work across different scenarios.

---

## Key Features

- Touchless UI navigation using Ultraleap hand tracking (cursor + selection)
- Unified kiosk concept with multiple service modules
- Core user workflows for realistic self-service scenarios
- Simulated authentication steps for hardware-dependent features
- Research + planning workflow supported through UML, Gantt planning, and Jira

---

## Current Modules / Services

- Airport Check-in
- Hotel Check-in
- Food Ordering
- Bank ATM Services

---

## Tech Stack

**Frontend**
- React
- JavaScript
- HTML + CSS
- Bootstrap

**Touchless Interaction**
- Ultraleap Motion Controller 2 (hand tracking)

**Planning / Research**
- UML (use case diagram)
- Gantt chart planning
- Jira (task tracking / project management)
- Academic research + thesis writing

---

## Screenshots & Project Visuals

All images are stored in: /screenshots

### App Screens (Core Modules)

**Homepage**
![Homepage](screenshots/homepage.png)

**Airport Check-in**
![Airport Check-in](screenshots/airport-checkin.png)

**Hotel Check-in**
![Hotel Check-in](screenshots/hotel-checkin.png)

**Food Ordering**
![Food Ordering](screenshots/food-ordering.png)

**Bank ATM**
![Bank ATM](screenshots/bank-atm.png)

---

### Planning & Project Work

**UML Use Case Diagram**
![UML Use Case Diagram](screenshots/use-case-diagram.png)

**Gantt Chart / Project Plan**
![Gantt Chart](screenshots/gantt-chart.png)

**Jira Workflow / Task Tracking**
![Jira Board](screenshots/jira-board.png)

---

### Real-Life Prototype Setup

## Demo Video (User Testing)
[![User Testing Demo](screenshots/user-testing-thumbnail.jpg)](screenshots/user-testing.mp4)

---

## Running the Web Application (Local Setup)

### Prerequisites

Make sure you have:
- Node.js
- npm

Check versions:

node --version
npm --version

### Install & Run

1. Clone the repository: git clone <your-repo-url>
2. Navigate into the project folder: cd <your-project-folder>
3. Install dependencies: npm install
4. Start the app: npm start
5. The application will run locally at: http://localhost:3000


## Touchless Interaction Setup (Ultraleap)

**Hardware Setup**

1. Connect your Ultraleap Motion Controller 2
2. Ensure the TouchFree service is running
3. Set interaction mode to:
- Hover and Tap, or
- Hover and Hold

**Interaction Notes**

- Hand movement controls the cursor
- Hover + gesture triggers selections
- For best results, run the app in full screen
- Make sure the sensor has a clear view of your hand movements

## Simulated Authentication Screens (Demo Mode)

Some kiosk steps require hardware that isn’t available in a local environment (card readers, ID scanners, facial recognition, etc.).

To simulate a successful action on these screens:

- Card Authentication: press y
- Facial Recognition: press y
- Scan ID/Passport: press y

## Additional Notes

- This project is a research and interaction prototype and may contain unfinished flows or bugs
- Some features are intentionally simulated
- The goal is to demonstrate touchless workflows, usability design, and interaction design exploration
