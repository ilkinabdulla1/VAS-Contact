import { useEffect, useMemo, useState } from "react";
import { FaSearch, FaChevronRight } from "react-icons/fa";
import { LinkContainer } from "react-router-bootstrap";
import Swal from "sweetalert2";
import { ClockLoader } from "react-spinners";
import api from '../api';

const Count = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [countApi, setCountApi] = useState([]);

  const [fileteredApi, setFilteredApi] = useState([]);

  const [currentPageSearch, setCurrentPageSearch] = useState("");
  const dataLength = countApi.length;
  const [elementPerPage, setElementPerPage] = useState(3);
  const [currentPage, setCurrentPage] = useState(1);
  const [goToPage, setGoToPage] = useState("");
  const buttonCount = Math.ceil(dataLength / elementPerPage);
  const buttons = [];

  for (let i = 0; i < buttonCount; i++) {
    buttons.push(i + 1);
  }

  useMemo(() => {
    setCurrentPage(1);
  }, [elementPerPage]);

  useEffect(() => {
    api
      .get("/admin/count")
      .then((res) => {
        setCountApi(res.data.count);
        setFilteredApi(res.data.count);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  }, []);

  return (
    <>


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
            An error occurred while loading data !!!
          </h3>
        ) : fileteredApi.length === 0 ? (
          <h2 className="api-information-text text-white text-center py-5 my-5 free_input_eror">
            No count
          </h2>
        ) : (
          <>
                <div className="order_page-is">
        <h4 className="text-white mb-3">Count</h4>
        <div className="d-flex " id="orders_search_box-is">
          <div className="input-group  mb-3">
            <span
              className="input-group-text  rounded-0 bg-transparent text-white"
              id="search_icon-is"
            >
              <FaSearch />
            </span>
            <input
              type="text"
              className="form-control text-white border-0 bg-transparent"
              onChange={(e) => {
                setCurrentPageSearch(e.target.value);
                setFilteredApi(
                  countApi.filter((cd) =>
                    cd.title.toLowerCase().includes(currentPageSearch)
                  )
                );
                if (e.target.value === "") {
                  setFilteredApi(countApi);
                }
                setCurrentPage(1);
              }}
              placeholder="Search"
              aria-label="Username"
            />
          </div>
          <LinkContainer to="/countcontrol/add">
            <button id="add_btn-is" className="btn ms-3">
              Add
            </button>
          </LinkContainer>
        </div>
            <div className="table-responsive">
              <table className="table ">
                <thead>
                  <tr>
                    <th scope="col">Row</th>
                    <th scope="col">Title</th>
                    <th scope="col">Count</th>
                    <th scope="col"> Edit</th>
                    <th scope="col">Delete</th>
                  </tr>
                </thead>

                <tbody>
                  {fileteredApi
                    .slice(
                      (currentPage - 1) * elementPerPage,
                      currentPage * elementPerPage
                    )
                    .map((count, i) => {
                      return (
                        <tr key={i}>
                          <th scope="row" className="align-middle">
                            {count.row}
                          </th>
                          <td className="align-middle">{count.title}</td>
                          <td className="align-middle">{count.count}</td>
                          <td className="align-middle">
                            <LinkContainer to={`/count/${count._id}`}>
                              <button className="btn bg-primary-subtle text-primary fw-semibold rounded-pill border-0 py-1 px-4">
                                Edit
                              </button>
                            </LinkContainer>
                          </td>
                          <td className="align-middle">
                            <button
                              className="btn bg-danger-subtle text-danger fw-semibold rounded-pill border-0 py-1 px-4"
                              onClick={() => {
                                Swal.fire({
                                  title: "Are you sure ?",
                                  text: "You can't get it back!",
                                  icon: "warning",
                                  showCancelButton: true,
                                  confirmButtonColor: "#3085d6",
                                  cancelButtonColor: "#d33",
                                  confirmButtonText: "Yes",
                                }).then((result) => {
                                  if (result.isConfirmed) {
                                    api
                                      .delete(`/admin/count/${count._id}`)
                                      .then((res) => {
                                        window.location.reload();
                                      });
                                  }
                                });
                              }}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
            <div className="table_bottom-is">
              <div className="d-flex align-items-center">
                <p className="m-0">Lines</p>
                <select
                  className="pagination_select-is"
                  onClick={(e) => setElementPerPage(e.currentTarget.value)}
                  defaultValue={elementPerPage}
                >
                  <option value={2}>2</option>
                  <option value={3}>3</option>
                  <option value={5}>5</option>
                </select>
              </div>
              <div>
                <nav aria-label="Page navigation example">
                  <ul className="pagination m-0">
                    {buttons.map((i, c) => {
                      if (currentPage == i) {
                        return (
                          <li
                            key={c}
                            className="page-item"
                            onClick={() => setCurrentPage(i)}
                          >
                            <span className="page-link active">{i}</span>
                          </li>
                        );
                      } else {
                        return (
                          <li
                            key={c}
                            className="page-item"
                            onClick={() => setCurrentPage(i)}
                          >
                            <span className="page-link" href="#">
                              {i}
                            </span>
                          </li>
                        );
                      }
                    })}
                  </ul>
                </nav>
              </div>

              <div className="d-flex align-items-center">
                <p className="m-0">Go to page</p>
                <input
                  className="num-input"
                  type="number"
                  onChange={(e) => {
                    setGoToPage(e.target.value);
                  }}
                />
                <button
                  className="btn text-white border-0"
                  onClick={() => {
                    if (goToPage > "0" && goToPage < "9") {
                      setCurrentPage(goToPage);
                      setGoToPage("");
                    }
                  }}
                >
                  <FaChevronRight />
                </button>
              </div>
            </div>
            </div>
          </>
        )}

    </>
  );
};

export default Count;
