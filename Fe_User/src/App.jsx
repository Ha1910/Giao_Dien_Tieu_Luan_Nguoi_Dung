import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";             // Trang chủ khi chưa login
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Login";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import Profile from "./pages/Auth/Profile";
import VerifyOTP from "./pages/Auth/Profile";
import ResetPassword from "./pages/Auth/ResetPassword";
// Trang chủ sau khi login
import Header from "./components/layout/Header";
import MovieList from "./components/Movie/MovieList";
import MovieDetail from "./components/Movie/MovieDetail";
import MovieSearch from "./components/Movie/MovieSearch";
import ComboList from "./pages/Combo/ComboList";
import ComboCard from "./components/Combo/ComboCard";
import InputField from "./components/Login/InputField";
import SelectShowtime from "./components/ShowTime/SelectShowtime";
import BookTicket from "./components/Ticket/BookTicket";



function App() {
  return (

    <BrowserRouter>
      <Routes>
        {/* Trang chủ (guest) */}
        <Route path="/" element={<Home />} />
        <Route path="/header" element={<Header></Header>}></Route>
        <Route path="/movielist" element={<MovieList></MovieList>}></Route>
        <Route path="/movies/:id" element={<MovieDetail></MovieDetail>} />
        <Route path="/search" element={<MovieSearch></MovieSearch>} />
        <Route path="/dat-combo" element={<ComboList></ComboList>} />
        <Route path="/combocard" element={<ComboCard></ComboCard>} />
        <Route path="/select-showtime/:id" element={<SelectShowtime></SelectShowtime>} />
        <Route path="/bookticket/:id" element={<BookTicket></BookTicket>} />
        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/input-file" element={<InputField></InputField>} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* User */}

        <Route path="/profile" element={<Profile />} />


        {/* Products */}

      </Routes>
    </BrowserRouter>

  );
}

export default App;
