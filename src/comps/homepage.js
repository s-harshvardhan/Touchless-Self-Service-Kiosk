import '../styles/common.css';
import { useNavigate } from 'react-router-dom';
import React from 'react';
import { fetchGuestNames } from '../firestoreUtils'; // Import Firestore utility

function Homepage() {
    const navigate = useNavigate(); 

    const handleClick1 = () => {
        navigate('/bank-atm-1');
    };

    const handleClick2 = () => {
        navigate('/order-food-1');
    };

    const handleClick3 = async () => {
        try {
            // Fetch guest names from Firestore
            const guestNames = await fetchGuestNames();

            // Save guest names to localStorage
            localStorage.setItem('guestNames', JSON.stringify(guestNames));

            // Clear other hotel-related data
            localStorage.removeItem('guestList');
            localStorage.removeItem('totalGuests');
            localStorage.removeItem('checkInDate');
            localStorage.removeItem('checkOutDate');
            localStorage.removeItem('selectedRoomType');
            localStorage.removeItem('selectedRoomPrice');

            // Navigate to hotel check-in
            navigate('/hotel-1');
        } catch (error) {
            console.error("Error fetching guest names: ", error);
        }
    };

    const handleClick4 = () => {
        navigate('/flight-1');
    };

    const handleHomeClick = () => {
        navigate('/');
    };

    return (
        <div className='container text-center justify-content-center mt-5 mb-4'>
            <div className='row app-header'>
                <span className='app-header-text'>TOUCH-LESS SELF-SERVICE KIOSK PROTOTYPE</span>
            </div>
            <div className='row justify-content-center content p-4'>
                <div className='col-lg-4 col-md-6'>
                    <div onClick={handleClick1} className="btn btn-lg homepage-selections">
                        <div>
                            <span className="material-symbols-outlined homepage-icons">
                                account_balance
                            </span>
                        </div>
                        <div>
                            <span className="material-symbols-outlined homepage-icons">
                                payments
                            </span>
                        </div>
                    </div>
                    <div className='mt-3'>
                        <h4>Bank ATM</h4>
                    </div>
                </div>
                <div className='col-lg-4 col-md-6'>
                    <div onClick={handleClick2} className="btn btn-lg homepage-selections">
                        <div>
                            <span className="material-symbols-outlined homepage-icons">
                                fastfood
                            </span>
                        </div>
                        <div>
                            <span className="material-symbols-outlined homepage-icons">
                                restaurant
                            </span>
                        </div>
                    </div>
                    <div className='mt-3'>
                        <h4>Order Food</h4>
                    </div>
                </div>
                <div className='col-lg-4 col-md-6'>
                    <div onClick={handleClick3} className="btn btn-lg homepage-selections">
                        <div>
                            <span className="material-symbols-outlined homepage-icons">
                                hotel
                            </span>
                        </div>
                        <div>
                            <span className="material-symbols-outlined homepage-icons">
                                room_service
                            </span>
                        </div>
                    </div>
                    <div className='mt-3'>
                        <h4>Hotel Check-in</h4>
                    </div>
                </div>
                <div className='col-lg-4 col-md-6'>
                    <div onClick={handleClick4} className="btn btn-lg homepage-selections">
                        <div>
                            <span className="material-symbols-outlined homepage-icons">
                                flight
                            </span>
                        </div>
                        <div>
                            <span className="material-symbols-outlined homepage-icons">
                                airplane_ticket
                            </span>
                        </div>
                    </div>
                    <div className='mt-3'>
                        <h4>Airport Check-in</h4>
                    </div>
                </div>
            </div>
            <div className='row app-footer'>
                <div onClick={handleHomeClick} type="button" className='active app-footer-text col-6 border-end border-2'>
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

export default Homepage;
