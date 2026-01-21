import '../../styles/common.css';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Hotel4() {
    const navigate = useNavigate(); 
    const [checkInDate, setCheckInDate] = useState('');
    const [checkOutDate, setCheckOutDate] = useState('');
    const [isValid, setIsValid] = useState(false);

    const handleHomeClick = () => {
        navigate('/');
    };

    const handleClick = () => {
        if (isValid) {
            // Save check-in and check-out dates to localStorage
            localStorage.setItem('checkInDate', checkInDate);
            localStorage.setItem('checkOutDate', checkOutDate || 'Pro-rata basis');
            navigate('/hotel-5');
        }
    };

    const getTodayDate = () => {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const validateForm = (checkIn, checkOut) => {
        const today = getTodayDate();
        const checkInValid = checkIn !== '' && new Date(checkIn) >= new Date(today);
        let checkOutValid = true;

        if (checkOut !== '') {
            checkOutValid = new Date(checkOut) > new Date(checkIn);
        }

        setIsValid(checkInValid && checkOutValid);
    };

    const handleCheckInChange = (e) => {
        const date = e.target.value;
        setCheckInDate(date);
        validateForm(date, checkOutDate);
    };

    const handleCheckOutChange = (e) => {
        const date = e.target.value;
        setCheckOutDate(date);
        validateForm(checkInDate, date);
    };

    return (
        <div className='container text-center justify-content-center mt-5 mb-4'>
            <div className='row app-header'>
                <div className='col'>
                    <h4 className='app-header-text'>HOTEL CHECK IN</h4>
                </div>
            </div>
            <div className='row content p-4 align-items-center'>
                <div className='col'>
                    <div className='row m-5'>
                        <div className='col'>
                            <h3>SELECT CHECK-IN DATE</h3>
                        </div>
                    </div>
                    <div className='row justify-content-center m-5 p-5 hotel-guest-list'>
                        <div className='col-3 text-start fs-3'>
                            <div className='mb-4'>Check-In</div>
                            <div>Check-Out</div>
                        </div>
                        <div className='col-3 fs-3'>
                            <div className='mb-3'>
                                <input type='date' value={checkInDate} onChange={handleCheckInChange} required></input>
                            </div>
                            <div>
                                <input type='date' value={checkOutDate} onChange={handleCheckOutChange}></input>
                            </div>
                        </div>
                    </div>
                    <div className='row pt-3 justify-content-center m-5'>
                        <div className='col-5'>
                            <div
                                onClick={handleClick}
                                className={`btn btn-lg btn-success border-black border-2 p-3 ${!isValid ? 'disabled' : ''}`}
                            >
                                <span className='fw-bold'>Confirm & Proceed</span>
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
    );
}

export default Hotel4;
