import React, { useEffect } from 'react'
import { useState } from 'react';
import AboutUsComponent from './AboutUsComponent';

export default function HomepageComponent() {
    const say = "About Component";
    const [change, setChange] = useState(false);
    useEffect(() => {
        console.log("Mount");
        return () => {
            console.log("Unmount");
        };
    }, []);

    useEffect(() => {
        changeColor();
    }, [change]);


    function changeColor() {
        const pinkBox = document.querySelector('.bg-pink-400');
        const skyBox = document.querySelector('.bg-sky-400');
        if (change) {
            pinkBox.classList.add('bg-green-400');
            pinkBox.classList.remove('bg-pink-400');
            skyBox.classList.add('bg-yellow-400');
            skyBox.classList.remove('bg-sky-400');
            console.log("Updated");
        }
        return;
    }
    return (
        <div>
            <h1 className='text-3xl font-bold text-center mt-10'>Change Color Work!1!!</h1>
            <div className='flex justify-center mt-10 space-x-10'>
                <div className='w-10 h-10 bg-pink-400'>
                </div>
                <div className='w-10 h-10 bg-sky-400'>
                </div>
            </div>
            <div>

                <div className='flex justify-center mt-10'>
                    <button className='bg-gray-800 text-white px-4 py-2 rounded cursor-pointer mt-10' onClick={() => setChange(true)}>Change to G & Y</button>
                    <button className='bg-gray-800 text-white px-4 py-2 rounded cursor-pointer mt-10 ml-4' onClick={() => setChange(false)}>Reset to default</button>
                </div>

            </div>
            <br />
            <br />
            <AboutUsComponent message={say} />

        </div>
    )
}
