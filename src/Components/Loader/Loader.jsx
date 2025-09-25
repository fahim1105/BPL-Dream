import React from 'react';
import './Loader.css'
const Loader = () => {
    return (
        <div className="container max-w-[1200px] mx-auto">
            <div className="ball">
                <div className="inner">
                    <div className="line"></div>
                    <div className="line line--two"></div>
                    <div className="oval"></div>
                    <div className="oval oval--two"></div>
                </div>
            </div>
            <div className="shadow"></div>
        </div>



    );
};

export default Loader;