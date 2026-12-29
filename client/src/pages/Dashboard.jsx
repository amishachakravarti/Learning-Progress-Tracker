import { useState } from "react";

import SummaryCards from "../components/SummaryCards";
import ActivityList from "../components/ActivityList";
import AddActivity from "../components/AddActivity";
import LearnerSection from "../components/LearnerSection";

function Dashboard() {

    const [refreshActivities, setRefreshActivities] = useState(0);
    const [refreshSummary, setRefreshSummary] = useState(0);

    const handleActivityAdded = () => {
        setRefreshActivities((previous) => previous + 1);
    };

    const handleProgressUpdated = () => {
        setRefreshSummary((previous) => previous + 1);
    };

    return (
        <div className="dashboard" id="dashboard">

            <h1>Dashboard</h1>

            <p className="dashboard-subtitle">
                Track your cohort learning progress
            </p>

            <SummaryCards key={refreshSummary} />

            <AddActivity onActivityAdded={handleActivityAdded} />

            <ActivityList key={refreshActivities} />

            <LearnerSection
                onProgressUpdated={handleProgressUpdated}
            />

        </div>
    );
}

export default Dashboard;