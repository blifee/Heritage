import { useNavigate } from "react-router-dom";
import "./TankCapacity.css";

const TankCapacity = () => {
  const navigate = useNavigate();

  return (
    <section className="tank-section">
      <h2 className="tank-title">Shop By Tank Capacity</h2>

      <div className="tank-wrapper">
        {/* Below 70 */}
        <div
          className="tank-card"
          style={{ backgroundImage: "url(/src/images/tank.png)" }}
        >
          <div className="tank-content">
            <h3>Below 70 Litres</h3>
            <button onClick={() => navigate("/below-70")}>
              VIEW ALL →
            </button>
          </div>
        </div>

        {/* Above 70 */}
        <div
          className="tank-card"
          style={{ backgroundImage: "url(/src/images/tank2.png)" }}
        >
          <div className="tank-content">
            <h3>Above 70 Litres</h3>
            <button onClick={() => navigate("/above-70")}>
              VIEW ALL →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TankCapacity;
