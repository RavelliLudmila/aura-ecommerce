import DashboardView from '@/components/Dashboard/DashboardView';

const Dashboard = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-white to-neutral-100 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800">
            <DashboardView />
        </div>
    );
};

export default Dashboard;
