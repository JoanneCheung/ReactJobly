import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import Homepage from "../homepage/Homepage";
import CompanyList from "../companies/CompanyList";
import CompanyDetail from "../companies/CompanyDetail";
import JobList from "../jobs/JobList";
import LoginForm from "../auth/LoginForm";
import SignupForm from "../auth/SignupForm";
import ProfileForm from "../profiles/ProfileForm";
import PrivateRoute from "./PrivateRoute";

/** Site-wide routes.
 *
 * Parts of the site should only be visitable when logged in. Those routes are
 * wrapped by PrivateRoute, which is a custom wrapper around Route that will
 * only render the component if the user is logged in.
 *
 * Visiting a non-existent route navigates to the homepage.
 */

function RoutesList({ login, signup }) {
  console.debug(
    "RoutesList",
    "login=", typeof login,
    "signup=", typeof signup,
  );

  return (
    <div className="pt-5">
      <Routes>
        <Route path="/" element={<Homepage />} />
        
        <Route path="/login" element={<LoginForm login={login} />} />
        
        <Route path="/signup" element={<SignupForm signup={signup} />} />
        
        <Route path="/companies" element={
          <PrivateRoute>
            <CompanyList />
          </PrivateRoute>
        } />
        
        <Route path="/companies/:handle" element={
          <PrivateRoute>
            <CompanyDetail />
          </PrivateRoute>
        } />
        
        <Route path="/jobs" element={
          <PrivateRoute>
            <JobList />
          </PrivateRoute>
        } />
        
        <Route path="/profile" element={
          <PrivateRoute>
            <ProfileForm />
          </PrivateRoute>
        } />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default RoutesList;