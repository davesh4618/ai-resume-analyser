import type { Route } from "./+types/home";
import Navbar from "~/Component/Navbar";
import ResumeCard from "~/Component/ResumeCard"
import {resumes} from "~/Constant";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "ResuCheck AI — Beat the ATS" },
    { name: "description", content: "Analyze your resume against any job posting and get tailored tips to land more interviews." },
  ];
}

export default function Home() {
  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar></Navbar>

<section className="main-section py-16-">
  <div className="page-heading">
  <h1>track your application & resume rating</h1>
    <h2> Review your submission and check ai-powered feedback</h2>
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
