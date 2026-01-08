'use client';

import { useState, useEffect } from 'react';
import DataTable from '@/components/DataTable';
import OrangeCapChart from '@/components/OrangeCapChart';
import PurpleCapChart from '@/components/PurpleCapChart';
import PointsTableChart from '@/components/PointsTableChart';

interface Dataset {
  name: string;
  slug: string;
  description: string;
  color: string;
}

export default function Home() {
  const [selectedDataset, setSelectedDataset] = useState<string>('most-runs');
  const [showCharts, setShowCharts] = useState<boolean>(true);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const datasets: Dataset[] = [
    {
      name: 'Most Runs',
      slug: 'most-runs',
      description: '🟠 Orange Cap Leaderboard',
      color: 'orange',
    },
    {
      name: 'Most Wickets',
      slug: 'most-wickets',
      description: '🟣 Purple Cap Leaderboard',
      color: 'purple',
    },
    {
      name: 'Points Table',
      slug: 'points-table',
      description: '📊 Team Points Table',
      color: 'blue',
    },
    {
      name: 'Players Auction',
      slug: 'players-auction',
      description: '💰 Auction Insights',
      color: 'green',
    },
    {
      name: 'Teams',
      slug: 'teams',
      description: '🏆 Team Information',
      color: 'red',
    },
    {
      name: 'Schedule',
      slug: 'schedule',
      description: '📅 Match Schedule',
      color: 'indigo',
    },
  ];

  useEffect(() => {
    // Load data based on selected dataset
    // This would fetch from the backend API
    loadDataset(selectedDataset);
  }, [selectedDataset]);

  const loadDataset = async (_slug: string) => {
    setLoading(true);
    try {
      // Simulated data fetch - replace with actual API call
      // const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/data/${_slug}`);
      // const result = await response.json();
      // setData(result);
      
      // Placeholder data
      setData([]);
    } catch (error) {
      console.error('Error loading dataset:', error);
    } finally {
      setLoading(false);
    }
  };

  const currentDataset = datasets.find((d) => d.slug === selectedDataset);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-8 shadow-lg">
        <div className="container-custom">
          <h1 className="text-4xl font-bold mb-2">🏏 IPL 2025 Dashboard</h1>
          <p className="text-lg text-blue-100">
            Interactive visualization of IPL 2025 data with advanced analytics
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Dataset Selection */}
          <aside className="lg:col-span-1">
            <div className="card sticky top-4">
              <h2 className="text-xl font-bold mb-4 text-gray-800">Datasets</h2>
              <nav className="space-y-2">
                {datasets.map((dataset) => (
                  <button
                    key={dataset.slug}
                    onClick={() => setSelectedDataset(dataset.slug)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 ${
                      selectedDataset === dataset.slug
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <div className="font-semibold">{dataset.name}</div>
                    <div className="text-sm opacity-75">{dataset.description}</div>
                  </button>
                ))}
              </nav>

              {/* Controls */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showCharts}
                    onChange={(e) => setShowCharts(e.target.checked)}
                    className="w-4 h-4 rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">Show Charts</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-3">
            {/* Current Dataset Title */}
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {currentDataset?.name}
              </h2>
              <p className="text-gray-600">{currentDataset?.description}</p>
            </div>

            {/* Data Table */}
            <div className="card mb-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Data Table</h3>
              {loading ? (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                  <p className="text-gray-600 mt-2">Loading...</p>
                </div>
              ) : (
                <DataTable data={data} dataset={selectedDataset} />
              )}
            </div>

            {/* Charts */}
            {showCharts && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedDataset === 'most-runs' && (
                  <div className="card">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800">
                      Top Run Scorers
                    </h3>
                    <OrangeCapChart />
                  </div>
                )}

                {selectedDataset === 'most-wickets' && (
                  <div className="card">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800">
                      Top Wicket Takers
                    </h3>
                    <PurpleCapChart />
                  </div>
                )}

                {selectedDataset === 'points-table' && (
                  <div className="card md:col-span-2">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800">
                      Team Points Distribution
                    </h3>
                    <PointsTableChart />
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-8 mt-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">About</h3>
              <p className="text-sm">
                IPL 2025 Full Dataset Dashboard - Interactive visualization powered by Next.js
                and Vercel Web Analytics.
              </p>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Quick Links</h3>
              <ul className="text-sm space-y-2">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    GitHub Repository
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Analytics</h3>
              <p className="text-sm">
                This application uses Vercel Web Analytics to track visitor engagement and
                improve user experience.
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-sm text-center">
            <p>&copy; 2025 IPL Dashboard. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
