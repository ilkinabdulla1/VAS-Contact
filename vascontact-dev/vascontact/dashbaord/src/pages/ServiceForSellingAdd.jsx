import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import api from '../api';

const ServiceForSellingAdd = () => {
  const navigate = useNavigate();

  const [row, setRow] = useState("");
  const [image, setImage] = useState(null);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");
  const [miniDesc, setMiniDesc] = useState("");
  const [serviceForSellingApi, setServiceForSellingApi] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("row", row);
    formData.append("image", image);
    formData.append("title", title);
    formData.append("price", price);
    formData.append("desc", desc);
    formData.append("miniDesc", miniDesc);

    if (serviceForSellingApi.length !== 0) {
      const rowDefine = serviceForSellingApi.find((item) => item.row == row);
      if (rowDefine !== undefined) {
        Swal.fire("The current queue is full !");
      } else {
        const response = async () => {
          await api
            .post("/admin/serviceForSelling", formData)
            .catch(() => {
              Swal.fire("Check the accuracy of the information !");
            })
            .then((res) => {
              if (res.data.status == "success") {
                navigate("/serviceforselling");
              }
            });
        };
        response();
      }
    }
  };

  useEffect(() => {
    api
      .get("/admin/serviceForSelling")
      .then((response) => {
        setServiceForSellingApi(response.data.data);
      })
      .catch(() => {
        setServiceForSellingApi(false);
      });
  }, []);
  const handleImageUpload = (event) => {
    const selectedImage = event.target.files[0];
    setImage(selectedImage);
  };

  return (
    <section className="addProductPage">
      <form onSubmit={handleSubmit} method="post">
        <div className="head py-2">
          <h3>Add Service For Selling</h3>
        </div>

        <div className="inputs-main-box py-2">
          <div
            className="d-flex justify-content-center"
            style={{ width: "100%" }}
          >
            {image && (
              <img
                src={URL.createObjectURL(image)}
                width={350}
                height={150}
                alt="Selected"
              />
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
                placeholder={`The last row of banners: ${
                  serviceForSellingApi.length === 0
                    ? ""
                    : serviceForSellingApi.length
                }`}
                min={0}
                onChange={(e) => setRow(e.target.value)}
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
                type="text"
                name=""
                id=""
                placeholder=""
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
          </div>

          <div className="input-item">
            <span className="input-type">
              Price <i className="fa-solid fa-star-of-life"></i>
            </span>

            <div className="input-container">
              <input
                className="text-input"
                type="number"
                name=""
                id=""
                placeholder=""
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
          </div>

          <div className="input-item">
            <span className="input-type">
              Description <i className="fa-solid fa-star-of-life"></i>
            </span>

            <div className="input-container">
              <input
                className="text-input"
                type="text"
                name=""
                id=""
                placeholder=""
                onChange={(e) => setDesc(e.target.value)}
              />
            </div>
          </div>

          <div className="input-item">
            <span className="input-type">
              Mini description <i className="fa-solid fa-star-of-life"></i>
            </span>

            <div className="input-container">
              <input
                className="text-input"
                type="text"
                name=""
                id=""
                placeholder=""
                onChange={(e) => setMiniDesc(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="btn-box">
          <button type="submit" className="add-btn">
            Add{" "}
          </button>
        </div>
      </form>
    </section>
  );
};

export default ServiceForSellingAdd;
