import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image: 'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg',
        description: 'Produces oxygen at night, improving air quality.',
        cost: '$15',
      },
      {
        name: 'Spider Plant',
        image: 'https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg',
        description: 'Filters formaldehyde and xylene from the air.',
        cost: '$12',
      },
      {
        name: 'Peace Lily',
        image: 'https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg',
        description: 'Removes mold spores and purifies indoor air.',
        cost: '$18',
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image: 'https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?auto=format&fit=crop&w=600&q=80',
        description: 'Calming scent, used in aromatherapy.',
        cost: '$20',
      },
      {
        name: 'Jasmine',
        image: 'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?auto=format&fit=crop&w=600&q=80',
        description: 'Sweet fragrance, promotes relaxation.',
        cost: '$18',
      },
      {
        name: 'Rosemary',
        image: 'https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg',
        description: 'Invigorating scent, often used in cooking.',
        cost: '$15',
      },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalCartQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({
      ...prev,
      [plant.name]: true,
    }));
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  return (
    <div>
      <nav
        style={{
          backgroundColor: '#4CAF50',
          color: '#fff',
          padding: '15px 30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div
          onClick={onHomeClick}
          style={{ cursor: 'pointer', fontWeight: 'bold', fontSize: '1.4rem' }}
        >
          Paradise Nursery
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <button
            onClick={() => setShowCart(false)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: '1.1rem',
              cursor: 'pointer',
            }}
          >
            Plants
          </button>
          <button
            onClick={() => setShowCart(true)}
            style={{
              background: '#fff',
              color: '#4CAF50',
              border: 'none',
              padding: '8px 14px',
              borderRadius: '20px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            Cart ({totalCartQuantity})
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div style={{ padding: '2rem', maxWidth: '1100px', margin: '0 auto' }}>
          {plantsArray.map((section) => (
            <div key={section.category} style={{ marginBottom: '2.5rem' }}>
              <h2 style={{ textAlign: 'center', marginBottom: '1.2rem' }}>
                {section.category}
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '1.5rem',
                }}
              >
                {section.plants.map((plant) => {
                  const isAdded =
                    addedToCart[plant.name] ||
                    cartItems.some((item) => item.name === plant.name);

                  return (
                    <div
                      key={plant.name}
                      style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '1rem',
                        textAlign: 'center',
                        backgroundColor: '#fff',
                      }}
                    >
                      <h3>{plant.name}</h3>
                      <img
                        src={plant.image}
                        alt={plant.name}
                        style={{
                          width: '100%',
                          height: '180px',
                          objectFit: 'cover',
                          borderRadius: '6px',
                          margin: '0.75rem 0',
                        }}
                      />
                      <p style={{ color: '#4CAF50', fontWeight: 'bold' }}>
                        {plant.cost}
                      </p>
                      <p style={{ fontSize: '0.9rem', margin: '0.5rem 0 1rem' }}>
                        {plant.description}
                      </p>
                      <button
                        disabled={isAdded}
                        onClick={() => handleAddToCart(plant)}
                        style={{
                          backgroundColor: isAdded ? '#9e9e9e' : '#4CAF50',
                          color: '#fff',
                          border: 'none',
                          padding: '10px 16px',
                          borderRadius: '5px',
                          cursor: isAdded ? 'not-allowed' : 'pointer',
                        }}
                      >
                        {isAdded ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
