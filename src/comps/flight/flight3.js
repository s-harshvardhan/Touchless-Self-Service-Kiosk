import '../../styles/common.css';
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'; // Import useLocation to retrieve data

function Flight3() {
    const navigate = useNavigate(); // Initialize the useNavigate hook
    const location = useLocation(); // To retrieve passed state

    // Get the selected passengers from Flight2 (if available)
    const { selectedPassengers } = location.state || { selectedPassengers: [] };

    // Initialize baggage counts for selected passengers
    const initialBaggageState = selectedPassengers.reduce((acc, passenger) => {
        acc[passenger] = 0;
        return acc;
    }, {});

    const [baggageCounts, setBaggageCounts] = useState(initialBaggageState);

    const handleHomeClick = () => {
        navigate('/');
    };

    const handleClick1 = () => {
        navigate('/flight-2');
    };

    const handleClick2 = () => {
        const excessBaggage = Object.values(baggageCounts).some(bags => bags > 2);
        if (excessBaggage) {
            alert("Please use the counter for more than 2 bags");
        } else {
            // Pass selected passengers and their baggage count to Flight4
            navigate('/flight-4', { state: { selectedPassengers, baggageCounts } });
        }
    };

    // Handlers for increasing and decreasing baggage count
    const increaseBags = (passenger) => {
        setBaggageCounts({ ...baggageCounts, [passenger]: baggageCounts[passenger] + 1 });
    };

    const decreaseBags = (passenger) => {
        if (baggageCounts[passenger] > 0) {
            setBaggageCounts({ ...baggageCounts, [passenger]: baggageCounts[passenger] - 1 });
        }
    };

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
                            <h2 className='text-decoration-underline'>Select numbers of bags per passenger</h2>
                        </div>
                    </div>
                    <div className='row justify-content-center'>
                        <div className='col-8 flight-guest-list p-5'>
                            {/* Dynamically display only the passengers selected in Flight2 */}
                            {selectedPassengers.map((passenger, index) => (
                                <div key={index} className="form-check p-0">
                                    <label className="form-check-label me-3">
                                        <h4>{passenger}</h4>
                                    </label>
                                    <span>
                                        <button
                                            className='btn btn-sm btn-danger fw-bold baggage-inputs'
                                            onClick={() => decreaseBags(passenger)}
                                        >
                                            -
                                        </button>
                                        <input
                                            className='baggage-inputs'
                                            type='number'
                                            value={baggageCounts[passenger]}
                                            readOnly
                                        />
                                        <button
                                            className='btn btn-sm btn-success fw-bold baggage-inputs'
                                            onClick={() => increaseBags(passenger)}
                                        >
                                            +
                                        </button>
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='row pt-5 justify-content-center'>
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

export default Flight3;
