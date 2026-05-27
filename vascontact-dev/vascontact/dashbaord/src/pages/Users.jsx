import { useEffect, useState } from "react";
import { FaSearch, FaChevronRight } from "react-icons/fa";
import api from '../api';
import { LinkContainer } from "react-router-bootstrap";
import { ClockLoader } from "react-spinners";

const Users = () => {
  const [ordersApi, setOrdersApi] = useState([]);
  const [isOrderEmpty, setOrdersEmpty] = useState(true);

  const [fileteredApi, setFilteredApi] = useState([]);
  const [currentPageSearch, setCurrentPageSearch] = useState("");

  const dataLength = fileteredApi.length;
  const [elementPerPage, setElementPerPage] = useState(3);
  const [currentPage, setCurrentPage] = useState(1);
  const [goToPage, setGoToPage] = useState("");
  const buttonCount = Math.ceil(dataLength / elementPerPage);
  const buttons = [];

  for (let i = 0; i < buttonCount; i++) {
    buttons.push(i + 1);
  }

  useEffect(() => {
    setCurrentPage(1);
  }, [elementPerPage]);

  useEffect(() => {
    api
      .get("/admin/user")
      .then((res) => {
        setOrdersApi(res.data.users.reverse());
        setFilteredApi(res.data.users);
        if (res.data.users.length != 0) {
          setOrdersEmpty(false);
        }
      });
  }, []);

  // Empty Order List after 10 second
  const [emptyApi, setEmptyApi] = useState(false);

  setTimeout(() => {
    if (ordersApi.length === 0) {
      setEmptyApi(true);
    }
  }, 10000);

  if (ordersApi.length !== 0) {
    return (
      <>
        <div className="order_page-is">
          <h4 className="text-white mb-3">Users</h4>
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
                aria-label="Username"
                onChange={(e) => {
                  setCurrentPageSearch(e.target.value.toLowerCase());
                  setFilteredApi(
                    ordersApi.filter((cd) =>
                      cd.fullName.toLowerCase().includes(currentPageSearch)
                    )
                  );
                  if (e.target.value === "") {
                    setFilteredApi(ordersApi);
                  }
                }}
              />
            </div>
          </div>
          <>
            <div className="table-responsive mt-4">
              <table className="table ">
                <thead>
                  <tr>
                    <th scope="col">Row</th>
                    <th scope="col">Name</th>
                    <th scope="col">Surname</th>
                    <th scope="col">Phone</th>
                    <th scope="col">Email</th>
                    <th scope="col">More</th>
                    <th scope="col">Role</th>
                  </tr>
                </thead>
                <tbody>
                  {fileteredApi
                    .slice(
                      (currentPage - 1) * elementPerPage,
                      currentPage * elementPerPage
                    )
                    .map((i, index) => {
                      // i -> single order

                      return (
                        <tr key={index}>
                          <th className="align-middle py-3" scope="row">
                            {index+1}
                          </th>
                          <td className="align-middle py-3">{i.name}</td>
                          <td className="align-middle py-3">{i.surname}</td>

                          <td className="align-middle py-3">{i.phoneNumber}</td>
                          <td className="align-middle py-3">{i.email}</td>
                          <td className="align-middle py-3">
                            <LinkContainer to={`/user/${i._id}`}>
                              <button className="btn bg-primary-subtle text-primary fw-semibold rounded-pill border-0 py-1 px-4">
                                Details
                              </button>
                            </LinkContainer>
                          </td>
                          <td className="align-middle py-3">
                            <button className={`text-white btn btn-${i.role == "admin" ? "warning" : "secondary"}`}>
                              {i.role}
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
        </div>
      </>
    );
  } else if (emptyApi === true) {
    return (
      <div className="empty-list">
        <h2 className="empty-text">Halhazırda sifariş yoxdur !</h2>
        <button className="btn" onClick={() => window.location.reload()}>
          Səhifəni Yenilə
        </button>
      </div>
    );
  }
  {
    return (
      <div className="scale-loader-for-chart-js">
        <ClockLoader color={"#6FFFC2"} loading={true} size={170} />
      </div>
    );
  }
};

export default Users;
