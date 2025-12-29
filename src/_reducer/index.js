import { combineReducers } from "redux";
import { productReducer } from "./product.reducer";
import { userReducer } from "./user.reducer";
import { wishlistReducer } from "./wishlist.reducer";
import { filterReducer } from "./filter.reducer";

const rootReducer = combineReducers({
  products: productReducer,
  user: userReducer,
  wishlist: wishlistReducer,
  filters: filterReducer,
});

export default rootReducer;
