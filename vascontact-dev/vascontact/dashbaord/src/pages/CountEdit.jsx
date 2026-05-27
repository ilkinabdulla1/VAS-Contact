import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import api from '../api';


const CountEdit = () => {
    const [currentData, setCurrentData] = useState([])
    const [updatedData, setUpdatedData] = useState({})

    const [count, setCount] = useState()
    const [title, setTitle] = useState()
    const [row, setRow] = useState()

    const [countApi, setCountApi] = useState([]);
    const [rowIsFull, setRowIsFull] = useState(false);

    const { id } = useParams()
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (rowIsFull === false) {
            await api
            .put(`/admin/count/${id}`,
            {
                "row": row,
                "title": title,
                "count": count
            });

            navigate('/count');
        } else {
            Swal.fire("The current queue is full!")
        }
    };

    useEffect(() => {
        api.get('/admin/count')
            .then((res) => {
                const thisProduct = res.data.count.find(item => item._id == id);
                setUpdatedData(thisProduct)
                setCurrentData(thisProduct)
                setCountApi(res.data.count)
            })
    }, []);

    return (
        <div>
            <section className='addProductPage'>
                <form onSubmit={handleSubmit} >

                    <div className="head py-2">
                        <h3>Faq Count</h3>
                    </div>

                    <div className="inputs-main-box py-2">
                        <div className="input-item">
                            <span className='input-type'>Title <i className="fa-solid fa-star-of-life"></i></span>

                            <div className="input-container">
                                <input className='text-input' type="text" name="" id="" placeholder=''
                                    defaultValue={currentData.title}
                                    onChange={(e) => (setTitle(e.target.value))} />
                            </div>

                        </div>
                        <div className="input-item">
                            <span className='input-type'>Count <i className="fa-solid fa-star-of-life"></i></span>

                            <div className="input-container">
                                <input className='text-input' type="number" name="" id="" placeholder=''
                                    defaultValue={currentData.count}
                                    onChange={(e) => (setCount(e.target.value))} />
                            </div>

                        </div>


                        <div className="input-item">
                            <span className='input-type'>Row <i className="fa-solid fa-star-of-life"></i></span>

                            <div className="input-container">

                                <input className='text-input num-arrow-hidden' type="number" name="" id="" placeholder='' min={0}
                                    defaultValue={currentData.row}
                                    onChange={(e) => {
                                        if (countApi.find((item) => item.row == e.target.value) === currentData || !countApi.find((item) => item.row == e.target.value)) {
                                            setRow(e.target.value);
                                            setRowIsFull(false)
                                        } else {
                                            setRowIsFull(true)
                                        }
                                    }
                                    } />
                                {rowIsFull}
                            </div>
                        </div>


                    </div>

                    <div className="btn-box">
                        <button type='submit' className='add-btn'>Edit</button>
                    </div>
                </form>
            </section >
        </div>
    )
}

export default CountEdit
