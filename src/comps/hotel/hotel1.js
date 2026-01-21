import '../../styles/common.css';
import hotelCheckIn from'../../hotel-check-in.png';
import hotelCheckOut from'../../hotel-check-out.png';
import hotelStayIn from'../../hotel-stay-in.png';

import React from 'react';
import { useNavigate } from 'react-router-dom';

function Hotel1 () {
    const navigate = useNavigate(); // Initialize the useNavigate hook

    const handleHomeClick = () => {
        navigate('/');
    };

    const handleClick = () => {
        navigate('/hotel-2');
    }

    return (
        <div className='container text-center justify-content-center mt-5 mb-4'>
            <div className='row app-header'>
                <div className='col'>
                    <h4 className='app-header-text'>HOTEL CHECK IN</h4>
                </div>
            </div>
            <div className='row content p-4 align-items-center'>
                <div className='col'>
                    <div className='row mb-5'>
                        <div className='col'>
                            <h3>LET'S GET STARTED!</h3>
                        </div>
                    </div>
                    <div className='row justify-content-evenly'>
                        <div onClick={handleClick} className='col-3 border border-black btn btn-light'>
                            <img className='w-100' src={hotelCheckIn} alt='...'/>
                            <div className='fs-4'>
                                CHECK-IN
                            </div>
                        </div>
                        <div className='col-3 border border-black btn disabled btn-light'>
                            <img className='w-100' src={hotelCheckOut} alt='...'/>
                            <div className='fs-4'>
                                CHECK-OUT
                            </div>
                        </div>
                        <div className='col-3 border border-black btn disabled btn-light'>
                            <img className='w-100' src={hotelStayIn} alt='...'/>
                            <div className='fs-4'>
                                IN-STAY SERVICES
                            </div>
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

export default Hotel1;