import { useEffect, useState } from "react";
import { ClockLoader } from "react-spinners";
import api from '../api';

const Mainsetting = () => {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const [logoPhoto, setLogoPhoto] = useState(null);
  const [currentData, setCurrentData] = useState([]);
  const [updatedData, setUpdatedData] = useState({});
  const [id, setId] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    if (logoPhoto) {
      formData.append("logoPhoto", logoPhoto);
    }
    formData.append("title", updatedData.title);
    formData.append("seoKeywords", updatedData.seoKeywords);
    formData.append("author", updatedData.author);
    formData.append("description", updatedData.description);

    await api
      .put(`/admin/mainSetting/${id}`, formData)
      .then((res) => {
        setLoading(false);
        if (res.data.status == "success") {
          window.location.reload();
        }
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  };

  useEffect(() => {
    api
      .get("/admin/mainSetting")
      .then((res) => {
        setLoading(false);
        const thisProduct = res.data.data[0];
        setCurrentData(thisProduct);
        setUpdatedData(thisProduct);
        setId(res.data.data[0]._id);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  }, []);

  const handleImageUpload = (event) => {
    const selectedImage = event.target.files[0];
    setLogoPhoto(selectedImage);
  };

  return (
    <section className="formPage">
      <div className="head py-2">
        <h3>Main Settings</h3>
      </div>

      {loading ? (
        <div className="container">
          <div
            className="row justify-content-center align-items-center"
            style={{ height: "75vh" }}
          >
            <div className="col-2">
              <ClockLoader color={"#6FFFC2"} loading={loading} size={70} />
            </div>
          </div>
        </div>
      ) : error ? (
        <h3 className="api-information-text text-center text-white py-5 my-5 free_input_eror">
          Error loading data!!!
        </h3>
      ) : (
        <form onSubmit={handleSubmit} method="put">
          <div className="inputs-main-box py-2">
            <div className="text-center w-100">
              {logoPhoto ? (
                <img
                  src={URL.createObjectURL(logoPhoto)}
                  alt="Selected Image for Upload"
                  width={150}
                  height={150}
                />
              ) : (
                currentData.logoPhoto && (
                  <img
                    src={currentData.logoPhoto}
                    width={200}
                    alt={`Current Image of Slider ${currentData.title}`}
                  />
                )
              )}
            </div>
            <div className="input-item">
              <span className="input-type">
                Logo Photo <i className="fa-solid fa-star-of-life"></i>
              </span>
              <div className=" input-container">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="form-control text-input"
                  id="exampleInputPassword1"
                />
              </div>
            </div>

            <div className="input-item">
              <span className="input-type">
              Site Name <i className="fa-solid fa-star-of-life"></i>
              </span>

              <div className="input-container">
                <input
                  className="text-input"
                  defaultValue={currentData.title}
                  onChange={(e) => (updatedData.title = e.target.value)}
                  type="text"
                  name=""
                  id=""
                  placeholder="Site Name"
                />
              </div>
            </div>

            <div className="input-item">
              <span className="input-type">
                Site Keywords (SEO)
                <i className="fa-solid fa-star-of-life"></i>
              </span>

              <div className="input-container">
                <input
                  className="text-input num-arrow-hidden"
                  type="text"
                  name=""
                  id=""
                  defaultValue={currentData.seoKeywords}
                  onChange={(e) => (updatedData.seoKeywords = e.target.value)}
                  placeholder="Saytın Açar Kəlimələri (SEO"
                  min={0}
                />
              </div>
            </div>

            <div className="input-item">
              <span className="input-type">
              Site Builder (SEO)
                <i className="fa-solid fa-star-of-life"></i>
              </span>

              <div className="input-container">
                <input
                disabled
                  className="text-input num-arrow-hidden"
                  type="text"
                  name=""
                  id=""
                  defaultValue={currentData.author}
                  onChange={(e) => (updatedData.author = e.target.value)}
                  placeholder="Saytın Qurucusu (SEO)"
                  min={0}
                />
              </div>
            </div>

            <div className="input-item">
              <span className="input-type">
              Site Description<i className="fa-solid fa-star-of-life"></i>
              </span>
              <div className="input-container">
                <textarea
                  className="text-input"
                  defaultValue={currentData.description}
                  onChange={(e) => (updatedData.description = e.target.value)}
                  name=""
                  id=""
                  cols="74"
                  rows="10"
                ></textarea>
              </div>
            </div>
          </div>
          <div className="btn-box">
            <button type="submit" className="add-btn">
              Edit
            </button>
          </div>
        </form>
      )}
    </section>
  );
};
export default Mainsetting;
