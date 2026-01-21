import '../../styles/common.css';
// import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import React from 'react';

function Withdraw3() {
    const navigate = useNavigate();
    const handleHomeClick = () => {
        navigate('/');
    };

    return (
        <div className='container text-center justify-content-center mt-5 mb-4'>
            <div className='row app-header'>
                <div className='col app-header-text'>
                    BANK ATM
                </div>
            </div>
            <div className='content row p-4'>
                <div className='col'>
                    <div className='row m-5'>
                        <div className='col fs-1 m-4'>
                            Please Collect Your Cash.
                        </div>
                    </div>
                    <div className='row m-5'>
                        <div className='col fs-1'>
                            Thank You!
                        </div>
                    </div>
                    <div className='row m-5'>
                        <div className='col'>
                            <span className="material-symbols-outlined cash-dispensed-icon">
                                universal_currency_alt
                            </span>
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

export default Withdraw3;