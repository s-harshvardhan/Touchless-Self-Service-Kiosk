import '../../styles/common.css';
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom'; // Import useLocation to retrieve data

function Flight4() {
    const navigate = useNavigate(); // Initialize the useNavigate hook
    const location = useLocation(); // To retrieve passed state

    // Retrieve selected passengers and baggage count from Flight3
    const { selectedPassengers } = location.state || { selectedPassengers: [] };

    const handleHomeClick = () => {
        navigate('/');
    };

    const handleClick1 = () => {
        navigate('/flight-3');
    };

    const handleClick2 = () => {
        navigate('/flight-5');
    };

    const handleClick3 = () => {
        navigate('/flight-2');
    };

    const handleClick4 = () => {
        alert('Please use the counter for further enquiries!');
    }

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
                        <div className='col mb-5'>
                            <h2 className='text-decoration-underline'>{selectedPassengers.length} PASSENGERS</h2>
                        </div>
                    </div>
                    <div className='row justify-content-center flight-guest-list p-5'>
                        <div className='col-3 pt-4 border-end'>
                            <ul>
                                {selectedPassengers.map((passenger, index) => (
                                    <li key={index}><h4>{passenger}</h4></li>
                                ))}
                            </ul>
                        </div>
                        <div className='col-2 pt-4 border-end'>
                            <ul className='p-0 flight-seats'>
                                {selectedPassengers.map((_, index) => (
                                    <li key={index}><h4>{`3${String.fromCharCode(67 + index)}`}</h4></li> // Dummy seat allocation (3C, 3D, etc.)
                                ))}
                            </ul>
                        </div>
                        <div className='col-4 mt-auto mb-auto'>
                            <div className='row'>
                                <div className='col-4'>
                                    Delhi <br/> 04:00 <br/> Terminal 2 <br/> Gate 8 <br/> <span className="material-symbols-outlined">flight_takeoff</span>
                                </div>
                                <div className='col-4 pt-5 fw-bolder'>
                                    <span className="material-symbols-outlined fs-1">
                                        trending_flat
                                    </span>
                                </div>
                                <div className='col-4'>
                                    Mumbai <br/> 06:00 <br/> Terminal 3 <br/> <br/> <span className="material-symbols-outlined">flight_takeoff</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='row text-center justify-content-center pt-4'>
                        <div className='col-3 pe-0'>
                            <div onClick={handleClick4} className='btn btn-lg btn-dark border border-light'>
                                I want to change seats
                            </div>
                        </div>
                        <div className='col-3 ps-0'>
                            <div onClick={handleClick3} className='btn btn-lg btn-dark border border-light'>
                                Edit Passengers
                            </div>
                        </div>
                    </div>
                    <div className='row pt-5 justify-content-evenly'>
                        <div className='col-3'>
                            <div onClick={handleClick1} className='btn btn-lg btn-light border-black border-2'>
                                <span className='fst-italic'>Go Back</span>
                            </div>
                        </div>
                        <div className='col-3'>
                            <div onClick={handleClick2} className='btn btn-lg btn-success border-black border-2'>
                                <span className='fw-bold'>Continue</span>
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

export default Flight4;
