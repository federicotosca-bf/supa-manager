import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import React, { Suspense, lazy } from "react";
import {
  dashboard,
  homePath,
  loginPath,
  rootPath
} from "./routePaths";

const AllRoutes = () => {
  return (
    <div className="w-[15vw] ml-2 fixed flex flex-col items-center">

    <Suspense >
      <BrowserRouter>
        <Routes>
          <Route path={rootPath} element={<Outlet />}>//--------------gives access to child component
            <Route path='/todo' />  //------------showing / route component
            {/* <Route path={loginPath} element={<Login />} /> */}
            {/* <Route path={accessErrorPage} element={<AccessErrorPage />} /> */}
            {/* <Route element={<ProtectedRoute />}>
              <Route path={homePath} element={<Home />} />
              <Route path={dashboard} element={<DashboardComponent />} />
            </Route>
            <Route path="*" element={<RouteNotFound />} /> */}
          </Route>
        </Routes>
      </BrowserRouter>
    </Suspense>
    </div>

  );
};

export default AllRoutes;
