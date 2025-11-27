import React from 'react';
import { useLibrary } from '../context/LibraryContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { BookOpen, Users, ArrowRightLeft, AlertCircle } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { books, students, transactions } = useLibrary();

  const totalBooks = books.reduce((acc, b) => acc + b.totalCopies, 0);
  const totalStudents = students.length;
  const activeIssues = transactions.filter(t => t.status === 'issued' || t.status === 'overdue').length;
  const overdueCount = transactions.filter(t => {
    if (t.returnDate) return false;
    return new Date(t.dueDate) < new Date();
  }).length;

  // Data for Category Chart
  const categoryData = books.reduce((acc, book) => {
    const existing = acc.find(item => item.name === book.category);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: book.category, value: 1 });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  // Data for Status Chart
  const statusData = [
    { name: 'On Shelf', value: totalBooks - activeIssues, color: '#10B981' }, // emerald-500
    { name: 'Issued', value: activeIssues - overdueCount, color: '#3B82F6' }, // blue-500
    { name: 'Overdue', value: overdueCount, color: '#EF4444' }, // red-500
  ];

  const StatCard = ({ title, value, icon: Icon, color }: { title: string, value: number, icon: any, color: string }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
      </div>
      <div className={`p-3 rounded-full ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Books" value={totalBooks} icon={BookOpen} color="bg-indigo-500" />
        <StatCard title="Registered Students" value={totalStudents} icon={Users} color="bg-emerald-500" />
        <StatCard title="Active Issues" value={activeIssues} icon={ArrowRightLeft} color="bg-blue-500" />
        <StatCard title="Overdue Returns" value={overdueCount} icon={AlertCircle} color="bg-rose-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Books by Category</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#F1F5F9'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="value" fill="#6366F1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Collection Status</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {statusData.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                {item.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
