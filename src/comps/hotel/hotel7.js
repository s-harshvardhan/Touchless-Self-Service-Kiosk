import '../../styles/common.css';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Hotel7() {
    const navigate = useNavigate();
    const [numberOfGuests, setNumberOfGuests] = useState('');
    const [roomType, setRoomType] = useState('');
    const [numberOfNights, setNumberOfNights] = useState('');
    const [checkInDate, setCheckInDate] = useState('');

    useEffect(() => {
        // Fetch data from localStorage
        const guests = JSON.parse(localStorage.getItem('totalGuests')) || [];
        setNumberOfGuests(guests.length > 0 ? `${guests.length} Guests` : 'No Guests');
        const room = localStorage.getItem('selectedRoomType') || 'No Room Selected';
        setRoomType(room);
        const checkIn = localStorage.getItem('checkInDate') || 'No Check-In Date';
        setCheckInDate(checkIn);
        
        const checkOut = localStorage.getItem('checkOutDate');
        if (checkOut === 'Pro-rata basis') {
            setNumberOfNights(checkOut);
        } else if (checkIn && checkOut) {
            const diffInDays = (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);
            setNumberOfNights(`${diffInDays} nights`);
        } else {
            setNumberOfNights('Pro-rata basis');
        }
    }, []);

    const handleHomeClick = () => {
        navigate('/');
    };

    const handleClick1 = () => {
        navigate('/hotel-6');
    };

    const handleClick2 = () => {
        navigate('/hotel-8');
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
                            <h3>CONFIRM BOOKING DETAILS -</h3>
                        </div>
                    </div>
                    <div className='row justify-content-evenly p-5 hotel-guest-list m-5'>
                        <div className='col-4 text-start fs-3'>
                            <ul>
                                <li>Number of Guests:</li>
                                <li>Room Type:</li>
                                <li>Number of Nights:</li>
                                <li>Check-In Date:</li>
                            </ul>
                        </div>
                        <div className='col-4 text-start fs-3'>
                            <div className='fw-bold'>{numberOfGuests}</div>
                            <div className='fw-bold'>{roomType}</div>
                            <div className='fw-bold'>{numberOfNights}</div>
                            <div className='fw-bold'>{checkInDate}</div>
                        </div>
                    </div>
                    <div className='row pt-3 justify-content-center m-5'>
                        <div className='col-5'>
                            <div onClick={handleClick1} className='btn btn-lg btn-light border-black border-2'>
                                <span className='fst-italic'>Go Back</span>
                            </div>
                        </div>
                        <div className='col-5'>
                            <div onClick={handleClick2} className='btn btn-lg btn-success border-black border-2'>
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

export default Hotel7
