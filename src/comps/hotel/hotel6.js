import '../../styles/common.css';
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Hotel6 () {
    const navigate = useNavigate();
    const location = useLocation();
    
    const [roomType, setRoomType] = useState('Classic Double Room');
    const [price, setPrice] = useState('29.99');
    const [features, setFeatures] = useState([]);
    const [marginClass, setMarginClass] = useState('mb-4');

    // Load room data from location.state or from localStorage if available
    useEffect(() => {
        if (location.state) {
            const { roomType, price, features, marginClass } = location.state;
            setRoomType(roomType);
            setPrice(price);
            setFeatures(features);
            setMarginClass(marginClass);
            // Store in localStorage
            localStorage.setItem('selectedRoomType', roomType);
            localStorage.setItem('selectedRoomPrice', price);
            localStorage.setItem('selectedRoomFeatures', JSON.stringify(features));
            localStorage.setItem('selectedRoomMarginClass', marginClass);
        } else {
            // Fetch from localStorage if available
            const savedRoomType = localStorage.getItem('selectedRoomType');
            const savedPrice = localStorage.getItem('selectedRoomPrice');
            const savedFeatures = JSON.parse(localStorage.getItem('selectedRoomFeatures')) || [];
            const savedMarginClass = localStorage.getItem('selectedRoomMarginClass') || 'mb-4';
            
            setRoomType(savedRoomType || 'Classic Double Room');
            setPrice(savedPrice || '29.99');
            setFeatures(savedFeatures);
            setMarginClass(savedMarginClass);
        }
    }, [location.state]);

    const handleHomeClick = () => {
        navigate('/');
    };

    const handleClick1 = () => {
        navigate('/hotel-5');
    };

    const handleClick2 = () => {
        // Confirm the room selection
        navigate('/hotel-7');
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
                    <div className='row'>
                        <div className='col'>
                            <h3>ROOM DETAILS-</h3>
                        </div>
                    </div>
                    <div className='row justify-content-evenly p-5 hotel-guest-list'>
                        <div className='col-4'>
                            <div className='card'>
                                <div className='card-body'>
                                    <h2 className='card-title'>
                                        {roomType} {/* Display the selected roomType */}
                                    </h2>
                                    <div className='card-text mt-3'>
                                        {features.map((feature, index) => (
                                            <div key={index} className={marginClass}>
                                                <span className="material-symbols-outlined">{feature.icon}</span>
                                                <span className='fst-italic'>{feature.feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className='card-subtitle fw-bold pt-3 fs-4'>
                                        GBP {price} per night {/* Display the selected price */}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='col-4 text-start pt-4'>
                            <ul>
                                <li>Free Toiletries</li>
                                <li>Shower</li>
                                <li>Toilet</li>
                                <li>Hair Dryer</li>
                                <li>Toilet Paper</li>
                                <li>Laptop Safe</li>
                                <li>Safety Deposit Box</li>
                                <li>Upper Floors Accessible</li>
                                <li>TV</li>
                                <li>Carpeted</li>
                                <li>Electric Kettle</li>
                                <li>Pay-Per-View Channels</li>
                                <li>Heating</li>
                                <li>Wake-Up Service</li>
                                <li>Free</li>
                            </ul>
                        </div>
                        <div className='col-4 text-start pt-4'>
                            <ul>
                                <li>Free Toiletries</li>
                                <li>Shower</li>
                                <li>Toilet</li>
                                <li>Hair Dryer</li>
                                <li>Toilet Paper</li>
                                <li>Laptop Safe</li>
                                <li>Safety Deposit Box</li>
                                <li>Upper Floors Accessible</li>
                                <li>TV</li>
                                <li>Carpeted</li>
                                <li>Electric Kettle</li>
                                <li>Pay-Per-View Channels</li>
                                <li>Heating</li>
                                <li>Wake-Up Service</li>
                                <li>Free</li>
                            </ul>
                        </div>
                    </div>
                    <div className='row pt-3 justify-content-center'>
                        <div className='col-4'>
                            <div onClick={handleClick1} className='btn btn-lg btn-light border-black border-2'>
                                <span className='fst-italic'>Choose Another Room</span>
                            </div>
                        </div>
                        <div className='col-4'>
                            <div onClick={handleClick2} className='btn btn-lg btn-success border-black border-2'>
                                <span className='fw-bold'>Confirm & Proceed</span>
                            </div>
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

export default Hotel6;
