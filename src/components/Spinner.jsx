/* eslint-disable react/prop-types */
const Spinner = ({ className = 'min-h-[60vh]' }) => {
    return (
        <div className={`flex items-center justify-center ${className}`} role="status" aria-live="polite">
            <span className="loading loading-spinner loading-lg text-primary"></span>
            <span className="sr-only">Loading…</span>
        </div>
    );
};

export default Spinner;
