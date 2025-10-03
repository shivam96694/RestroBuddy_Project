
import { Route,Routes,BrowserRouter as Router } from "react-router-dom";
import LoginAdmin from "./restaurant/admin/auth/LoginAdmin";
import AdminDashboard from "./restaurant/admin/auth/AdminDashboard"
import Speech from "./restaurant/admin/category/Speech";
import HomePage from "./restaurant/userinterface/components/screens/HomePage";
import RestaurantList from "./restaurant/userinterface/components/screens/RestaurantList";
import DeliveryList from "./restaurant/userinterface/components/DeliveryList";
import OnlineOrder from "./restaurant/userinterface/components/OnlineOrder";
import Login from "./restaurant/userinterface/components/Login";
import DiningAndDelivery from "./restaurant/userinterface/components/screens/DiningAndDelivery";
import InsertPicture from "./restaurant/admin/pictures/InsertPicture"
import ImageAddCart from "./restaurant/userinterface/components/ImageAddCart";
import MenuTab from "./restaurant/userinterface/components/MenuTab";
import OrderOnline from "./restaurant/userinterface/components/screens/OrderOnline";
import ItemAddCart from "./restaurant/userinterface/components/ItemAddCart";
import OrderOnlineFood from "./restaurant/userinterface/components/OrderOnlineFood";
import SignUp from "./restaurant/userinterface/components/SignUp";
import Otp from "./restaurant/userinterface/components/Otp";
import Address from "./restaurant/userinterface/components/Address";
import AddAddress from "./restaurant/userinterface/components/AddAddress";
import Payment from "./restaurant/userinterface/components/Payment";
import Sample from "./restaurant/userinterface/components/Sample";
import ViewCards from "./restaurant/userinterface/components/screens/ViewCards";
import RestaurantDashboard from "./restaurant/admin/restaurant_admin/RestaurantDashboard";
import RestaurantLoginAdmin from "./restaurant/admin/restaurant_admin/RestaurantLoginAdmin";

function App() {
  return (
    <div style={{fontFamily:'Open Sans'}}>
      <Router>
        <Routes>
   
           <Route element={<LoginAdmin/>} path="/loginadmin" />
           <Route element={<AdminDashboard/>} path="/admindashboard/*" />
           <Route element={<RestaurantDashboard/>} path="/restaurantdashboard/*" />
           <Route element={<RestaurantLoginAdmin/>} path="/restaurantloginadmin" />

           <Route element={<Speech/>} path="/speech" />
           <Route element={<HomePage/>} path="/" />
           <Route element={<RestaurantList/>} path="/list" />
           <Route element={<DeliveryList />} path="/delivery" />
           <Route element={<OnlineOrder />} path="/order/:restaurantid/:restaurantname" />
           <Route element={<Login />} path="/login" />
           <Route element={<DiningAndDelivery />} path="/dininganddelivery/:cityid/:cityname/:text?/:tabvalue" />
           <Route element={<InsertPicture/>} path="/insertpicture" />
           <Route element={<ImageAddCart/>} path="/imageaddcart" />
           <Route element={<MenuTab/>} path="/menutab" />
           <Route element={<OrderOnline/>} path="/orderonline" />
           <Route element={<ItemAddCart/>} path="/itemaddcart" />
           <Route element={<OrderOnlineFood/>} path="/orderonlinefood" />
           <Route element={<SignUp/>} path="/signup" />
           <Route element={<Otp/>} path="/otp" />
           <Route element={<Address/>} path="/address" />
           <Route element={<AddAddress/>} path="/addaddress" />
           <Route element={<Payment/>} path="/payment" />
           <Route element={<Sample/>} path="/sample" />
           <Route element={<ViewCards /> } path="/viewcards" />

        </Routes>
      </Router>

    </div>
  );
}

export default App;
