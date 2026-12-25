import React, {type FormEvent, useState} from 'react';
import Navbar from "~/Component/Navbar";
import Fileuploder from "~/Component/Fileuploder";

const Upload = () => {
    const [ isProcessing , setisProcessing]= useState(false)
    const [statustext, setStatustext] = useState("");
   const [file ,setFile] = useState<File | null>(null)
    const handleFileSelect = (file: File | null) => {
       setFile(file);

    }
    const handleSubmit =(e:FormEvent<HTMLFormElement>) => {

    }
    return (

        <main className="bg-[url('/images/bg-main.svg')] bg-cover">
            <Navbar></Navbar>

            <section className="main-section py-16-">
                <div className="page-heading py-16">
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
                        <h2>Drop your resume for ATS score and improvement tips</h2>
                            }
                    {!isProcessing && (
                        <form id="Uplode-form" onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8">
                                <div className="form-div">
                                    <label htmlFor="company-name"> Company Name</label>
                                    <input type="text" name="company-name" placeholder="Company Name" id="company-name" />
                                </div>
                            <div className="form-div">
                                <label htmlFor="Job Title"> Company Name</label>
                                <input type="text" name="Job Title" placeholder="Job Title" id="Job Title" />
                            </div>
                            <div className="form-div">
                                <label htmlFor="Job Description"> Job Description</label>
                                <textarea rows={5} name="Job Description" placeholder="Job Description" id="Job Description" />
                            </div>
                            <div className="form-div">
                                <label htmlFor="uploader"> Upload Resume</label>
                                <Fileuploder onFileSelect={handleFileSelect}></Fileuploder>
                            </div>
                            <button className="primary-button" type="submit">Analyze Resume</button>
                        </form>
                    )}
                </div>
            </section>
        </main>
    );
};

export default Upload;