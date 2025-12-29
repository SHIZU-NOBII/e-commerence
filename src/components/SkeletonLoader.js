import React from "react";

const SkeletonLoader = () => {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: 12 }).map((_, index) => (
        <div key={index} className="skeleton-card">
          <div className="skeleton-image"></div>
          <div className="skeleton-title"></div>
          <div className="skeleton-title" style={{ width: "70%" }}></div>
          <div className="skeleton-price"></div>
          <div className="skeleton-button"></div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
