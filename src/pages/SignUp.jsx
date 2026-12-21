import React from 'react'
import Container from '@mui/material/Container';


const SignUp = () => {
    return (
        <div className="px-3 md:px-150 py-4">
            <Container
                maxWidth={false}
                className="!max-w-none !p-0"
            >
                <div className="relative overflow-hidden rounded-3xl
      bg-gradient-to-bl from-blue-950 via-blue-900 to-indigo-950
      px-6 py-16 md:px-16 md:py-24 text-center">

                    {/* Background decoration */}
                    <div className="absolute -top-24 -right-20 h-72 w-72
        rounded-full bg-blue-500 opacity-10 blur-3xl"></div>

                    <div className="absolute -bottom-24 -left-20 h-72 w-72
        rounded-full bg-indigo-400 opacity-10 blur-3xl"></div>

                    <div className="relative z-10">


                        {/* Main heading */}
                        <h1 className="text-4xl md:text-4xl font-extrabold
          tracking-tight text-white leading-tight">
                            CREATE<span className="text-blue-400 m-5">
                                ACCOUNT
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="mt-6 text-base md:text-lg text-blue-100">
                            Your gateway to amazing events!
                            Discover, explore and book your favourite events with ease.
                        </p>


                        {/* Features */}
                        <div className="mt-5 flex flex-wrap justify-center
          gap-6 text-sm text-blue-100">

                            <span>⚡ Fast Booking</span>
                            <span>🛡️ Secure Payments</span>
                            <span>🎫 Easy Ticket Access</span>

                        </div>
                        <div className="mx-auto mt-10 flex max-w-4xl flex-col
          gap-3 rounded-2xl bg-white p-3 shadow-2xl
          md:flex-row md:items-center">
                            <input type="text" placeholder="Enter your full name" className=" w-full" ></input>
                        </div>
                        <div className="mx-auto mt-10 flex max-w-4xl  flex-col
          gap-3 rounded-2xl bg-white p-3 shadow-2xl
          md:flex-row md:items-center">
                            <input type="email" placeholder="Enter your email" className=" w-full"  ></input>
                        </div>
                        <div className="mx-auto mt-10 flex max-w-4xl flex-col       
            gap-3 rounded-2xl bg-white p-3 shadow-2xl               
            md:flex-row md:items-center">
                            <input type="password" placeholder="Enter your password" className=" w-full" ></input>
                        </div>
                        <div>
                            <button className="mt-10 rounded-md bg-blue-500
          px-6 py-3 text-lg font-semibold text-white
          transition hover:bg-blue-600">
                                Sign Up
                            </button>
                        </div>

                    </div>

                </div>

            </Container>
        </div>

    )
}

export default SignUp
