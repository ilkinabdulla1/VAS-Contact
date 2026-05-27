import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import api from '../api';

const FaqAdd = () => {
  const [row, setRow] = useState("");
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const [faqApi, setFaqApi] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (faqApi.length !== 0) {
      const rowDefine = faqApi.find((item) => item.row == row);
      if (rowDefine !== undefined) {
        Swal.fire("The current queue is full !");
      } else {
        await api
          .post(
            "/admin/faq",
            {
              row: row,
              title: title,
              text: text,
            }
          )
          .catch(() => {
            Swal.fire("Check the accuracy of the information !");
          })
          .then((res) => {
            if (res.data.status == "success") {
              window.history.back();
            }
          });
      }
    }
  };

  useEffect(() => {
    api
      .get("/admin/faq")
      .then((response) => {
        setFaqApi(response.data.faq);
      })
      .catch(() => {
        setFaqApi(false);
      });
  }, []);

  return (
    <section className="addProductPage">
      <form onSubmit={handleSubmit} method="post">
        <div className="head py-2">
          <h3>Add Faq</h3>
        </div>

        <div className="inputs-main-box py-2">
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
              Text <i className="fa-solid fa-star-of-life"></i>
            </span>

            <div className="input-container">
              <input
                className="text-input"
                type="text"
                name=""
                id=""
                placeholder=""
                onChange={(e) => setText(e.target.value)}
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
                placeholder={`Last fag row : ${
                  faqApi.length === 0 ? "" : faqApi.length
                }`}
                min={0}
                onChange={(e) => setRow(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="btn-box">
          <button type="submit" className="add-btn">
            Add
          </button>
        </div>
      </form>
    </section>
  );
};

export default FaqAdd;
