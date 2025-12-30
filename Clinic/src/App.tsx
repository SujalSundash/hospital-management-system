import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import { Route, Routes } from "react-router-dom";
import About from "./Components/About/about";
import OurDoctor from "./Components/OurDoctor/OurDoctor";
import AppointmentForm from "./Components/Appointment/Appointment";
import OutpatientSurgery from "./Components/OutpatientSurgery/OutpatientSurgery";
import CardiacClinic from "./Components/OutpatientSurgery/CardiacClinic";
import NewsPage from "./Components/News/NewsPage";
import Shop from "./Components/Shop/Shop";
import Contact from "./Components/Contact/Contact";
import BlogShortcode from "./Components/BlogShortcode/BlogShortcode";
import Embedded from "./Components/Embedded/Embedded";
import NoticeBox from "./Components/NoticeBox/NoticeBox";
import ButtonsIcons from "./Components/Buttons&Icons/Buttons&Icons";
import Client from "./Components/Client/Client";
import FeaturedBlocks from "./Components/FeaturedBlocks/FeaturedBlocks";
import Gynaecological from "./Components/OutpatientSurgery/GyClinic";
import Timetable from "./Components/Timetable/Timetable";
import SocialSharing from "./Components/SocialSharing/SocialSharing";
import Gallery from "./Components/Gallery/Gallery";
import ProjectSlider from "./Components/ProjectSlider/ProjectSlider";
import SpecialHeadings from "./Components/SpecialHeadings/SpecialHeadings";
import ProgressBar from "./Components/ProgressBar/ProgressBar";
import GoogleMap from "./Components/GoogleMap/GoogleMap";
import PricingTable from "./Components/PricingTable/PricingTable";
import Table from "./Components/Table/Table";
import Custom from "./Components/Custom/Custom";
import Images from "./Components/Images/Images";
import Sidebars from "./Components/Sidebars/Sidebars";
import IconLists from "./Components/IconLists/IconLists";
import Quotes from "./Components/Quotes/Quotes";
import Accordions from "./Components/Accordions/Accordions";
import StandardBlog from "./Components/StandardBlog/StandardBlog";
import MasonryBlog from "./Components/MasonryBlog/MasonryBlog";
import LargeGap from "./Components/LargeGap/LargeGap";
import NoGap from "./Components/NoGap/NoGap";
import PixelGap from "./Components/1PixelGap/1PixelGap";
import Large from "./Components/Masonry/Large";
import Horizontal from "./Components/Profiles/Horizontal";
import Vertical from "./Components/Profiles/Vertical";
import Home from "./Components/Home/Home";
import DDepartment from "./Components/departmentss/department";
import Schedule from "./Components/Timetable/Timetable";
import ContactForm from "./Components/ContactForm/ContactForm";
import Book from "./Components/Book/book";
import Login from "./Components/Login/Login";
import VerifyAccount from "./Components/VerifyAccount.tsx/VerifyAccount";
import NewsOffice from "./Components/New/News";
import Register from "./Components/Register/Register";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/ourDoctor" element={<OurDoctor />} />
        <Route path="Appointments" element={<AppointmentForm />} />
        <Route path="Surgery" element={<OutpatientSurgery />} />
        <Route path="ButtonsIcons" element={<ButtonsIcons />} />
        <Route path="Cardiaclinic" element={<CardiacClinic />} />
        <Route path="Contact" element={<Contact />} />
        <Route path="Shortcode" element={<BlogShortcode />} />
        <Route path="Embedded" element={<Embedded />} />
        <Route path="NoticeBox" element={<NoticeBox />} />
        <Route path="/FeaturedBlocks" element={<FeaturedBlocks />} />
        <Route path="Appointments" element={<AppointmentForm />} />
        <Route path="/NewsPage" element={<NewsPage />} />
        <Route path="/Shop" element={<Shop />} />
        <Route path="/Client" element={<Client />} />
        <Route path="/Gynaecological" element={<Gynaecological />} />
        <Route path="/Timetable" element={<Timetable />} />
        <Route path="/SocialSharing" element={<SocialSharing />} />
        <Route path="/Gallery" element={<Gallery />} />
        <Route path="/ProjectSlider" element={<ProjectSlider />} />
        <Route path="/SpecialHeadings" element={<SpecialHeadings />} />
        <Route path="/ProgressBar" element={<ProgressBar />} />
        <Route path="/GoogleMap" element={<GoogleMap />} />
        <Route path="/PricingTable" element={<PricingTable />} />
        <Route path="/Table" element={<Table />} />
        <Route path="/Custom" element={<Custom />} />
        <Route path="/Horizontal" element={<Horizontal />} />
        <Route path="/Images" element={<Images />} />
        <Route path="/Sidebars" element={<Sidebars />} />
        <Route path="/IconLists" element={<IconLists />} />
        <Route path="/Quotes" element={<Quotes />} />
        <Route path="/Accordions" element={<Accordions />} />
        <Route path="/StandardBlog" element={<StandardBlog />} />
        <Route path="/MasonryBlog" element={<MasonryBlog />} />
        <Route path="/largeGap" element={<LargeGap />} />
        <Route path="/NoGap" element={<NoGap />} />
        <Route path="/PixelGap" element={<PixelGap />} />
        <Route path="/Large" element={<Large />} />
        <Route path="/Vertical" element={<Vertical />} />
        <Route path="/department" element={<DDepartment />} />
        <Route path="/Schedule" element={<Schedule />} />
        <Route path="/ContactForm" element={<ContactForm />} />
        <Route path="/Book " element={<Book />} />
        <Route path ="/verify/:token" element={<VerifyAccount/>}/>
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register/>}/>
        <Route path="/verify/:token" element={<VerifyAccount />} />
        <Route path="/NewsOffice" element={<NewsOffice />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
