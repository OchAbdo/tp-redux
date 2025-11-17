import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateProduct } from "../features/Inventory";

const UpdateProduct = () => {

    const products = useSelector((state) => state.inventory.products);

    const [product, setProduct] = useState({
        id: "",
        name: "",
        quantity: 0,
        price: 0,
    });

    const dispatch = useDispatch();

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(updateProduct(product));
        setProduct({ id: "", name: "", quantity: 0, price: 0 });
    };

    const handleEditClick = (p) => {
        setProduct({
            id: p.id,
            name: p.name,
            quantity: p.quantity,
            price: p.price,
        });
    };

    return (
        <>
            <div>
                <h2>Liste des produits</h2>
                <ul>
                    {products.map((p) => (
                        <li key={p.id}>
                            {p.name} - {p.quantity} unités - ${p.price}
                            <button onClick={() => handleEditClick(p)}>Update</button>
                        </li>
                    ))}
                </ul>
            </div>

            <div>
                <h2>Update un produit</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Nom"
                        value={product.name}
                        onChange={handleChange}
                    />
                    <input
                        type="number"
                        name="quantity"
                        placeholder="Quantité"
                        value={product.quantity}
                        onChange={handleChange}
                    />
                    <input
                        type="number"
                        name="price"
                        placeholder="Prix"
                        value={product.price}
                        onChange={handleChange}
                    />

                    <button type="submit">Enregistrer</button>
                </form>
            </div>
        </>
    );
};

export default UpdateProduct;
