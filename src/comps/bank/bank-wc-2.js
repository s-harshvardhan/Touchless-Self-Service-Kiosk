import '../../styles/common.css';
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Withdraw2() {
    const navigate = useNavigate();
    const location = useLocation();
    const [mainAmount, setMainAmount] = useState(0);
    const [denominations, setDenominations] = useState({});

    useEffect(() => {
        if (location.state && location.state.amount) {
            setMainAmount(location.state.amount);
        }

        // Get the denominations passed from Withdraw1
        if (location.state && location.state.denominations) {
            setDenominations(location.state.denominations);
        }
    }, [location.state]);

    const handleBackClick = () => {
        navigate('/bank-withdraw-cash-1');
    };

    const handleConfirmClick = () => {
        if (mainAmount <= 0) {
            alert("Amount can't be zero");
        } else {
            navigate('/bank-withdraw-cash-3');
        }
    };

    const handleHomeClick = () => {
        navigate('/');
    };

    const handleAmountChange = (amount) => {
        setMainAmount(prevAmount => Math.max(prevAmount + amount, 0)); // Ensure the amount doesn't go below zero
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
                        <div onClick={handleBackClick} className='col-3 btn btn-lg btn-danger'>
                            BACK
                        </div>
                        <div className='col-6'>
                            <h1>Select Closest Amount</h1>
                        </div>
                        <div onClick={handleConfirmClick} className='col-3 btn btn-lg btn-success'>
                            CONFIRM
                        </div>
                    </div>
                    <div className='row m-5 p-5'>
                        <div className='col-5 p-5 mt-4'>
                            <h1 className='fs-1 fw-bold'>£ {mainAmount}</h1>
                        </div>
                        <div className='col-7'>
                            {/* +/- buttons for amount adjustment */}
                            {[5, 10, 50, 100].map((amount) => (
                                <ul key={amount} className="list-group list-group-horizontal m-2 p-0 amount-adjustment">
                                    <li onClick={() => handleAmountChange(-amount)} className='amount-adjustment btn list-group-item btn-secondary btn-sm fw-bold fs-4'>-</li>
                                    <li className='amount-adjustment list-group-item fw-bold fs-4'>£ {amount}</li>
                                    <li onClick={() => handleAmountChange(amount)} className='amount-adjustment btn list-group-item btn-secondary btn-sm fw-bold fs-4'>+</li>
                                </ul>
                            ))}
                        </div>
                    </div>

                    <div className='row m-5'>
                        <div className='col-4 ps-0'>
                            <h4>Available Denominations -</h4>
                        </div>
                        <div className='col-8'>
                            <div className='row'>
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

export default Withdraw2;
