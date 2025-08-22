import React from 'react';
import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast, MdOutlineFoodBank } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { CiBowlNoodles } from "react-icons/ci";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";


const iconClass = "text-red-500 text-3xl";

const Categories = [
    { id: 1, name: "All", key: "all", icon: <TiThSmallOutline className={iconClass} /> },
    { id: 2, name: "Breakfast", key: "breakfast", icon: <MdOutlineFreeBreakfast className={iconClass} /> },
    { id: 3, name: "Soup", key: "soups", icon: <LuSoup className={iconClass} /> },
    { id: 4, name: "Pasta", key: "pasta", icon: <CiBowlNoodles className={iconClass} /> },
    { id: 5, name: "Food Bank", key: "main_course", icon: <MdOutlineFoodBank className={iconClass} /> },
    { id: 6, name: "Pizza", key: "pizza", icon: <GiFullPizza className={iconClass} /> },
    { id: 7, name: "Burger", key: "burger", icon: <GiHamburger className={iconClass} /> },
];


export default Categories;
