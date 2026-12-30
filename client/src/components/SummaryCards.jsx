import { useEffect, useState } from "react";

function SummaryCards() {

    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        fetch("https://learning-progress-tracker-dbe1.vercel.app/api/v1/cohort-summary")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch summary");
                }
                return response.json();
            })
            .then((data) => {
                setSummary(data);
                setLoading(false);
            })
            .catch((error) => {
                setError(error.message);
                setLoading(false);
            });

    }, []);

    if (loading) {
        return <p>Loading summary...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    const cards = [
        {
            title: "Total Learners",
            value: summary.total_learners
        },
        {
            title: "Total Assignments",
            value: summary.total_assignments
        },
        {
            title: "Completed Assignments",
            value: summary.completed_assignments
        }
    ];

    return (
        <div className="summary-container">

            {cards.map((card) => (
                <div className="summary-card" key={card.title}>
                    <h3>{card.title}</h3>
                    <p>{card.value}</p>
                </div>
            ))}

        </div>
    );
}

export default SummaryCards;