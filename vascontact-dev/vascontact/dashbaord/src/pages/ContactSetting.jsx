import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { ClockLoader } from "react-spinners";
import api from '../api';


const ContactSetting = () => {

  const [loading , setLoading] = useState(true);
  const [error , setError] = useState(null);

  const [address,setAddress] = useState();
  const [phone,setPhone] = useState();
  const [email,setEmail] = useState();
  const [facebook,setFacebook] = useState();
  const [instagram,setInstagram] = useState();
  const [linkedin,setLinkedin] = useState();


  useEffect(()=>{
    api
    .get("/admin/contactSetting")
    .then(res=>{
      setLoading(false);
      const data = res.data.contactSetting[0];
      setAddress(data.address);
      setPhone(data.phone);
      setEmail(data.email);
      setFacebook(data.facebook);
      setInstagram(data.instagram);
      setLinkedin(data.linkedin);
    })
    .catch(()=>{
      setLoading(false);
      setError(true);
    })
  },[])


  const EditContactSetting = async (e)=>{
    e.preventDefault();

    await api
    .put("/admin/contactSetting/65687fc63137c21515a71872",{
      "address": address ,
      "email": email,
      "facebook": facebook,
      "instagram": instagram,
      "linkedin": linkedin,
      "phone": phone,
    })
    .then(res=>{
        if(res.data.status === "success"){
          window.location.reload();
        }
    })
    .catch(()=>{
      setLoading(false);
      setError(true);
      Swal.fire("Not properly edited");
    })
  }




  return (
    <section className='formPage'>
        <div className="head py-2">
          <h3>Contact information</h3>
        </div>

        {
          loading ?
          <div className="container">
                    <div
                    className="row justify-content-center align-items-center"
                    style={{ height: "75vh" }}
                    >
                    <div className="col-2">
                        <ClockLoader
                        color={"#6FFFC2"}
                        loading={loading}
                        size={70}
                        />
                    </div>
                    </div>
                </div>

                : error ? (
                    <h3 className="api-information-text text-center text-white py-5 my-5 free_input_eror">Error loading data!!!</h3>
                )

                :

                <form onSubmit={EditContactSetting}  >

                  <div className="inputs-main-box py-2">
                    <div className="input-item">
                      <span className='input-type'>Address <i className="fa-solid fa-star-of-life"></i></span>
                      <div className="input-container">
                        <input className='text-input' type="text" name="" id="" defaultValue={address} placeholder='Ünvan' onChange={(e)=>{setAddress(e.target.value)}}
                        />
                      </div>
                    </div>

                    <div className="input-item">
                      <span className='input-type'> Phone Number <i className="fa-solid fa-star-of-life"></i></span>

                      <div className="input-container">
                        <input className='text-input num-arrow-hidden' defaultValue={phone}  type="text" name="" id="" onChange={(e)=>{setPhone(e.target.value)}}
                          placeholder='Telefon' min={0} />
                      </div>
                    </div>

                    <div className="input-item">
                      <span className='input-type'>Email <i className="fa-solid fa-star-of-life"></i></span>

                      <div className="input-container">
                        <input className='text-input num-arrow-hidden' defaultValue={email}  type="email" name="" id="" onChange={(e)=>{setEmail(e.target.value)}}
                          placeholder='Email' min={0} />
                      </div>
                    </div>

                    <div className="input-item">
                      <span className='input-type'>Facebook <i className="fa-solid fa-star-of-life"></i></span>

                      <div className="input-container">
                        <input className='text-input num-arrow-hidden' defaultValue={facebook}  type="text" name="" id="" onChange={(e)=>{setFacebook(e.target.value)}}
                          placeholder='Facebook' min={0} />
                      </div>
                    </div>

                    <div className="input-item">
                      <span className='input-type'>Instagram <i className="fa-solid fa-star-of-life"></i></span>

                      <div className="input-container">
                        <input className='text-input num-arrow-hidden' defaultValue={instagram}  type="text" name="" id="" onChange={(e)=>{setInstagram(e.target.value)}}
                          placeholder='İnstagram' min={0} />
                      </div>
                    </div>

                    <div className="input-item">
                      <span className='input-type'>Linkedin <i className="fa-solid fa-star-of-life"></i></span>

                      <div className="input-container">
                        <input className='text-input num-arrow-hidden' defaultValue={linkedin} type="text" name="" id="" onChange={(e)=>{setLinkedin(e.target.value)}}
                          placeholder='Linkedin' min={0} />
                      </div>
                    </div>


                  </div>
                  <div className="btn-box">
                    <button type='submit' className='add-btn'>Edit</button>
                  </div>
                </form>

        }
    </section >
  )
}
export default ContactSetting;
