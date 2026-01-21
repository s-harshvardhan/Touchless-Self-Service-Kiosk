import '../../styles/common.css';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Hotel3 () {
    const navigate = useNavigate(); 
    const [guestList, setGuestList] = useState([]);

    useEffect(() => {
        const guests = JSON.parse(localStorage.getItem('guestList')) || [];
        setGuestList(guests);
    }, []);

    const handleHomeClick = () => {
        navigate('/');
    };

    const handleClick1 = () => {
        navigate('/hotel-2');
    };

    const handleClick2 = () => {
        const totalGuests = guestList.map((_, index) => (index % 2 === 0 ? 'Adult' : 'Child'));
        localStorage.setItem('totalGuests', JSON.stringify(totalGuests));
        navigate('/hotel-4');
    };

    return (
        <div className='container text-center justify-content-center mt-5 mb-4'>
            <div className='row app-header'>
                <div className='col'>
                    <h4 className='app-header-text'>HOTEL CHECK IN</h4>
                </div>
            </div>
            <div className='row content p-4 align-items-center'>
                <div className='col m-5'>
                    <div className='row m-5'>
                        <div className='col'>
                            <h3>GUESTS ADDED-</h3>
                        </div>
                    </div>
                    <div className='row justify-content-center m-5 p-5 hotel-guest-list'>
                        <div className='col-4'>
                            <ol>
                                {guestList.map((guest, index) => (
                                    <li key={index} className='fs-3'>{guest.name}</li>
                                ))}
                            </ol>
                        </div>
                        <div className='col-4'>
                            {guestList.map((guest, index) => (
                                <div key={index} className='fs-3 fw-bold'>
                                    {guest.ageGroup}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='row pt-3 justify-content-center m-5'>
                        <div className='col-5'>
                            <div 
                                onClick={handleClick1} 
                                className={`btn btn-lg btn-light border-black border-2 ${guestList.length >= 5 ? 'disabled' : ''}`}
                            >
                                <span className='fst-italic'>Add Another Guest</span>
                            </div>
                        </div>
                        <div className='col-5'>
                            <div onClick={handleClick2} className='btn btn-lg btn-success border-black border-2'>
                                <span className='fw-bold'>Confirm & Proceed</span>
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

export default Hotel3;
