import { Route, Routes } from "react-router-dom";
import Mainsetting from "./pages/Mainsetting";
import ContactSetting from "./pages/ContactSetting";
import Faq from "./pages/Faq";
import About from "./pages/About";
import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";
import Banner from "./pages/Banner";
import FaqAdd from "./pages/FaqAdd";
import FaqEdit from "./pages/FaqEdit";
import BannerControlAdd from "./pages/BannerAdd";
import BannerEdit from "./pages/BannerEdit";
import Service from "./pages/Service";
import ServiceAdd from "./pages/ServiceAdd";
import ServiceEdit from "./pages/ServiceEdit";
import Partner from "./pages/Partner";
import PartnerAdd from "./pages/PartnerAdd";
import PartnerEdit from "./pages/PartnerEdit";
import Galery from "./pages/Galery";
import GaleryAdd from "./pages/GaleryAdd";
import GaleryEdit from "./pages/GaleryEdit";
import Count from "./pages/Count";
import CountAdd from "./pages/CountAdd";
import CountEdit from "./pages/CountEdit";
import Orders from "./pages/Orders";
import OrdersDetails from "./pages/OrdersDetails";
import Users from "./pages/Users";
import ServiceForSelling from "./pages/ServiceForSelling";
import ServiceForSellingAdd from "./pages/ServiceForSellingAdd";
import ServiceForSellingEdit from "./pages/ServiceForSellingEdit";
import UserDetails from "./pages/UserDetails";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Orders />} />
      <Route path="/mainsetting" element={<Mainsetting />} />
      <Route path="/contactsetting" element={<ContactSetting />} />

      <Route path="/faq" element={<Faq />} />
      <Route path="/faqcontrol/add" element={<FaqAdd />} />
      <Route path="/faqcontroledit/:id" element={<FaqEdit />} />

      <Route path="/faq" element={<Faq />} />
      <Route path="/faqcontrol/add" element={<FaqAdd />} />
      <Route path="/faqcontroledit/:id" element={<FaqEdit />} />

      <Route path="/about" element={<About />} />

      <Route path="/banner" element={<Banner />} />
      <Route path="/bannercontrol/add" element={<BannerControlAdd />} />
      <Route path="/banner/:id" element={<BannerEdit />} />

      <Route path="/service" element={<Service />} />
      <Route path="/servicecontrol/add" element={<ServiceAdd />} />
      <Route path="/service/:id" element={<ServiceEdit />} />

      <Route path="/count" element={<Count />} />
      <Route path="/countcontrol/add" element={<CountAdd />} />
      <Route path="/count/:id" element={<CountEdit />} />
 
      <Route path="/partner" element={<Partner />} />
      <Route path="/partnercontrol/add" element={<PartnerAdd />} />
      <Route path="/partner/:id" element={<PartnerEdit />} />

      <Route path="/galery" element={<Galery />} />
      <Route path="/galerycontrol/add" element={<GaleryAdd />} />
      <Route path="/galery/:id" element={<GaleryEdit />} />

      <Route path="/serviceforselling" element={<ServiceForSelling />} />
      <Route path="/serviceforselling/add" element={<ServiceForSellingAdd />} />
      <Route path="/serviceforselling/:id" element={<ServiceForSellingEdit />} />

      <Route path="/order" element={<Orders />} />
      <Route path='/orders/:id' element={<OrdersDetails />}></Route>


      <Route path="/user" element={<Users />} />
      <Route path="/user/:id" element={<UserDetails />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default Router;
