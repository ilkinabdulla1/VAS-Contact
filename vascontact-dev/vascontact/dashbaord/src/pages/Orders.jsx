import { useEffect, useMemo, useState } from "react";
import { FaSearch, FaChevronRight } from "react-icons/fa";
import { LinkContainer } from "react-router-bootstrap";
import { ClockLoader } from "react-spinners";
import Swal from "sweetalert2";
import { sumOfElemetns } from "../utils/sumElements";
import api from '../api';

const Orders = () => {

  const [loading, setLoading] = useState(true);
  const [userLoading, setUserLoading] = useState(true);
  const [error, setError] = useState(false);


  const [userApi, setUserApi] = useState([]);
  const [ordersApi, setOrdersApi] = useState([]);



  const [fileteredApi, setFilteredApi] = useState([]);
  const [currentPageSearch, setCurrentPageSearch] = useState("");

  const dataLength = fileteredApi.length;
  const [elementPerPage, setElementPerPage] = useState(3);
  const [currentPage, setCurrentPage] = useState(1);
  const [goToPage, setGoToPage] = useState("");
  const buttonCount = Math.ceil(dataLength / elementPerPage);
  const buttons = [];

  const defineColorBtn = (status) => {
    if (status === "waiting") {
      return "bg-warning";
    } else if (status === "cancel") {
      return "bg-danger";
    } else if (status === "completed") {
      return "bg-success";
    }
  };

  const editStatus = (id, status) => {
    api.put(
      `/admin/order/${id}`,
      {
        status: status,
      }
    )
      .then(() => {
        window.location.reload();
      })
      .catch(() => {
        Swal.fire("Xəta baş verdi !")
      })

  };

  for (let i = 0; i < buttonCount; i++) {
    buttons.push(i + 1);
  }

  useMemo(() => {
    setCurrentPage(1);
  }, [elementPerPage]);



  useEffect(() => {
    api
      .get("/admin/order")
      .then((res) => {
        setOrdersApi(res.data.order.reverse());
        setLoading(false);
        setFilteredApi(res.data.order);
      })
      .catch(() => {
        setLoading(false);
        setError("Order");
      });

    api.get("/admin/user")
      .then((res) => {
        const data = res.data.users;
        setUserApi(data);
        setUserLoading(false);
      })
      .catch(() => {
        setUserLoading(false);
        setError("User")
      })



  }, []);




const findUserInfo = (orderID, userApi) => {
  const result = userApi.find((user) =>
    user.order.includes(orderID)
  );

  return result ? result.name : "";
};

  const deleteOrder = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes",
      cancelButtonText: "Cancel"
    }).then((result) => {
      if (result.isConfirmed) {
        api
          .delete(`/admin/order/${id}`)
          .then((res) => {
            window.location.reload();
          })
          .catch(() => {
            setLoading(false);
            setError("Order");
          });
      }
    });
  }




  return (
    <>
      <div className="order_page-is">
        <h4 className="text-white mb-3">Orders</h4>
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
              placeholder="Search..."
              onChange={(e) => {
                setCurrentPageSearch(e.target.value.toLowerCase());
                setFilteredApi(
                  ordersApi.filter((cd) =>
                    cd._id.toLowerCase().includes(currentPageSearch)
                  )
                );
                if (e.target.value === "") {
                  setFilteredApi(ordersApi);
                }
              }}
            />
          </div>
        </div>

        {
          (loading || userLoading) ?

            <div className="scale-loader-for-chart-js">
              <ClockLoader color={"#6FFFC2"} loading={true} size={170} />
            </div>

            :

            error ?

              <h3 className="api-information-text my-5 py-5 text-center">{error} failed to load !</h3>

              :

              ordersApi.length == 0 ?

                <div className="empty-list">

                  <h2 className="empty-text">There are currently no orders !</h2>
                  <button className="btn" onClick={() => window.location.reload()}>Refresh page</button>
                </div>


                :


                <>
                  <div className="table-responsive mt-4">
                    <table className="table ">
                      <thead>
                        <tr>
                          <th scope="col">Row</th>
                          <th scope="col">Order code</th>
                          <th scope="col">Customer</th>
                          <th scope="col">Date</th>
                          <th scope="col">Total price</th>
                          <th scope="col">More</th>
                          <th scope="col">Status</th>
                          <th scope="col">Delete</th>
                        </tr>
                      </thead>
                      <tbody>

                        {fileteredApi
                          .slice(
                            (currentPage - 1) * elementPerPage,
                            currentPage * elementPerPage
                          ).map((i, index) => {

                            return (
                              <tr key={index}>
                                <th className="align-middle py-3" scope="row">
                                  {index + 1}
                                </th>
                                <td className="align-middle py-3">{i._id}</td>
                                <td className="align-middle py-3">{findUserInfo(i._id, userApi)}</td>
                                <td className="align-middle py-3">
                                  {i.orderTime.slice(0, 10)}
                                </td>
                                <td className="align-middle py-3">{sumOfElemetns("price", i.serviceDetails)} AZN</td>
                                <td className="align-middle py-3">
                                  <LinkContainer to={`/orders/${i._id}`}>
                                    <button className="btn bg-primary-subtle text-primary fw-semibold rounded-pill border-0 py-1 px-4">
                                      Details
                                    </button>
                                  </LinkContainer>
                                </td>
                                <td className="align-middle py-3">
                                  <form method="PUT">
                                    <div className="dropdown">
                                      <button
                                        className={`btn border-0 text-white dropdown-toggle text-capitalize ${defineColorBtn(
                                          i.status
                                        )}`}
                                        style={{ width: "120px" }}
                                        id="status_btn"
                                        type="button"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                      >
                                        {i.status}
                                      </button>
                                      <ul className="dropdown-menu">
                                        <li
                                          onClick={() => editStatus(i._id, "waiting")}
                                        >
                                          <a className="dropdown-item " href="#">
                                            Waiting
                                          </a>
                                        </li>
                                        <li
                                          onClick={() =>
                                            editStatus(i._id, "completed")
                                          }
                                        >
                                          <a className="dropdown-item " href="#">
                                            Completed
                                          </a>
                                        </li>
                                        <li
                                          onClick={() => editStatus(i._id, "cancel")}
                                        >
                                          <a className="dropdown-item " href="#">
                                            Cancel
                                          </a>
                                        </li>
                                      </ul>
                                    </div>
                                  </form>
                                </td>
                                <td className="align-middle py-3"><button className="btn btn-danger" onClick={() => { deleteOrder(i._id) }}>X</button></td>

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
                      <nav aria-label="Page navigation example ">
                        <ul className="pagination m-0 flex-wrap">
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
                        type="number"
                        className="num-input"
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
                </>

        }
      </div>
    </>
  )
};



export default Orders;
