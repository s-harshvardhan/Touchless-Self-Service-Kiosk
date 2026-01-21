import '../../styles/common.css';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Flight5() {
    const navigate = useNavigate(); // Initialize the useNavigate hook

    const [showToast, setShowToast] = useState(false); // State to control the toast visibility

    const handleHomeClick = () => {
        navigate('/');
    };

    const handlePrintClick = () => {
        setShowToast(true); // Show the toast when the button is clicked
        setTimeout(() => {
            setShowToast(false); // Hide the toast after 3 seconds
        }, 3000);
    };

    return (
        <div className='container text-center justify-content-center mt-5 mb-4'>
            <div className='row app-header'>
                <div className='col'>
                    <h4 className='app-header-text'>FLIGHT CHECK IN</h4>
                </div>
            </div>
            <div className='row content p-4 align-items-center'>
                <div className='col'>
                    <div className='row'>
                        <div className='col'>
                            <h2>Your boarding pass is now being printed</h2>
                        </div>
                    </div>
                    <div className='row'>
                        <div className='col'>
                            <span className="material-symbols-outlined boarding-pass">
                                airplane_ticket
                            </span>
                        </div>
                    </div>
                    <div className='row mb-4 mt-4'>
                        <div className='col'>
                            <div 
                                className='btn btn-lg btn-warning border border-dark' 
                                onClick={handlePrintClick}
                            >
                                Print Luggage Tags
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Toast Notification */}
            {showToast && (
                <div 
                    className="toast-container position-fixed top-50 start-50 translate-middle p-5"
                    style={{ zIndex: 9999 }} // Ensure it appears above everything
                >
                    <div className="toast show" role="alert" aria-live="assertive" aria-atomic="true">
                        <div className="toast-header p-1">
                            <strong className="me-auto">Notification</strong>
                            <small>Now</small>
                        </div>
                        <div className="toast-body p-5 fs-1 fw-bold">
                            Luggage Tags Being Printed
                        </div>
                    </div>
                </div>
            )}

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
}

export default Flight5;
