import '../../styles/common.css';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../firebaseConfig'; // Import Firebase config
import { doc, onSnapshot } from 'firebase/firestore'; // Import Firestore functions

function Withdraw1() {
    const navigate = useNavigate();
    const [selectedAmount, setSelectedAmount] = useState(null); // Track the selected amount
    const [denominations, setDenominations] = useState({}); // Track available denominations from Firestore

    useEffect(() => {
        // Set up Firestore listener for real-time updates
        const unsub = onSnapshot(doc(db, 'bankDenominations', 'availableDenominations'), (doc) => {
            if (doc.exists()) {
                setDenominations(doc.data());
            }
        });

        // Clean up listener on component unmount
        return () => unsub();
    }, []);

    const handleClick1 = () => {
        navigate('/bank-atm-3');
    };

    const handleHomeClick = () => {
        navigate('/');
    };

    const handleClick2 = () => {
        if (!selectedAmount) {
            alert('Must select an amount!');
        } else {
            navigate('/bank-withdraw-cash-2', { state: { amount: selectedAmount, denominations } });
        }
    };

    const handleAmountClick = (amount) => {
        setSelectedAmount(amount);
    };

    return (
        <div className='container text-center justify-content-center mt-5 mb-4'>
            <div className='row app-header'>
                <div className='col app-header-text'>
                    BANK ATM
                </div>
            </div>
            <div className='row content p-4'>
                <div className='col'>
                    <div className='row m-5'>
                        <div onClick={handleClick1} className='col-3 btn btn-lg btn-danger'>
                            BACK
                        </div>
                        <div className='col-6'>
                            <h1>Select Closest Amount</h1>
                        </div>
                        <div onClick={handleClick2} className='col-3 btn btn-lg btn-success'>
                            CONFIRM
                        </div>
                    </div>
                    <div className='row m-5'>
                        {/* Buttons for Amount Selection */}
                        {[5, 10, 50, 100, 200, 500].map((amount) => (
                            <div className='col-4' key={amount}>
                                <div
                                    type='button'
                                    onClick={() => handleAmountClick(amount)}
                                    className={`btn btn-lg m-5 w-50 ${selectedAmount === amount ? 'btn-primary' : 'btn-light'}`}>
                                    <div className="card-title"><h1>£ {amount}</h1></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className='row m-5'>
                        <div className='col-4 ps-0'>
                            <h4>Available Denominations -</h4>
                        </div>
                        <div className='col-8'>
                            <div className='row'>
                                {/* Display available denominations in the bottom bar */}
                                {[5, 10, 20, 50].map((amount) => (
                                    <div key={amount} className={`col-2 ms-4 me-4 btn btn-sm fw-bolder disabled ${denominations[amount] ? 'btn-primary' : 'btn-secondary text-decoration-line-through'}`}>
                                        £ {amount}
                                    </div>
                                ))}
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

export default Withdraw1;
