import { useContext } from "react";
import { Button, Container } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import { BuyServiceContext } from "../../context/BuyServiceContext";
import slugify from "slugify";
import { useCart } from "react-use-cart";

const ServiceDetails = () => {
  const { slug } = useParams();
  const [service] = useContext(BuyServiceContext);
  const details = service.find((p: any) => slugify(p.title) === slug);
  const { addItem } = useCart();

  const addCart = (id: string, item: any) => {
    swal("The service has been successfully added to your cart.", "Please, check your cart.", "success").then(() => { addItem({ id: id, ...item }) })
  }
  return (
    <>
      {details === undefined ? (
        <h1>Loading...</h1>
      ) : (
        <div className="get-service ">
          <div className="top-intro" data-aos="fade-right">
            <div className="color d-flex align-items-center">
              <Container>
                <h1>{details.title}</h1>
              </Container>
            </div>
          </div>
          <section className="my-5" data-aos="fade-up">
            <Container>
              <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
                <div className="col-10 col-sm-8 col-lg-6">
                  <img
                    src={details.image}
                    className="d-block mx-lg-auto img-fluid rounded-4"
                    alt="Bootstrap Themes"
                    width={700}
                    height={500}
                    loading="lazy"
                  />
                </div>
                <div className="col-lg-6">
                  <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">
                    {details.title}
                  </h1>
                  <p className="lead">
                    {details.desc}
                  </p>
                  <p>{details.price} AZN</p>
                  <div className="d-grid gap-2 d-md-flex justify-content-md-start">
                    <Button
                      onClick={() => { addCart(details._id, details) }}
                      className="btn btn-primary vbtn btn-lg px-4 me-md-2"
                      >
                      <i className="fa-solid fa-cart-arrow-down"></i> Add to card
                    </Button>
                    <Link className="btn btn-dark d-flex align-items-center justify-content-center" to="/buyservice">More Serivce</Link>

                  </div>
                </div>
              </div>
            </Container>
          </section>
        </div>
      )}
    </>
  );
};

export default ServiceDetails;
