import { useEffect, useState } from "react";
import { ClockLoader } from "react-spinners";
import Swal from 'sweetalert2';
import api from '../api';

const About = () => {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const [image, setImage] = useState();
  const [title,setTitle] = useState();
  const [text,setText] = useState()

  const [currentData, setCurrentData] = useState([]);
  const [id, setId] = useState("");

  useEffect(() => {
    api
      .get("/admin/about")
      .then((res) => {
        setLoading(false);
        setCurrentData(res.data.about[0]);
        setTitle(res.data.about[0].title);
        setText(res.data.about[0].text)
        setId(res.data.about[0]._id);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  }, []);



  const putForm = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    if (image) {
      formData.append("image", image);
    }
    formData.append("title", title);
    formData.append("text", text);

    await api
      .put(`/admin/about/${id}`, formData)
      .then((res) => {
        setLoading(false);
        if (res.data.status == "success") {
          window.location.reload();
        }
      })
      .catch(() => {
        Swal.fire('Not properly edited')
      });
  };



  const handleImageUpload = (event) => {
    const selectedImage = event.target.files[0];
    setImage(selectedImage);
  };

  return (
    <section className="formPage">
      <div className="head py-2">
        <h3>About</h3>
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
        <h2 className="api-information-text text-center text-white py-5 my-5 free_input_eror">
         Error loading data!!!
        </h2>
      ) : (
        <form onSubmit={putForm} method="put">
          <div className="inputs-main-box py-2">
            <div className="text-center w-100">
              {image ? (
                <img
                  src={URL.createObjectURL(image)}
                  alt="Selected Image for Upload"
                  width={150}
                  height={150}
                />
              ) : (
                currentData.image && (
                  <img
                    src={currentData.image}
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
              Title <i className="fa-solid fa-star-of-life"></i>
              </span>

              <div className="input-container">
                <input
                  className="text-input"
                  defaultValue={currentData.title}
                  onChange={(e) => {setTitle(e.target.value)}}
                  type="text"
                  name=""
                  id=""
                  placeholder="Title"
                />
              </div>
            </div>
            <div className="input-item">
              <span className="input-type">
                Text <i className="fa-solid fa-star-of-life"></i>
              </span>
              <div className="input-container">
                <textarea
                  className="text-input"
                  defaultValue={currentData.text}
                  onChange={(e) => {setText(e.target.value)}}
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
export default About;
