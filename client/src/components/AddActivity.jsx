import { useState } from "react";

function AddActivity({ onActivityAdded }) {

    const [title, setTitle] = useState("");
    const [topic, setTopic] = useState("");
    const [plannedHours, setPlannedHours] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                "https://learning-progress-tracker-dbe1.vercel.app/api/v1/activities",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        title,
                        topic,
                        planned_hours: Number(plannedHours)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to add activity");
            }

            setMessage("Activity added successfully!");

            setTitle("");
            setTopic("");
            setPlannedHours("");

            onActivityAdded();

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-activity-section">

            <h2>Add New Activity</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Activity Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Planned Hours"
                    value={plannedHours}
                    onChange={(e) => setPlannedHours(e.target.value)}
                    min="1"
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Adding..." : "Add Activity"}
                </button>

            </form>

            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}

        </div>
    );
}

export default AddActivity;
