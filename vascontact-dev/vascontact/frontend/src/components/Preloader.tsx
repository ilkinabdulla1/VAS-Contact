import GridLoader from "react-spinners/GridLoader";

const Preloader = () => {
  return (
    <div className="d-flex align-items-center justify-content-center" style={{height:"100vh",width:"100%",transform:'translateY(-100px)'}}>
        <GridLoader color="#1C274C" size={40} />
    </div>
  )
}

export default Preloader