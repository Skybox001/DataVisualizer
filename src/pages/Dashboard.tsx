import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/Dashboard/DashboardLayout";
import { MetricCard } from "@/components/Dashboard/MetricCard";
import { FilterPanel } from "@/components/Dashboard/FilterPanel";
import { IntensityChart } from "@/components/Charts/IntensityChart";
import { TopicsChart } from "@/components/Charts/TopicsChart";
import { RegionChart } from "@/components/Charts/RegionChart";
import { Activity, TrendingUp, Target, AlertCircle } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (!isAuthenticated) {
      navigate("/auth");
    }
  }, [navigate]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const query = new URLSearchParams(filters).toString();
        const response = await fetch(`http://localhost:5000/api/data/filter?${query}`);
        const result = await response.json();
        setData(result.data || []);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const calculateMetrics = () => {
    if (!data || data.length === 0) {
      return {
        avgIntensity: 0,
        avgLikelihood: 0,
        avgRelevance: 0,
        totalEvents: 0,
      };
    }

    const totalIntensity = data.reduce((sum, item) => sum + item.intensity, 0);
    const totalLikelihood = data.reduce((sum, item) => sum + item.likelihood, 0);
    const totalRelevance = data.reduce((sum, item) => sum + item.relevance, 0);

    return {
      avgIntensity: (totalIntensity / data.length).toFixed(1),
      avgLikelihood: (totalLikelihood / data.length).toFixed(2),
      avgRelevance: (totalRelevance / data.length).toFixed(1),
      totalEvents: data.length,
    };
  };

  const metrics = calculateMetrics();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="animate-fade-in-up">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
            Dashboard Overview
          </h1>
          <p className="text-muted-foreground">
            Real-time insights and analytics from your data
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Avg Intensity"
            value={loading ? '...' : metrics.avgIntensity}
            subtitle={`Based on ${metrics.totalEvents} records`}
            icon={Activity}
            delay={0}
          />
          <MetricCard
            title="Avg Likelihood"
            value={loading ? '...' : metrics.avgLikelihood}
            subtitle="Probability score"
            icon={TrendingUp}
            delay={0.1}
          />
          <MetricCard
            title="Avg Relevance"
            value={loading ? '...' : metrics.avgRelevance}
            subtitle="Relevance metric"
            icon={Target}
            delay={0.2}
          />
          <MetricCard
            title="Total Events"
            value={loading ? '...' : metrics.totalEvents}
            subtitle="Data points analyzed"
            icon={AlertCircle}
            delay={0.3}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <IntensityChart data={data} loading={loading} />
            <TopicsChart data={data} loading={loading} />
          </div>
          
          <div className="space-y-6">
            <FilterPanel onFilterChange={handleFilterChange} />
            <RegionChart data={data} loading={loading} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
