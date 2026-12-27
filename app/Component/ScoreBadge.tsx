interface ScoreBadgeProps {
    score: number;
}

const ScoreBadge = ({ score }: ScoreBadgeProps) => {
    const badge =
        score > 69
            ? { label: "Strong", bg: "bg-badge-green", text: "text-green-600" }
            : score > 49
                ? { label: "Good Start", bg: "bg-badge-yellow", text: "text-yellow-600" }
                : { label: "Needs Work", bg: "bg-badge-red", text: "text-red-600" };

    return (
        <div className={`px-3 py-1 rounded-full w-fit ${badge.bg}`}>
            <p className={`text-sm font-medium ${badge.text}`}>{badge.label}</p>
        </div>
    );
};

export default ScoreBadge;