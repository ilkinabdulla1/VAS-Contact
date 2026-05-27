
import notfoundphoto from '../assets/img/404.gif'

const NotFoundPage = () => {
  return ( 
    <div className="d-flex align-items-center justify-content-center flex-column">
      <img src={notfoundphoto} style={{width:"100%",height:"90vh"}} alt="image" />
    </div>
  )
}

export default NotFoundPage