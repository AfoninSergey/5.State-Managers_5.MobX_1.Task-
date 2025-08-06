export  const Spinner = () => {
  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-light bg-opacity-50"
      style={{ zIndex: 1050 }}
    >
      <div
        className="spinner-border text-secondary"
        style={{ width: '4rem', height: '4rem' }}
        role="status"
      >
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
};