import  {  useContext } from 'react'
import SearchBar from './components/SearchBar';
import AppRouter from './AppRouter'
import CustomSidebar from './components/CustomSidebar';
import { SideBarContext } from './context/SideBarContext';
const Dashboard = () => {

  const [sideBarOpen] = useContext(SideBarContext);
  

  
  return (
    <>
      <section className=" dashboard">
        <div className="container-fluid p-0">
          <div className="row">
            <div className={`col-12 col-lg-${sideBarOpen ? "2" : "12"}`}>
              <div className="left-part-main">
                <div className="left-part-body">
                  <CustomSidebar />
                </div>
              </div>
            </div>

            {/* RIGHT-PART START */}
            <div className={`col-12 col-lg-${sideBarOpen ? "10" : "12"}`} >
              <SearchBar/>
              <div className="right-part-main">
                <div className="right-part-body">
                  <AppRouter/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>

  )
}

export default Dashboard;