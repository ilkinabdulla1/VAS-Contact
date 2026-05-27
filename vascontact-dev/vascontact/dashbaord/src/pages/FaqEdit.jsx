import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import api from '../api';


const FaqEdit = () => {
    const [currentData, setCurrentData] = useState([])
    const [updatedData, setUpdatedData] = useState({})

    const [text, setText] = useState()
    const [title, setTitle] = useState()
    const [row, setRow] = useState()

    const [faqApi, setFaqApi] = useState([]);
    const [rowIsFull, setRowIsFull] = useState(false);

    const { id } = useParams()
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (rowIsFull === false) {
            await api
            .put(`/admin/faq/${id}`,
            {
                "row": row,
                "title": title,
                "text": text
            });

            navigate('/faq');
        } else {
            Swal.fire("The current queue is full !")
        }
    };

    useEffect(() => {
        api.get('/admin/faq')
            .then((res) => {
                const thisProduct = res.data.faq.find(item => item._id == id);
                setUpdatedData(thisProduct)
                setCurrentData(thisProduct)
                setFaqApi(res.data.faq)
            })
    }, []);

    return (
        <div>
            <section className='addProductPage'>
                <form onSubmit={handleSubmit} >

                    <div className="head py-2">
                        <h3>Faq Edit</h3>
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
                            <span className='input-type'>Desc <i className="fa-solid fa-star-of-life"></i></span>

                            <div className="input-container">
                                <input className='text-input' type="text" name="" id="" placeholder=''
                                    defaultValue={currentData.text}
                                    onChange={(e) => (setText(e.target.value))} />
                            </div>

                        </div>


                        <div className="input-item">
                            <span className='input-type'>Row <i className="fa-solid fa-star-of-life"></i></span>

                            <div className="input-container">

                                <input className='text-input num-arrow-hidden' type="number" name="" id="" placeholder='' min={0}
                                    defaultValue={currentData.row}
                                    onChange={(e) => {
                                        if (faqApi.find((item) => item.row == e.target.value) === currentData || !faqApi.find((item) => item.row == e.target.value)) {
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

export default FaqEdit
