import { useState, useEffect } from "react";
import '../Countdown.css';

export function Countdown() {
    const [timeLeft, setTimeLeft] = useState(0); // Time left in seconds
    const [targetTime, setTargetTime] = useState(null); // Stores the target timestamp
    const [inputHours, setInputHours] = useState(""); // Input field for hours
    const [inputDate, setInputDate] = useState(""); // Input field for date
    const [isFullScreen, setIsFullScreen] = useState(false);


    // Load saved state from localStorage on component mount
  useEffect(() => {
    const savedTargetTime = localStorage.getItem("targetTime");
    const savedInputHours = localStorage.getItem("inputHours");
    const savedInputDate = localStorage.getItem("inputDate");

    if (savedTargetTime) {
      setTargetTime(Number(savedTargetTime)); // Load saved target time
    }

    if (savedInputHours) {
      setInputHours(savedInputHours); // Load saved hours input
    }

    if (savedInputDate) {
      setInputDate(savedInputDate); // Load saved date input
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    if (targetTime) {
      localStorage.setItem("targetTime", targetTime);
    }
    if (inputHours) {
      localStorage.setItem("inputHours", inputHours);
    }
    if (inputDate) {
      localStorage.setItem("inputDate", inputDate);
    }
  }, [targetTime, inputHours, inputDate]);

  
      // Update countdown every second
  useEffect(() => {
    if (!targetTime) return;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = Math.max(0, Math.floor((targetTime - now) / 1000)); // Convert to seconds
      setTimeLeft(difference);

      if (difference === 0) clearInterval(interval); // Stop countdown when time reaches 0
    }, 1000);

    return () => clearInterval(interval);
  }, [targetTime]);

  // Convert seconds into HH:MM:SS format
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}h ${minutes}m ${secs}s`;
  };

  // Start countdown based on input hours
  const startCountdownFromHours = () => {
    if (!inputHours || inputHours <= 0) return;
    setTargetTime(Date.now() + inputHours * 3600 * 1000);
  };

  // Start countdown based on input date/time
  const startCountdownFromDate = () => {
    const selectedTime = new Date(inputDate).getTime();
    if (isNaN(selectedTime) || selectedTime <= Date.now()) return;
    setTargetTime(selectedTime);

    };

    const toggleFullScreen = () => {
        if (!isFullScreen) {
          // Enter fullscreen
          if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen();
          } else if (document.documentElement.mozRequestFullScreen) { // Firefox
            document.documentElement.mozRequestFullScreen();
          } else if (document.documentElement.webkitRequestFullscreen) { // Chrome, Safari, Opera
            document.documentElement.webkitRequestFullscreen();
          } else if (document.documentElement.msRequestFullscreen) { // IE/Edge
            document.documentElement.msRequestFullscreen();
          }
        } else {
          // Exit fullscreen
          if (document.exitFullscreen) {
            document.exitFullscreen();
          } else if (document.mozCancelFullScreen) { // Firefox
            document.mozCancelFullScreen();
          } else if (document.webkitExitFullscreen) { // Chrome, Safari, Opera
            document.webkitExitFullscreen();
          } else if (document.msExitFullscreen) { // IE/Edge
            document.msExitFullscreen();
          }
        }
    
        setIsFullScreen(!isFullScreen);
    };

return (
    // <div className={`countdown-container ${isFullScreen ? "full-screen" : ""}`}>
    <div className="countdown-container">
      <h2>{formatTime(timeLeft)}</h2>

      <div>
        <input
          type="number"
          placeholder="Enter hours"
          value={inputHours}
          onChange={(e) => setInputHours(e.target.value)}
          className="countdown-hours-input"
        />
        <button onClick={startCountdownFromHours}>Start Countdown</button>
      </div>

      <div>
        <input
          type="datetime-local"
          value={inputDate}
          onChange={(e) => setInputDate(e.target.value)}
        />
        <button onClick={startCountdownFromDate}>Set Target Date</button>
      </div>
      

       {/* Toggle Fullscreen button */}
      <button onClick={toggleFullScreen}>
        {isFullScreen ? "Exit Full Screen" : "Go Full Screen"}
      </button>

    </div>
  );
  }
