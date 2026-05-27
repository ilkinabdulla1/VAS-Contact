import "../../node_modules/slick-carousel/slick/slick.css"; 
import "../../node_modules/slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { ApiEndPointContext } from "../context/ApiEndPointContext";
const SlickSlider = () => {
  const { apiEndPoint, headers } = useContext(ApiEndPointContext);
    const settings = {
      autoplay: true,
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 1,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              autoplay: true,
              slidesToShow: 3,
              slidesToScroll: 3,
              speed: 500,
              infinite: true,
              dots: true
            }
          },
          {
            breakpoint: 600,
            settings: {
              autoplay: true,
              slidesToShow: 2,
              slidesToScroll: 2,
              speed: 500,
              infinite: true,
              dots: true
            }
          },
          {
            breakpoint: 480,
            settings: {
              autoplay: true,
              slidesToShow: 2,
              slidesToScroll: 2,
              speed: 500,
              infinite: true,
              dots: true
            }
          }]
      };
      const [partner,setPartner] = useState<any[]>([]);
      useEffect(() => {
        axios.get(`${apiEndPoint}/partner`, { headers })
        .then(res => {
          setPartner(res.data.data);
        });
    }, []); 
  return (
    <div>
    <h2 className="text-center text-light b-500"> Partners</h2>
    <p className="text-light text-center  my-3">We offer a wide range of services to make your visa and immigration <br /> process hassle-free</p>
    <Slider {...settings}>
    {partner.map((item:any,index:number)=>(
      <div key={index}>
        <img style={{objectFit:"contain"}} width={150} height={150} src={item.image} alt="err" />
      </div>
      ))}
      
    </Slider>
  </div>

  )
}

export default SlickSlider