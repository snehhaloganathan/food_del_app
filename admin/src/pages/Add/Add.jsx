import React, { useState } from 'react'
import './Add.css'
import { toast } from 'react-toastify'
import { assets } from '../../assets/assets'
import axios from "axios"

const Add = ({ url }) => {
    const [image, setImage] = useState(false);
    const [data, setData] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "Parotta",
    });

    const onChangeHandler = (event) => {
        const { name, value } = event.target;
        setData(prev => ({ ...prev, [name]: value }));
    }

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("price", Number(data.price));
        formData.append("stock", Number(data.stock));
        formData.append("category", data.category);
        formData.append("image", image);

        try {
            const response = await axios.post(`${url}/api/food/add`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            console.log("Server Response:", response.data);

            if (response.data.success) {
                setData({
                    name: "",
                    description: "",
                    price: "",
                    stock: "",
                    category: "Parotta",
                });
                setImage(false);
                toast.success(response.data.message);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error("Error submitting product:", error);
            alert("Something went wrong!");
        }
    };

    return (
        <div className='add'>
            <form className='flex-col' onSubmit={onSubmitHandler}>
                <div className="add-img-upload flex-col">
                    <p>Upload Image</p>
                    <label htmlFor='image'>
                        <img src={image ? URL.createObjectURL(image) : assets.upload_area} alt="" />
                    </label>
                    <input
                        onChange={(e) => setImage(e.target.files[0])}
                        type="file"
                        id="image"
                        hidden
                        required
                    />
                </div>

                <div className="add-product-name flex-col">
                    <p>Product Name</p>
                    <input
                        onChange={onChangeHandler}
                        value={data.name}
                        type="text"
                        name='name'
                        placeholder='Type here'
                        required
                    />
                </div>

                <div className="add-product-description flex-col">
                    <p>Product Description</p>
                    <textarea
                        onChange={onChangeHandler}
                        value={data.description}
                        name="description"
                        rows='6'
                        placeholder='Write content here'
                        required
                    />
                </div>

                <div className="add-category-price">
                    <div className="add-category flex-col">
                        <p>Product Category</p>
                        <select
                            onChange={onChangeHandler}
                            value={data.category}
                            name="category"
                            required
                        >
                            <option value="Parotta">Parotta</option>
                            <option value="Egg">Egg</option>
                            <option value="Chappati">Chappati</option>
                            <option value="Biriyani">Biriyani</option>
                            <option value="Dosa">Dosa</option>
                            <option value="Manchurian">Manchurian</option>
                            <option value="Dry">Dry</option>
                            <option value="Gravy">Gravy</option>
                            <option value="Rice & Noodles">Rice & Noodles</option>
                            <option value="Biscuits">Biscuits</option>
                            <option value="Savouries">Savouries</option>
                            <option value="Packed crisps">Packed crisps</option>
                            <option value="Sweets">Sweets</option>
                            <option value="Cakes">Cakes</option>
                            <option value="Chocolates">Chocolates</option>
                        </select>
                    </div>

                    <div className="add-price flex-col">
                        <p>Product Price</p>
                        <input
                            onChange={onChangeHandler}
                            value={data.price}
                            type="number"
                            name='price'
                            placeholder='₹30'
                            required
                        />
                    </div>
                </div>

                <div className="add-stock flex-col">
                    <p>Product Stock</p>
                    <input
                        onChange={onChangeHandler}
                        value={data.stock}
                        type="number"
                        name='stock'
                        placeholder='Enter stock count'
                        required
                    />
                </div>

                <button type='submit' className='add-btn'>Add</button>
            </form>
        </div>
    );
};

export default Add;
