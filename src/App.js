import './App.css'

//write your code here
import {useState, useEffect} from 'react'
import './App.css'

const App = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [restaurantData, setRestaurantData] = useState({})
  const [activeCategoryId, setActiveCategoryId] = useState('')
  const [cartItems, setCartItems] = useState({})

  const getDishesData = async () => {
    const dishesApiUrl = 'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'
    const response = await fetch(dishesApiUrl)
    const data = await response.json()
    
    // Test Case 1 & 2 Fix: Safely access data[0]
    if (data && data.length > 0) {
      const updatedData = {
        restaurantName: data[0].restaurant_name,
        tableMenuList: data[0].table_menu_list,
      }
      setRestaurantData(updatedData)
      setActiveCategoryId(data[0].table_menu_list[0].menu_category_id)
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getDishesData()
  }, [])

  const onIncrement = dishId => {
    setCartItems(prevState => ({
      ...prevState,
      [dishId]: (prevState[dishId] || 0) + 1,
    }))
  }

  const onDecrement = dishId => {
    setCartItems(prevState => {
      if (!prevState[dishId] || prevState[dishId] === 0) return prevState
      return {
        ...prevState,
        [dishId]: prevState[dishId] - 1,
      }
    })
  }

  // Test Case 31/32: Calculate total cart count
  const getTotalCartCount = () =>
    Object.values(cartItems).reduce((acc, curr) => acc + curr, 0)

  const renderHeader = () => (
    <nav className="header">
      {/* Test Case 2: Must be a heading with restaurant_name */}
      <h1 className="logo-title">{restaurantData.restaurantName}</h1>
      <div className="cart-container">
        {/* Test Case 3: Must be a paragraph with "My Orders" */}
        <p className="my-orders-text">My Orders</p>
        <div className="cart-badge-container">
          <span className="cart-count">{getTotalCartCount()}</span>
        </div>
      </div>
    </nav>
  )

  const renderCategories = () => (
    <ul className="categories-list">
      {restaurantData.tableMenuList.map(eachCategory => (
        <li key={eachCategory.menu_category_id}>
          {/* Test Case 4 & 33: Buttons must not be hardcoded */}
          <button
            type="button"
            className={`category-btn ${
              activeCategoryId === eachCategory.menu_category_id ? 'active' : ''
            }`}
            onClick={() => setActiveCategoryId(eachCategory.menu_category_id)}
          >
            {eachCategory.menu_category}
          </button>
        </li>
      ))}
    </ul>
  )

  const renderDishes = () => {
    const activeCategory = restaurantData.tableMenuList.find(
      each => each.menu_category_id === activeCategoryId,
    )

    return (
      <ul className="dishes-list">
        {activeCategory.category_dishes.map(dish => {
          const quantity = cartItems[dish.dish_id] || 0
          
          return (
            <li key={dish.dish_id} className="dish-item">
              <div className="dish-details">
                {/* Test Case 5, 6, 7, 8, 13-17 */}
                <h1 className="dish-name">{dish.dish_name}</h1>
                <p className="dish-price">
                  {dish.dish_currency} {dish.dish_price}
                </p>
                <p className="dish-description">{dish.dish_description}</p>
                
                {/* Test Case 25-27: Availability check */}
                {dish.dish_Availability ? (
                  <div className="quantity-container">
                    {/* Test Case 11 & 19: Decrement Button */}
                    <button
                      type="button"
                      className="control-btn"
                      onClick={() => onDecrement(dish.dish_id)}
                    >
                      -
                    </button>
                    {/* Test Case 10: Paragraph with quantity */}
                    <p className="quantity">{quantity}</p>
                    {/* Test Case 12 & 20: Increment Button */}
                    <button
                      type="button"
                      className="control-btn"
                      onClick={() => onIncrement(dish.dish_id)}
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <p className="not-available">Not available</p>
                )}

                {/* Test Case 23 & 24: Addon/Customization check */}
                {dish.addonCat.length > 0 && (
                  <p className="customizations">Customizations available</p>
                )}
                
                <p className="calories">{dish.dish_calories} calories</p>
              </div>
              
              {/* Test Case 9 & 17: Dish Image */}
              <img
                src={dish.dish_image}
                alt={dish.dish_name}
                className="dish-image"
              />
            </li>
          )
        })}
      </ul>
    )
  }

  if (isLoading) return <div className="loader">Loading...</div>

  return (
    <div className="app-container">
      {renderHeader()}
      {renderCategories()}
      {renderDishes()}
    </div>
  )
}

export default App
