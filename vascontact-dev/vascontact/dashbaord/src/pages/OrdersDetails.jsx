import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Swal from "sweetalert2";

import { ClockLoader } from "react-spinners";
import { isInArray } from "../utils/isInArray";
import { LinkContainer } from "react-router-bootstrap";
import api from '../api';

const OrdersDetails = () => {

  const [loadingServices , setLoadingServices] = useState();
  const [loadingOrder, setLoadingOrder] = useState(true);
  const [loadingUser, setLoadingUser] = useState(true);
  const [error, setError] = useState(false);


  const [allServiceForSelling, setAllServiceForSelling] = useState();
  const [user, setUser] = useState();
  const [order, setOrder] = useState();


  const { id } = useParams();
  const [serviceList, setServiceList] = useState([]);

  var totalPrice = 0;

  useEffect(() => {
    api
      .get(`/admin/order/${id}`)
      .then((res) => {
        const orderRes = res.data.order;
        const serviceList = orderRes.serviceDetails;
        const userId = orderRes.user[0]._id;
        setOrder(orderRes);
        setServiceList(serviceList);

        api
        .get(`/admin/user/${userId}`)
        .then((res) => {
          const userRes = res.data.user;
          setUser(userRes);
          setLoadingUser(false);
        })
        .catch(() => {
          setLoadingUser(false);
          setError("User");
        });

        setLoadingOrder(false);

      })
      .catch(() => {
        setLoadingOrder(false);
        setError("Order");
      });


      api
      .get(`/admin/serviceForSelling`)
      .then((res)=>{
        const serviceRes = res.data.data;
        setAllServiceForSelling(serviceRes);
        setLoadingServices(false)
      })
      .catch(()=>{
          setLoadingServices(false);
          setError("Service");
        })


  }, []);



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
       status: `${status}`,
     }
   )
   .then((res)=>{
     window.location.reload();
   })
   .catch(()=>{
     Swal.fire("Xəta baş verdi !")
   })

 };

  return (
    <div className="order_page-is">
      <h1 className="text-white mb-4">Order Details</h1>
      {
        (loadingOrder || loadingServices || loadingUser)

        ?
        (
          <div className="scale-loader-for-chart-js">
            <ClockLoader
              color={"#6FFFC2"}
              loading={true}
              size={170}
            />
          </div>
        )
          :

          error != false  ?
          (
            <h2 className="text-white text-center mt-5 pt-5" id="api_error">
              {error} failed to load !
            </h2>
          )
          : (
        <>

          <table className="table table-bordered border-primary">
            <tbody>
              <tr>
                <th>Order code:</th>
                <td>{order._id}</td>
              </tr>

              <tr>
                <th>User informations:</th>
                <td>
                  <LinkContainer to={`/user/${user._id}`}>
                    <button className="btn btn-sm btn-primary">
                      Click here
                    </button>
                  </LinkContainer>
                </td>
              </tr>
              <tr>
                <th>Name:</th>
                <td>{user.name}</td>
              </tr>
              <tr>
                <th>Surname:</th>
                <td>{user.surname}</td>
              </tr>
              <tr>
                <th>Phone:</th>
                <td>{user.phoneNumber}</td>
              </tr>
              <tr>
                <th>Email:</th>
                <td>{user.email}</td>
              </tr>
              <tr>
                <th>Country:</th>
                <td>{order.country}</td>
              </tr>
              <tr>
                <th>City:</th>
                <td>{order.city}</td>
              </tr>
              <tr>
                <th>Address:</th>
                <td>{order.address}</td>
              </tr>
              <tr>
                <th>Zip code:</th>
                <td>{order.zipCode}</td>
              </tr>
              <tr>
                <th>Date:</th>
                <td>{order.orderTime.slice(0,10)}</td>
              </tr>

              <tr>
                <th>Service Description</th>
                <td>{serviceList[0].desc ? serviceList[0].desc : "" }</td>
              </tr>


              <tr>
                <th className="align-middle">Status:</th>
                <td className="align-middle py-3">
                      <form method="PUT">
                        <div className="dropdown">
                          <button
                            className={`btn border-0 text-white dropdown-toggle text-capitalize ${defineColorBtn(
                              order.status
                            )}`}
                            style={{ width: "120px" }}
                            id="status_btn"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            {order.status}
                          </button>
                          <ul className="dropdown-menu">
                            <li
                              onClick={() => editStatus(id, "waiting")}
                            >
                              <a className="dropdown-item " href="#">
                                Waiting
                              </a>
                            </li>
                            <li
                              onClick={() =>
                                editStatus(id, "completed")
                              }
                            >
                              <a className="dropdown-item " href="#">
                                Completed
                              </a>
                            </li>
                            <li
                              onClick={() => editStatus(id, "cancel")}
                            >
                              <a className="dropdown-item " href="#">
                                Cancel
                              </a>
                            </li>
                          </ul>
                        </div>
                      </form>
                  </td>
              </tr>

            </tbody>
          </table>



          <div className="table-responsive mt-5">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">Image</th>
                  <th scope="col">Service Name</th>
                  <th scope="col">Mini description</th>
                  <th scope="col">Price</th>
                </tr>
              </thead>

              <tbody>
                {
                serviceList.map((item, c) => {
                  return (
                    <tr key={c}>
                      <td className="align-middle">
                        <img
                          width={100}
                          height={100}
                          src={item.image}
                          alt=""
                        />
                      </td>
                      <td className="align-middle">{item.title}</td>
                      <td className="align-middle">{item.miniDesc}</td>
                      <td className="align-middle">{item.price} AZN</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </>
      )}
    </div>
  );



};

export default OrdersDetails;
