import { useEffect, useState } from "react";

function LearnerSection({ onProgressUpdated }) {

    const [learners, setLearners] = useState([]);
    const [selectedLearnerId, setSelectedLearnerId] = useState("");
    const [assignments, setAssignments] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [activities, setActivities] = useState([]);
const [selectedActivityId, setSelectedActivityId] = useState("");

    // Fetch all learners
    useEffect(() => {

        const fetchLearners = async () => {
            try {
                const response = await fetch(
                    "https://learning-progress-tracker-dbe1.vercel.app/api/v1/learners"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch learners");
                }

                const data = await response.json();

                setLearners(data);

                if (data.length > 0) {
                    setSelectedLearnerId(String(data[0].id));
                }

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchLearners();

    }, []);

    // Fetch assignments whenever selected learner changes
    useEffect(() => {

        if (!selectedLearnerId) {
            setAssignments([]);
            return;
        }

        const fetchAssignments = async () => {
            try {
                setError("");

                const response = await fetch(
                    `https://learning-progress-tracker-dbe1.vercel.app/api/v1/learners/${selectedLearnerId}/assignments`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch assignments");
                }

                const data = await response.json();
                setAssignments(data);

            } catch (err) {
                setError(err.message);
            }
        };

        fetchAssignments();

    }, [selectedLearnerId]);

    useEffect(() => {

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
        }
    };

    fetchActivities();

}, []);

    const availableActivities = activities.filter(
    (activity) =>
        !assignments.some(
            (assignment) => assignment.activity_id === activity.id
        )
);
    // Update assignment status
    const handleStatusChange = async (assignmentId, newStatus) => {

        try {
            setError("");
            setMessage("");

            const response = await fetch(
                `https://learning-progress-tracker-dbe1.vercel.app/api/v1/assignments/${assignmentId}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        status: newStatus
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Status update failed");
            }

            setAssignments((previous) =>
                previous.map((assignment) =>
                    assignment.assignment_id === assignmentId
                        ? { ...assignment, status: newStatus }
                        : assignment
                )
            );

            setMessage("Progress updated successfully!");

            onProgressUpdated();

        } catch (err) {
            setError(err.message);
        }
    };

    const handleAssignActivity = async (e) => {
    e.preventDefault();

    if (!selectedActivityId) {
        setError("Please select an activity");
        return;
    }

    try {
        setError("");
        setMessage("");

        const response = await fetch(
            "https://learning-progress-tracker-dbe1.vercel.app/api/v1/assignments",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    learner_id: Number(selectedLearnerId),
                    activity_id: Number(selectedActivityId)
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Assignment failed");
        }

        // Refresh selected learner's assignments
        const assignmentsResponse = await fetch(
            `https://learning-progress-tracker-dbe1.vercel.app/api/v1/learners/${selectedLearnerId}/assignments`
        );

        if (!assignmentsResponse.ok) {
            throw new Error("Assignment saved, but refresh failed");
        }

        const updatedAssignments = await assignmentsResponse.json();

        setAssignments(updatedAssignments);
        setSelectedActivityId("");
        setMessage("Activity assigned successfully!");

        onProgressUpdated();

    } catch (err) {
        setError(err.message);
    }
};

    if (loading) {
        return <p>Loading learners...</p>;
    }

    return (
        <div className="learner-section" id="learners">

            <h2>Learner Progress</h2>

            {learners.length === 0 ? (
                <p>No learners found.</p>
            ) : (
                <>
                    <label htmlFor="learner-select">
                        Select Learner
                    </label>

                    <select
                        id="learner-select"
                        value={selectedLearnerId}
                        onChange={(e) =>
                            setSelectedLearnerId(e.target.value)
                        }
                    >
                        {learners.map((learner) => (
                            <option key={learner.id} value={learner.id}>
                                {learner.display_name}
                            </option>
                        ))}
                    </select>

                    {message && (
                        <p className="success-message">{message}</p>
                    )}

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <form
    className="assign-activity-form"
    onSubmit={handleAssignActivity}
>
    <h3>Assign New Activity</h3>

    <select
        value={selectedActivityId}
        onChange={(e) => setSelectedActivityId(e.target.value)}
    >
        <option value="">Select Activity</option>

        {availableActivities.map((activity) => (
            <option key={activity.id} value={activity.id}>
                {activity.title}
            </option>
        ))}
    </select>

    <button
        type="submit"
        disabled={!selectedActivityId}
    >
        Assign Activity
    </button>
</form>

                    <div className="learner-assignment-list">

                        {assignments.length === 0 ? (
                            <p>No activities assigned to this learner.</p>
                        ) : (

                            assignments.map((assignment) => (

                                <div
                                    className="learner-assignment-card"
                                    key={assignment.assignment_id}
                                >

                                    <div>
                                        <h3>{assignment.title}</h3>

                                        <p>{assignment.topic}</p>

                                        <span>
                                            {assignment.planned_hours} Hours
                                        </span>
                                    </div>

                                    <div className="status-control">

                                        <label>
                                            Progress Status
                                        </label>

                                        <select
                                            value={assignment.status}
                                            onChange={(e) =>
                                                handleStatusChange(
                                                    assignment.assignment_id,
                                                    e.target.value
                                                )
                                            }
                                        >
                                            <option value="Not Started">
                                                Not Started
                                            </option>

                                            <option value="In Progress">
                                                In Progress
                                            </option>

                                            <option value="Completed">
                                                Completed
                                            </option>

                                        </select>

                                    </div>

                                </div>

                            ))

                        )}

                    </div>
                </>
            )}

        </div>
    );
}

export default LearnerSection;