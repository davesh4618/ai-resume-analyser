import {useEffect, useState} from "react";

export const meta =()=>([
    {title :"ResuCheck | Auth"},
    {name :'discription', content: 'log into your account'},
])
import { Link, useNavigate, useParams} from "react-router";
import {usePuterStore} from "~/Lib/Puter";
import Summary from "~/Component/Summary";
import ATS from "~/Component/ATS";
import Detail from "~/Component/Detail";

const Resume = () => {


    const {auth ,isLoading ,kv ,fs } = usePuterStore()
    const {id} =useParams()
    const [imageUrl,setImageUrl]=useState('')
    const[resumeUrl,setResumeurl]=useState('')
    const[feedback,setFeedback]=useState<Feedback | null>(null)
    const navigate=useNavigate();

    useEffect(()=>{
        if (!isLoading && !auth.isAuthenticated) navigate(`/auth?next=/resume/${id}`)
    },[isLoading])

    useEffect(()=>{
        if (isLoading) return

        const readFile = async (path: string | undefined) => {
            console.log("reading:", path)
            if (!path) return
            try {
                return await fs.read(path)
            } catch (err) {
                console.error("read failed:", path, JSON.stringify(err))
            }
        }

        const loadResume = async ()=>{
            const resume = await kv.get(`resume:${id}`)
            if(!resume) return

            const data = JSON.parse(resume)
            console.log("saved record:", JSON.stringify(data, ["id", "resumepath", "imagepath", "resumePath", "imagePath"]))
            setFeedback(data.feedback || null)

            const resumeBlob = await readFile(data.resumePath || data.resumepath)
            if (resumeBlob) {
                const pdfBlob = new Blob([resumeBlob], {type: "application/pdf"})
                setResumeurl(URL.createObjectURL(pdfBlob))
            }

            const imageBlob = await readFile(data.imagePath || data.imagepath)
            if (imageBlob) setImageUrl(URL.createObjectURL(imageBlob))
        }

        loadResume()
    },[id, isLoading])
    return (
        <div>
            <main className="!pt-0">
                <nav className="resume-nav">
                    <Link to="/" className= "back-button">
                        <img
                        src="/icons/back.svg" alt="logo" className="w-2.5 h-2.5"/>
                        <span className="text-gray-800 text-sm font-semibold">Back to Homepage</span>

                    </Link>
                </nav>
                <div className="flex flex-row  w-full max-lg:flex-col-reverse">
                    <section className="feedback-section bg-[url('/images/bg-small.svg')]  bg-cover h-[100vh] sticky-top-0 items-center justify-center ">
                        {imageUrl && resumeUrl && (
                            <div className="animate-in fade-in duration-1000 gradient-border max-sm:m-0 h-[90%] max-w-xl:h-fit w-fit">

                                <a href={resumeUrl} target="_blank" rel="noopener noreferrer" >
                                    <img
                                            src={imageUrl}
                                            className="h-full w-full object-contain rounded-2xl"
                                            title="resume"
                                    />
                                </a>
                            </div>
                        )}
                    </section>
                    <section className="feedback-section">
                        <h2 className="text-4xl !text-black font-bold">Resume Review</h2>
                        {feedback ? (
                            <div className="flex flex-col gap-8 animate-in fade-in duration-1000">
                                    <Summary feedback={feedback}/>
                                <ATS
                                    score={feedback.ATS?.score || 0}
                                    suggestions={feedback.ATS?.tips || []}
                                />
                                <Detail feedback={ feedback}/>
                            </div>
                        ) : (
                            <img src="/images/resume-scan-2.gif" className="w-full" />
                            )
                        }
                    </section>
                </div>
            </main>
        </div>
    );
};

export default Resume;