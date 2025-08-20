
import { Route, BrowserRouter, Routes } from "react-router-dom";
import Pokemon from "./pokemon/pokemon";
import Login from "./login/Login";

const App = () => {
    console.log("App component rendered");
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/pokemon" element={<Pokemon />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;
