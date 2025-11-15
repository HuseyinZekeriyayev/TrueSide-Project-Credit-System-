import { LucideIcon } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface DataSourceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  status: 'connected' | 'pending' | 'disconnected';
  lastUpdate?: string;
  dataPoints?: number;
  contribution?: number;
}

export default function DataSourceCard({
  icon: Icon,
  title,
  description,
  status,
  lastUpdate,
  dataPoints,
  contribution
}: DataSourceCardProps) {
  const statusConfig = {
    connected: { label: 'Bağlı', color: 'bg-green-100 text-green-700 border-green-200' },
    pending: { label: 'Gözləyir', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
    disconnected: { label: 'Bağlı deyil', color: 'bg-gray-100 text-gray-700 border-gray-200' }
  };

  const config = statusConfig[status];

  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-lg ${status === 'connected' ? 'bg-blue-100' : 'bg-gray-100'}`}>
          <Icon className={`size-6 ${status === 'connected' ? 'text-blue-600' : 'text-gray-400'}`} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-900">{title}</h3>
            <Badge variant="outline" className={config.color}>
              {config.label}
            </Badge>
          </div>
          
          <p className="text-sm text-gray-600 mb-3">{description}</p>
          
          <div className="flex items-center gap-4 text-xs text-gray-500">
            {lastUpdate && (
              <span>Son yeniləmə: {lastUpdate}</span>
            )}
            {dataPoints && (
              <span>• {dataPoints} məlumat nöqtəsi</span>
            )}
          </div>
          
          {contribution !== undefined && status === 'connected' && (
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-gray-600">Bal töhfəsi</span>
                <span className="text-blue-600">+{contribution} bal</span>
              </div>
              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${contribution}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
