import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartCount, selectItems } from './CartSlice.jsx';

const plants = [
  { id: 'snake', category: 'Easy-care houseplants', name: 'Snake Plant', price: 18, description: 'Upright leaves and low watering needs.', image: 'https://bostan.com.sa/cdn/shop/files/Snake-Plant-Sansevieria-trifasciata-Laurentii_38206aba-e84a-4724-81a8-cb001b3b26e1.jpg?v=1718113802&width=600' },
  { id: 'pothos', category: 'Easy-care houseplants', name: 'Golden Pothos', price: 15, description: 'Trailing vines suited to shelves and hanging pots.', image: 'https://cdn.salla.sa/mqbNj/a10ce2d4-df57-46f4-a67e-c38746b353ce-1000x1000-M2dxY4Xfhyd8nODuc8wOC1rBkYKBzARrCqsVEb2e.png' },
  { id: 'lavender', category: 'Fragrant plants', name: 'Lavender', price: 16, description: 'Fragrant purple flowers for a sunny spot.', image: 'https://media2.castorama.pl/is/image/CastoramaPL/lawenda-w-doniczce-3-l~5901421090265_06c_PL_CP?%24MOB_PREV%24=&%24height=600&%24width=600' },
  { id: 'rosemary', category: 'Fragrant plants', name: 'Rosemary', price: 12, description: 'An aromatic evergreen herb that loves bright light.', image: 'https://nativeindianorganics.com/cdn/shop/files/Gemini_Generated_Image_uhno7huhno7huhno_1.webp?v=1767594383&width=600' },
  { id: 'aloe', category: 'Succulents', name: 'Aloe Vera', price: 14, description: 'A sun-loving succulent with fleshy leaves.', image: 'https://greensouq.ae/cdn/shop/files/aloe-vera-indoor-or-medicina-aloe-25-30cm-alalo-fyra-1868551.webp?v=1761034294&width=600' },
  { id: 'jade', category: 'Succulents', name: 'Jade Plant', price: 20, description: 'Glossy leaves and a compact, branching shape.', image: 'https://cdn.shopify.com/s/files/1/0945/4593/6724/files/ChatGPTImage13.Apr.2025_17_11_522.jpg?v=1746812246' },
];
const categories = [...new Set(plants.map(plant => plant.category))];
export const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export default function ProductList({ onCart, onHome }) {
  const dispatch = useDispatch();
  const count = useSelector(selectCartCount);
  const items = useSelector(selectItems);
  return (
    <>
      <header className="shop-header">
        <button onClick={onHome}>Paradise Nursery</button>
        <button onClick={onCart}>🛒 Shopping Cart ({count})</button>
      </header>
      <main className="shop-content">
        <h1>Plants</h1>
        {categories.map(category => (
          <section key={category}>
            <h2>{category}</h2>
            <div className="plant-grid">
              {plants.filter(plant => plant.category === category).map(plant => {
                const inCart = items.some(item => item.id === plant.id);
                return (
                  <article className="plant-card" key={plant.id}>
                    <img src={plant.image} alt={plant.name} loading="lazy" />
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <p>{money.format(plant.price)}</p>
                    <button disabled={inCart} onClick={() => dispatch(addItem(plant))}>
                      {inCart ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
