import '../../styles/common.css';
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Hotel5() {
    const navigate = useNavigate(); // Initialize the useNavigate hook

    const handleHomeClick = () => {
        navigate('/');
    };

    // Modify handleClick to accept roomType, price, features, and marginClass
    const handleClick = (roomType, price, features, marginClass) => {
        navigate('/hotel-6', { state: { roomType, price, features, marginClass } }); // Passing roomType, price, features, and marginClass via state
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
                            <h3>SELECT YOUR ROOM TYPE-</h3>
                        </div>
                    </div>
                    <div className='row justify-content-center m-5'>
                        <div className='col-4'>
                            <div onClick={() => handleClick('Classic Double Room', '29.99', [
                                { feature: 'Air Conditioning', icon: 'ac_unit' },
                                { feature: 'Private Bathroom', icon: 'bathtub' },
                                { feature: 'Flat Screen TV', icon: 'live_tv' },
                                { feature: 'Free WiFi', icon: 'wifi' }
                            ], 'mb-4')} className='card btn btn-light'>
                                <div className='card-body'>
                                    <h2 className='card-title'>
                                        Classic Double Room
                                    </h2>
                                    <div className='card-text mt-3'>
                                        <div className='mb-4'>
                                            <span className="material-symbols-outlined">ac_unit</span>
                                            <span className='fst-italic'>Air Conditioning</span>
                                        </div>
                                        <div className='mb-4'>
                                            <span className="material-symbols-outlined">bathtub</span>
                                            <span className='fst-italic'>Private Bathroom</span>
                                        </div>
                                        <div className='mb-4'>
                                            <span className="material-symbols-outlined">live_tv</span>
                                            <span className='fst-italic'>Flat Screen TV</span>
                                        </div>
                                        <div className='mb-4'>
                                            <span className="material-symbols-outlined">wifi</span>
                                            <span className='fst-italic'>Free WiFi</span>
                                        </div>
                                    </div>
                                    <div className='card-subtitle fw-bold pt-3 fs-4'>
                                        GBP 29.99 per night
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='col-4'>
                            <div onClick={() => handleClick('Deluxe Double Room', '34.99', [
                                { feature: 'Air Conditioning', icon: 'ac_unit' },
                                { feature: 'Private Bathroom', icon: 'bathtub' },
                                { feature: 'Flat Screen TV', icon: 'live_tv' },
                                { feature: 'Free WiFi', icon: 'wifi' },
                                { feature: 'Coffee Machine', icon: 'coffee' }
                            ], 'mb-3')} className='card btn btn-light'>
                                <div className='card-body'>
                                    <h2 className='card-title'>
                                        Deluxe Double Room
                                    </h2>
                                    <div className='card-text'>
                                        <div className='mb-3'>
                                            <span className="material-symbols-outlined">ac_unit</span>
                                            <span className='fst-italic'>Air Conditioning</span>
                                        </div>
                                        <div className='mb-3'>
                                            <span className="material-symbols-outlined">bathtub</span>
                                            <span className='fst-italic'>Private Bathroom</span>
                                        </div>
                                        <div className='mb-3'>
                                            <span className="material-symbols-outlined">live_tv</span>
                                            <span className='fst-italic'>Flat Screen TV</span>
                                        </div>
                                        <div className='mb-3'>
                                            <span className="material-symbols-outlined">wifi</span>
                                            <span className='fst-italic'>Free WiFi</span>
                                        </div>
                                        <div className='mb-3'>
                                            <span className="material-symbols-outlined">coffee</span>
                                            <span className='fst-italic'>Coffee Machine</span>
                                        </div>
                                    </div>
                                    <div className='card-subtitle fw-bold pt-3 fs-4'>
                                        GBP 34.99 per night
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='col-4'>
                            <div onClick={() => handleClick('Luxury Double Room', '44.99', [
                                { feature: 'Air Conditioning', icon: 'ac_unit' },
                                { feature: 'Private Bathroom', icon: 'bathtub' },
                                { feature: 'Flat Screen TV', icon: 'live_tv' },
                                { feature: 'Free WiFi', icon: 'wifi' },
                                { feature: 'Coffee Machine', icon: 'coffee' },
                                { feature: 'Mini Bar', icon: 'liquor' }
                            ], 'mb-2')} className='card btn btn-light'>
                                <div className='card-body'>
                                    <h2 className='card-title'>
                                        Luxury Double Room
                                    </h2>
                                    <div className='card-text'>
                                        <div className='mb-2'>
                                            <span className="material-symbols-outlined">ac_unit</span>
                                            <span className='fst-italic'>Air Conditioning</span>
                                        </div>
                                        <div className='mb-2'>
                                            <span className="material-symbols-outlined">bathtub</span>
                                            <span className='fst-italic'>Private Bathroom</span>
                                        </div>
                                        <div className='mb-2'>
                                            <span className="material-symbols-outlined">live_tv</span>
                                            <span className='fst-italic'>Flat Screen TV</span>
                                        </div>
                                        <div className='mb-2'>
                                            <span className="material-symbols-outlined">wifi</span>
                                            <span className='fst-italic'>Free WiFi</span>
                                        </div>
                                        <div className='mb-2'>
                                            <span className="material-symbols-outlined">coffee</span>
                                            <span className='fst-italic'>Coffee Machine</span>
                                        </div>
                                        <div className='mb-2'>
                                            <span className="material-symbols-outlined">liquor</span>
                                            <span className='fst-italic'>Mini Bar</span>
                                        </div>
                                    </div>
                                    <div className='card-subtitle fw-bold pt-3 fs-4'>
                                        GBP 44.99 per night
                                    </div>
                                </div>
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
    )
}

export default Hotel5;
