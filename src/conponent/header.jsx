import styles from "./header.module.css"
import sea from "../../public/sea.svg"
function Header(){


    return(
        <div className={styles.header }>
            <nav>
                <ul>
                    <li><a href="" target>Particulier</a></li>
                    <li><a href="" target>Entreprise</a></li>
                    <li><a href="" target>Miss By Yas</a></li>
                    <li><a href="" target>A propos</a></li>
                </ul>
            </nav>
            <div className="right">
               <h2>Assistance</h2> 
                <img src={sea} alt="search" width={25}/>
            </div>
        </div>

    )
} 

export default Header