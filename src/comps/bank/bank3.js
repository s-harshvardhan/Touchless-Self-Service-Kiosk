import '../../styles/common.css';
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Bank3() {
    const navigate = useNavigate(); // Initialize the useNavigate hook

    const handleClick = () => {
    navigate('/bank-withdraw-cash-1'); // Navigate to the /app/xyzxyz route
    };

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
            <div className='row content p-4'>
                <div className='row mt-4'>
                    <div className='col'>
                        <h1>Please Select Service</h1>
                    </div>
                </div>
                <div className='row justify-content-evenly'>
                    <div className='col-lg-3'>
                        <div onClick={handleClick} className='bank-service-selectors btn p-5'>
                            <div>
                                <h4>WITHDRAW <br/> CASH</h4>
                            </div>
                            <div>
                                <span className="material-symbols-outlined bank-service-icons">
                                    payments
                                </span>
                            </div>
                        </div>     
                    </div>
                    <div className='col-lg-3'>
                        <div className='bank-service-selectors btn disabled p-5'>
                            <div>
                                <h4>PAY-IN <br/> USING <br/> NOTES</h4>
                            </div>
                            <div>
                                <span className="material-symbols-outlined bank-service-icons">
                                    universal_currency_alt
                                </span>
                            </div>
                        </div>     
                    </div>
                    <div className='col-lg-3'>
                        <div className='bank-service-selectors btn disabled p-5'>
                            <div>
                                <h4>PAY-IN <br/> USING <br/> CHEQUE</h4>
                            </div>
                            <div>
                                <span className="material-symbols-outlined bank-service-icons">
                                    breaking_news
                                </span>
                            </div>
                        </div>     
                    </div>
                    <div className='col-lg-3'>
                        <div className='bank-service-selectors btn disabled p-5'>
                            <div>
                                <h4>MANAGE <br/> ACCOUNT</h4>
                            </div>
                            <div>
                                <span className="material-symbols-outlined bank-service-icons">
                                    account_balance
                                </span>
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

export default Bank3;