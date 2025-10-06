import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import GlobalStyles from "./styles/GlobalStyles";
import Bookings from "./pages/Bookings";
import Cabins from "./pages/Cabins";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import Account from "./pages/Account";
import Login from "./pages/Login";
import PageNotFound from "./pages/PageNotFound";
import AppLayout from "./ui/AppLayout";

function App() {
  return (
    <>
      <GlobalStyles />
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Navigate replace to="dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="bookings" element={<Bookings />} />
            <Route path="cabins" element={<Cabins />} />
            <Route path="users" element={<Users />} />
            <Route path="settings" element={<Settings />} />
            <Route path="account" element={<Account />} />
          </Route>

          <Route path="login" element={<Login />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

/*
<Route index element={<Navigate replace to="dashboard" />} />
is the same as:

jsx
Copy code
<Route path="/" element={<Navigate replace to="dashboard" />} />
The index route is just a cleaner way of saying "this route should match the root path."

2. Navigate replace to="dashboard"
This is a redirect.

It means:

“When someone visits /, automatically send them to /dashboard.”

The replace part means:

“Don’t keep the old URL ("/") in browser history.”

So if a user visits /, they get redirected to /dashboard — and pressing the back button won’t take them back to /.

If you removed replace, then hitting “back” would bring the user back to / and cause another redirect again.
That’s why replace is used — to avoid that loop.
*/
