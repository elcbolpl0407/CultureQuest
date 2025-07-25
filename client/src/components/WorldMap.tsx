import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Trophy, Star } from 'lucide-react';
import type { CulturalRegion, Achievement } from '@shared/schema';

interface WorldMapProps {
  regions: CulturalRegion[];
  achievements: Achievement[];
  onSelectRegion?: (region: CulturalRegion) => void;
}

export function WorldMap({ regions, achievements, onSelectRegion }: WorldMapProps) {
  const completedRegions = regions.filter(r => r.status === 'completed').length;
  const totalRegions = regions.length;
  const progressPercentage = totalRegions > 0 ? (completedRegions / totalRegions) * 100 : 0;

  const getRegionStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-success';
      case 'available': return 'bg-secondary';
      default: return 'bg-primary';
    }
  };

  const getRegionStatusTitle = (region: CulturalRegion) => {
    const statusText = region.status === 'completed' ? 'Completed' : 
                     region.status === 'available' ? 'Available' : 'Locked';
    return `${region.name} - ${statusText}`;
  };

  return (
    <div className="space-y-6">
      {/* Interactive World Map */}
      <Card className="glass-morphism">
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold mb-4 gradient-text font-['Poppins']">
            Cultural World Map
          </h3>
          <div className="relative">
            {/* World map placeholder - in a real app, you'd use a proper map library */}
            <div className="w-full h-48 bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg relative overflow-hidden">
              {/* Cultural pattern overlay */}
              <div className="absolute inset-0 cultural-pattern opacity-30"></div>
              
              {/* Interactive Pins */}
              <div className="absolute inset-0">
                {regions.map((region) => (
                  <button
                    key={region.id}
                    className={`absolute w-4 h-4 rounded-full animate-pulse hover:scale-125 transition-transform ${getRegionStatusColor(region.status)}`}
                    style={{
                      top: `${region.coordinates.y}%`,
                      left: `${region.coordinates.x}%`,
                    }}
                    title={getRegionStatusTitle(region)}
                    onClick={() => onSelectRegion?.(region)}
                  />
                ))}
              </div>

              {/* Map grid lines for visual appeal */}
              <div className="absolute inset-0 opacity-10">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={`h-${i}`}
                    className="absolute border-t border-white"
                    style={{ top: `${(i + 1) * 16.67}%`, width: '100%' }}
                  />
                ))}
                {[...Array(8)].map((_, i) => (
                  <div
                    key={`v-${i}`}
                    className="absolute border-l border-white"
                    style={{ left: `${(i + 1) * 12.5}%`, height: '100%' }}
                  />
                ))}
              </div>
            </div>

            {/* Region Stats */}
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Regions Explored</span>
                <span className="text-success font-semibold">
                  {completedRegions}/{totalRegions}
                </span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Achievement Badges */}
      <Card className="glass-morphism">
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold mb-4 gradient-text font-['Poppins']">
            Recent Achievements
          </h3>
          <div className="space-y-3">
            {achievements.slice(0, 3).map((achievement) => (
              <div
                key={achievement.id}
                className="flex items-center space-x-3 p-3 bg-gray-800/50 rounded-lg"
              >
                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                  {achievement.icon === 'trophy' ? (
                    <Trophy className="w-5 h-5 text-yellow-300" />
                  ) : (
                    <Star className="w-5 h-5 text-yellow-300" />
                  )}
                </div>
                <div>
                  <div className="font-medium">{achievement.name}</div>
                  <div className="text-xs text-gray-400">{achievement.description}</div>
                </div>
              </div>
            ))}
            {achievements.length === 0 && (
              <div className="text-center text-gray-400 py-4">
                Complete challenges to earn achievements!
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
