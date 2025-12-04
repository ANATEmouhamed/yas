import f from "../../../public/f.webp"
import planning from "../../../public/planning.svg"
import lam from "../../../public/lam.svg"
import rg from "../../../public/rg.svg"
import suc from "../../../public/suc.svg"
import pie from "../../../public/pie.webp"
import fille from "../../../public/fille.webp"

export const Main = () =>{


    return(
        <div>
            <div  >
            <img src={f} alt="yas-group" className="logo" />
            </div>
            <div className="div1">
               <h1>Notre  <span>Mission</span></h1>
               <p>Fournir des services de télécommunication de qualité à chaque Togolais , en répondant à leurs besoins et en favorisant le développement et l’inclusion numérique.</p>
            </div>
            <div className="grid">
                 <div className="div2">
                    <img  src={planning} alt="planning" width={70} />
                    <h2>Audace</h2> 
                    <p>Explorer de nouvelles voies dans un monde interconnecté pour libérer le plein potentiel et les possibilités de chacun.</p>
                </div>
                <div className="div2">
                        <img src={lam} alt="ide" width={70} />
                        <h2>Passion</h2> <p>Favoriser le progrès par le numérique en Afrique pour nos clients, nos partenaires et nos communautés.</p>
                </div>
                <div className="div2">
                    <img src={rg} alt="rg" width={70}/>
                    <h2>Innovation</h2>
                    <p>Apporter une technologie de pointe et mener une réflexion innovante pour relever les plus grands défis numériques qui affectent la vie de nos communautés.</p>
                </div>
                 <div className="div2">
                    <img src={suc} alt="success" width={70} />
                     <h2>Engagement</h2>
                    <p>Fournir des solutions technologiques transformatrices et inclusives grâce à des connexions durables.</p>
                </div>
            </div>
            <div className="text">
            <div className="messa">
                 <div className="notre-messa">
                  <h1>Message de notre<span className="messa"> Directeur Général</span></h1>
                  <p>Nous sommes votre partenaire pour la numérisation de Yas Togo, visant à rendre le marché à la pointe de l’innovation. Ensemble, nous vous aiderons à vous connecter, travailler et évoluer dans votre vie numérique au quotidien.
                   Avec votre soutien, nous ne sommes pas seulement un opérateur de télécommunications. Nous sommes des alliés pour les individus, les entreprises et le gouvernement togolais, renforçant les capacités numériques et contribuant au développement de Yas Togo.
                   Prêts à évoluer dans un monde numérique en constante transformation, nous explorerons et grandirons ensemble pour façonner un avenir meilleur.</p>
                 <p className="mess-s">Grandissons ensemble.</p>
                 <h2>Pierre-Antoine LEGAGNEUR</h2>
                </div> 
                <div className="notre-img">
                 <img src={pie} alt="antoire"  width={400}/>
                </div>
            </div>
            </div>
            <div className="text">
            <div className="div3">
                <img src={fille} width={400} />
                
                <div className="messa2">
                    <span className="groupe">Le Groupe</span>
                    <h1 className="group1" >Axian <span>Télécom</span></h1>
                    <p className="group1">Yas Togo est une société du groupe AXIAN Télécom.  AXIAN Telecom est un fournisseur panafricain de services de télécommunications opérant sur neuf marchés via ses filiales à Madagascar, aux Comores, en RDC, à la Réunion, à Mayotte, au Sénégal, au Togo, en Ouganda et en Tanzanie.</p>
                </div>
            </div>
           </div> 
        </div>
    )
}