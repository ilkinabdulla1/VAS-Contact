import api from '../api';
import React, { useEffect, useState } from "react";
import { LinkContainer } from "react-router-bootstrap";
import { useParams } from "react-router-dom";
import { CircleLoader, ClockLoader } from "react-spinners";

const UserDetails = () => {
  const { id } = useParams();
  const [loadingUser, setLoadingUser] = useState(true);
  const [loadingOrder, setLoadingOrder] = useState(true);
  const [error, setError] = useState(false);


  const [order , setOrder] = useState([]); 
  const [user, setUser] = useState();

  useEffect(() => {
    api
      .get(`/admin/user/${id}`)
      .then((res) => {
        const userRes = res.data.user;
        const userOrdersID = userRes.order;
        setUser(userRes);
        setLoadingUser(false);


        api
        .get(`/admin/order`)
        .then((res)=>{
            const allOrders = res.data.order;
            const currentUserOrders = allOrders.filter((o)=> userOrdersID.includes(o._id));

            setOrder(currentUserOrders);

            setLoadingOrder(false);
        })  
        .catch(()=>{
            setLoadingOrder(false);
            setError("Order");
        })



      })
      .catch(() => {
        setLoadingUser(false);
        setError("User");
      });

    
        
  }, []);

  return (
    <>
      <div className="order_page-is">
        <h1 className="text-white mb-4">User Informations</h1>

        {loadingUser ? (
          <div className="scale-loader-for-chart-js">
            <ClockLoader color={"#6FFFC2"} loading={true} size={170} />
          </div>
        ) : error ? (
          <h2>{error} failed to load !!!</h2>
        ) : (
          <table className="table table-bordered border-primary">
            <tbody>
              <tr>
                <th>Name:</th>
                <td>{user.name}</td>
              </tr>
              <tr>
                <th>Surname:</th>
                <td>{user.surname}</td>
              </tr>
              <tr>
                <th>Email:</th>
                <td>{user.email}</td>
              </tr>
              <tr>
                <th>Phone:</th>
                <td>{user.phoneNumber}</td>
              </tr>
              <tr>
                <th>Nationality:</th>
                <td>{user.nationality}</td>
              </tr>
              <tr>
                <th>Customer code:</th>
                <td>{user.customerCode}</td>
              </tr>
              <tr>
                <th>Role:</th>
                <td>
                  <button
                    className={`btn text-white btn-${
                      user.role == "admin" ? "warning" : "secondary"
                    }`}
                  >
                    {user.role}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        )}

        <h1 className="text-center text-white my-4 py-2">Orders</h1>

        {
            loadingOrder 
            ?

            <div className="scale-loader-for-chart-js">
                <CircleLoader color={"#6FFFC2"} loading={true} size={120} />
            </div>
            :
            error ? <h3>Errorr</h3>

            :
            
            order.length == 0 ? 

            <h3 className="api-information-text text-center">There is no order yet !</h3>
            
            :

            <>
                <div className="table-responsive mt-4">
                  <table className="table ">
                    <thead>
                      <tr>
                        <th scope="col">Order code</th>
                        <th scope="col">Date</th>
                        <th scope="col">Total price</th>
                        <th scope="col">More</th>
                        <th scope="col">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {
                        order.map((i, index) => {

                            return (
                            <tr key={index}>
                              <td className="align-middle py-3">{i._id}</td>
                              <td className="align-middle py-3">{i.orderTime ? i.orderTime.slice(0,10) : ""}</td>
                              <td className="align-middle py-3">{i.amount} AZN</td> 
                              <td className="align-middle py-3">
                                <LinkContainer to={`/orders/${i._id}`}>
                                  <button className="btn bg-primary-subtle text-primary fw-semibold rounded-pill border-0 py-1 px-4">
                                    Details
                                  </button>
                                </LinkContainer>
                              </td>
                              <td className="align-middle py-3"><button className="btn btn-secondary">{i.status}</button></td> 
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </>
        }
        

      </div>
    </>
  );
};

export default UserDetails;
