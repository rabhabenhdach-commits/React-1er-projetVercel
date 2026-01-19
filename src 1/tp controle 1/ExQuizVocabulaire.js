import React, { Component } from 'react'

export default class exQuizVocabulaire extends Component {
    constructor(){
        super()
        this.mots = [
            { fr: 'maison', ang: 'house' },
            { fr: 'chien', ang: 'dog' },
            { fr: 'chat', ang: 'cat' },
            { fr: 'voiture', ang: 'car' },
            { fr: 'arbre', ang: 'tree' },
            { fr: 'livre', ang: 'book' },
            { fr: 'école', ang: 'school' },
            { fr: 'eau', ang: 'water' },
            { fr: 'soleil', ang: 'sun' },
            { fr: 'lune', ang: 'moon' }
        ];
        this.state={
            indiceMot:0,
            indiceButton:-1,
            RepC:0,
            RepE:0,
            aRepondu:false,
            isCorrect:false,
            options:[]
        }
    }
    suivant(){
        this.setState({
            indiceMot:this.state.indiceMot<this.mots.length-1 ? this.state.indiceMot+1 : 0,
            aRepondu:false
        },()=>this.genererMot())
    }
    componentDidMount(){
        this.genererMot()
    }
    genererMot(){
        const indice = [this.state.indiceMot];
        while (indice.length<5){
            const n = Math.floor(Math.random()*(this.mots.length-1)+1);
            if(!indice.includes(n))
                indice.push(n)
            indice.sort(()=>Math.random()-0.5)
        }
        this.setState({
            options:indice
        })
    }
    verifierMot(index,indiceButton){
        if(index == this.state.indiceMot)
            this.setState({
                aRepondu:true,
                isCorrect:true,
                RepC:this.state.RepC +1,
                indiceButton :indiceButton
            })
        else{
            this.setState({
                aRepondu:true,
                isCorrect:false,
                RepE:this.state.RepE +1,
                indiceButton: indiceButton
            })
        }
    }

  render() {
    return (
       <div style={{border:"1px solid",background:"pink",textAlign:"center",width:"600px",margin: "0 auto",padding: "20px",}}>
            <h1>QuizVocabulaire</h1>
            <h3>Quel est le mot anglais pour "{this.mots[this.state.indiceMot].fr}"</h3>
            { this.state.options.map((i,indiceButton)=>
                <button className='btn btn-info '
                key={indiceButton}
                style={{background : indiceButton==this.state.indiceButton && this.state.aRepondu ? (this.state.isCorrect ? "green" : "red"):""}}
                onClick={()=>this.verifierMot(i,indiceButton)}>
                    { this.mots[i].ang }
                </button>
            )}
            <p style={{color: "green"}}>RepC :{this.state.RepC}</p>
            <p style={{color: "red"}}>RepE :{this.state.RepE}</p>
            <button
            onClick={()=>this.suivant()}
            disabled={!this.state.aRepondu}
            >Suivant</button>
        </div>
    )
  }
}
