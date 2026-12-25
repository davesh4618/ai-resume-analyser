import React, {type FormEvent, useState} from 'react';
import Navbar from "~/Component/Navbar";

const Upload = () => {
    const [ isProcessing , setisProcessing]= useState(false)
    const [statustext, setStatustext] = useState("");
    const handleSubmit =(e:FormEvent<HTMLFormElement>) => {

    }
    return (

        <main className="bg-[url('/images/bg-main.svg')] bg-cover">
            <Navbar></Navbar>

            <section className="main-section py-16-">
                <div className="page-heading">
                    <h1>smart feedback for your dream job</h1>
                    {isProcessing ? (
                        <>
                        <h2>
                            {statustext}
                        </h2>
                            <img
                                src='/images/resume-scan.gif'
                                className="w-full"
                            />
                        </>
                    ):
                        <h2>Drop your resume for ATS scoreand improvement </h2>
                            }
                    {!isProcessing && (
                        <form id="Uplode-form" onSubmit={handleSubmit} className="flex flex-col gap-4">
                                <div className="form-div">
                                    <label htmlFor="company-name"> Company Name</label>
                                    <input type="text" name="company-name" placeholder="Company Name" id="company-name" />
                                </div>
                        </form>
                    )}
                </div>
            </section>
        </main>
    );
};

export default Upload;