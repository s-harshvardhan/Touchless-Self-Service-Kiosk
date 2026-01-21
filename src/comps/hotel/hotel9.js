import '../../styles/common.css';
// import tapCard from'../../tap-card.png';
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Hotel9() {
    const navigate = useNavigate(); // Initialize the useNavigate hook

    const handleHomeClick = () => {
        navigate('/');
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
                    <div className='row p-5 m-5'>
                        <div className='col'>
                            <h3 className='fst-italic fs-2 lh-lg'>PLEASE COLLECT YOUR KEYS. ENJOY YOUR STAY AT OUR HOTEL!</h3>
                            <span className="fs-1 material-symbols-outlined">
                                key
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

export default Hotel9;