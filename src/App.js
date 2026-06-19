import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";
import Clientes from "./pages/Clientes";
import Produtos from "./pages/Produtos";
import SalaDeReuniao from "./pages/SalaDeReuniao";

function App() {


return (

    <BrowserRouter>

        <Routes>

            <Route
                path="/"
                element={
                    <Login />
                }
            />

            <Route
                path="/home"
                element={
                    <Home />
                }
            />

            <Route
                path="/clientes"
                element={
                    <Clientes />
                }
            />

            <Route
                path="/produtos"
                element={
                    <Produtos />
                }
            />

            <Route
                path="/salas"
                element={
                    <SalaDeReuniao />
                }
            />

        </Routes>

    </BrowserRouter>

);


}

export default App;