export default function BlogLoading() {
  return (
    <div className="container mt-5">
      {/* Title Skeleton */}
      <div className="d-flex justify-content-center mb-5">
        <div
          className="skeleton-shimmer"
          style={{ height: "40px", width: "40%", borderRadius: "8px" }}
        ></div>
      </div>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {[...Array(8)].map((_, i) => (
          <div className="col" key={i}>
            <div className="card h-100 border-0 shadow-sm">
              {/* Image Skeleton - Slightly rounded corners */}
              <div
                className="skeleton-shimmer"
                style={{ height: "160px", borderRadius: "8px 8px 0 0" }}
              ></div>

              <div className="card-body">
                {/* Title Skeleton - Varied width to look like real words */}
                <div
                  className="skeleton-shimmer mb-3"
                  style={{
                    height: "20px",
                    width: i % 2 === 0 ? "90%" : "70%",
                    borderRadius: "4px",
                  }}
                ></div>

                {/* Excerpt Skeleton - Multiple lines of different lengths */}
                <div className="mb-2">
                  <div
                    className="skeleton-shimmer mb-2"
                    style={{
                      height: "12px",
                      width: "100%",
                      borderRadius: "4px",
                    }}
                  ></div>
                  <div
                    className="skeleton-shimmer mb-2"
                    style={{
                      height: "12px",
                      width: "95%",
                      borderRadius: "4px",
                    }}
                  ></div>
                  <div
                    className="skeleton-shimmer mb-3"
                    style={{
                      height: "12px",
                      width: "60%",
                      borderRadius: "4px",
                    }}
                  ></div>
                </div>

                {/* Button Skeleton */}
                <div
                  className="skeleton-shimmer mt-auto"
                  style={{ height: "32px", width: "100%", borderRadius: "6px" }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
