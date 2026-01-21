import '../../styles/common.css';
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Food2() {
    const navigate = useNavigate(); 

    const handleClick = (orderType) => {
        localStorage.setItem('orderType', orderType); // Save the order type to localStorage
        navigate('/order-food-3');
    };

    const handleHomeClick = () => {
        navigate('/');
    };

    return (
        <div className='container text-center justify-content-center mt-5 mb-4'>
            <div className='row app-header'>
                <div className='col'>
                    <h4 className='app-header-text'>ORDER FOOD</h4>
                </div>
            </div>
            <div className='row content p-4 align-items-start main-food-bg'>
                <div className='col'>
                    <div className='row m-5 pt-5'>
                        <div className='col'>
                            <div onClick={() => handleClick('EAT-IN')} className='mb-4 btn btn-lg border border-3 border-dark p-5 food-service-selector'>
                                <span className="food-service-selector-icon material-symbols-outlined">
                                    flatware
                                </span>
                            </div>
                            <h3>EAT-IN</h3>
                        </div>
                        <div className='col'>
                            <div onClick={() => handleClick('TAKE-AWAY')} className='mb-4 btn btn-lg border border-3 border-dark p-5 food-service-selector'>
                                <span className="food-service-selector-icon material-symbols-outlined">
                                    takeout_dining
                                </span>
                            </div>
                            <h3>TAKE-AWAY</h3>
                        </div>
                        <div className='col'>
                            <div className='mb-4 btn disabled btn-lg border border-3 border-dark p-5 food-service-selector'>
                                <span className="food-service-selector-icon material-symbols-outlined">
                                    calendar_clock
                                </span>
                            </div>
                            <h3>PICKUP-LATER</h3>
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
}

export default Food2;
