import {combineReducers} from 'redux';
import Reducer from './reducer';
import SelectedReducer from './selectedReducer';
import GoldAmountReducer from './goldAmountReducer';
import MemberShip from './memberShip';

export default combineReducers({
  GeneralResponse: Reducer,
  GeneralResponse2: SelectedReducer,
  GeneralResponse3: GoldAmountReducer,
  GeneralResponse4 : MemberShip
});

//birden fazla reducer kullanirsak bunlari birlestirmek icin combineReducer kullaniyoruz
//birden fazla reducer kullanirsak bunlari birlestirmek icin combineReducer kullaniyoruz
//mesela birden fazla reducer dosyamiz olabilir mesela reducer2.js ve onlari burda import edip combineIcinde birlestiririz yani tuturazi
