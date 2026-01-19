import React, { Component } from 'react'


export default class Product extends Component {
    constructor(props){
        super(props)
        this.Produits = [
                {     
                    produit: "Smartphone Samsung Galaxy S23",
                    categorie: "Électronique"
                },
                {
                    produit: "Ordinateur portable HP Pavilion",
                    categorie: "Informatique"
                },
                {
                    produit: "Casque Bluetooth Sony WH-1000XM5",
                    categorie: "Audio"
                }
                ];

        this.state = {
            motActuiel:null,
            options:[],
            comptuer:null,
            reponseCorrect:null,
            fin:false,
            aRepondre:false
        }
    }
    
    componentDidMount(){
        this.choisirMotAleatoire();
    }

    choisirMotAleatoire(){
        const indexAleatoire = Math.floor(Math.random()*this.Produits.length);

        const mot = this.Produits[indexAleatoire];

        let options = [mot.categorie];

        while (options.length <3 ){
            const mauvaisIndex = Math.floor(Math.random()*this.Produits.length);

            const mauvaisMot = this.Produits[mauvaisIndex].categorie;

            if(!options.includes(mauvaisMot) && mauvaisMot !== mot.categorie){
                options.push(mauvaisMot);
            };
        };

        options = this.melangerTableu(options);

        this.setState({
            motActuiel :mot,
            options:options,
            comptuer:null,
            reponseCorrect:mot.categorie,
            fin:false,
            aRepondre:false
        })

        melangerTableu=(tb)=>{
            const nouveauTableau = [... tb];

            for (let i = nouveauTableau.length -1; i>0 ;1--){
                const j = Math.floor(Math.random()*(i+1));
                [nouveauTableau[i],nouveauTableau[j]]=[nouveauTableau[j],nouveauTableau[i]]


            }
            return nouveauTableau;
        }
        
        verifierReponse = (option)=>{
            if (this.state.aRepondre) return;

            const estCorrecte = option===this.state.reponseCorrect;

            this.setState({
                aRepondre: true,
                reponseCorrect: estCorrecte ? this.state.reponseCorrect+1 : this.state.reponseCorrect,
                comptuer:this.state.comptuer +1
            });
        }
            const styleButton ={
                color : this.state.reponseCorrect ? 'green'  : 'red'  
                    };
    }

    Suivant(){
        this.setState({
            aRepondre:true,
            fin:true
        })
    }
    Initialisation(){

    }



  render() {
    return (
      <div style={{border:"1px solid red"}} >
        <h1>Quiz de Produits</h1>
        <h3>À quelle catégorie appartient ce Produit "{}" ?</h3>
        {
            <button>{}</button>
        }
        <h4>Nombre des reponse Correct : {}</h4>
        <h4>Nombre d'essait : {}</h4>
    </div>
    )
  }
}
