 
 
 import { combineReducers } from "redux"; 
 import Reducer from "./reducer" 

export default combineReducers({ 
    GeneralResponse : Reducer 
 })




//birden fazla reducer kullanirsak bunlari birlestirmek icin combineReducer kullaniyoruz
  //birden fazla reducer kullanirsak bunlari birlestirmek icin combineReducer kullaniyoruz
//mesela birden fazla reducer dosyamiz olabilir mesela reducer2.js ve onlari burda import edip combineIcinde birlestiririz yani tuturazi 
 