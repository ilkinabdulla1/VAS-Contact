import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Service from "./pages/Service";
import Gallery from "./pages/Gallery";
import Partner from "./pages/Partner";
import Contact from "./pages/Contact";
import NotFoundPage from "./pages/NotFoundPage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Privacy from "./pages/legal/Privacy";
import TermsServices from "./pages/legal/TermsServices";
import TermsUse from "./pages/legal/TermsUse";
import Refund from "./pages/legal/Refund";
import WebUse from "./pages/legal/WebUse";
import Services from "./pages/selling/Services";
import Register from "./pages/selling/Register";
import Login from "./pages/selling/Login";
import Account from "./pages/selling/Account";
import OrderList from "./pages/selling/OrderList";
import OrderDetails from "./pages/selling/OrderDetails";
import PaymentTerm from "./pages/selling/PaymentTerm";
import Checkout from "./pages/selling/Checkout";
import ServiceDetails from "./pages/selling/ServiceDetails";
import PrivateRoute from "./utils/PrivateRoute";
import ForgotPassword from "./pages/selling/ForgotPassword";
import ChangePassword from "./pages/selling/ChangePassword";
import Faq from "./pages/Faq";
import ResetPassword from "./pages/selling/ResetPassword";
import Basket from "./pages/Basket";

const Router = () => {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/home" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/faq" element={<Faq />}></Route>
          <Route path="/service" element={<Service />}></Route>
          <Route path="/gallery" element={<Gallery />}></Route>
          <Route path="/partner" element={<Partner />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/privacy-policy" element={<Privacy />}></Route>
          <Route path="/terms-service" element={<TermsServices />}></Route>
          <Route path="/terms-use" element={<TermsUse />}></Route>
          <Route path="/refund-policy" element={<Refund />}></Route>
          <Route path="/web-terms-use" element={<WebUse />}></Route>

          <Route path="/buyservice" element={<Services />}></Route>
          <Route path="/buyservice/:slug" element={<ServiceDetails />}></Route>
          <Route path="/register" element={<Register />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/forgotpassword" element={<ForgotPassword />}></Route>
          <Route path="/resetpassword/:resetToken" element={<ResetPassword />}></Route>
  
          <Route element={<PrivateRoute />}>
          <Route path="/checkout/:slug" element={<Checkout />}></Route>
          <Route path="/checkout" element={<Checkout />}></Route>
          <Route path="/account/:id" element={<Account />}></Route>
          <Route path="/changepassword/:id" element={<ChangePassword />}></Route>
          <Route path="/account/order/:id" element={<OrderList />}></Route>
          <Route path="/account/orderdetail/:id" element={<OrderDetails />}></Route>
          <Route path="/account/payment-term" element={<PaymentTerm />}></Route>

          
          </Route>

          <Route path="/basket" element={<Basket />}></Route>
          <Route path="*" element={<NotFoundPage />}></Route>
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
};

export default Router;
