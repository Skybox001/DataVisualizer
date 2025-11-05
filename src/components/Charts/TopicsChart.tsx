import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

export const TopicsChart = ({ data, loading }) => {
  if (loading) {
    return <Skeleton className="w-full h-[350px]" />;
  }

  const topicsData = data
    .reduce((acc, item) => {
      const existing = acc.find(i => i.topic === item.topic);
      if (existing) {
        existing.relevance += item.relevance;
        existing.count += 1;
      } else if (item.topic) {
        acc.push({ topic: item.topic, relevance: item.relevance, count: 1 });
      }
      return acc;
    }, [])
    .map(item => ({ ...item, relevance: item.relevance / item.count }))
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <Card className="p-6 bg-gradient-to-br from-card to-card/80 border-border/50">
        <h3 className="text-lg font-semibold mb-4">Top 5 Topics by Avg. Relevance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={topicsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="topic" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
            />
            <Bar
              dataKey="relevance"
              fill="hsl(var(--primary))"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </motion.div>
  );
};
