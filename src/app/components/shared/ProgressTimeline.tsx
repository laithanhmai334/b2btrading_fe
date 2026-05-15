import { CheckCircle, Circle, Clock } from 'lucide-react';
import { theme } from '../../theme';

interface TimelineStep {
  id: string;
  label: string;
  status: 'completed' | 'current' | 'pending';
  date?: string;
}

interface ProgressTimelineProps {
  steps: TimelineStep[];
  orientation?: 'horizontal' | 'vertical';
}

export function ProgressTimeline({ steps, orientation = 'horizontal' }: ProgressTimelineProps) {
  if (orientation === 'horizontal') {
    return (
      <div className="w-full">
        <div className="flex items-center justify-between relative">
          {/* Connecting line */}
          <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-200">
            <div
              className="h-full bg-orange-500 transition-all duration-500"
              style={{
                width: `${(steps.filter(s => s.status === 'completed').length / (steps.length - 1)) * 100}%`,
              }}
            />
          </div>

          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center relative z-10" style={{ flex: 1 }}>
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                  step.status === 'completed'
                    ? 'bg-orange-500 border-orange-500'
                    : step.status === 'current'
                    ? 'bg-white border-orange-500'
                    : 'bg-white border-gray-300'
                }`}
              >
                {step.status === 'completed' ? (
                  <CheckCircle className="w-6 h-6 text-white" />
                ) : step.status === 'current' ? (
                  <Clock className="w-6 h-6 text-orange-500" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-300" />
                )}
              </div>

              <div className="mt-3 text-center">
                <div
                  className={`font-medium text-sm ${
                    step.status === 'completed' || step.status === 'current'
                      ? 'text-gray-900'
                      : 'text-gray-400'
                  }`}
                >
                  {step.label}
                </div>
                {step.date && (
                  <div className="text-xs text-gray-500 mt-1">{step.date}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Vertical orientation
  return (
    <div className="space-y-4">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-start gap-4">
          <div className="flex flex-col items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                step.status === 'completed'
                  ? 'bg-orange-500 border-orange-500'
                  : step.status === 'current'
                  ? 'bg-white border-orange-500'
                  : 'bg-white border-gray-300'
              }`}
            >
              {step.status === 'completed' ? (
                <CheckCircle className="w-5 h-5 text-white" />
              ) : step.status === 'current' ? (
                <Clock className="w-5 h-5 text-orange-500" />
              ) : (
                <Circle className="w-5 h-5 text-gray-300" />
              )}
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-0.5 h-16 ${
                  step.status === 'completed' ? 'bg-orange-500' : 'bg-gray-200'
                }`}
              />
            )}
          </div>

          <div className="flex-1 pt-1">
            <div
              className={`font-medium ${
                step.status === 'completed' || step.status === 'current'
                  ? 'text-gray-900'
                  : 'text-gray-400'
              }`}
            >
              {step.label}
            </div>
            {step.date && (
              <div className="text-sm text-gray-500 mt-1">{step.date}</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
