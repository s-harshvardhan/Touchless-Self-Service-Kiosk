import '../../styles/common.css';
import React, { useState, useEffect } from 'react'; // Import useState and useEffect
import { useNavigate } from 'react-router-dom';
import { collection, getDocs } from "firebase/firestore"; // Import Firestore methods
import { db } from '../../firebaseConfig'; // Firebase config

function Flight2() {
    const navigate = useNavigate(); // Initialize the useNavigate hook
    const [selectedPassengers, setSelectedPassengers] = useState([]); // Track selected checkboxes
    const [passengerList, setPassengerList] = useState([]); // State to store passengers fetched from Firestore
    const [isContinueDisabled, setIsContinueDisabled] = useState(true); // State to control button disabling

    useEffect(() => {
        // Fetch passenger list from Firestore
        const fetchPassengers = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, 'passengerList')); // Replace 'passengerList' with your collection name
                const passengers = querySnapshot.docs.map(doc => ({
                    id: doc.id, // The Firestore document ID
                    ...doc.data() // The data inside each document
                }));
                setPassengerList(passengers); // Store fetched passengers in state
            } catch (error) {
                console.error("Error fetching passenger list from Firestore: ", error);
            }
        };

        fetchPassengers();
    }, []);

    useEffect(() => {
        // Disable/Enable the "Continue" button based on whether passengers are selected
        setIsContinueDisabled(selectedPassengers.length === 0);
    }, [selectedPassengers]);

    const handleHomeClick = () => {
        navigate('/');
    };

    const handleClick1 = () => {
        navigate('/flight-1');
    };

    const handleClick2 = () => {
        // Navigate to flight-3 and pass selected passengers via state
        navigate('/flight-3', { state: { selectedPassengers } });
    };

    const handleCheckboxChange = (event) => {
        const { value, checked } = event.target;

        if (checked) {
            setSelectedPassengers([...selectedPassengers, value]); // Add selected passenger to the array
        } else {
            setSelectedPassengers(selectedPassengers.filter(passenger => passenger !== value)); // Remove unselected passenger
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
                            <h2 className='text-decoration-underline'>Select passengers to check-in</h2>
                        </div>
                    </div>
                    <div className='row justify-content-center'>
                        <div className='col-5 flight-guest-list ps-5 pt-5 pb-5 pe-0'>
                            {/* Dynamically generate checkboxes based on the passengerList */}
                            {passengerList.map((passenger) => (
                                <div key={passenger.id} className="form-check">
                                    <input
                                        className="form-check-input fs-2"
                                        type="checkbox"
                                        value={passenger.name}
                                        id={`passenger-${passenger.id}`}
                                        onChange={handleCheckboxChange}
                                    />
                                    <label className="form-check-label" htmlFor={`passenger-${passenger.id}`}>
                                        <h2>{passenger.name}</h2>
                                    </label>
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
                            <button
                                onClick={handleClick2}
                                className='btn btn-lg btn-success border-black border-2'
                                disabled={isContinueDisabled} // Disable button if no passengers are selected
                            >
                                <span className='fw-bold'>Continue</span>
                            </button>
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

export default Flight2;
