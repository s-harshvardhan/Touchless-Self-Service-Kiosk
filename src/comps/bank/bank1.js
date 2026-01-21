import '../../styles/common.css';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Bank1() {
    const navigate = useNavigate();
    useEffect(() => {
        const handleKeyPress = (event) => {
          // Check if the pressed key is "A"
          if (event.key === 'y' || event.key === 'Y') {
            // Navigate to the "/about" route
            navigate('/bank-atm-2');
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
    
    return (
        <div className="container text-center mt-5 mb-4">
            <div className='row app-header'>
                <div className='col app-header-text'>
                    BANK ATM
                </div>
            </div>
            <div className='row content p-4'>
                <div className='container'>
                    <div className='row mt-5'>
                        <div className='col'>
                            <h1>
                                Welcome To Automatic <br/> Teller Machine (ATM)
                            </h1>
                        </div>
                    </div>
                    <div className='row mt-5'>
                        <div className='col'>
                            <h2>Tap Your Card On The <br/> NFC Reader Below</h2>
                        </div>
                    </div>
                    <div className='row mt-5'>
                        <div>
                            <span className="material-symbols-outlined bank-card-tap-icon">
                                south
                            </span>
                            <span className="material-symbols-outlined bank-card-tap-icon">
                                tap_and_play
                            </span>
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
    )
}

export default Bank1;