import '../../styles/common.css';
import tapCard from'../../tap-card.png';
import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveBookingToFirestore } from '../../firestoreUtils'; // Import the save function

function Hotel8 () {
    const navigate = useNavigate(); // Initialize the useNavigate hook
    const [partialAmount, setPartialAmount] = useState(0); // State to store the random amount

    // Function to generate random amount between 29.99 and 99.99
    const generateRandomAmount = () => {
        return (Math.random() * (99.99 - 29.99) + 29.99).toFixed(2);
    };

    // On component mount, set the random amount
    useEffect(() => {
        setPartialAmount(generateRandomAmount());
    }, []);

    // Function to handle saving the booking to Firestore
    const handleSaveBooking = useCallback(async () => {
        // Retrieve all necessary booking details from localStorage
        const guestList = JSON.parse(localStorage.getItem('guestList')) || [];
        const totalGuests = JSON.parse(localStorage.getItem('totalGuests')) || [];
        const roomType = localStorage.getItem('selectedRoomType') || 'No Room Selected';
        const checkInDate = localStorage.getItem('checkInDate') || 'No Check-In Date';
        const checkOutDate = localStorage.getItem('checkOutDate') || 'No Check-Out Date';
        const numberOfNights = checkOutDate !== 'Pro-rata basis' ? 
            (new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24) : 
            'Pro-rata basis';
        
        // Combine the data into one booking object
        const bookingData = {
            guestList,
            totalGuests,
            roomType,
            checkInDate,
            checkOutDate,
            numberOfNights,
            partialAmount, // Include the amount paid from Hotel8
            timestamp: new Date().toISOString() // Optional: Add a timestamp for when the booking was made
        };

        // Call the Firestore utility function to save the booking
        await saveBookingToFirestore(bookingData);
    }, [partialAmount]);

    useEffect(() => {
        const handleKeyPress = (event) => {
            // Check if the pressed key is "Y"
            if (event.key === 'y' || event.key === 'Y') {
                // Save the booking to Firestore
                handleSaveBooking();

                // Navigate to the next route after saving
                navigate('/hotel-9');
            }
        };
    
        // Add event listener for keydown
        window.addEventListener('keydown', handleKeyPress);
    
        // Cleanup the event listener on component unmount
        return () => {
            window.removeEventListener('keydown', handleKeyPress);
        };
    }, [navigate, handleSaveBooking]); // Add handleSaveBooking as a dependency

    const handleHomeClick = () => {
        navigate('/');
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
                    <div className='row m-2'>
                        <div className='col'>
                            <h3>PAYMENT-</h3>
                        </div>
                    </div>
                    <div className='row m-5'>
                        <div className='col fs-3'>
                            Partial Amount : <span className='fw-bold'>GBP {partialAmount}</span>
                        </div>
                    </div>
                    <div className='row m-5'>
                        <div className='col'>
                            <h3 className='fst-italic'>Tap Your Card On The NFC Reader Below </h3>
                        </div>
                    </div>
                    <div className='row justify-content-center m-5'>
                        <div className='col-3 border border-black scan-id-button'>
                            <img className='w-100' src={tapCard} alt='...' />
                        </div>
                    </div>
                </div>
            </div>    
            <div className='row app-footer'>
                <div onClick={handleHomeClick} type="button" className='app-footer-text col-6 border-end border-2'>
                    <span className="app-footer-text material-symbols-outlined me-4 fs-5">home</span>
                    home
                </div>
                <div type="button" className='app-footer-text col-6'>
                    <span className="app-footer-text material-symbols-outlined me-4 fs-5">hearing_aid</span>
                    <span className='app-footer-text'>accessibility</span>
                </div>
            </div>      
        </div>
    );
}

export default Hotel8;
