import React from 'react';
import ScoreGuage from "~/Component/ScoreGuage";
import ScoreBadge from "~/Component/ScoreBadge";
const Category = ({title ,score}:{title:string ,score:number})=>{

    const textColor = score > 70 ? 'text-green-600'
        : score > 49
            ? 'text-yellow-600' : 'text-red-600';

    return (
        <div className="resume-summary">
            <div className="category">
                <div className="flex flex-row gap-2 items-center justify-center">
                    <p className="text-2xl">{title}</p>
                    <ScoreBadge score={score} />
                </div>
                <p className="text-2xl">
                    <span className={textColor}>{score}</span>/100
                </p>
            </div>
        </div>
    )
}
const Summary = ({feedback}:{feedback:Feedback}) => {
    return (
        <div className="bg-white w-full rounded-2xl shadow-md ">
            <div className="flex flex-row items-center p-4 gap-8">
                        <ScoreGuage score={feedback.overallScore }/>
                <div  className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold">Your Resume Score</h1>
                    <p className="text-sm text-gray-500">This score is calculated based on the variable listed below</p>
                </div>
            </div>
            <Category title="Tone and Style" score={feedback.toneAndStyle.score}/>
            <Category title="Content" score={feedback.content.score}/>
            <Category title="Structure" score={feedback.structure.score}/>
            <Category title="Skill" score={feedback.skills.score}/>
        </div>
    );
};

export default Summary;