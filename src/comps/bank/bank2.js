import '../../styles/common.css';
import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Bank2 = () => {
  const navigate = useNavigate();
    useEffect(() => {
        const handleKeyPress = (event) => {
          // Check if the pressed key is "A"
          if (event.key === 'y' || event.key === 'Y') {
            // Navigate to the "/about" route
            navigate('/bank-atm-3');
          }
        };
    
        // Add event listener for keydown
        window.addEventListener('keydown', handleKeyPress);
    
        // Cleanup the event listener on component unmount
        return () => {
          window.removeEventListener('keydown', handleKeyPress);
        };
  }, [navigate]);


  const handleHomeClick = () => {
    navigate('/');
  };
  
  const videoRef = useRef(null);

  useEffect(() => {
    // Check if the browser supports getUserMedia API
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      // Request access to the webcam
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
          // Set the video source to the webcam stream
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(err => {
          console.error("Error accessing the webcam: ", err);
        });
    }
  }, []); // Empty dependency array ensures this runs once on component mount

  return (
    <div className='container text-center mt-5 mb-4'>
        <div className='row app-header'>
            <div className='col app-header-text'>
                BANK ATM
            </div>
        </div>    
        <div className='row content p-4'>
            <div className='container'>
                <div className='row mb-4 mt-3'>
                    <div className='col'>
                        <h3>Stand Still In Front Of The Camera</h3>
                    </div>
                </div>
                <div className='row'>
                    <div className='col'>
                        <video id='videoElement' ref={videoRef} autoPlay playsInline style={{ width: '50%', height: 'auto',  borderRadius: '10px'}} />
                    </div>
                </div>
            </div>
        </div>
        <div className='row app-footer'>
                <div onClick={handleHomeClick} type="button" className='app-footer-text col-6 border-end border-2'>
                    <span className="app-footer-text material-symbols-outlined me-4 fs-5">
                        home
                    </span>
                    home
                </div>
                <div type="button" className='app-footer-text col-6'>
                    <span className="app-footer-text material-symbols-outlined me-4 fs-5">
                        hearing_aid
                    </span>
                    <span className='app-footer-text'>accessibility</span>
                </div>
            </div>
    </div>
  );
};


export default Bank2;