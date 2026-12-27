import {Link, useNavigate, useParams} from "react-router";
import ScoreCircle from "~/Component/ScoreCircle";
import {usePuterStore} from "~/Lib/Puter";
import {useEffect, useState} from "react";


const ResumeCard = ({
                        resume: { id, companyName, jobTitle, feedback, imagePath },
                    }: {
    resume: Resume;

}) => {
    const {auth ,isLoading ,kv ,fs } = usePuterStore()

    const [resumeUrl, setResumeUrl] = useState("");

    useEffect(()=>{
        const loadResume =  async ()=>{
            const blob =await  fs.read(imagePath)
            if (!blob) return
            let url = URL.createObjectURL(blob)
            setResumeUrl(url)
            console.log(resumeUrl)
        }
        loadResume()
    },[imagePath])
    return (
        <Link
            to={`/resume/${id}`}
            className="resume-card animate-in fade-in duration-1000"
        >
            <div className="resume-card-header">
                <div className="flex flex-col gap-2">
                    {companyName && <h2 className="!text-black font-bold break-words">{companyName}</h2>}
                    {jobTitle && <h3 className="text-lg text-gray-500 break-words">{jobTitle}</h3>}
                    {!companyName && !jobTitle && <h1 className="!text-black font-bold " >Resume</h1> }
                </div>
                <div className="shrink-0">
                    <ScoreCircle score={feedback.overallScore} />
                </div>
            </div>

            {resumeUrl && ( <div className="gradient-border animate-in fade-in duration-1000">
                <div className="w-full h-full">
                    <img
                        src={resumeUrl}
                        alt="resume"
                        className="w-full h-[350px] max-sm:h-[200px] object-cover object-top"
                    />
                </div>
            </div>)
            }
        </Link>
    );
};

export default ResumeCard;