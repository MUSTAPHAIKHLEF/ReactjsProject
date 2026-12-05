import React, { useState, useEffect } from 'react';
import Header from './Header';
import feminin from '../Assets/feminin1.png';
import masculin from '../Assets/masculin.png';

function Home() {
    const [employees, setEmployees] = useState([]);

    const [currentEmployees, steCurrentEmployees] = useState({
        id: "",
        name: "",
        prenom: "",
        cnie: "",
        ddp: "",
        sf: "",
        sexe: ""
    });

    const [selectedEmp, setSelectedEmp] = useState(null);

    const handleChangeEmployee = (event) => {
        steCurrentEmployees({...currentEmployees, [event.target.name]: event.target.value})
    }

    const handleAddEmployee = async (event) => {
        event.preventDefault();
    
        try {
            const response = await fetch('http://localhost:8081/api/personnels', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(currentEmployees)
            });
    
            const data = await response.json();
    
            if (!response.ok) {
                alert(data.message || "Erreur d'enregistrement");
                return;
            }
    
            // Ajouter l'employé enregistré à la liste
            setEmployees(prev => [data, ...prev]);
    
            // Réinitialiser le formulaire
            steCurrentEmployees({
                id: "",
                name: "",
                prenom: "",
                cnie: "",
                ddp: "",
                sf: "",
                sexe: ""
            });
    
            alert("Employé enregistré avec succès !");
        } catch (error) {
            console.error(error);
            alert("Impossible de contacter le serveur");
        }
    };

    const deleteEmployee = async (id) => {
        if (!window.confirm("Voulez-vous vraiment supprimer cet employé ?")) {
            return;
        }
    
        try {
            const response = await fetch(
                `http://localhost:8081/api/personnels/${id}`,
                { method: 'DELETE' }
            );
    
            if (!response.ok) {
                throw new Error("Erreur de suppression");
            }
    
            setEmployees(prev => prev.filter(item => item.id !== id));
    
            if (selectedEmp?.id === id) {
                setSelectedEmp(null);
            }
    
            alert("Employé supprimé avec succès !");
        } catch (error) {
            console.error(error);
            alert("Impossible de supprimer cet employé");
        }
    };

    useEffect(() => {
        fetch('http://localhost:8081/api/personnels')
            .then(response => {
                if (!response.ok) throw new Error("Erreur de chargement");
                return response.json();
            })
            .then(data => setEmployees(data))
            .catch(error => console.error(error));
    }, []);

    return (
        <div className='Home'>
            <div className='conainer'>
            {/* ------------HEADER-------------------*/}
                <Header/>
            {/* ------------HOME-------------------*/}
                <div className='row'>
                    <div className='col-md-7 p-5'>
                        {/* {JSON.stringify(selectedEmp)} */}
                        <h2 className='text text-primary'>Ajouter Nouveau Personne</h2>
                        <form onSubmit={handleAddEmployee}>
                            <div className='form-group mt-2'>
                                <label htmlFor="name">Nom :</label>
                                <input type="text" className='form-control' name='name' id='name' 
                                   value={currentEmployees.name}
                                   onChange={handleChangeEmployee}
                                />
                            </div>
                            <div className='form-group mt-2'>
                                <label htmlFor="prenom">Prénom :</label>
                                <input type="text" className='form-control' name='prenom' id='prenom' 
                                   value={currentEmployees.prenom}
                                   onChange={handleChangeEmployee}
                                />
                            </div>
                            <div className='form-group mt-2'>
                                <label htmlFor="cnie">Cnie :</label>
                                <input type="text" className='form-control' name='cnie' id='cnie'  
                                   value={currentEmployees.cnie}
                                   onChange={handleChangeEmployee}
                                />
                            </div>
                            <div className='form-group mt-2'>
                                <label htmlFor="ddp">D.D.P :</label>
                                <input type="number" className='form-control' name='ddp' id='ddp'  
                                   value={currentEmployees.ddp}
                                   onChange={handleChangeEmployee}
                                />
                            </div>
                            <div className="form-group mt-2">
                                <label>Situation Famille</label>
                                <select name="sf" id="sf" className='form-control' 
                                   value={currentEmployees.sf}
                                   onChange={handleChangeEmployee}
                                >
                                    <option value="" selected>Choisir situation famille</option>
                                    <option value="marie">Marie</option>
                                    <option value="divorce">Divorce</option>
                                    <option value="celebataire">Celebataire</option>
                                    <option value="veuf">Veuf</option>
                                </select>
                            </div>
                            <div className="form-group mt-2">
                                <label htmlFor="sexe">Sexe</label><br />
                                <input type="radio" name="sexe" id="masculin" value="masculin" 
                                   onChange={handleChangeEmployee}
                                /> Masculin
                                <input type="radio" name="sexe" id="feminin" value="feminin" 
                                   onChange={handleChangeEmployee}
                                /> Feminin
                            </div>
                            <div className="mt-2">
                                <button className="btn btn-primary" type= "submit">Ajouter</button>
                            </div>
                        </form>

                    </div>
                    <div className='col-md-5'>
                        {
                            selectedEmp && (
                                <div style={{display:"flex"}}>
                                    <img src={selectedEmp.sexe === "masculin" ? masculin : feminin} alt="emp_img" width={225} height={225}/>
                                    <div className="emp_infos">
                                        <ul className='mt-4'>
                                            <li><strong>Nom</strong></li>
                                            <li style={{listStyle:"none"}}>{selectedEmp.name}</li>
                                            <li><strong>Prenom</strong></li>
                                            <li style={{listStyle:"none"}}>{selectedEmp.prenom}</li>
                                            <li><strong>Cnie</strong></li>
                                            <li style={{listStyle:"none"}}>{selectedEmp.cnie}</li>
                                            <li><strong>D.D.P</strong></li>
                                            <li style={{listStyle:"none"}}>{selectedEmp.ddp}</li>
                                            <li><strong>Situation Famille</strong></li>
                                            <li style={{listStyle:"none"}}>{selectedEmp.sf}</li>
                                        </ul>
                                    </div>
                                </div>
                            )
                        }
                    </div>

                    <div className="mt-4">
                            <div className="row">
                                <div className="col-md-12">
                                <h2 className="text text-primary">Liste des Personnes</h2>
                                <div className="bg-dark">
                                        <table className="table">
                                        <thead>
                                            <tr>
                                                <th>ID</th>
                                                <th>Nom</th>
                                                <th>Prénom</th>
                                                <th>Cnie</th>
                                                <th>D.D.P</th>
                                                <th>Sit.famille</th>
                                                <th>Sexe</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                            <tbody>
                                                {employees.map((item) => (
                                                    <tr
                                                        key={item.id}
                                                        onClick={() => setSelectedEmp(item)}
                                                    >
                                                        <td>{item.id}</td>
                                                        <td>{item.name}</td>
                                                        <td>{item.prenom}</td>
                                                        <td>{item.cnie}</td>
                                                        <td>{item.ddp}</td>
                                                        <td>{item.sf}</td>
                                                        <td>{item.sexe}</td>

                                                        <td className="d-flex gap-2">
                                                            <button
                                                                className="btn btn-success"
                                                                onClick={(event) => event.stopPropagation()}
                                                            >
                                                                Modifier
                                                            </button>

                                                            <button
                                                                className="btn btn-danger"
                                                                onClick={(event) => {
                                                                    event.stopPropagation();
                                                                    deleteEmployee(item.id);
                                                                }}
                                                            >
                                                                Supprimer
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>

                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                </div>
            </div>
        </div>
    );
}

export default Home
