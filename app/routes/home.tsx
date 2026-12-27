import type { Route } from "./+types/home";
import Navbar from "~/Component/Navbar";
import ResumeCard from "~/Component/ResumeCard"
import {usePuterStore} from "~/Lib/Puter";
import {Link, useNavigate} from "react-router";
import {useEffect, useState} from "react";
import {resumes} from "~/Constant";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "ResuCheck AI — Lets Beat the ATS" },
    { name: "description", content: "Analyze your resume against any job posting and get tailored tips to land more interviews." },
  ];
}

export default function Home() {

  const {auth,isLoading ,fs,kv } = usePuterStore()
  const navigate = useNavigate();
  const [rseume, setResume] = useState<Resume[]>([])
  const [loadingResume ,setloadingresume ]=useState(false)
  useEffect(()=>{
    const loadresume = async ()=>{
      const resumes = (await  kv.list('resume:*',true))as KVItem[]
      const paresedresume = resumes?.map((resume)=>(
          JSON.parse(resume.value) as Resume
      ))
      console.log("parsedResume", paresedresume)
      setResume(paresedresume || [])
      setloadingresume(false)
    }
    loadresume()
  },[isLoading, auth.isAuthenticated])
  useEffect(()=>{
    if (!isLoading && !auth.isAuthenticated) navigate('/auth?next=/')
  },[ isLoading ,auth.isAuthenticated ])

  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar></Navbar>

<section className="main-section py-16-">
  <div className="page-heading">
  <h1>Track your application & resume rating....</h1>
    {!loadingResume && rseume?.length === 0 ?(
        <h2>NO RESUME FOUND</h2>
    ):(
        <h2> Review your submission and check ai-powered feedback </h2>

    )}
  </div>
  {loadingResume &&  (
      <div className="flex flex-col items-center justify-center">
        <img
          src="/images/resume-scan-2.gif" className="w-[200px]"
        />
      </div>
  )}

  {!loadingResume && rseume.length > 0 && (
      <div className="resumes-section">
        {rseume.map((resume) => (
            <ResumeCard key={resume.id} resume={resume} />
        ))}
      </div>
  )}
  {!loadingResume && resumes.length === 0 && (
      <div className="flex flex-col items-center justify-center mt-10 gap-4">
        <Link to="/upload" className="primary-button w-fit text-xl font-semibold">
          Upload Resume
        </Link>
      </div>
  )}
</section>

  </main>;
}
