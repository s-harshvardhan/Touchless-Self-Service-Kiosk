import '../../styles/common.css';
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Food1() {
    const navigate = useNavigate(); // Initialize the useNavigate hook

    const handleClick = () => {
        navigate('/order-food-2');
    };

    const handleHomeClick = () => {
        navigate('/');
    };

    return (
        <div className='container text-center justify-content-center mt-5 mb-4'>
            <div className='row app-header'>
                <div className='col'>
                    <h4 className='app-header-text'>ORDER FOOD</h4>
                </div>
            </div>
            <div className='row content p-4 main-food align-items-center'>
                <div className='col'>
                    <div className='row justify-content-center'>
                        <div onClick={handleClick} className='w-50 btn btn-lg btn-light border border-3 border-dark mt-5'>
                            <span>
                                <span className='fs-1 me-4'>TAP TO SELECT ITEMS</span>
                                <span className=" fs-2 material-symbols-outlined">
                                    hand_gesture
                                </span>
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

export default Food1;