import { useQuery } from '@tanstack/react-query';
import { analyticsAPI } from '../api';
import { BarChart3, TrendingUp, PieChart as PieChartIcon } from 'lucide-react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export default function Analytics() {
  const token = localStorage.getItem('token') || '';

  const { data: abcAnalysis, isLoading } = useQuery({
    queryKey: ['abc-analysis'],
    queryFn: () => analyticsAPI.getABCAnalysis(token),
  });

  const COLORS = {
    A: '#10b981',
    B: '#f59e0b',
    C: '#ef4444',
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const classA = abcAnalysis?.filter((item: any) => item.classification === 'A') || [];
  const classB = abcAnalysis?.filter((item: any) => item.classification === 'B') || [];
  const classC = abcAnalysis?.filter((item: any) => item.classification === 'C') || [];

  const pieData = [
    { name: 'Classe A', value: classA.length, color: COLORS.A },
    { name: 'Classe B', value: classB.length, color: COLORS.B },
    { name: 'Classe C', value: classC.length, color: COLORS.C },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Análises Avançadas</h1>
        <p className="text-gray-600 mt-1">Análise ABC e insights estratégicos</p>
      </div>

      {/* ABC Explanation */}
      <div className="card bg-primary-50 border-primary-200">
        <div className="flex items-start gap-3">
          <BarChart3 className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-primary-900 mb-2">O que é Análise ABC?</h3>
            <p className="text-sm text-primary-800 mb-3">
              A Curva ABC classifica seus produtos por importância financeira, ajudando você a focar 
              nos itens que mais geram receita.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-white p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-bold text-green-900">Classe A</span>
                </div>
                <p className="text-xs text-gray-600">
                  20% dos produtos que geram 80% da receita. Priorize estes!
                </p>
              </div>
              <div className="bg-white p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="font-bold text-orange-900">Classe B</span>
                </div>
                <p className="text-xs text-gray-600">
                  30% dos produtos que geram 15% da receita. Moderadamente importantes.
                </p>
              </div>
              <div className="bg-white p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="font-bold text-red-900">Classe C</span>
                </div>
                <p className="text-xs text-gray-600">
                  50% dos produtos que geram apenas 5% da receita. Avalie manter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distribution Chart */}
        <div className="card">
          <div className="flex items-center gap-2 mb-6">
            <PieChartIcon className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-bold text-gray-900">Distribuição ABC</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Chart */}
        <div className="card">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-bold text-gray-900">Top 10 Produtos - Receita</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={abcAnalysis?.slice(0, 10) || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="product" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalRevenue" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ABC Tables */}
      <div className="space-y-6">
        {/* Class A */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <h3 className="text-lg font-bold text-gray-900">
              Classe A - Produtos Prioritários ({classA.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-green-50 border-b border-green-200">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-green-900 uppercase">Produto</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-green-900 uppercase">Receita Total</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-green-900 uppercase">% do Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {classA.map((item: any, index: number) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium">{item.product}</td>
                    <td className="px-4 py-3 text-sm">
                      R$ {item.totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-4 py-3 text-sm">{item.percentage.toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Class B */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
            <h3 className="text-lg font-bold text-gray-900">
              Classe B - Produtos Intermediários ({classB.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-orange-50 border-b border-orange-200">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-orange-900 uppercase">Produto</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-orange-900 uppercase">Receita Total</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-orange-900 uppercase">% do Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {classB.map((item: any, index: number) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium">{item.product}</td>
                    <td className="px-4 py-3 text-sm">
                      R$ {item.totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-4 py-3 text-sm">{item.percentage.toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Class C */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <h3 className="text-lg font-bold text-gray-900">
              Classe C - Produtos de Baixa Receita ({classC.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-red-50 border-b border-red-200">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-red-900 uppercase">Produto</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-red-900 uppercase">Receita Total</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-red-900 uppercase">% do Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {classC.slice(0, 10).map((item: any, index: number) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium">{item.product}</td>
                    <td className="px-4 py-3 text-sm">
                      R$ {item.totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-4 py-3 text-sm">{item.percentage.toFixed(2)}%</td>
                  </tr>
                ))}
                {classC.length > 10 && (
                  <tr>
                    <td colSpan={3} className="px-4 py-3 text-center text-sm text-gray-500">
                      ... e mais {classC.length - 10} produtos
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
