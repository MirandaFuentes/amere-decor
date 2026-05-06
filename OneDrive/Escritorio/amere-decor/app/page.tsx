'use client';

import React from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import MetricCard from '@/components/dashboard/MetricCard';
import RecentEvents from '@/components/dashboard/RecentEvents';
import InventoryAlert from '@/components/dashboard/InventoryAlert';
import TopProducts from '@/components/dashboard/TopProducts';
import MotivationalMessage from '@/components/dashboard/MotivationalMessage';
import { useApp } from '@/lib/context/AppContext';

export default function Dashboard() {
  const { getDashboardMetrics } = useApp();
  const metrics = getDashboardMetrics();

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 pb-24 md:pb-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Motivational Message */}
            <div className="bg-secondary/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <MotivationalMessage />
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard
                title="Ingresos Totales"
                value={metrics.totalIncome}
                icon="income"
                trend={{ value: 12, isPositive: true }}
              />
              <MetricCard
                title="Gastos Totales"
                value={metrics.totalExpenses}
                icon="expense"
                trend={{ value: 8, isPositive: false }}
              />
              <MetricCard
                title="Ganancia Neta"
                value={metrics.netProfit}
                icon="profit"
                trend={{ value: 15, isPositive: true }}
              />
              <MetricCard
                title="Eventos Activos"
                value={metrics.activeEvents}
                icon="events"
                trend={{ value: 5, isPositive: true }}
              />
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Events */}
              <RecentEvents />

              {/* Inventory Alerts */}
              <InventoryAlert />
            </div>

            {/* Top Products - Full Width */}
            <div>
              <TopProducts />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
