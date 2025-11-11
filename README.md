# **React Weather App**

This is a modern, responsive weather application built with React. It provides real-time weather data, dynamic backgrounds, and a user-friendly interface.

## **Features**

* **Current Location Weather:** Automatically fetches weather for your current location on load (with a fallback to Cologne, Germany if permission is denied).  
* **Dynamic Backgrounds:** The app's background and animations change based on the current weather conditions (sunny, cloudy, rain, snow) and time of day (day/night).  
* **Smart City Search:** A debounced search bar with an intelligent "fuzzy search" algorithm that prioritizes famous, common cities even with misspellings.  
* **Unit Toggling:** Switch between Celsius and Fahrenheit with a single click. The app defaults to Celsius.  
* **Hourly Forecast:** A horizontally scrolling 8-hour forecast.  
* **5-Day Forecast:** A detailed 5-day forecast.  
* **Weather Details:** A comprehensive card showing Sunrise, Sunset, Feels Like, Humidity, Wind Speed, and Visibility.  
* **Fully Responsive:** Designed to look and work great on both mobile devices and desktops.

## **Setup & Installation**

This project was built using create-react-app and tailwindcss.

### **Prerequisites**

* [Node.js](https://nodejs.org/) (which includes npm)  
* An API Key from [OpenWeatherMap](https://openweathermap.org/) (the free plan is sufficient).

### **1\. Clone or Download the Project**

Get the project files onto your local machine.

### **2\. Install Dependencies**

Navigate to the project's root directory in your terminal and run:

npm install

### **3\. Set up Tailwind CSS**

If you haven't already, you'll need to install Tailwind and its dependencies and create the config files:

\# 1\. Install packages  
npm install \-D tailwindcss postcss autoprefixer

\# 2\. Create config files  
npx tailwindcss init \-p

**Configure Tailwind:**

Update your tailwind.config.js to watch your component files:

/\*\* @type {import('tailwindcss').Config} \*/  
module.exports \= {  
  content: \[  
    "./src/\*\*/\*.{js,jsx,ts,tsx}", // This is the important line  
  \],  
  theme: {  
    extend: {},  
  },  
  plugins: \[\],  
}

**Add Tailwind to your CSS:**

Add the following lines to the top of your src/index.css file:

@tailwind base;  
@tailwind components;  
@tailwind utilities;

### **4\. Add Your API Key**

The app is hard-coded to use your API key. In the src/App.js (or weather-app.jsx) file, make sure this line is correct:

const API\_KEY \= "ee4c6227b00bd4f73f93bb3061a42782";

*(For a production build, it's highly recommended to move this into a .env file.)*

### **5\. Run the App**

After completing the setup, you can start the development server:

npm start

This will open the app in your default browser, usually at http://localhost:3000.