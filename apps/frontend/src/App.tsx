import React, {ComponentType, useEffect} from 'react';
import {BrowserRouter, Route, Routes, Navigate, useLocation} from 'react-router-dom';
import SADashboard from "./pages/superadmin/SADashboard.tsx";
import Login from "./pages/Login.tsx";
import CusSignup from "./pages/customer/CusSignup.tsx";
import Home from "./pages/customer/Home.tsx";
import Cars from "./pages/customer/Cars.tsx";
import Bookings from "./pages/customer/Bookings.tsx";
import ServiceManagers from "./pages/superadmin/ServiceManagers.tsx";
import SMDashboard from "./pages/servicemanager/SMDashboard.tsx";
import SMBookings from "./pages/servicemanager/SMBookings.tsx";
import SMTimeSlots from "./pages/servicemanager/SMTimeSlots.tsx";
import SmProfile from "./pages/servicemanager/SMProfile.tsx";
import {message} from "antd";
import CusAppLayout from "./components/customer/CusAppLayout.tsx";
import AdminAppLayout from "./components/SMSAAdmin/AdminAppLayout.tsx";
import Profile from "./pages/customer/Profile.tsx";
import AboutUs from "./pages/customer/AboutUs.tsx";
import ContactUs from "./pages/customer/ContactUs.tsx";
import Customers from "./pages/superadmin/Customers.tsx";

interface AuthenticatedRouteProps {
    component: ComponentType<any>;
    tokenKey: string;
}

const AuthenticatedRoute: React.FC<AuthenticatedRouteProps> = ({component: Component, tokenKey, ...rest}) => {
    const location = useLocation();
    const token = sessionStorage.getItem(tokenKey);

    useEffect(() => {
        if (!token) {
            message.info('Please login to view page');
        }
    }, [token]);

    if (!token) {
        return <Navigate to="/login" state={{from: location}} replace/>;
    }

    return <Component {...rest} />;
};

function App() {
    return (
        <BrowserRouter>
            <Routes>


                <Route path="/" element={<CusAppLayout/>}>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/signup" element={<CusSignup/>}/>

                    {/* Customer */}
                    <Route
                        path="/cars"
                        element={
                            <AuthenticatedRoute
                                component={Cars}
                                tokenKey="CustomerToken"
                            />
                        }
                    />
                    <Route
                        path="/bookings"
                        element={
                            <AuthenticatedRoute
                                component={Bookings}
                                tokenKey="CustomerToken"
                            />
                        }
                    />
                    <Route
                        path="/profile"
                        element={
                            <AuthenticatedRoute
                                component={Profile}
                                tokenKey="CustomerToken"
                            />
                        }
                    />

                    <Route path="/aboutus" element={<AboutUs/>}/>
                    <Route path="/contactus" element={<ContactUs/>}/>
                </Route>

                {/* SuperAdmin */}
                <Route path="/" element={<AdminAppLayout/>}>
                    <Route
                        path="/sadashboard"
                        element={
                            <AuthenticatedRoute
                                component={SADashboard}
                                tokenKey="SuperAdminToken"
                            />
                        }
                    />
                    <Route
                        path="/servicemanagers"
                        element={
                            <AuthenticatedRoute
                                component={ServiceManagers}
                                tokenKey="SuperAdminToken"
                            />
                        }
                    />
                    <Route
                        path="/customers"
                        element={
                            <AuthenticatedRoute
                                component={Customers}
                                tokenKey="SuperAdminToken"
                            />
                        }
                    />

                    {/* ServiceManager*/}=
                    <Route
                        path="/smdashboard"
                        element={
                            <AuthenticatedRoute
                                component={SMDashboard}
                                tokenKey="ServiceManagerToken"
                            />
                        }
                    />
                    <Route
                        path="/smbookings"
                        element={
                            <AuthenticatedRoute
                                component={SMBookings}
                                tokenKey="ServiceManagerToken"
                            />
                        }
                    />
                    <Route
                        path="/smtimeslots"
                        element={
                            <AuthenticatedRoute
                                component={SMTimeSlots}
                                tokenKey="ServiceManagerToken"
                            />
                        }
                    />
                    <Route
                        path="/smprofile"
                        element={
                            <AuthenticatedRoute
                                component={SmProfile}
                                tokenKey="ServiceManagerToken"
                            />
                        }
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;