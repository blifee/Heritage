import { useNavigate } from "react-router-dom";
import "../index.css";

import indoor from "../images/indoor.png";
import outdoor from "../images/outdoor.png";
import industrial from "../images/ic.png";

const CoolingCategories = () => {
  const navigate = useNavigate();

  return (
    <div className="cooling-container">

      {/* LEFT SIDE */}
      <div className="left-column">

        <div className="card small" style={{ backgroundImage: `url(${indoor})` }}>
          <div className="overlay">
            {/* <h2>Indoor</h2>
            <p>Air Coolers</p>
            <button onClick={() => navigate("/category/indoor")}>
              VIEW ALL →
            </button> */}
          </div>
        </div>

        <div className="card small" style={{ backgroundImage: `url(${outdoor})` }}>
          <div className="overlay">
            {/* <h2>Outdoor</h2>
            <p>Air Coolers</p>
            <button onClick={() => navigate("/category/outdoor")}>
              VIEW ALL →
            </button> */}
          </div>
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div
        className="card large"
        style={{ backgroundImage: `url(${industrial})` }}
      >
        <div className="overlay">
          {/* <h2>Industrial & Commercial</h2>
          <p>Air Coolers</p>
          <button onClick={() => navigate("/category/industrial")}>
            VIEW ALL →
          </button> */}

          {/* <div className="gst-badge">
            <h3>18%</h3>
            <span>GST Benefits</span>
          </div> */}
        </div>
      </div>

    </div>
  );
};

export default CoolingCategories;
