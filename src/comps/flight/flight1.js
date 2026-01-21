import '../../styles/common.css';
import idScan from'../../flight-id-scan.png';
import React, {useEffect} from 'react';
import { useNavigate } from 'react-router-dom';

function Flight1 () {
    const navigate = useNavigate(); // Initialize the useNavigate hook

    useEffect(() => {
        const handleKeyPress = (event) => {
          // Check if the pressed key is "A"
          if (event.key === 'y' || event.key === 'Y') {
            // Navigate to the "/about" route
            navigate('/flight-2');
          }
        };
    
        // Add event listener for keydown
        window.addEventListener('keydown', handleKeyPress);
    
        // Cleanup the event listener on component unmount
        return () => {
          window.removeEventListener('keydown', handleKeyPress);
        };
    }, [navigate]);

    const handleHomeClick = () => {
        navigate('/');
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
                        <div className='col'>
                            <h1 className=''>WELCOME</h1>
                            <h4 className='m-5'>Please Scan Your Passport</h4>
                            <img className='scan-id-button w-25 border border-5 border-dark' src={idScan} alt='...'/>
                        </div>
                    </div>
                    <div className='row pt-5'>
                        <div className='col fs-4'>
                            Keep ID face down in the scanner below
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

export default Flight1;