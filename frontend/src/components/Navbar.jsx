import React from "react";
import { Link } from "react-router-dom";
import { FaCartShopping } from "react-icons/fa6";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";



const Navbar = () => {
  return (
    <div>
      <div className="container">
        <div className="flex justify-around items-center py-4">
          <div className="">
            <h1>
              <Link className="md:text-4xl text-2xl font-bold inline-flex items-center uppercase  text-blue-400" to="/">
                Product store <span className="ml-2 "><FaCartShopping /></span>
              </Link>{" "}
            </h1>
          </div>
          <div>
            <Fab md:size="medium" size="small" color="secondary" aria-label="add">
              <Link to="/create">
                <AddIcon />
              </Link>
            </Fab>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
