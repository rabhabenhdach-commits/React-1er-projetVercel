import React ,{useState} from 'react'

function FormulaireInsc() {
    
    const [nom, setNom] = useState('')
    const [prenom, setPrenom] = useState('')
    const [submit, setSubmit] = useState(false)

    function handleNom(event){
        setNom(event.target.value)
    }
    function handlePrenom(event){
        setPrenom(event.target.value)
    }
    
    function handleSubmit(){
        setSubmit(true)
        nom && prenom && alert(`Nom : ${nom} , Prenom :${prenom}`)
        
    }
    

  return (
    <div>
        <h1>Formulaire Inscription</h1>
        <form onSubmit={handleSubmit}>
            <label>
                Nom :
                <input type='text' onChange={handleNom} />
            </label><br/>
            <label>
                Prenom :
                <input type='text' onChange={handlePrenom} />
            </label><br/>
            <button type='submit' >
                Submit
            </button>
        </form>
    </div>
  )
}

export default FormulaireInsc