// LoadingSkeleton component will be implemented here

// components/shared/LoadingSkeleton.js
export function LoadingSkeleton() {
  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="placeholder-glow">
            <div className="placeholder" style={{ height: "450px", marginBottom: "2rem" }}></div>
            <div className="d-flex gap-3 mb-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="placeholder" style={{ height: "90px", width: "120px" }}></div>
              ))}
            </div>
            <div className="placeholder" style={{ height: "40px", width: "70%", marginBottom: "1rem" }}></div>
            <div className="placeholder" style={{ height: "200px" }}></div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="placeholder" style={{ height: "400px" }}></div>
        </div>
      </div>
    </div>
  );
}

export default LoadingSkeleton;
