import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Swal from "sweetalert2";
import api from '../api';

const ServiceEdit = () => {
  const [currentData, setCurrentData] = useState([]);
  const [updatedData, setUpdatedData] = useState({});
  const [image, setImage] = useState(null);
  const [rowIsFull, setRowIsFull] = useState(false);
  const [allService, setAllService] = useState([]);

  const { id } = useParams();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    if (image) {
      formData.append("image", image);
    }
    formData.append("title", updatedData.title);
    formData.append("text", updatedData.text);
    formData.append("row", updatedData.row);

    if (rowIsFull === false) {
      await api.put(`/admin/service/${id}`, formData);
      window.history.back();
    } else {
      Swal.fire("The current queue is full !");
    }
  };

  useEffect(() => {
    api
      .get("/admin/service")
      .then((res) => {
        const thisProduct = res.data.data.find((item) => item._id == id);
        setUpdatedData(thisProduct);
        setCurrentData(thisProduct);
        setAllService(res.data.data);
      });
  }, []);
  const handleImageUpload = (event) => {
    const selectedImage = event.target.files[0];
    setImage(selectedImage);
  };

  return (
    <div>
      <section className="addProductPage">
        <form onSubmit={handleSubmit}>
          <div className="head py-2">
            <h3>Edit Service</h3>
          </div>

          <div className="inputs-main-box py-2">
            <div className="text-center w-100">
              {image ? (
                <img
                  className="img-fluid"
                  src={URL.createObjectURL(image)}
                  alt="Selected Image for Upload"
                  width={150}
                  height={150}
                />
              ) : (
                currentData.image && (
                  <img
                    className="img-fluid"
                    src={currentData.image}
                    width={200}
                    height={200}
                    alt={`Current Image of Slider ${currentData.title}`}
                  />
                )
              )}
            </div>
            <div className="input-item">
              <span className="input-type">
                Image <i className="fa-solid fa-star-of-life"></i>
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
                Row <i className="fa-solid fa-star-of-life"></i>
              </span>

              <div className="input-container">
                <input
                  className="text-input num-arrow-hidden"
                  type="number"
                  name=""
                  id=""
                  placeholder=""
                  min={0}
                  defaultValue={currentData.row}
                  onChange={(e) => {
                    if (
                      allService.find((item) => item.row == e.target.value) ===
                        currentData ||
                      !allService.find((item) => item.row == e.target.value)
                    ) {
                      updatedData.row = e.target.value;
                      setRowIsFull(false);
                    } else {
                      setRowIsFull(true);
                    }
                  }}
                />
                {rowIsFull}
              </div>
            </div>
            <div className="input-item">
              <span className="input-type">
                Title <i className="fa-solid fa-star-of-life"></i>
              </span>

              <div className="input-container">
                <input
                  className="text-input"
                  type="text"
                  name=""
                  id=""
                  placeholder=""
                  defaultValue={currentData.title}
                  onChange={(e) => (updatedData.title = e.target.value)}
                />
              </div>
            </div>

            <div className="input-item">
              <span className="input-type">
                Text<i className="fa-solid fa-star-of-life"></i>
              </span>
              <div className="input-container">
                <textarea
                  className="text-input"
                  defaultValue={currentData.text}
                  onChange={(e) => (updatedData.text = e.target.value)}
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
      </section>
    </div>
  );
};

export default ServiceEdit;
