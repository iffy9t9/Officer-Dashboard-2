import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, Upload } from 'lucide-react';
import Layout from './components/Layout/Layout';
import KPICards from './components/Dashboard/KPICards';
import GanttChart from './components/Dashboard/GanttChart';
import TenureDistribution from './components/Dashboard/TenureDistribution';
import HeatmapActivity from './components/Dashboard/HeatmapActivity';
import OfficerContribution from './components/Dashboard/OfficerContribution';
import RoleStability from './components/Dashboard/RoleStability';
import ActiveVsVacant from './components/Dashboard/ActiveVsVacant';
import TransitionFrequency from './components/Dashboard/TransitionFrequency';
import DonutRoleCoverage from './components/Dashboard/DonutRoleCoverage';
import OfficerRolesHeatmap from './components/Dashboard/OfficerRolesHeatmap';
import YearlyChanges from './components/Dashboard/YearlyChanges';
import TenureHistogram from './components/Dashboard/TenureHistogram';
import DataTable from './components/Dashboard/DataTable';
import SectionHeader from './components/common/SectionHeader';
import { useDataProcessing } from './hooks/useDataProcessing';

function App() {
  const {
    fileName,
    filteredData,
    kpis,
    allRoles,
    allYears,
    selectedRoles,
    setSelectedRoles,
    yearRange,
    setYearRange,
    showVacant,
    setShowVacant,
    loadData,
  } = useDataProcessing();

  const hasData = filteredData && filteredData.length > 0;

  const sidebarProps = {
    fileName,
    allRoles,
    allYears,
    selectedRoles,
    setSelectedRoles,
    yearRange,
    setYearRange,
    showVacant,
    setShowVacant,
    loadData,
    hasData: !!fileName,
  };

  return (
    <Layout sidebarProps={sidebarProps}>
      <AnimatePresence mode="wait">
        {!hasData ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center min-h-[60vh]"
          >
            <div className="glass-card p-12 text-center max-w-md">
              <div className="w-20 h-20 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Upload className="w-10 h-10 text-blue-500" />
              </div>
              <h2 className="text-xl font-extrabold text-black mb-2">Upload your dataset to begin</h2>
              <p className="text-sm text-black/60 font-medium mb-6">
                Accepted formats: <strong>CSV</strong> or <strong>Excel (.xlsx)</strong>
              </p>
              <div className="flex items-center justify-center gap-2 text-xs text-black/40 bg-black/5 rounded-lg px-4 py-2">
                <BarChart3 className="w-4 h-4" />
                <span>Drag & drop or use the sidebar upload</span>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* KPI Cards */}
            <KPICards kpis={kpis} />

            {/* Section 1: Timeline */}
            <GanttChart df={filteredData} />

            {/* Section 2: Change Dynamics */}
            <SectionHeader title="📈 Change Dynamics" badge="TIME SERIES" />
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-6">
              <div className="lg:col-span-3">
                <TransitionFrequency df={filteredData} />
              </div>
              <div className="lg:col-span-2">
                <YearlyChanges df={filteredData} />
              </div>
            </div>

            {/* Section 3: Stability */}
            <SectionHeader title="🔒 Role Stability Analysis" badge="STABILITY" />
            <RoleStability df={filteredData} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
              <ActiveVsVacant df={filteredData} />
              <TenureHistogram df={filteredData} />
            </div>

            {/* Section 4: Tenure & Duration */}
            <SectionHeader title="⏳ Tenure & Duration Analysis" badge="DISTRIBUTIONS" />
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-6">
              <div className="lg:col-span-3">
                <TenureDistribution df={filteredData} />
              </div>
              <div className="lg:col-span-2">
                <DonutRoleCoverage df={filteredData} />
              </div>
            </div>

            {/* Section 5: Heatmaps */}
            <SectionHeader title="🌡️ Activity & Engagement Heatmaps" badge="HEATMAPS" />
            <HeatmapActivity df={filteredData} />
            <OfficerRolesHeatmap df={filteredData} />

            {/* Section 6: Contribution */}
            <SectionHeader title="👤 Officer Contribution Analysis" badge="CONTRIBUTION %" />
            <OfficerContribution df={filteredData} />

            {/* Section 7: Raw Data */}
            <DataTable df={filteredData} />

            {/* Footer */}
            <div className="mt-12 mb-6 text-center">
              <div className="h-px bg-black/10 mb-4" />
              <p className="text-xs text-black/40 font-bold">
                Officer Posting Analytics Dashboard · Premium React Edition
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}

export default App;
