import { useContext } from "react";
import "./placeorder.css";
import { StoreContext } from "../../Context/StoreContext";

const PlaceOrder = () => {
  const { gettotalcartamount } = useContext(StoreContext);
  return (
    <form className="place-order">
      <div className="place-order-left">
        <p className="title">delivery information</p>
        <div className="multi-feilds">
          <input type="text" placeholder="first name" />
          <input type="text" placeholder=" last name " />
        </div>
        <input type="email" placeholder="email" />
        <input type="text" placeholder="street" />
        <div className="multi-feilds">
          <input type="text" placeholder="City" />
          <input type="text" placeholder="state" />
        </div>
        <div className="multi-feilds">
          <input type="text" placeholder="zip code" />
          <input type="text" placeholder="country" />
        </div>
        <input type="text" placeholder="phone" />
      </div>
      <div className="place-order-right">
        <div className="cart-total">
          <h2>cart totals</h2>
          <div>
            <div className="cart-total-details">
              <p>subtotal</p>
              <p>${gettotalcartamount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>delivery fee</p>
              <p>
                $
                {gettotalcartamount() === 0
                  ? 0
                  : gettotalcartamount() === 0
                    ? 0
                    : 2}
              </p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>total</b>
              <b>${gettotalcartamount() + 2}</b>
            </div>
          </div>
          <button>proceed to payment</button>
        </div>
      </div>
    </form>
  );
};
export default PlaceOrder;
