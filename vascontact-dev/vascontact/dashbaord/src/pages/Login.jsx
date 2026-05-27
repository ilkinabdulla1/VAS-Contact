import  {  useState } from 'react'
import Swal from 'sweetalert2';
import api from '../api';


const LoginPage = () => {
    const date = new Date();

    const currentYear = date.getFullYear();

    const [passVisibility, setPassVisibility] = useState('show');


    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [checkbox, setCheckBox] = useState(false);


    const formSubmit = async (e) => {
        e.preventDefault()

        if (checkbox === true) {

            await api.post("/auth/login", {
                email: email,
                password: pass
            })
                .then(response => {
                    localStorage.setItem('token', response.data);
                    localStorage.setItem("loginTime", date.getTime())
                    window.location.reload();
                })
                .catch(error => {
                    Swal.fire('Email və ya parol yanlışdır !')
                });

        } else {
            Swal.fire('Gizlilik siyasətini qəbul edin !')
        }



    }

    return (
        <section className='login-page'>
            <div className="login-container">
                <div className="row login-row">
                    <div className="col-12 col-sm-12 col-md-6 col-left">
                        <div className="login-info">
                            <div className="head-images">
                                <img src="https://dashboard.webluna.az/cdn/img/star1.png" alt="" />
                                <img className='logo' src="https://webluna.az/cdn/webluna/photo/logo.png" alt="" />
                                <img src="https://dashboard.webluna.az/cdn/img/star2.png" alt="" />
                            </div>

                            <div className="text-container">
                                <div className="text-box">
                                    <h3 className='welcome'>Webluna Panelə Xoş Gəldiniz !</h3>
                                    <p>Bu giriş səhifəsi yanlız Webluna Panelə abunə olan müştərilər üçündür. Əgər sizin abunəliyiniz yoxdursa öz layihənizi sifariş edə bilərsiz. Qeyd: Email və şifrənizi 3dəfə yanlış yazdığınız zaman səhifə avtomatik bloklanacaq. Bu halda müştəri xidmətlərinə müraciət etməyiniz xahiş olunur.</p>

                                    <p>Siz hələdə abunə deyilsiz?</p>
                                    <a target='_blank' href="https://webluna.org/">
                                    <button className='subscribe-btn'>Abunə ol!</button>
                                    </a>
                                </div>
                            </div>

                            <div className="end-starts-box">
                                <img src="https://dashboard.webluna.az/cdn/img/star3.png" alt="" />
                            </div>
                        </div>
                    </div>


                    <div className="col-12 col-sm-12 col-md-6">
                        <div className="login-inputs py-3">

                            <div className="enter-box">
                                <h4 className='text-center py-2'>Giriş</h4>
                                <img className='img-left' src="https://dashboard.webluna.az/cdn/img/star_left.png" alt="" />
                                <img className='img-right' src="https://dashboard.webluna.az/cdn/img/star_right.png" alt="" />
                            </div>

                            <div className="inputs-container">
                                <div className="inputs-box">

                                    <form onSubmit={formSubmit}>

                                        <div className="input-group">
                                            <span className="input-group-text" id="basic-addon1">
                                                <i className="fa-regular fa-envelope"></i>
                                            </span>
                                            <input type="text" className="form-control" placeholder="Email" onChange={(e) => setEmail(e.currentTarget.value)} />
                                        </div>

                                        <div className="input-group mb-3">
                                            <span className="input-group-text">
                                                <i className="fa-solid fa-lock"></i>
                                            </span>

                                            <input type={`${passVisibility === "hide" ? "text" : "password"}`} className="form-control" placeholder='Şifrə'
                                                onChange={(e) => setPass(e.currentTarget.value)}
                                            />

                                            <span className="password-visibilty  input-group-text" onClick={() => {
                                                if (passVisibility === "show") {
                                                    setPassVisibility("hide");
                                                }
                                                if (passVisibility === "hide") {
                                                    setPassVisibility("show")
                                                }
                                            }}>
                                                <i className={`fa-regular fa-eye${passVisibility === "hide" ? "-slash" : ""}`}></i>
                                            </span>
                                        </div>

                                        <div className="accept-rights">
                                            <input type="checkbox" name="" id="" defaultChecked={checkbox}
                                                onClick={() => {
                                                    if (checkbox === true) {
                                                        setCheckBox(false);
                                                    } else {
                                                        setCheckBox(true)
                                                    }
                                                }}
                                            />
                                            <span>Oxudum və şərtləri qəbul edirəm.</span>
                                        </div>

                                        <button type='Submit' className='enter-btn'>Giriş</button>

                                    </form>

                                    <div className="copy-rights">
                                        <p>
                                            ©{currentYear} Copyright <a target='_blank' href="https://webluna.org/"> Webluna Software. </a> Bütün hüquqlar <a target='_blank' href="https://webluna.org/"> Webluna Software </a> tərəfindən qorunur!
                                        </p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default LoginPage
