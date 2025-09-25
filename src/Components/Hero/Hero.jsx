import React from 'react';
import LogoImg from '../../assets/banner-main.png'
import HeroImg from '../../assets/bg-shadow.png'

const Hero = () => {
    return (
        <div className=" max-w-[1200px] mx-auto bg-black mt-[24px] rounded-3xl h-[545px] bg-cover bg-center"
            style={{ backgroundImage: `url(${HeroImg})` }}
        >
            <div className=' px-[175px] py-[64px] '>
                <img className='mx-auto' src={LogoImg} alt="" />
                <h2 className='text-[#FFFFFF] text-[37px] font-bold text-center mt-[24px] mb-[16px]'>Assemble Your Ultimate Dream 11 Cricket Team</h2>
                <h5 className='text-[#ffffffa6] text-[24px] font-[500] text-center mb-[24px]'>Beyond Boundaries Beyond Limits</h5>
                <div className='flex justify-center'>
                    <button className='bg-[#E7FE29] rounded-xl px-[20px] py-[16px] text-center text-[16px] font-bold border-2 border-[#fb5555]'>Claim Free Credit</button>
                </div>
            </div>
        </div>
    );
};

export default Hero;