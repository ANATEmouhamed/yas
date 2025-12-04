import yas from "../../public/yas.svg";
import menu from "../../public/menu.svg"
;
import sea from "../../public/sea.svg"
export const SubH = () =>{

    return(
        <div className="subcon">
            <img src={yas} alt="yas Logo "  />
            <a href="" target >Responsabilite Social </a>|
            <a href="" target >Carriere</a>
            <div className="bar">
                <img src={sea} alt="recherch" width={30} />
                <img src={menu} alt="menu" width={25}/>
            </div>
        </div>
    )
}