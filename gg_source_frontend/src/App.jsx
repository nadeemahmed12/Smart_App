import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import AdminDashboard from "./pages/AdminDashboard";
import AddSuperDistributor from "./components/SuperDistributor/AddSuperDistributor";
import ListOfDistributor from "./components/SuperDistributor/ListOfSuperDistributor";
import AddDistributor from "./components/Distributor/AddDistributor";
import DistributorList from "./components/Distributor/DistibutorList";
import ChangeMpin from "./pages/ChangeMpin";
import ChangePasswordByAdmin from "./pages/ChangePasswordByAdmin";
import Login from "./pages/Login";
import ChangeMyPassword from "./pages/ChangeMyPassword";
import Banner from "./pages/Banner";
import Notification from "./pages/Notification";
import SalesReport from "./components/Report/SalesReport";
import StockReport from "./components/Report/StockReport";
import DealerList from "./components/Dealer/DealerList";
import FreshEnrolls from "./pages/FreshEnrolls";
import DeviceDetails from "./pages/DeviceDetails";
import KeyRecord from "./components/Report/KeyRecord";
import AddDealer from "./components/Dealer/AddDealer";
import AddDevice from "./pages/AddDevice";
import DeviceList from "./pages/DeviceList";
import MyTransaction from "./pages/MyTransaction";
import SuperDistributorDashboard from "./pages/SuperDistributorDashboard";
import DistributorDashboard from "./pages/DistributorDashboard";
import DealerDashboard from "./pages/DealerDashboard";
import EditDealer from "./pages/EditDealer";
import MyAccount from "./pages/MyAccount";
import EditSuperDistributor from "./pages/EditSuperDistributer";
import EditDistributor from "./pages/EditDistributor";
import SuperDistributorSalesList from "./components/Report/SuperDistributorSalesList";
import DistributorSalesList from "./components/Report/DistributorSalesList";
import DealerSalesList from "./components/Report/DealerSalesList";
import DistributorStockList from "./components/Report/DistributorStockList";
import DealerStockList from "./components/Report/DealerStockList";
import LowActivationReport from "./components/Report/LowActivationReport";
import DistributorLowActivatedReport from "./components/Report/DistributorLowActivatedReport";
import DealerLowActivatedReport from "./components/Report/DealerLowActivatedReport";
import ActivationReport from "./components/Report/ActivationReport";
import DistributorActivationReport from "./components/Report/DistributorActivationReport";
import DealerActivationReport from "./components/Report/DealerActivationReport";
import DobReport from "./components/Report/DobReport";
import DistributorDobReport from "./components/Report/DistributorDobReport";
import DealerDobReport from "./components/Report/DealerDobReport";
import DealerVerify from "./pages/DealerVerify";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        {/* Layout wrapper: Sidebar + Top navbar har page pe */}
        <Route element={<AppLayout />}>
          <Route path="/admindashboard" element={<AdminDashboard />} />
          <Route
            path="/addsuperdistributor"
            element={<AddSuperDistributor />}
          />
          <Route path="/superdistributorlist" element={<ListOfDistributor />} />
          <Route path="/distributorlist" element={<DistributorList />} />
          <Route path="/changempin" element={<ChangeMpin />} />
          <Route path="/changepassadmin" element={<ChangePasswordByAdmin />} />
          <Route path="/changemypassword" element={<ChangeMyPassword />} />
          <Route path="/banner" element={<Banner />} />
          <Route path="/notification" element={<Notification />} />
          <Route path="/salereport" element={<SalesReport />} />
          <Route path="/stockreport" element={<StockReport />} />
          <Route path="/dealerlist" element={<DealerList />} />
          <Route path="/freshenrolls" element={<FreshEnrolls />} />
          <Route path="/devicedetail" element={<DeviceDetails />} />
          <Route path="/keyrecord" element={<KeyRecord />} />
          <Route path="/adddealer" element={<AddDealer />} />
          <Route path="/adddistributor" element={<AddDistributor />} />
          <Route path="/adddevice" element={<AddDevice />} />
          <Route path="/devicelist" element={<DeviceList />} />
          <Route path="/transaction" element={<MyTransaction />} />
          <Route
            path="/superdistributordashboard"
            element={<SuperDistributorDashboard />}
          />
          <Route
            path="/distributordashboard"
            element={<DistributorDashboard />}
          />
          <Route path="/dealerdashboard" element={<DealerDashboard />} />
          <Route path="/verify" element={<DealerVerify />} />
          <Route path="/editdealer/:id" element={<EditDealer />} />
          <Route path="/myaccount" element={<MyAccount />} />
          <Route
            path="/editsuperdistributor/:id"
            element={<EditSuperDistributor />}
          />
          <Route path="/editdistributor/:id" element={<EditDistributor />} />
          <Route
            path="/salesreport/superdistributors"
            element={<SuperDistributorSalesList />}
          />
          <Route
            path="/salesreport/distributors"
            element={<DistributorSalesList />}
          />
          <Route path="/salesreport/dealers" element={<DealerSalesList />} />
          <Route
            path="/stockreport/distributor"
            element={<DistributorStockList />}
          />
          <Route path="/stockreport/dealer" element={<DealerStockList />} />
          <Route
            path="/lowactivationreport"
            element={<LowActivationReport />}
          />
          <Route
            path="/distributerlowactivation"
            element={<DistributorLowActivatedReport />}
          />
          <Route path="/activationreport" element={<ActivationReport />} />
          <Route
            path="/dealerlowactivation"
            element={<DealerLowActivatedReport />}
          />
          <Route
            path="/distributoractivationreport"
            element={<DistributorActivationReport />}
          />
          <Route path="/dealeractivationreport"
          element={<DealerActivationReport/>} 
          />
           <Route path="/dobreport" element={<DobReport />} />
           <Route path="/dobreport/:superDistributorId" element={<DistributorDobReport />} />
           <Route path="/dobreport/distributor/:distributorId" element={<DealerDobReport />} />

        </Route>
      </Routes>
    </Router>
  );
}

export default App;
