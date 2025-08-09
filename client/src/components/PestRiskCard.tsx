import { motion } from "framer-motion";
import { Bug } from "lucide-react";
import { PestRisk } from "@/types";

interface PestRiskCardProps {
  risk: PestRisk | undefined;
}

export function PestRiskCard({ risk }: PestRiskCardProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'HIGH': return 'text-red-600 bg-red-100';
      case 'MODERATE': return 'text-yellow-600 bg-yellow-100';
      case 'LOW': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRiskBadgeColor = (level: string) => {
    switch (level) {
      case 'HIGH': return 'bg-red-200 text-red-800';
      case 'MODERATE': return 'bg-yellow-200 text-yellow-800';
      case 'LOW': return 'bg-green-200 text-green-800';
      default: return 'bg-gray-200 text-gray-800';
    }
  };

  const getFactorBgColor = (level: string) => {
    switch (level) {
      case 'HIGH': return 'bg-red-50';
      case 'MODERATE': return 'bg-yellow-50';
      case 'LOW': return 'bg-green-50';
      default: return 'bg-gray-50';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-lg p-6"
    >
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Pest Risk Assessment</h2>
      
      <div className="text-center mb-6">
        <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-3 ${getRiskColor(risk?.level || '')}`}>
          <Bug className="text-3xl" />
        </div>
        <p className={`text-2xl font-bold ${getRiskColor(risk?.level || '').split(' ')[0]}`} data-testid="text-risk-level">
          {risk?.level || 'LOADING'}
        </p>
        <p className="text-sm text-gray-600">Risk Level</p>
      </div>
      
      <div className="space-y-3">
        {risk?.factors.map((factor, index) => (
          <motion.div
            key={factor.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`flex items-center justify-between p-3 ${getFactorBgColor(factor.risk)} rounded-lg`}
            data-testid={`risk-factor-${index}`}
          >
            <span className="text-sm font-medium">{factor.name}</span>
            <span className={`px-2 py-1 ${getRiskBadgeColor(factor.risk)} rounded text-xs`}>
              {factor.risk} RISK
            </span>
          </motion.div>
        )) || (
          <div className="text-center text-gray-500 py-4">
            Loading risk assessment...
          </div>
        )}
      </div>
    </motion.div>
  );
}
