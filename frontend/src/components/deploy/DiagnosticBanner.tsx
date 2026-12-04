import React from 'react';

interface DiagnosticBannerProps {
  diagnosticReport: any;
  applyingFix: boolean;
  handleApplyFixClick: () => void;
}

export const DiagnosticBanner: React.FC<DiagnosticBannerProps> = ({
  diagnosticReport,
  applyingFix,
  handleApplyFixClick,
}) => {
  if (!diagnosticReport) return null;

  return (
    <div className="bg-surface-elevated border border-error/40 rounded-surface p-5 shrink-0 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h4 className="text-lg text-error font-semibold flex items-center gap-2">
            <span>{diagnosticReport.failureTitle || '❌ Container build failure detected.'}</span>
          </h4>
          <p className="font-mono text-xs text-ivory mt-1">
            <strong className="text-gold">Root Cause:</strong> {diagnosticReport.rootCause}
          </p>
          <p className="font-mono text-[11px] text-text-secondary mt-0.5">
            Confidence: <span className="text-success font-bold">{diagnosticReport.probability}</span> | Rule: {diagnosticReport.ruleId}
          </p>
        </div>

        {diagnosticReport.fixAction && (
          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right hidden sm:block">
              <span className="text-[10px] font-mono text-gold uppercase block">Recommended Action</span>
              <span className="font-mono text-xs text-ivory font-bold">{diagnosticReport.fixAction.label}</span>
            </div>
            <button
              onClick={handleApplyFixClick}
              disabled={applyingFix}
              className="px-6 py-3 bg-ink text-canvas font-sans text-sm font-medium rounded-pill hover:brightness-110 flex items-center gap-2"
            >
              {applyingFix ? (
                <>
                  <span className="w-4 h-4 border-2 border-canvas border-t-transparent rounded-full animate-spin"></span>
                  <span>Applying Fix...</span>
                </>
              ) : (
                <span>Apply Fix</span>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
