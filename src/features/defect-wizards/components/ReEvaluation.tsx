import { useState } from "react";

interface ModalProps {
  open: boolean;
  onAnalyze: (value: string) => void;
  onCancel: () => void;
}

export default function ReEvaluation({ open, onAnalyze, onCancel }: ModalProps) {
  const [text, setText] = useState("");

    const handleAnalyze = () => {
    onAnalyze(text);
  };

  if (!open) return null;

  return (
    <div className="modal show d-block" tabIndex={-1}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content rounded-4 shadow">
          <div className="modal-header">
            <h5 className="modal-title">Enter Text</h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onCancel}
            ></button>
          </div>

          <div className="modal-body">
            <textarea
              className="form-control"
              rows={6}
              placeholder="Type your text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>

          <div className="modal-footer">
            <button className="btn btn-outline-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button
              className="btn btn-primary"
              onClick={handleAnalyze}
            >
              Analyze
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
