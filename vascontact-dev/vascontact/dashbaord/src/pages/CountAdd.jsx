import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import api from '../api';

const CountAdd = () => {
  const [row, setRow] = useState("");
  const [title, setTitle] = useState("");
  const [count, setCount] = useState("");

  const [countApi, setCountApi] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (countApi.length !== 0) {
      const rowDefine = countApi.find((item) => item.row == row);
      if (rowDefine !== undefined) {
        Swal.fire("The current queue is full !");
      } else {
        await api
          .post(
            "/admin/count",
            {
              row: row,
              title: title,
              count: count,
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
      .get("/admin/count")
      .then((response) => {
        setCountApi(response.data.count);
      })
      .catch(() => {
        setCountApi(false);
      });
  }, []);

  return (
    <section className="addProductPage">
      <form onSubmit={handleSubmit} method="post">
        <div className="head py-2">
          <h3>Add Count</h3>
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
              Count <i className="fa-solid fa-star-of-life"></i>
            </span>

            <div className="input-container">
              <input
                className="text-input"
                type="number"
                name=""
                id=""
                placeholder=""
                onChange={(e) => setCount(e.target.value)}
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
                  countApi.length === 0 ? "" : countApi.length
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

export default CountAdd;
