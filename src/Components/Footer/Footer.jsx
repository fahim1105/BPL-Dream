import React from 'react';
import Img from '../../assets//bg-shadow.png'
import FooterImage from '../../assets/logo-footer.png'
const Footer = () => {
    return (
        <div className='relative '>
            <div className='max-w-[1200px] mx-auto border-1 border-[white] rounded-2xl p-[20px] bg-[#ffffff] mt-[200px] z-10 relative'
                style={{ backgroundImage: `url(${Img})` }}>
                <div className='max-w-[1200px] mx-auto bg-cover bg-center rounded-2xl p-[24px] flex flex-col items-center py-[88px] '>
                    <h1 className='text-[32px] font-bold'>Subscribe to our Newsletter</h1>
                    <p className='text-[#13131364] mt-[16px] text-[16px]'>Get the latest updates and news right in your inbox!</p>
                    <div className='flex items-center gap-[16px] mt-[16px]'>
                        <input className='pl-[30px] py-[18px] w-[400px] border-1 border-[#13131364] rounded-2xl' type="email" placeholder='Enter your email' name="" id="" />
                        <button className='px-[30px] py-[18px] bg-gradient-to-r from-[#ffe344] to-[rgb(251,129,245)] rounded-2xl text-black font-bold'>Subscribe</button>
                    </div>
                </div>
            </div>

            <div className='h-[750px] bg-black absolute inset-0 top-[200px] -z-10 text-white pt-[240px]'>
                <div className='max-w-[1200px] mx-auto '>
                    <div className='flex justify-center'>
                        <img cls src={FooterImage} alt="" />
                    </div>
                    <div className='flex justify-between mt-[75px]'>
                        <div className='w-[290px]'>
                            <p className='text-[18px] font-semibold'>About Us</p>
                            <p className='text-[16px] text-[#ffffff7c] mt-[16px]'>We are a passionate team dedicated to providing the best services to our customers.</p>
                        </div>
                        <div className='w-[290px]'>
                            <p className='text-[18px] font-semibold'>Quick Links</p>
                            <ul className="list-disc list-inside mt-[16px]">
                                <li className='text-[16px] text-[#ffffff7c]'>Home</li>
                                <li className='text-[16px] text-[#ffffff7c]'>Services</li>
                                <li className='text-[16px] text-[#ffffff7c]'>About</li>
                                <li className='text-[16px] text-[#ffffff7c]'>Contact</li>
                            </ul>
                        </div>
                        <div className='w-[385]'>
                            <p className='text-[18px] font-semibold'>Subscribe</p>
                            <p className='text-[16px] text-[#ffffff7a] mt-[16px] mb-[21px]'>Subscribe to our newsletter for the latest updates.</p>
                            <div>
                                <input
                                    placeholder='Enter your email'
                                    className='pl-[30px] py-[18px] border border-[#13131364] rounded-2xl rounded-r-[0] bg-white h-[52px] w-[240px] placeholder-gray-500'
                                    type="email"
                                />
                                <button
                                    className='px-[30px] py-[14px] bg-gradient-to-r from-[#ffe344] to-[rgb(251,129,245)] rounded-2xl text-black font-bold rounded-l-[0]'>Subscribe</button>
                            </div>
                        </div>
                    </div>
                    <div className='flex justify-center relative  top-27'>
                        <p>@2024 Your Company All Rights Reserved.</p>
                    </div>
                </div>

            </div>
        </div>

    );
};

export default Footer;