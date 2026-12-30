import { useEffect, useState } from "react";

function ActivityList() {

    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [title, setTitle] = useState("");
    const [topic, setTopic] = useState("");
    const [plannedHours, setPlannedHours] = useState("");

    const [message, setMessage] = useState("");

    const fetchActivities = async () => {
        try {
            const response = await fetch(
                "https://learning-progress-tracker-dbe1.vercel.app/api/v1/activities"
            );

            if (!response.ok) {
                throw new Error("Failed to fetch activities");
            }

            const data = await response.json();
            setActivities(data);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchActivities();
    }, []);

    const handleEdit = (activity) => {
        setEditingId(activity.id);
        setTitle(activity.title);
        setTopic(activity.topic);
        setPlannedHours(activity.planned_hours);
        setMessage("");
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `https://learning-progress-tracker-dbe1.vercel.app/api/v1/activities/${editingId}`,
                {
                    method: "PUT",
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
                throw new Error(data.message || "Update failed");
            }

            setEditingId(null);
            setMessage("Activity updated successfully!");

            await fetchActivities();

        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) return <p>Loading activities...</p>;

    if (error) return <p>{error}</p>;

    return (
        <div className="activity-section" id="activities">

            <h2>Learning Activities</h2>

            {message && <p className="success-message">{message}</p>}

            <div className="activity-list">

                {activities.map((activity) => (

                    <div className="activity-card" key={activity.id}>

                        {editingId === activity.id ? (

                            <form onSubmit={handleUpdate}>

                                <input
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Activity Title"
                                    required
                                />

                                <input
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="Topic"
                                    required
                                />

                                <input
                                    type="number"
                                    value={plannedHours}
                                    onChange={(e) => setPlannedHours(e.target.value)}
                                    min="1"
                                    required
                                />

                                <button type="submit">
                                    Save Changes
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setEditingId(null)}
                                >
                                    Cancel
                                </button>

                            </form>

                        ) : (

                            <>
                                <h3>{activity.title}</h3>

                                <p>{activity.topic}</p>

                                <span>
                                    {activity.planned_hours} Hours
                                </span>

                                <button
                                    onClick={() => handleEdit(activity)}
                                >
                                    Edit Activity
                                </button>
                            </>

                        )}

                    </div>

                ))}

            </div>

        </div>
    );
}

export default ActivityList;