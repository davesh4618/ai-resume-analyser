import type { Route } from "./+types/home";
import Navbar from "~/Component/Navbar";
import ResumeCard from "~/Component/ResumeCard"
import {resumes} from "~/Constant";
import {usePuterStore} from "~/Lib/Puter";
import {useLocation, useNavigate} from "react-router";
import {useEffect} from "react";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "ResuCheck AI — Lets Beat the ATS" },
    { name: "description", content: "Analyze your resume against any job posting and get tailored tips to land more interviews." },
  ];
}

export default function Home() {

  const {auth } = usePuterStore()

  const navigate = useNavigate();
  useEffect(()=>{
    if (!auth.isAuthenticated) navigate('/auth?next/')
  },[auth.isAuthenticated ])

  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar></Navbar>

<section className="main-section py-16-">
  <div className="page-heading">
  <h1>Track your application & resume rating....</h1>
    <h2> Review your submission and check ai-powered feedback </h2>
  </div>

    {resumes.length > 0 && (
        <div className ="resumes-section">
          {resumes.map((resume)=>(
              <ResumeCard key = {resume.id}  resume = {resume} />
          ))}
        </div>
    )}
</section>

  </main>;
}
