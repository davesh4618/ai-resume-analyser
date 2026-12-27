import React, {type FormEvent, useState} from 'react';
import Navbar from "~/Component/Navbar";
import Fileuploder from "~/Component/Fileuploder";

import {usePuterStore} from "~/Lib/Puter";
import {useNavigate} from "react-router";
import {convertPdfToImage} from "~/Lib/pdftoimg";
import {generateUUID} from "~/Lib/utils";

import {prepareInstructions} from "~/Constant";

const Upload = () => {
    const {auth , fs , ai ,isLoading ,kv}= usePuterStore()
    const navigate = useNavigate();
    const [ isProcessing , setisProcessing]= useState(false)
    const [statustext, setStatustext] = useState("");
   const [file ,setFile] = useState<File | null>(null)
    const handleFileSelect = (file: File | null) => {
       setFile(file);

    }
    const handleAnalyze = async ({companyName ,jobTitle ,jobDescription ,file}:{companyName:string,jobTitle:string,jobDescription:string,file:File})=>{
            setisProcessing(true);
            setStatustext('uploading file...');
            const Uploadfile = await fs.upload([file])
            if(!Uploadfile) return setStatustext("error failed to upload file")
            setStatustext("converting PDF to image....");
            const imagefile = await convertPdfToImage(file)
            if(!imagefile.file) return setStatustext("error failed to convert pdf to image")

        if (!imagefile.file) {
            console.error("convert error:", imagefile.error);
            return setStatustext(`error: ${imagefile.error}`);
        }
            setStatustext("uploading image...");
            const UploadImg =await fs.upload([imagefile.file])
        if(!UploadImg) return setStatustext("error failed to upload image")
        setStatustext("preparing  file...");
        const uuid = generateUUID();
         const data ={
             id:uuid,
             resumePath :Uploadfile.path,
             imagePath :UploadImg.path,
             companyName,jobDescription,jobTitle,
             feedback: "",
         }
         await kv.set(`resume:${uuid}`, JSON.stringify(data));

        setStatustext("analyzing file...");
         const feedback= await ai.feedback(
             Uploadfile.path,
             prepareInstructions({jobDescription,jobTitle})
         )
        if(!feedback) return setStatustext("error failed to upload feedback")

        const feedbacktext = typeof  feedback.message.content === "string"
            ? feedback.message.content
            : feedback.message.content[0];
        data.feedback =JSON.parse(feedbacktext)
        await kv.set(`resume:${uuid}`, JSON.stringify(data))
        setStatustext("uploading file...");
        console.log(data);
        navigate(`/resume/${uuid}`)
    }



    const handleSubmit =(e:FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            const form = e.currentTarget.closest("form");
            if (!form) return;
            const formdata = new FormData(form);
        const companyName = formdata.get("company-name") as string;
        const jobTitle = formdata.get("Job-title") as string;
        const jobDescription = formdata.get("job-description") as string;
       if(!file) return;
       handleAnalyze({companyName,jobTitle,jobDescription,file})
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
                                <label htmlFor="Job Title">Job Title</label>
                                <input type="text" name="Job-title" placeholder="Job Title" id="Job Title" />
                            </div>
                            <div className="form-div">
                                <label htmlFor="Job Description"> Job Description</label>
                                <textarea rows={5} name="job-description" placeholder="Job Description" id="Job Description" />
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