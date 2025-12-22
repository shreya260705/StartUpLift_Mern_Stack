import React from 'react';
import { Users, Briefcase, UserPlus, FileText } from 'lucide-react';
import StatsCard from './StatsCard';
import GrowthChart from './GrowthChart';
import RecentActivity from './RecentActivity';

const Dashboard = () => {
    const [data, setData] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);

    const icons = [Users, Briefcase, UserPlus, FileText]; // Map based on index for now

    React.useEffect(() => {
        fetch('http://localhost:5000/api/stats')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch data');
                return res.json();
            })
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="p-8 mt-16 ml-64 min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-8 mt-16 ml-64 min-h-screen text-red-500">
                Error loading dashboard: {error}
            </div>
        );
    }

    return (
        <div className="p-8 mt-16 ml-64 min-h-screen">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-2">Dashboard Overview</h1>
                <p className="text-gray-400">Welcome back, get a bird's eye view of your platform.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {data?.stats?.map((stat, index) => {
                    const Icon = icons[index] || Users;
                    return (
                        <StatsCard
                            key={index}
                            icon={Icon}
                            label={stat.label}
                            value={stat.value}
                            trend={stat.trend}
                            trendUp={stat.trendUp}
                            alert={stat.alert}
                        />
                    );
                })}
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[500px]">
                {/* Chart Section */}
                <div className="lg:col-span-2 h-full">
                    <GrowthChart data={data?.growth} />
                </div>

                {/* Activity Section */}
                <div className="lg:col-span-1 h-full">
                    <RecentActivity activities={data?.activities} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
