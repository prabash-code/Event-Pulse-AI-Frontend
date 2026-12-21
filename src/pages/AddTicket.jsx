import React from 'react'
import Container from '@mui/material/Container';

const AddTicket = () => {
  return (
    <div>
      
          <div className="px-3 md:px-100 py-4">
            <Container>
                <div className="relative overflow-hidden rounded-3xl
                  
                        px-6 py-16 md:px-16 md:py-24 text-center">

                    {/* Background decoration */}
                    <div className="absolute -top-24 -right-20 h-72 w-72
                    rounded-full bg-blue-200 opacity-30 blur-3xl"></div>

                    <div className="absolute -bottom-24 -left-20 h-72 w-72
                    rounded-full bg-indigo-400 opacity-10 blur-3xl"></div>

                    <div className="relative z-10">


                        {/* Main heading */}
                        <h1 className="text-4xl md:text-4xl font-extrabold
                        tracking-tight text-blue-800 leading-tight">
                            Add<span className="text-blue-400 m-5">
                                New Ticket
                            </span>
                        </h1>

                        <div className="mx-auto mt-10 flex max-w-2xl flex-col
                            gap-3 rounded-2xl bg-white p-3 shadow-2xl
                            md:flex-row md:items-center">
                            <input type="text" placeholder="Enter event name" className=" w-full" ></input>
                        </div>

                        <div className="mx-auto mt-10 flex max-w-2xl flex-col       
                        gap-3 rounded-2xl bg-white p-3 shadow-2xl               
                        md:flex-row md:items-center">
                            <input type="text" placeholder="Enter ticket price" className=" w-full" ></input>
                        </div>

                        
                        <div className="mx-auto mt-10 flex max-w-2xl flex-col       
                        gap-3 rounded-2xl bg-white p-3 shadow-2xl               
                        md:flex-row md:items-center">
                            <input type="" placeholder="Capacity" className=" w-full" ></input>
                        </div>

                        <div className="mx-auto mt-10 flex max-w-2xl flex-col       
                        gap-3 rounded-2xl bg-white p-3 shadow-2xl               
                        md:flex-row md:items-center">
                            <input type="file" accept='image/*' placeholder="Upload your image" className=" w-full " ></input>
                        </div>
                        <div>
                            <button className="mt-10 rounded-md bg-blue-500
                                px-6 py-3 text-lg font-semibold text-white
                                transition hover:bg-blue-600">
                               + Add Ticket
                            </button>
                        </div>

                    </div>

                </div>

            </Container>
        </div>
      
    </div>
  )
}

export default AddTicket
