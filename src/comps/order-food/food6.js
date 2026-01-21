import '../../styles/common.css';
import React, { useState, useEffect } from 'react'; // Import useState and useEffect
import { useNavigate } from 'react-router-dom';

function Food6() {
    const navigate = useNavigate(); // Initialize the useNavigate hook
    const [orderNumber, setOrderNumber] = useState(null); // State to store the random order number
    const [orderType, setOrderType] = useState(''); // State to store the order type (EAT-IN/TAKE-AWAY)

    // Load order number and order type from localStorage when the component loads
    useEffect(() => {
        const storedOrderNumber = localStorage.getItem('orderNumber'); // Get order number from localStorage
        const storedOrderType = localStorage.getItem('orderType'); // Get order type from localStorage

        if (storedOrderNumber) {
            setOrderNumber(storedOrderNumber); // Set order number in state
        }

        if (storedOrderType) {
            setOrderType(storedOrderType); // Set order type in state
        }
    }, []); // Empty dependency array ensures this runs once on component mount

    const handleHomeClick = () => {
        navigate('/'); // Navigate to home
    };

    return (
        <div className='container text-center justify-content-center mt-5 mb-4'>
            <div className='row app-header'>
                <div className='col'>
                    <h4 className='app-header-text'>ORDER FOOD</h4>
                </div>
            </div>
            <div className='row content p-4 align-items-center main-food-bg'>
                <div className='col'>
                    <h1 className='bg-light p-5'>
                        Order Placed! <br></br>
                        Type: {orderType} <br></br>
                        Order Number - {orderNumber} <br></br>
                        Enjoy Your Meal!
                    </h1>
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

export default Food6;
