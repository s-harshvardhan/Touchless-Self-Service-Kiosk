import '../../styles/common.css';
import idScan from '../../id-scan.png';
import React, { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

function Hotel2() {
    const navigate = useNavigate();

    // Use useMemo to memoize the guestNames list from localStorage
    const guestNames = useMemo(() => {
        return JSON.parse(localStorage.getItem('guestNames')) || [];
    }, []);

    useEffect(() => {
        const handleKeyPress = (event) => {
            if (event.key === 'y' || event.key === 'Y') {
                let guests = JSON.parse(localStorage.getItem('guestList')) || [];
                if (guests.length < guestNames.length) {
                    guests.push(guestNames[guests.length]); // Add a new guest from the list
                    localStorage.setItem('guestList', JSON.stringify(guests));
                }
                navigate('/hotel-3');
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => {
            window.removeEventListener('keydown', handleKeyPress);
        };
    }, [navigate, guestNames]);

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
                    <div className='row pb-3'>
                        <div className='col'>
                            <h3>PLEASE SCAN YOUR ID-</h3>
                        </div>
                    </div>
                    <div className='row justify-content-center m-5'>
                        <div className='col-3 border border-black scan-id-button p-5'>
                            <img className='w-100' src={idScan} alt='...' />
                        </div>
                    </div>
                    <div className='row pt-3'>
                        <div className='col'>
                            Keep ID face down in the scanner below
                        </div>
                    </div>
                </div>
            </div>
            <div className='row app-footer'>
                <div onClick={handleHomeClick} type="button" className='app-footer-text col-6 border-end border-2'>
                    <span className="app-footer-text material-symbols-outlined me-4 fs-5">home</span>
                    home
                </div>
                <div type="button" className='app-footer-text col-6'>
                    <span className="app-footer-text material-symbols-outlined me-4 fs-5">hearing_aid</span>
                    <span className='app-footer-text'>accessibility</span>
                </div>
            </div>
        </div>
    );
}

export default Hotel2;
