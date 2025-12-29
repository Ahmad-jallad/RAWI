import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CourseIntro from "./pages/CourseIntro";
import CoursePlayer from "./pages/CoursePlayer";
import InstructorLanding from "./pages/instructor/Index";
import InstructorDashboard from "./pages/instructor/Dashboard";
import CoursePlan from "@/pages/instructor/course/CoursePlan";
import CourseStructure from "@/pages/instructor/course/CourseStructure";
import CourseCurriculum from "@/pages/instructor/course/CourseCurriculum";
import CourseLandingPage from "@/pages/instructor/course/CourseLandingPage";
import PricingPromotionsPage from "@/pages/instructor/course/PricingPromotionsPage";
import CourseMessagesPage from "@/pages/instructor/course/CourseMessagesPage";

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/courses" element={<Courses />} /> */}
        <Route path="/dashboard" element={<Dashboard />} />
        {/* <Route path="/about" element={<About />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/courses/:id" element={<CourseIntro />} />
        <Route path="/courses/:id/watch" element={<CoursePlayer />} />

        <Route path="/instructor" element={<InstructorLanding />} />   {/* 👈 */}
        <Route path="/instructor/dashboard" element={<InstructorDashboard />} />
        <Route path="/instructor/course/new" element={<CoursePlan />} />
        <Route path="/instructor/course/structure" element={<CourseStructure />} />
        <Route path="/instructor/course/curriculum" element={<CourseCurriculum />} />
        <Route path="/instructor/course/landing" element={<CourseLandingPage />} />
        <Route path="/instructor/course/pricing" element={<PricingPromotionsPage />} />
        <Route path="/instructor/course/messages" element={<CourseMessagesPage />} />


      {/* Later:
      <Route path="/instructor/email" element={<EmailOnboarding />} />
      <Route path="/instructor/courses" element={<InstructorCourses />} />
      */}

      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
