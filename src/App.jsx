// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import HeroSlider from "./pages/HeroSlider";

// // Pages
// const Home = () => <h2 style={{ padding: "40px" }}>Home Page</h2>;
// const WaterHeaters = () => <h2 style={{ padding: "40px" }}>Water Heaters</h2>;
// const TowerFans = () => <h2 style={{ padding: "40px" }}>Tower Fans</h2>;
// const KitchenFans = () => <h2 style={{ padding: "40px" }}>Kitchen Cooling Fans</h2>;
// const AirCoolers = () => <h2 style={{ padding: "40px" }}>Air Coolers</h2>;
// const Cart = () => <h2 style={{ padding: "40px" }}>Cart Page</h2>;
// const Account = () => <h2 style={{ padding: "40px" }}>My Account</h2>;
// const Support = () => <h2 style={{ padding: "40px" }}>Support Page</h2>;
// const Location = () => <h2 style={{ padding: "40px" }}>Store Locator</h2>;

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Routes>
//         <Route path="/HeroSlider" element={<HeroSlider/>} />
//         {/* <Route path="/" element={<HeroSlider/>} /> */}
//         {/* <Route path="/" element={<Home />} />
//         <Route path="/water-heaters" element={<WaterHeaters />} />
//         <Route path="/tower-fans" element={<TowerFans />} />
//         <Route path="/kitchen-fans" element={<KitchenFans />} />
//         <Route path="/air-coolers" element={<AirCoolers />} />
//         <Route path="/cart" element={<Cart />} />
//         <Route path="/account" element={<Account />} />
//         <Route path="/support" element={<Support />} />
//         <Route path="/location" element={<Location />} /> */}
//       </Routes>
//     </>
//   );
// }

// export default App;
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSlider from "./pages/HeroSlider";
import ExploreRange from "./pages/ExploreRange";
import ProductGrid from "./pages/ProductGrid";
import ProductDetails from "./pages/ProductDetails";
import CoolersCarousel from "./pages/CoolersCarousel";
import CoolingCategories from "./pages/CoolingCategories";
import TankCapacity from "./pages/TankCapacity";
import FindMyCooler from "./pages/FindMyCooler";
import Footer from "./components/Footer";

const HomePage = () => (
  <>
    <HeroSlider />
    <ExploreRange />
    <CoolersCarousel/>
    <CoolingCategories/>
    <TankCapacity/>
    <FindMyCooler/>
  </>
);

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/hero-slider" element={<HeroSlider />} />
        <Route path="/explore-range" element={<ExploreRange />} />

        {/* Product Listing Page */}
        <Route path="/products" element={<ProductGrid />} />

        {/* Product Details Page */}
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/CoolersCarousel " element={<CoolersCarousel />} />

        <Route
          path="*"
          element={<h2 style={{ padding: "40px" }}>404 - Page Not Found</h2>}
        />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;
