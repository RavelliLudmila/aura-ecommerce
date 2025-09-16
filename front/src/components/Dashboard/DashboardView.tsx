import OrderHistory from './OrderHistory';
import ProfileSummary from './ProfileSummary';

const DashboardView = () => {
    return (
        <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-neutral-950">
            <main className="flex-grow max-w-7xl mx-auto px-4 py-12">
                <div className="mb-12">
                    <h1 className="text-3xl font-serif text-neutral-900 dark:text-neutral-50 italic">Mi Dashboard</h1>
                </div>
                <div className="grid lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-12">
                        <OrderHistory />
                    </div>
                    <div className="lg:col-span-1">
                        <ProfileSummary />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DashboardView;
